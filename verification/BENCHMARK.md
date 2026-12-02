# Measured benchmark

2026-12-02T19:37:31.409Z · v24.14.1 · darwin arm64 · Apple M5 Pro

Release builds. 15 warmups, 100 sequential in-process samples per row. Includes analysis and JSON serialization, excludes module startup, file IO and JSON parsing. These are local microbenchmarks, not database execution timings.

| Engine | Raw KB | Gzip KB |
|---|---:|---:|
| js | 355.00 | 48.76 |
| wasm-gc | 91.85 | 40.39 |

| Engine | DDL lines | P50 ms | P95 ms | P99 ms |
|---|---:|---:|---:|---:|
| js | 10 | 0.112 | 0.252 | 0.321 |
| wasm-gc | 10 | 0.171 | 0.204 | 0.213 |
| js | 100 | 0.851 | 1.180 | 1.379 |
| wasm-gc | 100 | 1.842 | 2.273 | 2.408 |
| js | 500 | 5.759 | 6.614 | 6.990 |
| wasm-gc | 500 | 10.764 | 11.437 | 11.669 |

Squawk is not installed locally. No Squawk latency, binary size or relative speedup is claimed. See its public documentation for architecture; no numeric baseline is invented.
