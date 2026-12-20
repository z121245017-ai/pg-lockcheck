///|
test "rewrite ordinary index" {
  let p = @rewriter.rewrite("CREATE INDEX ix ON t(a);", 17)
  let a = @rules.analyze(p.sql, 17, 15)
  inspect(a.critical_count, content="0")
  inspect(a.complete, content="true")
  inspect(p.complete, content="true")
}

///|
test "rewrite drop index" {
  let p = @rewriter.rewrite("DROP INDEX ix;", 17)
  let a = @rules.analyze(p.sql, 17, 15)
  inspect(a.critical_count > 0, content="true")
  inspect(a.complete, content="true")
  inspect(p.complete, content="false")
  inspect(p.sql == p.original, content="true")
  inspect(p.manual_steps.length() > 0, content="true")
  inspect(
    p.report(17, 15, "statement").contains("\"can_apply\":false"),
    content="true",
  )
}

///|
test "rewrite concurrent in tx" {
  let p = @rewriter.rewrite(
    "BEGIN;CREATE INDEX CONCURRENTLY ix ON t(a);COMMIT;", 17,
  )
  let a = @rules.analyze(p.sql, 17, 15)
  inspect(a.critical_count, content="0")
  inspect(a.complete, content="true")
  inspect(p.atomicity_changed, content="true")
  inspect(p.manual_steps.length() > 0, content="true")
  inspect(p.complete, content="false")
}

///|
test "rewrite check split" {
  let p = @rewriter.rewrite(
    "BEGIN;ALTER TABLE t ADD CONSTRAINT ck CHECK(a>0) NOT VALID;ALTER TABLE t VALIDATE CONSTRAINT ck;COMMIT;",
    17,
  )
  let a = @rules.analyze(p.sql, 17, 15)
  inspect(a.critical_count, content="0")
  inspect(a.complete, content="true")
  inspect(p.atomicity_changed, content="true")
  inspect(p.manual_steps.length() > 0, content="true")
  inspect(p.complete, content="false")
}

///|
test "rewrite fk indexed" {
  let p = @rewriter.rewrite(
    "ALTER TABLE t ADD CONSTRAINT fk FOREIGN KEY(a) REFERENCES p(id);", 17,
  )
  let a = @rules.analyze(p.sql, 17, 15)
  inspect(a.critical_count, content="0")
  inspect(a.complete, content="true")
  inspect(p.atomicity_changed, content="true")
  inspect(p.manual_steps.length() > 0, content="true")
  inspect(p.complete, content="false")
}

///|
test "rewrite unique attach" {
  let p = @rewriter.rewrite("ALTER TABLE t ADD CONSTRAINT uq UNIQUE(a);", 17)
  let a = @rules.analyze(p.sql, 17, 15)
  inspect(a.critical_count, content="0")
  inspect(a.complete, content="true")
  inspect(p.atomicity_changed, content="true")
  inspect(p.manual_steps.length() > 0, content="true")
  inspect(p.complete, content="false")
}

///|
test "rewrite not null PG12" {
  let p = @rewriter.rewrite("ALTER TABLE t ALTER a SET NOT NULL;", 12)
  let a = @rules.analyze(p.sql, 12, 15)
  inspect(a.critical_count, content="0")
  inspect(a.complete, content="true")
  inspect(p.atomicity_changed, content="true")
  inspect(p.manual_steps.length() > 0, content="true")
  inspect(p.complete, content="false")
}

///|
test "rewrite not null PG17" {
  let p = @rewriter.rewrite("ALTER TABLE t ALTER a SET NOT NULL;", 17)
  let a = @rules.analyze(p.sql, 17, 15)
  inspect(a.critical_count, content="0")
  inspect(a.complete, content="true")
  inspect(p.atomicity_changed, content="true")
  inspect(p.manual_steps.length() > 0, content="true")
  inspect(p.complete, content="false")
}

///|
test "rewrite not null PG18" {
  let p = @rewriter.rewrite("ALTER TABLE t ALTER a SET NOT NULL;", 18)
  let a = @rules.analyze(p.sql, 18, 15)
  inspect(a.critical_count, content="0")
  inspect(a.complete, content="true")
  inspect(p.atomicity_changed, content="true")
  inspect(p.manual_steps.length() > 0, content="true")
  inspect(p.complete, content="false")
}

///|
test "rewrite simple add" {
  let p = @rewriter.rewrite("ALTER TABLE t ADD a int;", 17)
  let a = @rules.analyze(p.sql, 17, 15)
  inspect(a.critical_count, content="0")
  inspect(a.complete, content="true")
  inspect(p.complete, content="true")
}

///|
test "rewrite constant default" {
  let p = @rewriter.rewrite("ALTER TABLE t ADD a int NOT NULL DEFAULT 0;", 17)
  let a = @rules.analyze(p.sql, 17, 15)
  inspect(a.critical_count, content="0")
  inspect(a.complete, content="true")
  inspect(p.complete, content="true")
}

///|
test "rewrite quoted index expression" {
  let p = @rewriter.rewrite(
    "CREATE INDEX \"My Index\" ON \"OrderItems\" (lower(\"Title\")) WHERE \"Title\" != 'x';",
    17,
  )
  let a = @rules.analyze(p.sql, 17, 15)
  inspect(a.critical_count > 0, content="true")
  inspect(a.complete, content="true")
  inspect(p.complete, content="false")
  inspect(p.sql == p.original, content="true")
  inspect(p.manual_steps.length() > 0, content="true")
  inspect(
    p.report(17, 15, "statement").contains("\"can_apply\":false"),
    content="true",
  )
}

///|
test "rewrite multi clause" {
  let p = @rewriter.rewrite(
    "ALTER TABLE t ADD a int, ALTER b SET NOT NULL;", 17,
  )
  let a = @rules.analyze(p.sql, 17, 15)
  inspect(a.critical_count, content="0")
  inspect(a.complete, content="true")
  inspect(p.atomicity_changed, content="true")
  inspect(p.manual_steps.length() > 0, content="true")
  inspect(p.complete, content="false")
}

///|
test "rewrite new table" {
  let p = @rewriter.rewrite(
    "BEGIN;CREATE TABLE t(id int);ALTER TABLE t ADD a int NOT NULL;CREATE INDEX ix ON t(id);COMMIT;",
    17,
  )
  let a = @rules.analyze(p.sql, 17, 15)
  inspect(a.critical_count, content="0")
  inspect(a.complete, content="true")
  inspect(p.complete, content="true")
}

///|
test "manual gate volatile default" {
  let p = @rewriter.rewrite(
    "ALTER TABLE t ADD a float DEFAULT random() NOT NULL;", 17,
  )
  inspect(p.complete, content="false")
  inspect(p.manual_steps.length() > 0, content="true")
}

///|
test "manual gate type conversion" {
  let p = @rewriter.rewrite("ALTER TABLE t ALTER a TYPE bigint;", 17)
  inspect(p.complete, content="false")
  inspect(p.manual_steps.length() > 0, content="true")
}

///|
test "manual gate destructive drop" {
  let p = @rewriter.rewrite("DROP TABLE t;", 17)
  inspect(p.complete, content="false")
  inspect(p.manual_steps.length() > 0, content="true")
}

///|
test "manual gate rename" {
  let p = @rewriter.rewrite("ALTER TABLE t RENAME a TO b;", 17)
  inspect(p.complete, content="false")
  inspect(p.manual_steps.length() > 0, content="true")
}

///|
test "manual gate backfill" {
  let p = @rewriter.rewrite(
    "BEGIN;ALTER TABLE t ADD a int;UPDATE t SET a=1;COMMIT;", 17,
  )
  inspect(p.complete, content="false")
  inspect(p.manual_steps.length() > 0, content="true")
}

///|
test "manual gate rollback intent" {
  let p = @rewriter.rewrite("BEGIN;DROP TABLE t;ROLLBACK;", 17)
  inspect(p.complete, content="false")
  inspect(p.manual_steps.length() > 0, content="true")
}

///|
test "audit DROP INDEX preserves IF EXISTS" {
  inspect(
    @rewriter.rewrite("DROP INDEX IF EXISTS ix;", 17).sql.contains("IF EXISTS"),
    content="true",
  )
}

///|
test "audit CASCADE index drop cannot be made concurrent" {
  inspect(
    @rewriter.rewrite("DROP INDEX ix CASCADE;", 17).complete,
    content="false",
  )
}

///|
test "audit BIGSERIAL column requires manual review gate and emits zero critical sql" {
  let p = @rewriter.rewrite(
    "SET lock_timeout = '2s'; SET statement_timeout = '30s'; ALTER TABLE accounts ADD COLUMN shard_id bigserial;",
    17,
  )
  let a = @rules.analyze(p.sql, 17, 15)
  inspect(p.complete, content="false")
  inspect(p.manual_steps.length() > 0, content="true")
  inspect(p.deferred_sql.length() > 0, content="true")
  inspect(a.critical_count, content="0")
}

///|
test "rewrite CHECK NOT VALID preserves >= operator and does not duplicate VALIDATE" {
  let sql = "BEGIN;\nSET LOCAL lock_timeout = '2s';\nALTER TABLE public.orders\n  ADD CONSTRAINT orders_total_check\n  CHECK (total >= 0) NOT VALID;\nALTER TABLE public.orders\n  VALIDATE CONSTRAINT orders_total_check;\nCOMMIT;"
  let p = @rewriter.rewrite(sql, 17)
  inspect(p.sql.contains("CHECK (total >= 0) NOT VALID"), content="true")
  inspect(p.sql.contains("> ="), content="false")
  let parsed = @parser.parse(p.sql)
  inspect(parsed.diagnostics.length(), content="0")
  let validate_count = parsed.statements
    .filter(s => {
      match s.kind {
        @parser.AlterTable(_, actions) =>
          actions.any(a => a.kind is @parser.ValidateConstraint(_))
        _ => false
      }
    })
    .length()
  inspect(validate_count, content="1")
  inspect(p.atomicity_changed, content="true")
  inspect(
    p.deferred_sql.contains("SET LOCAL lock_timeout = '2s';"),
    content="true",
  )
  inspect(p.json(17).contains("\"can_apply\":false"), content="true")
}

///|
test "rewrite preserves multi-char operators in index, cast and volatile defaults" {
  let idx_plan = @rewriter.rewrite(
    "CREATE INDEX \"My Index\" ON \"OrderItems\" ((meta->>'tier')) WHERE \"Total\" >= 0 AND \"Title\" != 'x';",
    17,
  )
  inspect(idx_plan.sql.contains("meta->>'tier'"), content="true")
  inspect(idx_plan.sql.contains("\"Total\" >= 0"), content="true")
  inspect(idx_plan.sql.contains("\"Title\" != 'x'"), content="true")
  inspect(idx_plan.sql.contains("! ="), content="false")
  inspect(idx_plan.sql.contains("> ="), content="false")
  let cast_plan = @rewriter.rewrite(
    "ALTER TABLE public.orders ALTER COLUMN total TYPE numeric(14,2) USING total::numeric;",
    17,
  )
  inspect(
    cast_plan.deferred_sql[0].contains("numeric(14,2) USING total::numeric"),
    content="true",
  )
  inspect(cast_plan.deferred_sql[0].contains(": :"), content="false")
  let def_plan = @rewriter.rewrite(
    "ALTER TABLE public.orders ADD COLUMN observed_at timestamptz DEFAULT clock_timestamp();",
    17,
  )
  inspect(
    def_plan.sql.contains("SET DEFAULT clock_timestamp();"),
    content="true",
  )
  inspect(def_plan.sql.contains("clock_timestamp ( )"), content="false")
}

///|
test "malformed split-operator SQL is never marked SAFE" {
  let bad = "SET lock_timeout = '2s'; SET statement_timeout = '30s'; ALTER TABLE public.orders ADD CONSTRAINT ck CHECK (total > = 0) NOT VALID;"
  let p = @rewriter.rewrite(bad, 17)
  let j = p.json(17)
  inspect(p.complete, content="false")
  inspect(j.contains("\"status\":\"REVIEW REQUIRED\""), content="true")
  inspect(j.contains("\"status\":\"SAFE\""), content="false")
}

///|
test "recreated constraints and all explicit checks retain positions and spelling" {
  let validate = "ALTER TABLE t VALIDATE CONSTRAINT ck;"
  let sql = "/* audit */\r\nALTER TABLE t ADD CONSTRAINT ck CHECK (a>0) NOT VALID;" +
    validate +
    "ALTER TABLE t DROP CONSTRAINT ck;\nALTER TABLE t ADD CONSTRAINT ck CHECK (a>5) NOT VALID;" +
    validate +
    validate +
    "\n-- before index\ncreate /* retained */ index ix on t(a); -- done"
  let p = @rewriter.propose(sql, 18, "migrate-multi")
  inspect(p.complete, content="true")
  inspect(
    p.sql.has_suffix(
      sql.replace_all(old="index ix", new="index CONCURRENTLY ix"),
    ),
    content="true",
  )
  inspect(
    p.report(18, 15, "migrate-multi").contains("\"can_apply\":true"),
    content="true",
  )
}

///|
test "postcondition refuses mutations even if the final catalog would match" {
  let sql = "ALTER TABLE t VALIDATE CONSTRAINT ck; CREATE INDEX ix ON t(a);"
  let p = @rewriter.rewrite(sql, 18)
  inspect(
    p.report(18, 15, "statement").contains("\"can_apply\":true"),
    content="true",
  )
  for
    bad in [
      p.sql.replace_all(old="ALTER TABLE t VALIDATE CONSTRAINT ck;", new=""),
      p.sql.replace_all(old="CONSTRAINT ck", new="CONSTRAINT ck2"),
      p.sql.replace_all(old="t(a)", new="t(b)"),
      p.sql.replace_all(old="t(a)", new="t(a) WHERE a>0"),
      p.sql.replace_all(old="2s", new="9s"),
      p.sql + " ALTER TABLE t ADD COLUMN b int;",
    ] {
    let mutated = { ..p, sql: bad, }
    inspect(
      mutated.report(18, 15, "statement").contains("\"can_apply\":false"),
      content="true",
    )
  }
}

///|
test "only synthesized validation can be elided in a review preview" {
  let add = "ALTER TABLE t ADD CONSTRAINT ck CHECK (a>0);"
  let v = "ALTER TABLE t VALIDATE CONSTRAINT ck;"
  let sql = add + v + "ALTER TABLE t DROP CONSTRAINT ck;" + add + v + v
  let p = @rewriter.rewrite(sql, 18)
  inspect(p.sql.split("VALIDATE CONSTRAINT").count(), content="4")
  inspect(p.atomicity_changed, content="true")
  let q = @rewriter.rewrite(add + "ALTER TABLE u VALIDATE CONSTRAINT ck;", 18)
  inspect(q.sql.split("VALIDATE CONSTRAINT").count(), content="3")
  let r = @rewriter.rewrite(
    add + "ALTER TABLE u ADD CONSTRAINT ck CHECK (a>1) NOT VALID;",
    18,
  )
  inspect(r.sql.split("VALIDATE CONSTRAINT").count(), content="2")
}

///|
test "direct column builds only, with no speculative changes to index maintenance" {
  for
    sql in [
      "CREATE UNIQUE INDEX i ON t(a);", "CREATE INDEX IF NOT EXISTS i ON t(a);",
      "CREATE INDEX i ON ONLY t(a);", "CREATE INDEX i ON t(a) INCLUDE(b);", "CREATE INDEX i ON t USING hash(a);",
      "CREATE INDEX i ON t(a) WHERE a>1;", "DROP INDEX IF EXISTS i CASCADE;", "DROP INDEX i,j;",
      "REINDEX (CONCURRENTLY FALSE) TABLE t;",
    ] {
    let p = @rewriter.rewrite(sql, 18)
    inspect(p.complete, content="false")
    inspect(p.sql == sql, content="true")
  }
}

///|
test "PG18 native not null plan differs from PG17 check proof" {
  let pg18 = @rewriter.rewrite("ALTER TABLE t ALTER a SET NOT NULL;", 18)
  inspect(
    pg18.sql.contains("ADD CONSTRAINT \"pglock_100\" NOT NULL \"a\" NOT VALID"),
    content="true",
  )
  inspect(
    pg18.sql.contains("CHECK (\"a\" IS NOT NULL) NOT VALID"),
    content="false",
  )
  inspect(pg18.sql.contains("SET NOT NULL"), content="false")
  let pg17 = @rewriter.rewrite("ALTER TABLE t ALTER a SET NOT NULL;", 17)
  inspect(
    pg17.sql.contains(
      "ADD CONSTRAINT \"pglock_100\" CHECK (\"a\" IS NOT NULL) NOT VALID",
    ),
    content="true",
  )
  inspect(pg17.sql.contains("ALTER COLUMN \"a\" SET NOT NULL"), content="true")
  inspect(pg17.sql.contains("DROP CONSTRAINT \"pglock_100\""), content="true")
}
