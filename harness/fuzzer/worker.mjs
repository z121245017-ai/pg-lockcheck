import { parentPort } from "node:worker_threads";
import assert from "node:assert/strict";
import { performance } from "node:perf_hooks";
import crypto from "node:crypto";
import fs from "node:fs";
import { js, wasm } from "../runtime.mjs";
const corpus = JSON.parse(
  fs.readFileSync(new URL("../squawk_parity/cases.json", import.meta.url)),
);
const hash = crypto.createHash("sha256");
let maxMs = 0,
  comparisons = 0;
const covered = new Set();
const mutationCounts = Array(10).fill(0);
for (let seed = 1; seed <= 1000; seed++) {
  let rng = seed ^ 0x9e3779b9;
  const random = () => {
    rng ^= rng << 13;
    rng ^= rng >>> 17;
    rng ^= rng << 5;
    return (rng >>> 0) / 4294967296;
  };
  for (let warm = 0; warm < 5; warm++) random();
  const caseIndex = (seed - 1) % corpus.length;
  covered.add(caseIndex);
  let sql = corpus[caseIndex].sql;
  const mutation = Math.floor(random() * 10);
  mutationCounts[mutation]++;
  switch (mutation) {
    case 0:
      sql = "/* outer /* inner ; */ end */\n" + sql;
      break;
    case 1:
      sql = "DO $body$ BEGIN; RAISE NOTICE 'x'; END; $body$;\n" + sql;
      break;
    case 2:
      sql = sql.replace(/\bt\b/g, '"OrderItems"').replace(/\ba\b/g, '"A.😀"');
      break;
    case 3:
      sql = sql.slice(0, Math.floor(random() * sql.length));
      break;
    case 4:
      sql = "BEGIN; SAVEPOINT a; " + sql + " ROLLBACK TO a; COMMIT;";
      break;
    case 5:
      sql = sql.replace(/ /g, " /* a /* b */ c */ ");
      break;
    case 6:
      sql = "SET LOCAL lock_timeout=0; " + sql + " /* unterminated";
      break;
    case 7:
      sql = "BEGIN;BEGIN;" + sql + "SAVEPOINT s;RELEASE s;COMMIT;";
      break;
    case 8:
      sql = sql.toLowerCase() + "\nSELECT E'\\';\\\\', $$;$$, $tag$😀;$tag$;";
      break;
    case 9:
      sql = sql + '\u0000\nALTER TABLE "x" ADD COLUMN y numeric(12,,2);';
      break;
  }
  if (seed % 17 === 0) sql += "\ud800";
  const pg = 11 + (seed % 8),
    start = performance.now();
  try {
    for (const [fn, args] of [
      ["analyze_migration_json", [sql, pg, seed % 31]],
      ["rewrite_migration_json", [sql, pg]],
      ["lock_matrix_json", []],
      [
        "execution_check_json",
        [
          sql,
          pg,
          seed % 31,
          [
            "unknown",
            "migrate",
            "migrate-multi",
            "statement",
            "batch",
            "transaction",
          ][seed % 6],
        ],
      ],
      ["analyze_runner_json", [sql, pg, seed % 31, "batch"]],
    ]) {
      const a = js[fn](...args),
        b = wasm[fn](...args);
      assert.equal(a, b, `seed ${seed} ${fn}`);
      JSON.parse(a);
      hash.update(a);
      comparisons++;
    }
    const elapsed = performance.now() - start;
    maxMs = Math.max(maxMs, elapsed);
    assert(elapsed < 2000, `seed ${seed} exceeded 2s`);
  } catch (error) {
    fs.writeFileSync(
      "verification/fuzzer-failure.json",
      JSON.stringify({ seed, pg, sql, error: error.stack }, null, 2),
    );
    throw error;
  }
}
parentPort.postMessage({
  seeds: 1000,
  byte_equal_inputs: 1000,
  api_comparisons: comparisons,
  panics: 0,
  timeouts: 0,
  max_seed_ms: maxMs,
  digest: hash.digest("hex"),
  corpus_cases_used: covered.size,
  mutation_counts: mutationCounts,
});
