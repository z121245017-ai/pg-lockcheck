import fs from "node:fs";
import zlib from "node:zlib";
import os from "node:os";
import { performance } from "node:perf_hooks";
import { js, wasm } from "../runtime.mjs";
const sizes = {};
for (const [engine, file] of [
  ["js", "dist/core/pg-lockcheck.mjs"],
  ["wasm-gc", "dist/core/pg-lockcheck.wasm"],
]) {
  const bytes = fs.readFileSync(file);
  sizes[engine] = {
    raw_bytes: bytes.length,
    gzip_bytes: zlib.gzipSync(bytes, { level: 9 }).length,
  };
}
export const benchmark = {
  date: new Date().toISOString(),
  node: process.version,
  platform: `${os.platform()} ${os.arch()}`,
  cpu: os.cpus()[0]?.model,
  units: "ms; sizes use decimal KB (1000 bytes)",
  samples: 100,
  warmup: 15,
  sizes,
  rows: [],
};
for (const lines of [10, 100, 500]) {
  const sql = Array.from(
    { length: lines },
    (_, i) => `ALTER TABLE table_${i % 7} ADD COLUMN col_${i} int DEFAULT 0;`,
  ).join("\n");
  for (const [name, core] of [
    ["js", js],
    ["wasm-gc", wasm],
  ]) {
    for (let i = 0; i < 15; i++) core.analyze_migration_json(sql, 17, 15);
    const times = [];
    for (let i = 0; i < 100; i++) {
      const t = performance.now();
      core.analyze_migration_json(sql, 17, 15);
      times.push(performance.now() - t);
    }
    times.sort((a, b) => a - b);
    const q = (p) => times[Math.ceil(p * times.length) - 1];
    benchmark.rows.push({
      engine: name,
      lines,
      p50_ms: q(0.5),
      p95_ms: q(0.95),
      p99_ms: q(0.99),
    });
  }
}
fs.writeFileSync(
  "verification/BENCHMARK.json",
  JSON.stringify(benchmark, null, 2) + "\n",
);
let md = `# Measured benchmark\n\n${benchmark.date} · ${benchmark.node} · ${benchmark.platform} · ${benchmark.cpu}\n\nRelease builds. 15 warmups, 100 sequential in-process samples per row. Includes analysis and JSON serialization, excludes module startup, file IO and JSON parsing. These are local microbenchmarks, not database execution timings.\n\n| Engine | Raw KB | Gzip KB |\n|---|---:|---:|\n`;
for (const [name, s] of Object.entries(sizes))
  md += `| ${name} | ${(s.raw_bytes / 1000).toFixed(2)} | ${(s.gzip_bytes / 1000).toFixed(2)} |\n`;
md +=
  "\n| Engine | DDL lines | P50 ms | P95 ms | P99 ms |\n|---|---:|---:|---:|---:|\n";
for (const r of benchmark.rows)
  md += `| ${r.engine} | ${r.lines} | ${r.p50_ms.toFixed(3)} | ${r.p95_ms.toFixed(3)} | ${r.p99_ms.toFixed(3)} |\n`;
md +=
  "\nSquawk was not run for this benchmark. No Squawk latency, binary size or relative speedup is claimed. See its public documentation for architecture; no numeric baseline is invented.\n";
fs.writeFileSync("verification/BENCHMARK.md", md);
console.log(md);
