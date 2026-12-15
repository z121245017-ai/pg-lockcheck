# Measured benchmark

2026-12-15T18:00:49.810Z · v24.14.1 · darwin arm64 · Apple M5 Pro

Release builds. 15 warmups, 100 sequential in-process samples per row. Includes analysis and JSON serialization, excludes module startup, file IO and JSON parsing. These are local microbenchmarks, not database execution timings.

| Engine | Raw KB | Gzip KB |
|---|---:|---:|
| js | 451.34 | 66.69 |
| wasm-gc | 122.35 | 53.48 |

| Engine | DDL lines | P50 ms | P95 ms | P99 ms |
|---|---:|---:|---:|---:|
| js | 10 | 0.149 | 0.288 | 0.372 |
| wasm-gc | 10 | 0.210 | 0.253 | 0.268 |
| js | 100 | 1.189 | 1.391 | 1.433 |
| wasm-gc | 100 | 2.192 | 2.507 | 2.822 |
| js | 500 | 7.446 | 9.141 | 9.603 |
| wasm-gc | 500 | 13.784 | 18.469 | 20.862 |

Squawk was not run for this benchmark. No Squawk latency, binary size or relative speedup is claimed. See its public documentation for architecture; no numeric baseline is invented.
