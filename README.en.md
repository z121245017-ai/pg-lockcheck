# pg-lockcheck

**See the cost before the commit.** A pure MoonBit PostgreSQL migration analyzer with a transactional virtual catalog, lock-queue visualization and reviewable expand–contract plans.

[中文](README.md) · [Measured verification](verification/REPORT.md) · [Observed bugs](docs/HARNESS_BUG_LOG.md) · [Sources and limits](docs/SOURCES_AND_LIMITS.md)

![Control Room Slate](verification/screenshots/1440-dark.png)

## Run without installing anything

Open `dist/pg-lockcheck-workbench-offline.html`. Both compiled runtimes, all UI assets, examples, measured benchmark receipts and licenses are embedded. No server, database, CDN or sign-in is needed. `web/dist/` contains the static-site artifact; no deployment has been performed.

Try the queue-cascade example, simulate a two-second timeout, apply its rewrite and recheck, then inspect the new-table transaction exemption and compare both runtimes' SHA-256 hashes.

```sh
node bin/pg-lockcheck.mjs check migration.sql --pg 17 --format text
node bin/pg-lockcheck.mjs check migration.sql --pg 18 --engine wasm-gc --format json
node bin/pg-lockcheck.mjs check migration.sql --format sarif
node bin/pg-lockcheck.mjs check migration.sql --rewrite --format json
```

Exit codes: 0 for no critical/unknown result, 1 for blocking findings or incomplete coverage/rewrites, 2 for usage/IO errors. Warnings alone do not fail CI. The CLI never executes SQL.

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

Packages: `src/lexer`, `parser`, `catalog`, `locks`, `rules`, `rewriter`, `api`, plus a small common JSON utility. Public functions are `analyze_migration_json(sql, pg_version, long_query_sec)`, `rewrite_migration_json(sql, pg_version)`, `lock_matrix_json()`, and the UI's `queue_projection_json(sql, pg, seconds, override_ms)`.

The catalog restores transactional settings, schema evidence and post-savepoint locks on rollback. It preserves all held lock modes because the modes are not totally ordered. New tables are exempt only when creation is proven within the current transaction; IF NOT EXISTS does not establish that proof. Existing referenced parent relations still matter.

## Twenty rules, explicit uncertainty

The rules cover missing lock/statement timeouts; nonconcurrent indexes; concurrent operations inside transactions; volatile defaults; required columns and non-null scans; type rewrites; immediate FK/CHECK validation; same-transaction validation; missing known leading-column FK indexes; UNIQUE without USING INDEX; destructive drops and renames; partition detach; heavy maintenance; DDL plus backfill; and multiple-table lock order.

`now()` is STABLE, not VOLATILE. PG12+ validated proofs may avoid the non-null scan, but a proof dropped in the same ALTER or a NOT ENFORCED constraint cannot. PG18 native named NOT NULL is modeled. Known scalar varchar widening is informational, still requiring its metadata lock; arrays are not treated as scalar widening.

| Comparison | pg-lockcheck | Squawk reference |
|---|---|---|
| Implementation | Pure MoonBit, JS + Wasm-GC | Established migration linter; see official docs |
| Scope | 20 rules and a documented DDL subset | Broader rule set; no replacement claim |
| Project focus | Catalog trace, rollback evidence, illustrative lock queue, rechecked rewrite plan | No unsupported feature-absence claims |
| Corpus | 40 labeled cases, both local backends | Squawk executable was not installed/run |
| Measurements | Local release artifact sizes and latency | No fabricated binary size, speedup or timing |

[Squawk rule reference](https://squawkhq.com/docs/rules). Corpus accuracy is against fixture labels, not measured agreement with Squawk or production safety. See `verification/PARITY.md` and `BENCHMARK.md`.

## Reproduce the evidence

Verified with macOS arm64, Node 24 and MoonBit 1.0 RC1. Development tools stay under `.tools/`.

```sh
bash scripts/install-moon.sh
source scripts/env.sh  # bash
npm ci
PLAYWRIGHT_BROWSERS_PATH="$PWD/.tools/browsers" npx playwright install chromium
npm run verify
```

Verification checks formatting and compilation with warnings denied, native snapshots on both targets, all labeled fixtures, CLI formats/exit codes, six preset rewrites, 1,000 deterministic mutated inputs, three-API byte parity, measured sizes and 10/100/500-line latency, offline browser interactions and production-dependency audit. Reports, screenshots, before/after failure evidence and SHA-256 receipts are included.

The final adversarial audit reproduced 13 failures before fixing them: quoted/custom functions, cast NULL, array widening, invalidated/non-enforced proofs, stale dependent indexes, swallowed inline constraints, malformed syntax and index-drop rewrite semantics. Random fuzzing found no panic or mismatch; that result is not advertised as a universal proof. Browser timing uses 100 batches of 20 calls and clearly labels per-call batch means to avoid zero values caused by timer precision.

CI requires only Node and the delivered core artifacts. For GitHub Actions/GitLab examples, see the Chinese README; the essential command is `node bin/pg-lockcheck.mjs check migrations/next.sql --pg 17 --format sarif`. No remote CI workflow was created.

## Honest delivery boundary

This is a runnable candidate, not a complete PostgreSQL grammar or a database execution oracle. Dynamic SQL, arbitrary expressions/extensions, full partition dependencies and complex CTE DML are outside the complete model. Existing catalog contents, row counts, data validity, dependency objects and application compatibility are unknown. Statements are modeled assuming success, not with a full aborted-transaction executor.

The queue is one illustrative conflicting-waiter scenario. A 2s lock timeout bounds disruption; it still permits 1.8s of waiting for a request arriving at t=1.2s. It is not “zero waiting.” Four presets have complete automatic rewrites. Volatile-default backfill and the heavy type/backfill example retain explicit manual gates; their preparatory SQL has zero critical findings, but their full plans remain REVIEW REQUIRED and cannot be applied as SAFE. The blanket six-of-six automatic SAFE requirement is therefore intentionally **not claimed met**.

No real PostgreSQL integration execution, Safari/Firefox validation, human usability review, human source sign-off or production recovery is claimed. Search did not establish a duplicate, but cannot prove global originality. The current official event source requires public continuous development; local history alone does not meet that public condition. A fixed official four-by-25 scoring rubric was not found in the reviewed source.

Codex assisted authoring, testing, source checks and actual screenshot inspection. A participant must still understand the code, review real schema/data and rollout intent, confirm licensing and event eligibility, and decide whether to publish and register. No paid external service or purchased asset was used; external procurement spend was `$0.00`. Platform inference billing was not measured.

Apache-2.0; upstream notices are in `THIRD_PARTY_NOTICES.md` and inside the offline artifact. **Not pushed to GitHub. Feishu registration not submitted. Event group not joined. Site/package not published.**
