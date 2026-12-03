# Measured benchmark

2026-12-03T12:26:55.165Z · v24.14.1 · darwin arm64 · Apple M5 Pro

Release builds. 15 warmups, 100 sequential in-process samples per row. Includes analysis and JSON serialization, excludes module startup, file IO and JSON parsing. These are local microbenchmarks, not database execution timings.

| Engine | Raw KB | Gzip KB |
|---|---:|---:|
| js | 357.88 | 49.19 |
| wasm-gc | 92.79 | 40.70 |

| Engine | DDL lines | P50 ms | P95 ms | P99 ms |
|---|---:|---:|---:|---:|
| js | 10 | 0.282 | 0.931 | 1.846 |
| wasm-gc | 10 | 0.398 | 0.649 | 0.901 |
| js | 100 | 2.388 | 3.906 | 4.726 |
| wasm-gc | 100 | 4.665 | 6.137 | 6.971 |
| js | 500 | 13.788 | 15.852 | 16.316 |
| wasm-gc | 500 | 24.520 | 31.439 | 35.250 |

Squawk is not installed locally. No Squawk latency, binary size or relative speedup is claimed. See its public documentation for architecture; no numeric baseline is invented.
