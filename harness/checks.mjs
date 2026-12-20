import fs from "node:fs";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import "./squawk_parity/run.mjs";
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
console.log("CLI", cli.length, "checks passed");
