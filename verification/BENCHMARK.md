# Measured benchmark

2026-12-15T18:38:39.360Z · v24.14.1 · darwin arm64 · Apple M5 Pro

Release builds. 15 warmups, 100 sequential in-process samples per row. Includes analysis and JSON serialization, excludes module startup, file IO and JSON parsing. These are local microbenchmarks, not database execution timings.

| Engine | Raw KB | Gzip KB |
|---|---:|---:|
| js | 491.69 | 73.50 |
| wasm-gc | 134.75 | 58.09 |

| Engine | DDL lines | P50 ms | P95 ms | P99 ms |
|---|---:|---:|---:|---:|
| js | 10 | 0.136 | 0.246 | 0.285 |
| wasm-gc | 10 | 0.206 | 0.248 | 0.254 |
| js | 100 | 1.232 | 1.853 | 2.062 |
| wasm-gc | 100 | 2.263 | 3.144 | 3.386 |
| js | 500 | 7.622 | 9.129 | 9.387 |
| wasm-gc | 500 | 12.700 | 13.633 | 14.106 |

Squawk was not run for this benchmark. No Squawk latency, binary size or relative speedup is claimed. See its public documentation for architecture; no numeric baseline is invented.
