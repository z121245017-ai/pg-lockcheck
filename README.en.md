# pg-lockcheck

**See the cost before the commit.** A pure MoonBit PostgreSQL migration analyzer with a transactional virtual catalog, lock-queue visualization and reviewable expand–contract plans.

[中文](README.md) · [Measured verification](verification/REPORT.md) · [Observed bugs](docs/HARNESS_BUG_LOG.md) · [Sources and limits](docs/SOURCES_AND_LIMITS.md)

![Execution check](verification/screenshots/1440-batch.png)

## Run without installing anything

Open `dist/pg-lockcheck-workbench-offline.html`. Both compiled runtimes, all UI assets, examples, measured benchmark receipts and licenses are embedded. No server, database, CDN or sign-in is needed. `web/dist/` contains the static-site artifact; use the [SHA-256 manifest](dist/SHA256SUMS) to identify the build.

Start with the user email index. Compare golang-migrate's default batch with its literal semicolon splitter. Select SQL-aware sends separately. Click a finding to jump to its exact location. Applying a rewrite only edits and rechecks the local SQL. The standalone concurrent index example shows why the original can be preferable. See [execution profiles and reproduction](docs/EXECUTION.md) and [the measured matrix](verification/REPORT.md).

```sh
node bin/pg-lockcheck.mjs check migration.sql --pg 17 --format text
node bin/pg-lockcheck.mjs check migration.sql --pg 18 --engine wasm-gc --format json
node bin/pg-lockcheck.mjs check migration.sql --format sarif
node bin/pg-lockcheck.mjs check migration.sql --runner migrate --rewrite --format json
```

Choose `--runner statement` (same connection, autocommit), `batch` (one simple query), `transaction` (an outer transaction), `migrate` (golang-migrate v4.19.0 defaults) or `migrate-multi` (literal semicolon splitting). Without a runner the default is `unknown`. Exit 0 allows warnings, 1 covers conflicts, conditional outcomes and review gates, and 2 covers usage and IO errors. Warnings alone do not fail CI. The CLI never executes SQL.

Before replacing the input, check `can_apply`. Automatic edits are limited to a timeout prefix and inserting `CONCURRENTLY` into eligible plain column index builds. Removing those additions must recover the full input, including every explicit validation. Incorrect data can still fail validation. Review partition detach, index drops and rebuilds, unique or expression indexes, and staged constraint changes manually. See the [paired success and failure cases](verification/REPORT.md#操作意图和失败条件).

## Architecture and language choices

```mermaid
flowchart LR
  SQL --> Lexer[MoonBit lexer]
  Lexer --> AST[Typed DDL AST]
  AST --> Catalog[Transactional Catalog]
  AST --> Locks[64-cell conflict matrix]
  Catalog --> Rules[PG001–PG020]
  Locks --> Rules
  Rules --> Plan[Expand / Validate / Contract]
  Rules --> API[Deterministic JSON API]
  Plan --> API
  API --> JS[JS ESM]
  API --> WASM[Wasm-GC]
  JS --> CLI[Node CLI]
  WASM --> CLI
  JS --> UI[Offline workbench]
  WASM --> UI
```

All parsing, state, rules, rewrites and JSON production live in `.mbt`. JavaScript handles IO, rendering, timing and hashing only. MoonBit ADTs model statements, actions, constraints, types and expressions; typed `suberror` handles parse failures. The RC foreign-library export mechanism exposes the same functions from both targets. JS offers simple loading and smaller compressed delivery; Wasm-GC validates an independent compiler backend using host string builtins. This project's measured workloads favor JS latency; no universal performance claim is made.

Packages include `src/lexer`, `parser`, `catalog`, `locks`, `rules`, `rewriter`, `api`, plus a small common JSON utility. The original exports are `analyze_migration_json(sql, pg_version, long_query_sec)`, `rewrite_migration_json(sql, pg_version)`, `lock_matrix_json()`, and the UI's `queue_projection_json(sql, pg, seconds, override_ms)`.

Call `execution_check_json(sql, pg, seconds, runner)` to get `original` and `analysis` (the preview). Each contains `lock_risk`, runner compatibility, transaction context and send units in `execution`. Use top-level `can_apply` before editing a file. In text mode, blocked previews go to stderr. Also available are `analyze_runner_json(sql, pg, seconds, runner)` and `queue_runner_json(sql, pg, seconds, override_ms, runner)`.

The catalog restores transactional settings, schema evidence and post-savepoint locks on rollback. It preserves all held lock modes because the modes are not totally ordered. New tables are exempt only when creation is proven within the current transaction; IF NOT EXISTS does not establish that proof. Existing referenced parent relations still matter.

## Twenty rules, explicit uncertainty

The rules cover missing lock/statement timeouts; nonconcurrent indexes; concurrent operations inside transactions; volatile defaults; required columns and non-null scans; type rewrites; immediate FK/CHECK validation; same-transaction validation; missing known leading-column FK indexes; UNIQUE without USING INDEX; destructive drops and renames; partition detach; heavy maintenance; DDL plus backfill; and multiple-table lock order.

`now()` is STABLE, not VOLATILE. PG12+ validated proofs may avoid the non-null scan, but a proof dropped in the same ALTER or a NOT ENFORCED constraint cannot. PG18 native named NOT NULL is modeled. Known scalar varchar widening is informational, still requiring its metadata lock; arrays are not treated as scalar widening.

| Comparison | pg-lockcheck | Squawk reference |
|---|---|---|
| Implementation | Pure MoonBit, JS + Wasm-GC | Established migration linter; see official docs |
| Scope | 20 rules and a documented DDL subset | Broader rule set; no replacement claim |
| Project focus | Catalog trace, rollback evidence, illustrative lock queue, rechecked rewrite plan | No unsupported feature-absence claims |
| Corpus | 42 labeled cases and 20 separate transaction checks on both backends | Squawk 2.75.0 CLI on every input |
| Measurements | Local release artifact sizes and latency | No fabricated binary size, speedup or timing |

[Squawk rule reference](https://squawkhq.com/docs/rules). [Rule-by-rule results and reproduction](verification/PARITY.md) distinguish label checks from comparable warnings. Set `SQUAWK_BIN` to rerun the external CLI. With it unset, verification labels any matching saved results as recorded. See also [local timings](verification/BENCHMARK.md).

## Reproduce the evidence

Verified with macOS arm64, Node 24 and MoonBit 1.0 RC2. Development tools stay under `.tools/`.

```sh
bash scripts/install-moon.sh
source scripts/env.sh  # bash
npm ci
PLAYWRIGHT_BROWSERS_PATH="$PWD/.tools/browsers" npx playwright install chromium
npm run verify
```

Verification checks formatting and compilation with warnings denied, native snapshots on both targets, all labeled fixtures, CLI formats/exit codes, nine presets and separate runner regressions, 1,000 deterministic mutated inputs, five-API byte parity, measured sizes and 10/100/500-line latency, offline browser interactions and production-dependency audit. Reports, screenshots, before/after failure evidence and SHA-256 receipts are included.

The earlier adversarial audit reproduced 13 failures before fixing them: quoted/custom functions, cast NULL, array widening, invalidated/non-enforced proofs, stale dependent indexes, swallowed inline constraints, malformed syntax and index-drop rewrite semantics. Random fuzzing found no panic or mismatch; that result is not advertised as a universal proof. Browser timing uses 100 batches of 20 calls and clearly labels per-call batch means to avoid zero values caused by timer precision.

Using the CLI in another project only requires Node and the delivered core artifacts. The [project verification workflow](.github/workflows/verify.yml) checks the shipped files first and then rebuilds them in a depth-one clone. For GitHub Actions/GitLab examples, see the Chinese README; the essential command is `node bin/pg-lockcheck.mjs check migrations/next.sql --pg 17 --format sarif`. Adapt the migration path to your CI job.

## Scope and limitations

This is a runnable candidate, not a complete PostgreSQL grammar or a database execution oracle. Dynamic SQL, arbitrary expressions/extensions, full partition dependencies and complex CTE DML are outside the complete model. Existing catalog contents, row counts, data validity, dependency objects and application compatibility are unknown. Statements are modeled assuming success, not with a full aborted-transaction executor.

The queue is one illustrative conflicting-waiter scenario. A 2s lock timeout bounds disruption; it still permits 1.8s of waiting for a request arriving at t=1.2s. It is not “zero waiting.” Plans that split a transaction or turn one constraint into multiple steps require explicit review. An already suitable concurrent command can be retained verbatim.

The integration suite used a private PG 18.7 cluster and both postgres driver profiles of golang-migrate v4.19.0. To rerun, set `MIGRATE` to the executable, put PG 18 pg_config first on PATH and run `npm run test:postgres` on the checked-out build or `PG_LOCKCHECK_POSTGRES=1 npm run verify` to rebuild and replay. Neither needs historical commits. Set `PG_LOCKCHECK_BASELINE_REF` only for a trusted local build. Earlier builds with only a rewrite API are replayed without runner predictions. Missing commits or artifacts are reported separately and leave all current checks enabled. Set `PG_LOCKCHECK_CHROMIUM` to a local Chrome executable to use it in place of Playwright’s bundled Chromium. See [the database receipt](verification/POSTGRES.json). Other server versions, live workloads, Safari, Firefox and real mobile hardware remain unverified.

Independent review is still needed after automated tests and screenshot checks. Review migration plans against the actual schema, data constraints and application rollout before execution.

Verification logs replace repository/home paths with `<repo>` / `~`. Public-file checks use generic user-directory/private-key patterns and dynamic environment paths. Optionally set `PG_LOCKCHECK_EXTRA_DENYLIST_FILE` to an external UTF-8 file (one term per line, `#` comments); its contents are never copied into reports or artifacts.

Apache-2.0; upstream notices are in `THIRD_PARTY_NOTICES.md` and inside the offline artifact.

### Before sharing Git history

The working-tree file check includes synthetic regression controls. Actual commit identities remain unverified until checked separately. Run the following read-only command from the actual candidate repository for **each** target branch. Use the full published base and candidate commit IDs. Use an absolute script path when checking a separate static-site repository.

```sh
PG_LOCKCHECK_PUBLIC_IDENTITIES_FILE="$POLICY" node harness/public-commits.mjs --range "$BASE..$TIP"
```

Use an external UTF-8 JSON list of approved pairs such as `[{"name":"Example Maintainer","email":"demo@example.invalid"}]`. The checker reads both raw identities on every introduced commit, including merged history. It applies the external denylist and rejects local machine mail. Exit 0 means passed, 1 means blocked and 2 means unverified. Missing policies, shallow or ambiguous history and empty ranges cannot pass. Use `--initial "$TIP"` only if sharing all history reachable from that tip for the first time. Review file history, messages and signatures separately. Run `node --test harness/public-commits.test.mjs` to reproduce the synthetic controls.
