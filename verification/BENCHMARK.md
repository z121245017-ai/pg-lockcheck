# Measured benchmark

2026-12-10T06:11:00.770Z · v24.14.1 · darwin arm64 · Apple M5 Pro

Release builds. 15 warmups, 100 sequential in-process samples per row. Includes analysis and JSON serialization, excludes module startup, file IO and JSON parsing. These are local microbenchmarks, not database execution timings.

| Engine | Raw KB | Gzip KB |
|---|---:|---:|
| js | 369.87 | 50.71 |
| wasm-gc | 95.88 | 42.04 |

| Engine | DDL lines | P50 ms | P95 ms | P99 ms |
|---|---:|---:|---:|---:|
| js | 10 | 0.125 | 0.259 | 0.336 |
| wasm-gc | 10 | 0.184 | 0.265 | 0.339 |
| js | 100 | 0.954 | 1.353 | 1.495 |
| wasm-gc | 100 | 2.036 | 2.544 | 2.848 |
| js | 500 | 6.510 | 7.195 | 7.679 |
| wasm-gc | 500 | 11.670 | 12.681 | 13.356 |

Squawk is not installed locally. No Squawk latency, binary size or relative speedup is claimed. See its public documentation for architecture; no numeric baseline is invented.
