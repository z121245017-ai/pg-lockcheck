import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { pathToFileURL } from "node:url";
import { intentCases } from "./intent-cases.mjs";
import { js, wasm } from "./runtime.mjs";

const fixture = `CREATE TABLE teams(id int PRIMARY KEY);
INSERT INTO teams VALUES (1);
CREATE TABLE archived(id int PRIMARY KEY);
CREATE TABLE users(id int PRIMARY KEY, email text, team_id int);
INSERT INTO users VALUES(1,'abcd',1);
CREATE TABLE orders(id int) PARTITION BY RANGE(id);
CREATE TABLE p PARTITION OF orders FOR VALUES FROM(1) TO(100);
INSERT INTO orders VALUES(1);
CREATE TABLE other_orders(id int);`;

// An idle transaction holds a read lock across phase one. Time out only
// our own DETACH, then verify the pending flag before exercising FINALIZE.
async function interruptDetach(ctx, db) {
  const { bin, root, port, user, env, pg, query, verify } = ctx;
  verify(db);
  const flags = [
    "-XqAt",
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
  ];
  const reader = spawn(path.join(bin, "psql"), flags, { env, timeout: 12000 });
  const exited = once(reader, "close");
  try {
    reader.stdin.write(
      "BEGIN; LOCK TABLE orders IN ACCESS SHARE MODE; SELECT 'ready';\n",
    );
    const ready = await once(reader.stdout, "data", {
      signal: AbortSignal.timeout(5000),
    });
    assert.equal(ready[0].toString().trim(), "ready");
    const r = pg(
      "psql",
      [
        ...flags,
        "-v",
        "VERBOSITY=verbose",
        "-c",
        "SET statement_timeout='800ms'",
        "-c",
        "ALTER TABLE orders DETACH PARTITION p CONCURRENTLY",
      ],
      false,
    );
    assert.equal(r.status, 1, r.stderr);
    assert.match(r.stderr, /57014:.*statement timeout/);
    assert.equal(
      query(
        db,
        "SELECT inhdetachpending FROM pg_inherits WHERE inhparent='orders'::regclass AND inhrelid='p'::regclass",
      ),
      "t",
    );
    return { interruption: r.stderr.trim(), pending_before: true };
  } finally {
    reader.stdin.end("ROLLBACK;\n");
    assert.equal((await exited)[0], 0);
  }
}

const catalogSQL = `SELECT json_build_object(
  'constraints', (SELECT coalesce(json_agg(json_build_object(
   'name',conname,'validated',convalidated,'definition',pg_get_constraintdef(oid)
   ) ORDER BY conname),'[]') FROM pg_constraint WHERE conrelid='users'::regclass AND contype IN ('c','f')),
  'indexes', (SELECT coalesce(json_agg(json_build_object(
   'name',relname,'valid',indisvalid,'ready',indisready,'definition',pg_get_indexdef(indexrelid)
   ) ORDER BY relname),'[]') FROM pg_index JOIN pg_class ON oid=indexrelid
   WHERE indrelid IN ('users'::regclass,'orders'::regclass) AND NOT indisprimary),
  'items_exists', to_regclass('items') IS NOT NULL,
  'p_attached', EXISTS(SELECT FROM pg_inherits WHERE inhparent='orders'::regclass AND inhrelid='p'::regclass),
  'pending', EXISTS(SELECT FROM pg_inherits WHERE inhparent='orders'::regclass AND inhdetachpending),
  'default_attached', EXISTS(SELECT FROM pg_inherits WHERE inhparent='orders'::regclass AND inhrelid='other_orders'::regclass),
  'parent_rows',(SELECT count(*) FROM orders),'child_rows',(SELECT count(*) FROM p),
  'users',(SELECT json_agg(row_to_json(u) ORDER BY id) FROM users u)
)`;
const nodeId =
  "SELECT relfilenode FROM pg_class WHERE oid=to_regclass('overlap')";
const comparable = ({ exit, dirty, version, sqlstates, catalog }) => ({
  exit,
  dirty,
  version,
  sqlstates,
  catalog,
});

export async function compareIntent(ctx) {
  const { root, run, sha, materialize, verify, query, migrateSql } = ctx;
  const revision = "41cdd1173c249ff57714e6722bc99254480cf7c7";
  const dir = materialize(revision, "prior");
  const lib = path.join(dir, "dist/core/pg-lockcheck.mjs");
  const prior = await import(pathToFileURL(lib));
  const trial = {
    revision,
    prior_js: sha(fs.readFileSync(lib)),
    candidate_js: sha(fs.readFileSync("dist/core/pg-lockcheck.mjs")),
    fixture,
    cases: [],
  };
  let n = 0;
  for (const sc of intentCases) {
    const runner = sc.runner ?? "migrate-multi";
    const args = [sc.sql, 18, 15, runner];
    const old = JSON.parse(prior.execution_check_json(...args));
    const current = js.execution_check_json(...args);
    assert.equal(current, wasm.execution_check_json(...args), sc.id);
    const plan = JSON.parse(current);
    const input = path.join(root, "input.sql");
    fs.writeFileSync(input, sc.sql);
    function cli(cwd, expected) {
      const cmd = path.join(cwd, "bin/pg-lockcheck.mjs");
      const r = run(
        process.execPath,
        [
          cmd,
          "check",
          input,
          "--pg",
          "18",
          "--runner",
          runner,
          "--rewrite",
          "--format",
          "json",
        ],
        false,
      );
      assert.deepEqual(JSON.parse(r.stdout), expected);
      return {
        cli_exit: r.status,
        can_apply: expected.can_apply,
        status: expected.status,
        diagnostic: expected.decision.code,
        original: expected.original.execution.compatibility,
        sql: expected.sql,
      };
    }
    const row = {
      id: sc.id,
      runner,
      source: sc.sql,
      setup: sc.setup,
      prior: cli(dir, old),
      candidate: cli(process.cwd(), plan),
      runs: {},
    };
    assert.equal(row.candidate.cli_exit, sc.apply ? 0 : 1, sc.id);
    assert.equal(plan.can_apply, !!sc.apply, sc.id);
    assert.equal(plan.decision.code, sc.lead, sc.id);
    if (sc.conflict)
      assert.equal(plan.original.execution.compatibility, "conflict", sc.id);
    if (!sc.apply) assert.equal(plan.sql, sc.sql, sc.id);
    for (const [side, sql] of [
      ["source", sc.sql],
      ["prior", old.sql],
      ["candidate", plan.sql],
    ]) {
      const db = "intent" + ++n;
      verify("postgres");
      query("postgres", "CREATE DATABASE " + db);
      verify(db);
      query(db, fixture);
      if (sc.setup) query(db, sc.setup);
      const recovery = sc.pending ? await interruptDetach(ctx, db) : undefined;
      if (recovery) {
        // Check the parent and child locks, then roll back and prove the
        // real runner still receives the same interrupted partition.
        const locks =
          "SELECT relation::regclass,mode FROM pg_locks WHERE pid=pg_backend_pid() AND relation IN ('orders'::regclass,'p'::regclass) AND granted ORDER BY relation::regclass::text,mode";
        recovery.observation = [
          "BEGIN",
          sc.sql,
          locks,
          "ROLLBACK",
          "SELECT inhdetachpending FROM pg_inherits WHERE inhparent='orders'::regclass AND inhrelid='p'::regclass",
        ];
        recovery.observed = query(db, ...recovery.observation).split("\n");
        assert.deepEqual(recovery.observed, [
          "orders|ShareUpdateExclusiveLock",
          "p|AccessExclusiveLock",
          "t",
        ]);
      }
      const before = query(db, nodeId);
      const result = migrateSql(db, sql, runner === "migrate-multi");
      const catalog = JSON.parse(query(db, catalogSQL));
      if (before) catalog.exclusion_rebuilt = before !== query(db, nodeId);
      row.runs[side] = { ...result, catalog, recovery };
    }
    const { source, prior: previous, candidate } = row.runs;
    assert.equal(source.exit, sc.error ? 1 : 0, sc.id);
    assert.equal(source.dirty, !!sc.error, sc.id);
    assert.deepEqual(source.sqlstates, sc.error ? [sc.error] : [], sc.id);
    assert.deepEqual(comparable(candidate), comparable(source), sc.id);
    if (sc.id === "reuse") {
      assert.equal(source.catalog.constraints[0].validated, true);
      assert.equal(previous.catalog.constraints[0].validated, false);
      assert.match(source.catalog.constraints[0].definition, /length/);
      assert.equal(source.catalog.indexes[0].valid, true);
    }
    if (["reuse-short", "missing-check", "reuse-fk"].includes(sc.id)) {
      assert.equal(previous.exit, 0);
      assert.equal(previous.catalog.indexes.length, 1);
      assert.equal(source.catalog.indexes.length, 0);
    }
    if (sc.id === "finalize" || sc.id === "pending-finalize") {
      assert.equal(source.catalog.p_attached, !sc.pending);
      assert.equal(source.catalog.parent_rows, sc.pending ? 0 : 1);
      assert.equal(source.catalog.child_rows, 1);
      assert(!source.catalog.pending);
    }
    if (sc.id === "default") {
      assert(source.catalog.default_attached && !source.catalog.p_attached);
      assert(
        previous.dirty &&
          previous.catalog.default_attached &&
          previous.catalog.p_attached,
      );
    }
    if (sc.id.startsWith("exclusion-"))
      assert(
        source.catalog.exclusion_rebuilt && !previous.catalog.exclusion_rebuilt,
      );
    if (["duplicate-key", "expression-error"].includes(sc.id)) {
      assert.equal(source.catalog.indexes.length, 0);
      assert.equal(previous.catalog.indexes[0].valid, false);
    }
    row.prior_matches =
      JSON.stringify(comparable(previous)) ===
      JSON.stringify(comparable(source));
    row.candidate_matches =
      JSON.stringify(comparable(candidate)) ===
      JSON.stringify(comparable(source));
    assert(row.candidate_matches);
    if (sc.id.startsWith("partitioned-")) {
      assert.equal(row.prior.original, "compatible");
      assert.equal(candidate.catalog.items_exists, false);
    }
    trial.cases.push(row);
    console.log(
      "Intent",
      sc.id,
      row.candidate.status,
      source.sqlstates,
      previous.sqlstates,
      candidate.sqlstates,
      "matched",
    );
  }
  trial.migrations = n;
  return trial;
}
