# Measured benchmark

2026-12-20T16:57:48.570Z · v24.14.1 · darwin arm64 · Apple M5 Pro

Release builds. 15 warmups, 100 sequential in-process samples per row. Includes analysis and JSON serialization, excludes module startup, file IO and JSON parsing. These are local microbenchmarks, not database execution timings.

| Engine | Raw KB | Gzip KB |
|---|---:|---:|
| js | 494.58 | 73.76 |
| wasm-gc | 135.43 | 58.32 |

| Engine | DDL lines | P50 ms | P95 ms | P99 ms |
|---|---:|---:|---:|---:|
| js | 10 | 0.141 | 0.246 | 0.308 |
| wasm-gc | 10 | 0.205 | 0.243 | 0.261 |
| js | 100 | 1.207 | 1.696 | 2.204 |
| wasm-gc | 100 | 2.318 | 2.813 | 3.217 |
| js | 500 | 7.517 | 8.743 | 8.845 |
| wasm-gc | 500 | 12.220 | 13.192 | 14.264 |

These timings cover pg-lockcheck only. [Rule comparison](PARITY.md) records the separate Squawk CLI runs.
