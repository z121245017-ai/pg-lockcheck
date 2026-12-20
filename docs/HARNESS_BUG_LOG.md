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

## Final adversarial audit: 13 reproduced failures

`verification/AUDIT-BEFORE.log` records **211 total / 198 passing / 13 failing** before fixes. These were deliberately written semantic counterexamples, not random-fuzzer discoveries. The same tests pass after the corrections.

- Quoted function calls and schema-qualified custom `now()` were treated as constant/STABLE. Unknown call targets now remain conservative.
- `NULL::int` was confused with a non-null default. Fast metadata defaults and known non-null defaults are now separate predicates; the quoted string `'NULL'` is a negative control.
- `varchar(n)[]` was incorrectly classified as scalar varchar widening. Arrays keep their distinct type.
- A validated CHECK dropped in the same ALTER could incorrectly exempt SET NOT NULL. Such proof is now invalidated before deciding scan avoidance.
- NOT ENFORCED CHECK could incorrectly establish a proof. Enforcement is now tracked separately from validation.
- Dropping a column, or a UNIQUE constraint owning an attached index, left stale index-coverage evidence. Both dependencies are now invalidated.
- A reference clause swallowed a following inline NOT NULL. Column constraint boundaries now remain separate.
- Empty index column lists and mismatched bracket kinds were accepted. Both now emit parse diagnostics.
- DROP INDEX rewriting lost IF EXISTS and silently discarded CASCADE. IF EXISTS is preserved; CASCADE blocks automatic completion.

Related controls cover pg_catalog.now(), literal versus actual NULL, enforced checks, and ASCII-only identifier folding. Fuzzer corpus selection was also improved to exercise the original 40 labeled inputs available at that time, with mutation distribution recorded in FUZZER.json.

- Full verify exposed a Unicode-path harness failure: URL.pathname left Chinese directory names percent-encoded in PLAYWRIGHT_BROWSERS_PATH. Use fileURLToPath and import Playwright only after setting its isolated cache path; direct and npm-driven browser runs now use the same project-local browser.

## v0.2 · Runner-sensitive rewrites

The [archived CLI run](../verification/stages/legacy-baseline.json) marked both the concurrent-index and foreign-key rewrites SAFE. Actual PG 18.7 executions failed with 25001 in a single file send and 42601 near stop with the literal delimiter splitter. Both left a dirty migration version. The new execution regression suite keeps the standalone command intact and separately checks the FK plan, implicit locks and the literal-semicolon hazard. See [the isolated runs](../verification/POSTGRES.json) and [execution checks](../verification/EXECUTION.json).

A follow-up check caught the rewriter offering concurrent system catalog maintenance and accepting invalid index names. The PG 18.7 probes rejected concurrent system reindexing and concurrent indexing of a partitioned parent with 0A000. The latter already triggered a generic review in the analyzer. It now keeps the source and explains the partition-specific restriction. Unnamed conditional indexes and qualified index names failed with 42601. A conditional creation using the existing primary key name succeeded but left its original columns unchanged. The catalog now withholds coverage for that conditional definition.

## v0.2 local follow-up · preserving migration intent

The [isolated PostgreSQL comparisons](../verification/REPORT.md#操作意图和失败条件) use the original SQL and the current CLI output. Each run starts with its own database. A rejected preview is executed solely as an isolated test control.

- Reusing a dropped CHECK or foreign key name hid a later explicit validation. One successful run left an unvalidated constraint. Others masked 23514, 23503 and 42704. Every explicit validation is retained. The rewrite checks allowed insertions against the whole original string.
- Turning FINALIZE into a new detach changed the rows visible through the parent. With a real interrupted detach the previous rewrite failed to finish it. An attached DEFAULT partition could also cause a dirty partial migration. The analyzer preserves detach mode and checks evidence per parent, including transaction rollback.
- A partitioned REINDEX in a batch returned 25001. The original-side diagnostic now covers the table, explicit index and named primary key index.
- A concurrent REINDEX failed on an exclusion index and silently skipped it at table scope. A concurrent drop failed on a partitioned index. Failed unique and expression builds left invalid indexes. A malformed drop lost its trailing token. The three old positive expectations for drop, expression build and a table named system now require preserved SQL and a review gate. The scope check still distinguishes TABLE system from SYSTEM.
- The comparison button stays within golang-migrate profiles. The browser exercises both directions and verifies literal splitting inside a quoted identifier.


## Public-clone regressions

- The PostgreSQL harness attempted to read private development commits before starting its cluster. The default run now needs only the current build. A trusted, explicit local ref can add a comparison. Missing objects are reported without reducing current coverage.
- CREATE TABLE only checked table-level foreign keys, leaving an inline reference to an existing parent unreported. Both forms and ADD COLUMN now share the parent lock request. Named inline constraints exposed an early token split. Identity and stored generated columns consumed the rest of the column definition, losing trailing references. The parser now stops at the end of each generation clause. The PG18 observations include granted parent locks and the result of rolling back to a savepoint.
- After BEGIN and COMMIT in the same query, a trailing concurrent index failed with SQLSTATE 25001 in the default driver. With literal splitting the same file succeeded. The driver checks and [transaction corpus](../verification/PARITY.md) preserve both observations.
- Playwright Chromium headless shell denied clipboard writes where desktop Chrome allowed them. The offline browser test now sets both permission states explicitly. It checks the full selection for manual copy on denial and reads back the exact original SQL on success.
