import fs from "node:fs";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { js, wasm } from "./runtime.mjs";
const cases = JSON.parse(
  fs.readFileSync("harness/squawk_parity/cases.json", "utf8"),
);
let passed = 0;
const rows = [];
for (const c of cases) {
  let match = true;
  for (const core of [js, wasm]) {
    const a = JSON.parse(core.analyze_migration_json(c.sql, c.pg, 15));
    const got = a.diagnostics.some(
      (d) => d.rule_id === c.rule_id && d.severity !== "Info",
    );
    assert.equal(got, c.expect_risk, c.name);
    match &&= got === c.expect_risk;
  }
  passed += Number(match);
  rows.push({ name: c.name, passed: match });
}
const parity = {
  cases: cases.length,
  passed,
  accuracy_on_labeled_corpus: passed / cases.length,
  external_squawk_executed: false,
  scope:
    "Curated positive/negative rule expectations, not a benchmark of squawk agreement or real PostgreSQL safety.",
  rows,
};
fs.writeFileSync(
  "verification/PARITY.json",
  JSON.stringify(parity, null, 2) + "\n",
);
fs.writeFileSync(
  "verification/PARITY.md",
  `# Labeled migration corpus\n\n${passed}/${cases.length} expectations passed on both backends (${(100 * passed) / cases.length}%). This is accuracy against reviewed fixture labels, **not measured agreement with a squawk executable**. The original labels remain in [cases.json](../harness/squawk_parity/cases.json). Runner and rewrite checks are reported separately in [EXECUTION.json](EXECUTION.json).\n`,
);
fs.mkdirSync("verification/fixtures", { recursive: true });
fs.writeFileSync(
  "verification/fixtures/unsafe.sql",
  "ALTER TABLE t ADD a int;",
);
fs.writeFileSync(
  "verification/fixtures/safe.sql",
  "SET lock_timeout='2s';SET statement_timeout='30s';ALTER TABLE t ADD a int;",
);
fs.writeFileSync(
  "verification/fixtures/unknown.sql",
  "ALTER SYSTEM SET work_mem=123;",
);
const cli = [];
for (const engine of ["js", "wasm-gc"])
  for (const format of ["text", "json", "sarif"])
    for (const safe of [true, false]) {
      const r = spawnSync(
        process.execPath,
        [
          "bin/pg-lockcheck.mjs",
          "check",
          `verification/fixtures/${safe ? "safe" : "unsafe"}.sql`,
          "--runner",
          "statement",
          "--engine",
          engine,
          "--format",
          format,
        ],
        { encoding: "utf8" },
      );
      assert.equal(r.status, safe ? 0 : 1, r.stderr);
      if (format !== "text") JSON.parse(r.stdout);
      cli.push({ engine, runner: "statement", format, safe, exit: r.status });
    }
for (const engine of ["js", "wasm-gc"]) {
  const r = spawnSync(
    process.execPath,
    [
      "bin/pg-lockcheck.mjs",
      "check",
      "verification/fixtures/unsafe.sql",
      "--runner",
      "statement",
      "--engine",
      engine,
      "--format",
      "json",
      "--rewrite",
    ],
    { encoding: "utf8" },
  );
  assert.equal(r.status, 0, r.stderr);
  assert.equal(JSON.parse(r.stdout).critical_after, 0);
  cli.push({ engine, runner: "statement", rewrite: true, exit: r.status });
}
for (const [name, args, code] of [
  ["unknown", ["check", "verification/fixtures/unknown.sql"], 1],
  ["bad pg", ["check", "verification/fixtures/safe.sql", "--pg", "99"], 2],
  ["bad option", ["check", "verification/fixtures/safe.sql", "--oops"], 2],
  ["missing", ["check", "verification/fixtures/missing.sql"], 2],
]) {
  const r = spawnSync(process.execPath, ["bin/pg-lockcheck.mjs", ...args], {
    encoding: "utf8",
  });
  assert.equal(r.status, code, name);
  cli.push({ name, exit: r.status });
}
fs.writeFileSync(
  "verification/CLI.json",
  JSON.stringify({ passed: cli.length, checks: cli }, null, 2) + "\n",
);
console.log(
  `Corpus ${passed}/${cases.length}; CLI ${cli.length} checks passed`,
);
