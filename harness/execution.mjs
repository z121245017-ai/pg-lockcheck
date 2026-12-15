import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { intentCases } from "./intent-cases.mjs";
import { js, wasm } from "./runtime.mjs";

const rows = [],
  cli = [];
const cc = "CREATE INDEX CONCURRENTLY idx_u ON users(email);";
const index = "CREATE INDEX idx_u ON users(email);";
const timed = "SET lock_timeout='2s'; SET statement_timeout='30s';\n" + cc;
const fk =
  "ALTER TABLE users ADD CONSTRAINT fk_team FOREIGN KEY (team_id) REFERENCES teams(id);";
function check(name, sql, mode, expected, pg = 18) {
  const args = [sql, pg, 15, mode];
  const a = js.execution_check_json(...args);
  assert.equal(a, wasm.execution_check_json(...args), name);
  const result = JSON.parse(a);
  assert.equal(result.source_sql, sql);
  assert.equal(result.manual_steps.length, result.manual_steps_zh.length);
  assert.deepEqual(
    result.original,
    JSON.parse(js.analyze_runner_json(...args)),
  );
  assert.deepEqual(
    result.analysis,
    JSON.parse(wasm.analyze_runner_json(result.sql, pg, 15, mode)),
  );
  for (const [r, input] of [
    [result.original, sql],
    [result.analysis, result.sql],
  ]) {
    for (const unit of r.execution.units) {
      assert(
        unit.end_offset <= input.length && unit.end_offset > unit.start_offset,
      );
      for (const c of unit.commands) {
        assert.equal(
          input.slice(c.span.start_offset, c.span.end_offset),
          r.snapshots[c.index].raw,
        );
        assert(
          c.span.start_offset >= unit.start_offset &&
            c.span.end_offset <= unit.end_offset,
        );
      }
    }
  }
  if (result.can_apply)
    assert(
      result.complete &&
        result.changed &&
        result.analysis.critical_count === 0 &&
        !result.manual_steps.length &&
        !result.deferred_sql.length &&
        !result.atomicity_changed &&
        mode !== "unknown",
    );
  if (
    result.original.execution.review_required ||
    result.analysis.execution.review_required ||
    result.manual_steps.length
  ) {
    assert(!result.can_apply);
    assert.notEqual(result.status, "SAFE");
  }
  expected(result);
  rows.push({
    name,
    mode,
    pg,
    original: result.original.execution.compatibility,
    preview: result.analysis.execution.compatibility,
    can_apply: result.can_apply,
    status: result.status,
    decision: result.decision.code,
  });
}
const issue = (r, code) => r.execution.issues.some((i) => i.code === code);
for (const mode of [
  "unknown",
  "batch",
  "statement",
  "transaction",
  "migrate",
  "migrate-multi",
]) {
  const single = ["migrate-multi", "statement"].includes(mode);
  const batch = ["batch", "migrate"].includes(mode);
  check("already concurrent", cc, mode, (p) => {
    assert.equal(p.sql, cc);
    assert(!p.can_apply);
    assert.equal(
      p.original.execution.compatibility,
      mode === "transaction"
        ? "conflict"
        : mode === "unknown"
          ? "conditional"
          : "compatible",
    );
    assert.equal(p.original.lock_risk.critical, 0);
    assert.equal(p.original.warning_count, 1);
  });
  check("ordinary becomes concurrent", index, mode, (p) => {
    assert.equal(p.can_apply, single);
    assert.equal(p.original.execution.compatibility, "compatible");
    assert.equal(p.original.lock_risk.critical, 2);
    assert.equal(p.analysis.lock_risk.critical, 0);
    assert.equal(
      p.analysis.execution.units.length,
      batch ? 1 : mode === "unknown" ? 0 : 3,
    );
    if (batch) {
      assert.equal(p.decision.target, "preview");
      assert.equal(p.decision.span.start_line, 5);
      assert.equal(p.decision.code, "PG005");
    }
    for (const line of p.sql.split("\n").filter((l) => l.startsWith("--")))
      assert(!line.includes(";"));
  });
  check("guarded concurrent", timed, mode, (p) => {
    assert.equal(p.sql, timed);
    assert.equal(p.complete, single);
    assert.equal(
      p.analysis.execution.compatibility,
      single ? "compatible" : mode === "unknown" ? "conditional" : "conflict",
    );
  });
  check("FK splits and preserves validation", fk, mode, (p) => {
    assert(p.sql.includes("CREATE INDEX CONCURRENTLY"));
    assert(p.sql.includes("NOT VALID"));
    assert.equal(p.sql.match(/VALIDATE CONSTRAINT/g).length, 1);
    assert(p.atomicity_changed && !p.complete && !p.can_apply);
    assert.equal(issue(p.analysis, "PG012"), batch || mode === "transaction");
  });
}
for (const input of [
  "-- a;b\n" + cc,
  "/* /* a;b */ */ " + cc,
  cc.replace("idx_u", '"idx;u"'),
  cc.replace("(email)", "(email) WHERE email != 'a;b'"),
  cc.replace("(email)", "(email) WHERE email != $tag$a;b$tag$"),
  cc.replace("(email)", "(email) WHERE email != E'a\\';b'"),
]) {
  for (const mode of ["migrate", "migrate-multi", "statement", "unknown"])
    check("protected delimiter " + rows.length, input, mode, (p) => {
      assert.equal(p.sql, input);
      assert.equal(
        issue(p.original, "EX007"),
        ["migrate-multi", "unknown"].includes(mode),
      );
      assert.equal(p.original.statement_count, 1);
      if (mode === "migrate-multi") {
        assert.equal(p.original.execution.units.length, 2);
        assert.equal(p.decision.span.start_offset, input.indexOf(";"));
      }
      if (mode === "migrate" || mode === "statement")
        assert.equal(p.original.execution.compatibility, "compatible");
    });
}
const local = "SET LOCAL lock_timeout='1234ms'; ALTER TABLE t ADD x int;";
for (const mode of [
  "batch",
  "statement",
  "transaction",
  "migrate",
  "migrate-multi",
]) {
  const expires = ["statement", "migrate-multi"].includes(mode);
  check("local scope", local, mode, (p) => {
    assert.equal(
      p.original.snapshots[1].before.lock_timeout_ms,
      expires ? null : 1234,
    );
    assert.equal(p.original.final_catalog.lock_timeout_ms, null);
    assert.equal(issue(p.original, "EX004"), expires);
  });
  check("explicit scope", "BEGIN;" + local + " COMMIT;", mode, (p) => {
    assert.equal(p.original.snapshots[2].before.lock_timeout_ms, 1234);
    assert.equal(p.original.final_catalog.lock_timeout_ms, null);
    if (mode === "transaction")
      assert(!p.complete && issue(p.original, "EX002"));
  });
}
for (const sql of [
  "DROP INDEX CONCURRENTLY i;",
  "REINDEX INDEX CONCURRENTLY i;",
  "REINDEX (CONCURRENTLY TRUE) INDEX i;",
  "REINDEX SCHEMA public;",
  "VACUUM users;",
  "ALTER TABLE t DETACH PARTITION pt CONCURRENTLY;",
  "CREATE UNIQUE INDEX CONCURRENTLY ON users(email);",
]) {
  check("implicit " + sql, "SET lock_timeout='1s';" + sql, "batch", (p) =>
    assert(issue(p.original, "PG005")),
  );
  check("explicit " + sql, "BEGIN;" + sql + "COMMIT;", "statement", (p) =>
    assert(issue(p.original, "PG005") && !p.can_apply),
  );
}
for (const sql of [
  "SET statement_timeout='2s'; -- CONCURRENTLY\nCREATE INDEX i ON users(email);",
  'CREATE INDEX "concurrently" ON users(email);',
  "REINDEX (CONCURRENTLY FALSE) INDEX i;",
  "ALTER TABLE t ADD a text DEFAULT 'CONCURRENTLY';",
]) {
  check("not a concurrent command", sql, "transaction", (p) =>
    assert(!issue(p.original, "PG005")),
  );
}
check(
  "user guards survive",
  "-- before\nSET lock_timeout='500ms';\n" + index + " -- after",
  "statement",
  (p) => {
    assert(
      p.sql.includes(
        "-- before\nSET lock_timeout='500ms';\n" + cc + " -- after",
      ),
    );
    assert(!p.sql.includes("lock_timeout = '2s'"));
  },
);
for (const [sql, compatibility] of [
  ["REINDEX SYSTEM postgres;", "compatible"],
  ["REINDEX SYSTEM;", "compatible"],
  ["REINDEX SYSTEM CONCURRENTLY postgres;", "conflict"],
  ["REINDEX (CONCURRENTLY TRUE) SYSTEM postgres;", "conflict"],
]) {
  check("system scope " + sql, sql, "statement", (p) => {
    assert.equal(p.original.execution.compatibility, compatibility);
    assert.equal(p.decision.code, "EX009");
    assert(!p.can_apply && !p.changed && !p.complete);
  });
}
check("scope vs target name", "REINDEX TABLE system;", "statement", (p) => {
  assert(!issue(p.original, "EX009"));
  assert.equal(p.original.execution.compatibility, "compatible");
  assert.equal(p.sql, "REINDEX TABLE system;");
  assert(!p.can_apply && !p.complete && !p.changed);
  assert.match(p.manual_steps.join(" "), /exclusion/);
});
check(
  "database optional target",
  "SET lock_timeout='1s'; REINDEX DATABASE;",
  "batch",
  (p) => assert(issue(p.original, "PG005")),
);
check(
  "direct REINDEX option wins",
  "SET lock_timeout='1s'; REINDEX (CONCURRENTLY FALSE) INDEX CONCURRENTLY users_pkey;",
  "batch",
  (p) => assert(issue(p.original, "PG005")),
);
for (const sql of [
  "CREATE INDEX IF NOT EXISTS ON users(email);",
  "CREATE INDEX public.ix ON users(email);",
  "REINDEX TABLE;",
  "REINDEX INDEX x,y;",
]) {
  check("invalid index syntax " + sql, sql, "statement", (p) => {
    assert(!p.original.complete && !p.can_apply && !p.changed);
    assert(p.original.parse_diagnostics.length > 0);
  });
}
check(
  "quoted ON index",
  'CREATE INDEX IF NOT EXISTS "on" ON public.users(email);',
  "statement",
  (p) => {
    assert(
      p.original.complete &&
        p.sql.includes('IF NOT EXISTS "on" ON public.users(email)'),
    );
  },
);
for (const concurrent of [true, false]) {
  const sql =
    "CREATE TABLE partitioned(id bigint, email text) PARTITION BY RANGE(id); CREATE INDEX " +
    (concurrent ? "CONCURRENTLY " : "") +
    "ON partitioned(email);";
  check("known partitioned " + concurrent, sql, "statement", (p) => {
    assert.equal(
      p.original.execution.compatibility,
      concurrent ? "conflict" : "compatible",
    );
    assert.equal(p.decision.code, "EX010");
    assert(!p.complete && !p.changed && !p.can_apply);
  });
}
check(
  "conditional index is not proof",
  "CREATE INDEX IF NOT EXISTS users_pkey ON users(team_id);" + fk,
  "statement",
  (p) => {
    assert(p.original.diagnostics.some((d) => d.rule_id === "PG013"));
    assert(!p.can_apply);
  },
);
check(
  "index belongs to qualified table schema",
  "CREATE INDEX idx_team ON app.users(team_id); DROP INDEX app.idx_team; ALTER TABLE app.users ADD CONSTRAINT fk_team FOREIGN KEY(team_id) REFERENCES teams(id);",
  "statement",
  (p) => {
    assert(p.original.diagnostics.some((d) => d.rule_id === "PG013"));
  },
);
check("empty terminators", "; ;" + cc + " ; -- tail", "migrate", (p) =>
  assert.equal(p.original.execution.compatibility, "compatible"),
);
check(
  "deliberate NOT VALID",
  fk.replace(";", " NOT VALID;"),
  "statement",
  (p) => assert(!p.sql.includes("VALIDATE CONSTRAINT")),
);
check(
  "lock review vs conflict",
  fk.replace(";", " NOT VALID;") +
    " ALTER TABLE users VALIDATE CONSTRAINT fk_team;",
  "batch",
  (p) => {
    assert.equal(p.original.execution.compatibility, "compatible");
    assert(issue(p.original, "PG012") && !p.complete);
  },
);
check("single nontransactional SET LOCAL", local.split(";")[0], "batch", (p) =>
  assert(issue(p.original, "EX004")),
);
check("commit in batch", "BEGIN;COMMIT;" + cc, "batch", (p) =>
  assert(issue(p.original, "PG005")),
);
check(
  "actual commit in separate sends",
  "BEGIN;COMMIT;" + cc,
  "statement",
  (p) => assert(!issue(p.original, "PG005")),
);
check(
  "multiline concurrent location",
  "-- 😀\nSET lock_timeout='3s';\nCREATE INDEX\n CONCURRENTLY i ON t(a);",
  "batch",
  (p) => assert.equal(p.decision.span.start_line, 4),
);
check(
  "legacy PG",
  "ALTER TABLE t DETACH PARTITION pt CONCURRENTLY;",
  "statement",
  (p) => assert(!p.complete),
  13,
);
for (const sql of [
  "",
  "/* incomplete",
  "CREATE INDEX",
  "ALTER SYSTEM SET work_mem=123;",
  "DROP INDEX CONCURRENTLY i,j;",
  "DROP INDEX CONCURRENTLY i CASCADE;",
  "BEGIN;SET LOCAL lock_timeout='1s';" + index + "COMMIT;",
  "BEGIN; DROP TABLE t; ROLLBACK;",
])
  check("refuse " + sql, sql, "statement", (p) =>
    assert(!p.complete && !p.can_apply),
  );
assert.equal(
  JSON.parse(js.rewrite_migration_json(cc, 18)).status,
  "CONDITIONAL",
);
assert.equal(
  JSON.parse(js.analyze_migration_json(timed, 18, 15)).execution.compatibility,
  "conditional",
);
for (const sc of intentCases) {
  check("intent " + sc.id, sc.sql, sc.runner ?? "migrate-multi", (p) => {
    assert.equal(p.can_apply, !!sc.apply, sc.id);
    assert.equal(p.decision.code, sc.lead, sc.id);
    assert.equal(
      p.original.execution.compatibility === "conflict",
      !!sc.conflict,
      sc.id,
    );
    assert.deepEqual(
      p.analysis.final_catalog.unvalidated_constraints,
      p.original.final_catalog.unvalidated_constraints,
    );
    if (sc.apply) {
      const changed = sc.sql.replace(
        "CREATE INDEX by_email",
        "CREATE INDEX CONCURRENTLY by_email",
      );
      assert(p.sql.endsWith(changed));
      assert.equal(p.sql.match(/VALIDATE CONSTRAINT/g)?.length, 2);
      assert.match(p.decision.en, /explicit validation/);
    } else {
      assert.equal(p.sql, sc.sql);
      assert(!p.changed && !p.complete);
      assert.notEqual(p.status, "SAFE");
    }
  });
}
const root = fs.mkdtempSync(path.join(os.tmpdir(), "pgcheck-"));
try {
  const file = path.join(root, "input.sql");
  for (const engine of ["js", "wasm-gc"])
    for (const [sql, mode, rewrite, format, exit] of [
      [cc, null, true, "json", 1],
      [cc, "migrate", true, "json", 0],
      [cc, "transaction", false, "sarif", 1],
      [timed, "batch", false, "text", 1],
      [timed, "migrate-multi", false, "json", 0],
      [index, "migrate", true, "text", 1],
      [index, "statement", true, "text", 0],
      [index, "statement", true, "json", 0],
      [fk, "migrate-multi", true, "json", 1],
      [cc, "oops", false, "json", 2],
      [cc, "migrate", true, "sarif", 2],
      [timed, null, false, "json", 1],
      ...intentCases
        .filter((sc) => sc.id !== "pending-finalize" && sc.id !== "reuse-short")
        .map((sc) => [
          sc.sql,
          sc.runner ?? "migrate-multi",
          true,
          "text",
          sc.apply ? 0 : 1,
        ]),
    ]) {
      fs.writeFileSync(file, sql);
      const r = spawnSync(
        process.execPath,
        [
          "bin/pg-lockcheck.mjs",
          "check",
          file,
          "--pg",
          "18",
          "--format",
          format,
          "--engine",
          engine,
          ...(mode ? ["--runner", mode] : []),
          ...(rewrite ? ["--rewrite"] : []),
        ],
        { encoding: "utf8" },
      );
      assert.equal(r.status, exit, r.stderr);
      if (exit !== 2) {
        if (format === "json") {
          const expected = rewrite
            ? js.execution_check_json
            : js.analyze_runner_json;
          assert.deepEqual(
            JSON.parse(r.stdout),
            JSON.parse(expected(sql, 18, 15, mode || "unknown")),
          );
        }
        if (format === "text" && rewrite) {
          if (exit) {
            assert.equal(r.stdout, "");
            assert.match(r.stderr, /PREVIEW ONLY/);
          } else assert.match(r.stdout, /CREATE INDEX CONCURRENTLY/);
        }
        if (format === "text" && !rewrite) assert.match(r.stdout, /PG005/);
        if (format === "sarif")
          assert(
            JSON.parse(r.stdout).runs[0].results.some(
              (d) =>
                d.ruleId === "PG005" &&
                d.locations[0].physicalLocation.region.startLine === 1,
            ),
          );
      }
      cli.push({ mode, engine, format, rewrite, exit: r.status });
    }
} finally {
  fs.rmSync(root, { recursive: true });
}
fs.writeFileSync(
  "verification/EXECUTION.json",
  JSON.stringify(
    { cases: rows.length, passed: rows.length, rows, cli },
    null,
    2,
  ) + "\n",
);
console.log("Execution cases:", rows.length, "additional CLI:", cli.length);
