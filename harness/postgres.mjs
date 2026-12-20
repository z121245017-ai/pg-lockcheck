// Only private clusters created here. No ambient connection options or supplied DSNs.
import fs from "node:fs";
import { compareIntent } from "./intent-postgres.mjs";
import { js, wasm } from "./runtime.mjs";
import path from "node:path";
import crypto from "node:crypto";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { tmpdir } from "node:os";

const sha = (data) => crypto.createHash("sha256").update(data).digest("hex");
const read = (p) => fs.readFileSync(p, "utf8");
const env = {
  PATH: process.env.PATH,
  HOME: process.env.HOME,
  LANG: "C",
  LC_ALL: "C",
  PGCONNECT_TIMEOUT: "4",
};
function run(cmd, args, check = true, opts = {}) {
  const r = spawnSync(cmd, args, {
    env,
    encoding: "utf8",
    timeout: 45000,
    maxBuffer: 8e6,
    ...opts,
  });
  if (r.error) throw r.error;
  if (check && r.status !== 0)
    throw Error(cmd + " failed: " + r.stderr + " " + r.stdout);
  return r;
}
const bin = run("pg_config", ["--bindir"]).stdout.trim();
const pg = (cmd, args, check) => run(path.join(bin, cmd), args, check);
const migrate = process.env.MIGRATE || "migrate";
const version = run(migrate, ["-version"]);
const runner = (version.stderr + version.stdout).trim();
assert.match(runner, /^v?4\.19\.0$/);
const server = pg("postgres", ["--version"]).stdout.trim();
assert.match(server, /\b18\./);
const ref = process.env.PG_LOCKCHECK_BASELINE_REF?.trim();
const root = fs.realpathSync(
  fs.mkdtempSync(
    path.join(process.platform === "win32" ? tmpdir() : "/tmp", "pgl-"),
  ),
);
const data = path.join(root, "data"),
  log = path.join(root, "server.log");
const port = "54829",
  user = "lockcheck";
const query = (db, ...commands) =>
  pg("psql", [
    "-X",
    "-qAt",
    "-v",
    "ON_ERROR_STOP=1",
    "-h",
    root,
    "-p",
    port,
    "-U",
    user,
    "-d",
    db,
    ...commands.flatMap((s) => ["-c", s]),
  ]).stdout.trim();
const receipt = {
  server,
  runner,
  baseline: { status: ref ? "unavailable" : "not_requested" },
  isolated: false,
  artifacts: {},
  plans: [],
  runs: [],
  observations: [],
  probes: [],
};
let started = false;
const index = "CREATE INDEX CONCURRENTLY idx_u ON users(email);\n";
const fk =
  "ALTER TABLE users ADD CONSTRAINT fk_team FOREIGN KEY (team_id) REFERENCES teams(id);\n";
const setup =
  "CREATE TABLE teams(id int PRIMARY KEY); CREATE TABLE users(id int PRIMARY KEY, email text, team_id int); INSERT INTO teams VALUES (1); INSERT INTO users VALUES (1,'a',1);";
const trace = (name, ...commands) => {
  const values = query("postgres", ...commands)
    .split("\n")
    .filter(Boolean);
  receipt.observations.push({ name, commands, values });
  return values;
};
function verify(db) {
  const identity = query(
    db,
    "SELECT current_setting('data_directory'),current_setting('listen_addresses'),current_user,current_database(),current_setting('server_version_num')::int/10000",
  );
  assert.equal(identity, [data, "", user, db, "18"].join("|"));
}
function migrateSql(db, sql, split) {
  verify(db);
  const dir = path.join(root, db);
  fs.mkdirSync(dir);
  fs.writeFileSync(path.join(dir, "1_probe.up.sql"), sql);
  const url =
    "postgres://" +
    user +
    "@/" +
    db +
    "?host=" +
    encodeURIComponent(root) +
    "&port=" +
    port +
    "&sslmode=disable" +
    (split ? "&x-multi-statement=true" : "");
  const pos = fs.statSync(log).size;
  const r = run(migrate, ["-path", dir, "-database", url, "up"], false);
  const serverErrors = fs
    .readFileSync(log)
    .subarray(pos)
    .toString("utf8")
    .split("\n")
    .filter((s) => /^[A-Z0-9]{5}:ERROR:/.test(s));
  const [v, dirty] = query(
    db,
    "SELECT version,dirty FROM schema_migrations",
  ).split("|");
  assert.equal(v, "1");
  assert.ok(["t", "f"].includes(dirty));
  return {
    sha256: sha(sql),
    exit: r.status,
    output: (r.stdout + r.stderr).trim().replaceAll(root, "<private>"),
    sqlstates: serverErrors.map((s) => s.slice(0, 5)),
    version: v,
    dirty: dirty === "t",
  };
}
// Earlier public builds expose only a runner-independent rewrite API.
// Pass --runner only to builds that actually model the sending protocol.
function bindBuild(dir, core, peer) {
  const runnerAware = typeof core.execution_check_json === "function";
  if (peer)
    assert(runnerAware, "Current build must expose execution_check_json");
  else if (!runnerAware && typeof core.rewrite_migration_json !== "function")
    return;
  return {
    dir,
    runnerAware,
    runnerArgs: (mode) => (runnerAware ? ["--runner", mode] : []),
    plan(sql, mode) {
      const result = runnerAware
        ? core.execution_check_json(sql, 18, 15, mode)
        : core.rewrite_migration_json(sql, 18);
      if (peer)
        assert.equal(result, peer.execution_check_json(sql, 18, 15, mode));
      return JSON.parse(result);
    },
  };
}
function artifact(label, build) {
  const { dir } = build;
  const cli = path.join(dir, "bin/pg-lockcheck.mjs"),
    lib = path.join(dir, "dist/core/pg-lockcheck.mjs");
  receipt.artifacts[label] = {
    cli: sha(read(cli)),
    js: sha(read(lib)),
    wasm: sha(fs.readFileSync(path.join(dir, "dist/core/pg-lockcheck.wasm"))),
  };
  for (const [scenario, source] of Object.entries({
    index,
    fk,
    ordinary: "CREATE INDEX idx_u ON users(email);",
    prefix:
      "SET lock_timeout = '2s';\nSET statement_timeout = '30s';\n" + index,
    quoted: 'CREATE INDEX CONCURRENTLY "idx;u" ON users(email);',
    simple: "ALTER TABLE users ADD COLUMN note text;",
    afterCommit: "BEGIN; COMMIT; " + index,
  })) {
    const fixture = path.join(root, scenario + ".sql");
    fs.writeFileSync(fixture, source);
    for (const split of [false, true]) {
      const mode = split ? "migrate-multi" : "migrate";
      const args = [
        "check",
        fixture,
        "--pg",
        "18",
        "--format",
        "json",
        ...build.runnerArgs(mode),
      ];
      const report = run(process.execPath, [cli, ...args, "--rewrite"], false);
      const plan = JSON.parse(report.stdout);
      assert.deepEqual(build.plan(source, mode), plan);
      const original = run(process.execPath, [cli, ...args], false);
      const before = JSON.parse(original.stdout);
      receipt.plans.push({
        label,
        scenario,
        mode,
        source,
        source_exit: original.status,
        source_status: before.status,
        exit: report.status,
        status: plan.status,
        can_apply: plan.can_apply,
        source_compatibility: plan.original?.execution?.compatibility,
        preview_compatibility: plan.analysis?.execution?.compatibility,
        reason: plan.decision?.en,
        next: plan.decision?.next_en,
        sql: plan.sql,
        sha256: sha(plan.sql),
      });
      for (const [kind, sql] of [
        ["source", source],
        ["preview", plan.sql],
      ]) {
        // Rejected previews are deliberately submitted as negative controls on fresh databases only.
        const db = "fixture" + receipt.runs.length;
        verify("postgres");
        query("postgres", "CREATE DATABASE " + db);
        verify(db);
        query(db, setup);
        const result = migrateSql(db, sql, split);
        const indexes = query(
          db,
          "SELECT coalesce(json_agg(json_build_object('name',relname,'valid',indisvalid,'ready',indisready,'definition',pg_get_indexdef(indexrelid)) ORDER BY relname),'[]') FROM pg_index JOIN pg_class ON oid=indexrelid WHERE indrelid='users'::regclass AND NOT indisprimary",
        );
        const fkState = query(
          db,
          "SELECT convalidated FROM pg_constraint WHERE conrelid='users'::regclass AND contype='f' AND conname='fk_team'",
        );
        const note = query(
          db,
          "SELECT EXISTS (SELECT FROM pg_attribute WHERE attrelid='users'::regclass AND attname='note' AND NOT attisdropped)",
        );
        const row = {
          label,
          scenario,
          mode,
          kind,
          negative_control: build.runnerAware
            ? (kind === "source" ? before.execution : plan.analysis.execution)
                .compatibility !== "compatible"
            : null,
          ...result,
          indexes: JSON.parse(indexes),
          fk_exists: !!fkState,
          fk_validated: fkState === "t",
          note_added: note === "t",
        };
        receipt.runs.push(row);
        console.log(
          label,
          scenario,
          mode,
          kind,
          row.exit,
          row.sqlstates,
          row.dirty,
          row.indexes.map((i) => i.name),
          fkState,
        );
      }
    }
  }
}
// A trusted, locally available build is optional. Never fetch an object,
// infer a range, or execute Git in a default run.
async function optionalBaseline() {
  if (!ref) return;
  const git = (...args) =>
    run("git", ["--no-replace-objects", ...args], false, {
      env: { ...env, GIT_NO_LAZY_FETCH: "1", GIT_ALLOW_PROTOCOL: "" },
      encoding: "buffer",
    });
  const revision = git(
    "rev-parse",
    "--verify",
    "--end-of-options",
    ref + "^{commit}",
  )
    .stdout.toString()
    .trim();
  if (!/^(?:[a-f0-9]{40}|[a-f0-9]{64})$/.test(revision)) return;
  const dir = path.join(root, "baseline");
  for (const file of [
    "bin/pg-lockcheck.mjs",
    "dist/core/pg-lockcheck.mjs",
    "dist/core/pg-lockcheck.wasm",
  ]) {
    const blob = git("cat-file", "blob", revision + ":" + file);
    if (blob.status !== 0) return;
    const dest = path.join(dir, file);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.writeFileSync(dest, blob.stdout);
  }
  const core = await import(
    pathToFileURL(path.join(dir, "dist/core/pg-lockcheck.mjs"))
  );
  const build = bindBuild(dir, core);
  if (build)
    receipt.baseline = {
      status: "available",
      revision,
      runner_aware: build.runnerAware,
    };
  return build;
}
try {
  const baseline = await optionalBaseline();
  if (ref && !baseline)
    console.warn(
      "Optional baseline unavailable (local commit with compatible artifacts required). Running all current checks.",
    );
  pg("initdb", [
    "-D",
    data,
    "-U",
    user,
    "--locale=C",
    "-E",
    "UTF8",
    "--auth-local=trust",
    "--auth-host=reject",
    "--no-sync",
  ]);
  fs.appendFileSync(
    path.join(data, "postgresql.conf"),
    "\nlisten_addresses = ''\nunix_socket_directories = '" +
      root +
      "'\nport = " +
      port +
      "\nlog_line_prefix = '%e:'\n",
  );
  pg("pg_ctl", ["-D", data, "-l", log, "-w", "-t", "25", "start"]);
  started = true;
  verify("postgres");
  receipt.isolated = true;
  receipt.version = query("postgres", "SHOW server_version");
  const candidate = bindBuild(process.cwd(), js, wasm);
  artifact("candidate", candidate);
  if (baseline) artifact("baseline", baseline);
  receipt.intent = await compareIntent({
    root,
    run,
    sha,
    candidate,
    baseline,
    verify,
    query,
    migrateSql,
    bin,
    port,
    user,
    env,
    pg,
  });
  query("postgres", setup);
  const probe = (name, sql) => {
    verify("postgres");
    const r = pg(
      "psql",
      [
        "-qAtX",
        "-v",
        "ON_ERROR_STOP=1",
        "-v",
        "VERBOSITY=verbose",
        "-h",
        root,
        "-p",
        port,
        "-U",
        user,
        "-d",
        "postgres",
        "-c",
        sql,
      ],
      false,
    );
    const error = r.stderr.trim().replaceAll(root, "<private>");
    receipt.probes.push({
      name,
      sql,
      send: "psql -c",
      exit: r.status,
      error,
      stdout: r.stdout.trim().replaceAll(root, "<private>"),
      sqlstate: error.match(/ERROR:\s+([A-Z0-9]{5}):/)?.[1],
    });
    console.log(name, r.status, error.split("\n")[0]);
  };
  probe("lock in implicit block", "LOCK TABLE users IN SHARE MODE; SELECT 1");
  probe("savepoint in implicit block", "SAVEPOINT sp; SELECT 1");
  probe(
    "commit followed by index",
    "BEGIN; COMMIT; CREATE INDEX CONCURRENTLY idx_post ON users(email)",
  );
  probe(
    "released savepoint",
    "BEGIN; SAVEPOINT s; ALTER TABLE users ADD col int; RELEASE s; ROLLBACK TO s;",
  );
  probe("reindex option", "REINDEX (CONCURRENTLY FALSE) INDEX users_pkey");
  probe(
    "reindex false in batch",
    "SET lock_timeout='2s'; REINDEX (CONCURRENTLY FALSE) INDEX users_pkey",
  );
  probe(
    "reindex true in batch",
    "SET lock_timeout='2s'; REINDEX (CONCURRENTLY TRUE) INDEX users_pkey",
  );
  probe("reindex outside", "REINDEX INDEX CONCURRENTLY users_pkey");
  probe(
    "reindex in batch",
    "SET lock_timeout='2s'; REINDEX INDEX CONCURRENTLY users_pkey",
  );
  probe(
    "drop in batch",
    "SET lock_timeout='2s'; DROP INDEX CONCURRENTLY IF EXISTS no_idx",
  );
  probe("vacuum in batch", "SET lock_timeout='2s'; VACUUM users");
  probe("unnamed concurrent", "CREATE INDEX CONCURRENTLY ON users(email)");
  probe("reindex system", "REINDEX SYSTEM postgres");
  probe("reindex system implicit target", "REINDEX SYSTEM");
  probe("reindex system concurrently", "REINDEX SYSTEM CONCURRENTLY postgres");
  probe("reindex option system", "REINDEX (CONCURRENTLY TRUE) SYSTEM postgres");
  probe("reindex database in batch", "SET lock_timeout='2s'; REINDEX DATABASE");
  probe(
    "direct REINDEX after option",
    "SET lock_timeout='2s'; REINDEX (CONCURRENTLY FALSE) INDEX CONCURRENTLY users_pkey",
  );
  probe("unnamed conditional", "CREATE INDEX IF NOT EXISTS ON users(email)");
  probe("qualified index name", "CREATE INDEX public.ix_users ON users(email)");
  probe("quoted ON", 'CREATE INDEX IF NOT EXISTS "on" ON users(email)');
  probe(
    "conditional existing",
    "CREATE INDEX IF NOT EXISTS users_pkey ON users(email)",
  );
  probe(
    "conditional definition",
    "SELECT pg_get_indexdef('users_pkey'::regclass)",
  );
  probe(
    "partitioned parent",
    "CREATE TABLE partitioned(id bigint, email text) PARTITION BY RANGE(id)",
  );
  probe(
    "partitioned concurrent",
    "CREATE INDEX CONCURRENTLY ON partitioned(email)",
  );
  probe("partitioned ordinary", "CREATE INDEX ON partitioned(email)");
  const local = "SET LOCAL lock_timeout='1234ms'",
    show = "SHOW lock_timeout";
  trace("separate", show, local, show);
  trace("batch", show, local + "; " + show, show);
  trace("explicit", show, "BEGIN", local, show, "COMMIT", show);
  const add =
    "ALTER TABLE users ADD CONSTRAINT fk_team FOREIGN KEY(team_id) REFERENCES teams(id) NOT VALID";
  const validate = "ALTER TABLE users VALIDATE CONSTRAINT fk_team";
  const locks =
    "SELECT mode FROM pg_locks WHERE pid=pg_backend_pid() AND relation='users'::regclass AND granted ORDER BY mode";
  trace("same transaction", "BEGIN", add, validate, locks, "ROLLBACK");
  trace("separate commits", add, "BEGIN", validate, locks, "COMMIT");
  const parentLocks = locks.replace("'users'", "'teams'");
  for (const [kind, ddl] of [
    ["column", "CREATE TABLE child(id int REFERENCES teams(id))"],
    ["named", "CREATE TABLE child(id int CONSTRAINT fk REFERENCES teams(id))"],
    [
      "identity",
      "CREATE TABLE child(id int GENERATED BY DEFAULT AS IDENTITY (START WITH 1) REFERENCES teams(id))",
    ],
    [
      "stored",
      "CREATE TABLE child(id int GENERATED ALWAYS AS (1) STORED REFERENCES teams(id))",
    ],
    [
      "table",
      "CREATE TABLE child(id int, FOREIGN KEY(id) REFERENCES teams(id))",
    ],
    [
      "add column",
      "CREATE TABLE child(); ALTER TABLE child ADD id int REFERENCES teams(id)",
    ],
  ])
    trace(
      "parent lock " + kind,
      "BEGIN",
      "SAVEPOINT s",
      ddl,
      parentLocks,
      "ROLLBACK TO s",
      "SELECT 'after rollback'",
      parentLocks,
      "ROLLBACK",
    );
  for (const end of ["ROLLBACK TO s", "RELEASE s"]) {
    trace(
      "locks after " + end,
      "BEGIN",
      "SAVEPOINT s",
      "UPDATE users SET email='b'",
      "ALTER TABLE users ADD col int",
      end,
      locks,
      "ROLLBACK",
    );
  }
} finally {
  if (started || fs.existsSync(path.join(data, "postmaster.pid"))) {
    pg("pg_ctl", ["-D", data, "-w", "-t", "25", "-m", "fast", "stop"]);
    assert.equal(pg("pg_ctl", ["-D", data, "status"], false).status, 3);
    assert.ok(
      !fs.existsSync(path.join(data, "postmaster.pid")) &&
        !fs.existsSync(path.join(root, ".s.PGSQL." + port)),
    );
    receipt.stopped = true;
  }
  if (!started || receipt.stopped) fs.rmSync(root, { recursive: true });
  receipt.cleaned = !fs.existsSync(root);
}
console.log(
  receipt.observations.map((x) => [x.name, x.values]),
  "stopped",
  receipt.stopped,
  "cleaned",
  receipt.cleaned,
);
// Independent expectations for concrete, disposable fixtures. Keep observations
// even on a failed assertion; never turn a blocked preview into a skipped pass.
function verifyResults() {
  assert(receipt.stopped && receipt.cleaned && receipt.isolated);
  const candidate = receipt.runs.filter((r) => r.label === "candidate");
  assert.equal(candidate.length, 28);
  assert.equal(receipt.plans.filter((p) => p.label === "candidate").length, 14);
  assert.equal(
    receipt.runs.length,
    candidate.length * (receipt.baseline.status === "available" ? 2 : 1),
  );
  for (const row of candidate) {
    const { scenario, mode, kind } = row;
    const preview = kind === "preview",
      multi = mode === "migrate-multi";
    const fail =
      (!multi &&
        (["prefix", "afterCommit"].includes(scenario) ||
          (preview && ["fk", "ordinary"].includes(scenario)))) ||
      (multi && scenario === "quoted");
    assert.equal(row.exit, fail ? 1 : 0, JSON.stringify(row));
    assert.equal(row.dirty, fail);
    if (fail) {
      assert.match(
        row.output,
        multi
          ? /unterminated quoted identifier/i
          : /cannot run inside a transaction block/i,
      );
      assert.deepEqual(row.sqlstates, [multi ? "42601" : "25001"]);
      assert.equal(row.indexes.length, 0);
    } else {
      assert.deepEqual(row.sqlstates, []);
      if (
        ["index", "ordinary", "prefix", "quoted", "afterCommit"].includes(
          scenario,
        ) ||
        (scenario === "fk" && preview)
      ) {
        assert.equal(row.indexes.length, 1);
        assert(row.indexes.every((i) => i.valid && i.ready));
        assert.match(
          row.indexes[0].definition,
          scenario === "fk" ? /\(team_id\)/ : /\(email\)/,
        );
      }
    }
    assert.equal(row.fk_exists, scenario === "fk" && !fail);
    assert.equal(row.fk_validated, row.fk_exists);
    assert.equal(row.note_added, scenario === "simple");
  }
  for (const p of receipt.plans) {
    if (p.label === "baseline") continue;
    const multi = p.mode === "migrate-multi";
    const pass =
      p.scenario === "index" ||
      p.scenario === "simple" ||
      (multi ? ["prefix", "ordinary", "afterCommit"] : ["quoted"]).includes(
        p.scenario,
      );
    assert.equal(p.exit, pass ? 0 : 1, JSON.stringify(p));
    assert.equal(
      p.can_apply,
      p.scenario === "simple" || (multi && p.scenario === "ordinary"),
    );
    if (p.scenario === "afterCommit") {
      assert.equal(p.source_compatibility, multi ? "compatible" : "conflict");
      assert.equal(p.source_exit, multi ? 0 : 1);
    }
    if (["index", "prefix", "quoted"].includes(p.scenario))
      assert.equal(p.sql, p.source);
    if (!pass) assert.notEqual(p.status, "SAFE");
  }
  const [separate, batch, explicit, held, released] = receipt.observations;
  assert.deepEqual(separate.values, ["0", "0"]);
  assert.deepEqual(batch.values, ["0", "1234ms", "0"]);
  assert.deepEqual(explicit.values, batch.values);
  assert(held.values.includes("ShareRowExclusiveLock"));
  assert(!released.values.includes("ShareRowExclusiveLock"));
  assert(
    held.values.includes("ShareUpdateExclusiveLock") &&
      released.values.includes("ShareUpdateExclusiveLock"),
  );
  const observed = (name) =>
    receipt.observations.find((o) => o.name === name).values;
  for (const kind of [
    "column",
    "named",
    "identity",
    "stored",
    "table",
    "add column",
  ]) {
    assert.deepEqual(
      observed("parent lock " + kind),
      ["AccessShareLock", "ShareRowExclusiveLock", "after rollback"],
      kind,
    );
  }
  assert.deepEqual(observed("locks after ROLLBACK TO s"), []);
  assert.deepEqual(observed("locks after RELEASE s"), [
    "AccessExclusiveLock",
    "RowExclusiveLock",
  ]);
  for (const p of receipt.probes) {
    const expected = [
      "lock in implicit block",
      "reindex option",
      "reindex outside",
      "unnamed concurrent",
      "reindex false in batch",
      "reindex system",
      "reindex system implicit target",
      "quoted ON",
      "conditional existing",
      "conditional definition",
      "partitioned parent",
      "partitioned ordinary",
    ].includes(p.name)
      ? 0
      : 1;
    assert.equal(p.exit, expected, p.name);
    if (expected) {
      const states = {
        "savepoint in implicit block": "25P01",
        "released savepoint": "3B001",
        "reindex system concurrently": "0A000",
        "reindex option system": "0A000",
        "partitioned concurrent": "0A000",
        "unnamed conditional": "42601",
        "qualified index name": "42601",
      };
      assert.equal(p.sqlstate, states[p.name] ?? "25001", p.name);
    }
    if (p.name === "conditional existing")
      assert.match(p.error, /already exists, skipping/);
    if (p.name === "conditional definition")
      assert.match(p.stdout, /UNIQUE INDEX users_pkey .*\(id\)/);
  }
}
try {
  verifyResults();
  receipt.passed = true;
} finally {
  receipt.passed ??= false;
  fs.writeFileSync(
    "verification/POSTGRES.json",
    JSON.stringify(receipt, null, 2) + "\n",
  );
}
