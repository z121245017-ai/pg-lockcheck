# Real development findings

Only observed failures or inspected defects are listed; random fuzzing is not claimed to have found a defect when it did not.

| Finding | How observed | Fix | Regression |
|---|---|---|---|
| PG18 named NOT NULL lost its column proof | Reviewing the initial parser against PostgreSQL 18 CREATE TABLE showed it expected parentheses, while the grammar uses `NOT NULL column_name` | Parse the native column name and retain it in the constraint proof | `PG18 native not null proof retains column`, `rewrite not null PG18` |
| RC API uses foreign-library exports | Real compiler rejected `#export_name` outside `foreign_library`; legacy link export lists emitted deprecation warnings | `pkgtype(kind: "foreign_library")` plus `#export_name`; real JS/Wasm invocation | `API output deterministic`, full backend harness |
| Duration overflow could not be delegated to host conversion | Boundary design and regression verified oversized durations return unknown without integer wraparound | Bounded MoonBit decimal parse and pre-multiplication overflow check | `duration '999999999999999s'` |

First 1,000-seed run: 0 panics and 0 byte mismatches, not 1,000 proofs of PostgreSQL semantic correctness. Compiler-edit syntax mistakes were fixed before commits and are not advertised as production bugs.

- Visual audit found the 1280×800 matrix crossing the panel/footer boundary. Reduced the short-desktop timeline and row heights; added a measured bounding-rectangle assertion.
- Mobile SVG initially scaled desktop text to unreadable size. Added a true mobile viewBox, and kept labels at readable local coordinates. Re-screenshotted at 390×844.
- Individual browser samples rounded to 0 ms under timer precision restrictions. The panel now explicitly reports 100 batches × 20 calls, with per-call batch means; Node microbenchmarks remain individual calls.
