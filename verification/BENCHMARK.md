# Measured benchmark

2026-12-02T19:10:01.488Z · v24.14.1 · darwin arm64 · Apple M5 Pro

Release builds. 15 warmups, 100 sequential in-process samples per row. Includes analysis and JSON serialization, excludes module startup, file IO and JSON parsing. These are local microbenchmarks, not database execution timings.

| Engine | Raw KB | Gzip KB |
|---|---:|---:|
| js | 355.00 | 48.76 |
| wasm-gc | 91.85 | 40.39 |

| Engine | DDL lines | P50 ms | P95 ms | P99 ms |
|---|---:|---:|---:|---:|
| js | 10 | 0.142 | 0.315 | 0.347 |
| wasm-gc | 10 | 0.192 | 0.306 | 0.343 |
| js | 100 | 1.079 | 1.821 | 2.107 |
| wasm-gc | 100 | 2.126 | 2.969 | 4.651 |
| js | 500 | 6.873 | 7.623 | 7.739 |
| wasm-gc | 500 | 11.828 | 12.779 | 13.018 |

Squawk is not installed locally. No Squawk latency, binary size or relative speedup is claimed. See its public documentation for architecture; no numeric baseline is invented.
