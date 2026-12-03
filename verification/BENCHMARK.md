# Measured benchmark

2026-12-03T01:54:05.293Z · v24.14.1 · darwin arm64 · Apple M5 Pro

Release builds. 15 warmups, 100 sequential in-process samples per row. Includes analysis and JSON serialization, excludes module startup, file IO and JSON parsing. These are local microbenchmarks, not database execution timings.

| Engine | Raw KB | Gzip KB |
|---|---:|---:|
| js | 355.00 | 48.76 |
| wasm-gc | 91.85 | 40.39 |

| Engine | DDL lines | P50 ms | P95 ms | P99 ms |
|---|---:|---:|---:|---:|
| js | 10 | 0.110 | 0.238 | 0.279 |
| wasm-gc | 10 | 0.168 | 0.198 | 0.204 |
| js | 100 | 0.850 | 1.134 | 1.282 |
| wasm-gc | 100 | 1.716 | 2.318 | 2.717 |
| js | 500 | 5.995 | 6.343 | 6.703 |
| wasm-gc | 500 | 11.046 | 11.513 | 12.674 |

Squawk is not installed locally. No Squawk latency, binary size or relative speedup is claimed. See its public documentation for architecture; no numeric baseline is invented.
