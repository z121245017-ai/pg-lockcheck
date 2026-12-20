///|
test "PG001 positive" {
  let a = @rules.analyze("ALTER TABLE t ADD a int;", 17, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG001" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "PG001 negative" {
  let a = @rules.analyze(
    "SET lock_timeout='2s';ALTER TABLE t ADD a int;", 17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG001" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "PG002 positive" {
  let a = @rules.analyze("CREATE INDEX CONCURRENTLY ix ON t(a);", 17, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG002" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "PG002 negative" {
  let a = @rules.analyze(
    "SET statement_timeout='30s';CREATE INDEX CONCURRENTLY ix ON t(a);", 17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG002" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "PG003 positive" {
  let a = @rules.analyze("CREATE INDEX ix ON t(a);", 17, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG003" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "PG003 negative" {
  let a = @rules.analyze("CREATE INDEX CONCURRENTLY ix ON t(a);", 17, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG003" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "PG004 positive" {
  let a = @rules.analyze("DROP INDEX ix;", 17, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG004" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "PG004 negative" {
  let a = @rules.analyze("DROP INDEX CONCURRENTLY ix;", 17, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG004" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "PG005 positive" {
  let a = @rules.analyze(
    "BEGIN;CREATE INDEX CONCURRENTLY ix ON t(a);COMMIT;", 17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG005" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "PG005 negative" {
  let a = @rules.analyze("CREATE INDEX CONCURRENTLY ix ON t(a);", 17, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG005" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "PG006 positive" {
  let a = @rules.analyze("ALTER TABLE t ADD a float DEFAULT random();", 11, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG006" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "PG006 negative" {
  let a = @rules.analyze("ALTER TABLE t ADD a timestamp DEFAULT now();", 11, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG006" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "PG007 positive" {
  let a = @rules.analyze("ALTER TABLE t ADD a int NOT NULL;", 17, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG007" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "PG007 negative" {
  let a = @rules.analyze("ALTER TABLE t ADD a int NOT NULL DEFAULT 0;", 17, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG007" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "PG008 positive" {
  let a = @rules.analyze("ALTER TABLE t ALTER a SET NOT NULL;", 12, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG008" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "PG008 negative" {
  let a = @rules.analyze(
    "ALTER TABLE t ADD CONSTRAINT nn CHECK(a IS NOT NULL) NOT VALID;ALTER TABLE t VALIDATE CONSTRAINT nn;ALTER TABLE t ALTER a SET NOT NULL;",
    12, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG008" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "PG009 positive" {
  let a = @rules.analyze("ALTER TABLE t ALTER a TYPE bigint;", 17, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG009" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "PG009 negative" {
  let a = @rules.analyze(
    "CREATE TABLE t(a varchar(50));ALTER TABLE t ALTER a TYPE varchar(200);", 17,
    15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG009" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "PG010 positive" {
  let a = @rules.analyze(
    "ALTER TABLE t ADD CONSTRAINT fk FOREIGN KEY(a) REFERENCES p(id);", 17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG010" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "PG010 negative" {
  let a = @rules.analyze(
    "ALTER TABLE t ADD CONSTRAINT fk FOREIGN KEY(a) REFERENCES p(id) NOT VALID;",
    17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG010" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "PG011 positive" {
  let a = @rules.analyze("ALTER TABLE t ADD CONSTRAINT ck CHECK(a>0);", 17, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG011" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "PG011 negative" {
  let a = @rules.analyze(
    "ALTER TABLE t ADD CONSTRAINT ck CHECK(a>0) NOT VALID;", 17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG011" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "PG012 positive" {
  let a = @rules.analyze(
    "BEGIN;ALTER TABLE t ADD CONSTRAINT ck CHECK(a>0) NOT VALID;ALTER TABLE t VALIDATE CONSTRAINT ck;COMMIT;",
    17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG012" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "PG012 negative" {
  let a = @rules.analyze(
    "ALTER TABLE t ADD CONSTRAINT ck CHECK(a>0) NOT VALID;ALTER TABLE t VALIDATE CONSTRAINT ck;",
    17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG012" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "PG013 positive" {
  let a = @rules.analyze(
    "ALTER TABLE t ADD CONSTRAINT fk FOREIGN KEY(a,b) REFERENCES p(a,b) NOT VALID;",
    17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG013" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "PG013 negative" {
  let a = @rules.analyze(
    "CREATE INDEX CONCURRENTLY ix ON t(a,b,c);ALTER TABLE t ADD CONSTRAINT fk FOREIGN KEY(a,b) REFERENCES p(a,b) NOT VALID;",
    17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG013" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "PG014 positive" {
  let a = @rules.analyze("ALTER TABLE t ADD CONSTRAINT uq UNIQUE(a);", 17, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG014" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "PG014 negative" {
  let a = @rules.analyze(
    "CREATE UNIQUE INDEX CONCURRENTLY ix ON t(a);ALTER TABLE t ADD CONSTRAINT uq UNIQUE USING INDEX ix;",
    17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG014" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "PG015 positive" {
  let a = @rules.analyze("ALTER TABLE t DROP COLUMN a;", 17, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG015" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "PG015 negative" {
  let a = @rules.analyze("ALTER TABLE t ADD a int;", 17, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG015" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "PG016 positive" {
  let a = @rules.analyze("ALTER TABLE t RENAME COLUMN a TO b;", 17, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG016" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "PG016 negative" {
  let a = @rules.analyze("ALTER TABLE t ADD b int;", 17, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG016" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "PG017 positive" {
  let a = @rules.analyze("ALTER TABLE t DETACH PARTITION p;", 14, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG017" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "PG017 negative" {
  let a = @rules.analyze(
    "ALTER TABLE t DETACH PARTITION p CONCURRENTLY;", 14, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG017" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "PG018 positive" {
  let a = @rules.analyze("VACUUM FULL t;", 17, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG018" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "PG018 negative" {
  let a = @rules.analyze("VACUUM t;", 17, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG018" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "PG019 positive" {
  let a = @rules.analyze(
    "BEGIN;ALTER TABLE t ADD a int;UPDATE t SET a=1;COMMIT;", 17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG019" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "PG019 negative" {
  let a = @rules.analyze("ALTER TABLE t ADD a int;UPDATE t SET a=1;", 17, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG019" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "PG020 positive" {
  let a = @rules.analyze(
    "BEGIN;ALTER TABLE t ADD a int;ALTER TABLE p ADD a int;COMMIT;", 17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG020" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "PG020 negative" {
  let a = @rules.analyze(
    "ALTER TABLE t ADD a int;ALTER TABLE p ADD a int;", 17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG020" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "PG11 validated check does not skip scan" {
  let a = @rules.analyze(
    "ALTER TABLE t ADD CONSTRAINT nn CHECK(a IS NOT NULL) NOT VALID;ALTER TABLE t VALIDATE CONSTRAINT nn;ALTER TABLE t ALTER a SET NOT NULL;",
    11, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG008" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "PG12 validated check skips scan" {
  let a = @rules.analyze(
    "ALTER TABLE t ADD CONSTRAINT nn CHECK(a IS NOT NULL) NOT VALID;ALTER TABLE t VALIDATE CONSTRAINT nn;ALTER TABLE t ALTER a SET NOT NULL;",
    12, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG008" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "PG18 native not null" {
  let a = @rules.analyze(
    "ALTER TABLE t ADD CONSTRAINT nn NOT NULL a NOT VALID;", 18, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG008" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "PG13 no concurrent detach suggestion" {
  let a = @rules.analyze("ALTER TABLE t DETACH PARTITION p;", 13, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG017" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "clock timestamp volatile" {
  let a = @rules.analyze(
    "ALTER TABLE t ADD ts timestamp DEFAULT clock_timestamp();", 17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG006" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "unknown default conservatively flagged" {
  let a = @rules.analyze("ALTER TABLE t ADD a int DEFAULT myfunc();", 17, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG006" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "constant default fast" {
  let a = @rules.analyze("ALTER TABLE t ADD a int DEFAULT 0;", 11, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG006" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "PG10 constant rewrites" {
  let a = @rules.analyze("ALTER TABLE t ADD a int DEFAULT 0;", 10, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG006" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "same transaction new table" {
  let a = @rules.analyze(
    "BEGIN;CREATE TABLE t(id int);ALTER TABLE t ADD a int NOT NULL;CREATE INDEX ix ON t(id);COMMIT;",
    17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG003" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "SET LOCAL expires" {
  let a = @rules.analyze(
    "BEGIN;SET LOCAL lock_timeout=1000;COMMIT;ALTER TABLE t ADD a int;", 17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG001" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "rollback removes check proof" {
  let a = @rules.analyze(
    "BEGIN;ALTER TABLE t ADD CONSTRAINT nn CHECK(a IS NOT NULL);ROLLBACK;ALTER TABLE t ALTER a SET NOT NULL;",
    17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG008" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "partial child index insufficient" {
  let a = @rules.analyze(
    "CREATE INDEX CONCURRENTLY ix ON t(a) WHERE a>0;ALTER TABLE t ADD FOREIGN KEY(a) REFERENCES p(a) NOT VALID;",
    17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG013" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "reversed child index insufficient" {
  let a = @rules.analyze(
    "CREATE INDEX CONCURRENTLY ix ON t(b,a);ALTER TABLE t ADD FOREIGN KEY(a,b) REFERENCES p(a,b) NOT VALID;",
    17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG013" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "mixed dml first" {
  let a = @rules.analyze(
    "BEGIN;UPDATE t SET a=1;ALTER TABLE t ADD b int;COMMIT;", 17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG019" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "null default still nullable" {
  let a = @rules.analyze(
    "ALTER TABLE t ADD a int NOT NULL DEFAULT NULL;", 17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG007" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "zero false positives on new table transaction" {
  let a = @rules.analyze(
    "BEGIN;CREATE TABLE t(id int);ALTER TABLE t ADD a int NOT NULL;CREATE INDEX ix ON t(id);COMMIT;",
    17, 15,
  )
  inspect(a.diagnostics.length(), content="0")
  inspect(a.complete, content="true")
}

///|
test "unknown statement is never SAFE" {
  let a = @rules.analyze("SELECT 1", 17, 15)
  inspect(a.complete, content="false")
}

///|
test "audit quoted function is unknown not constant" {
  let a = @rules.analyze(
    "ALTER TABLE t ADD a int DEFAULT \"opaque\"();", 17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG006" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "audit qualified custom now is not builtin" {
  let a = @rules.analyze(
    "ALTER TABLE t ADD a timestamp DEFAULT app.now();", 17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG006" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "audit cast NULL cannot backfill NOT NULL" {
  let a = @rules.analyze(
    "ALTER TABLE t ADD a int NOT NULL DEFAULT NULL::int;", 17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG007" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "audit varchar array is not scalar text widening" {
  let a = @rules.analyze(
    "CREATE TABLE t(a varchar(50)[]);ALTER TABLE t ALTER a TYPE text;", 17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG009" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "audit proof dropped in same ALTER cannot skip scan" {
  let a = @rules.analyze(
    "ALTER TABLE t ADD CONSTRAINT nn CHECK(a IS NOT NULL) NOT VALID;ALTER TABLE t VALIDATE CONSTRAINT nn;ALTER TABLE t ALTER a SET NOT NULL, DROP CONSTRAINT nn;",
    17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG008" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "audit unenforced CHECK is not a proof" {
  let a = @rules.analyze(
    "ALTER TABLE t ADD CONSTRAINT nn CHECK(a IS NOT NULL) NOT ENFORCED;ALTER TABLE t ALTER a SET NOT NULL;",
    18, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG008" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "audit dropping column removes dependent index evidence" {
  let a = @rules.analyze(
    "CREATE INDEX CONCURRENTLY ix ON t(a);ALTER TABLE t DROP a;ALTER TABLE t ADD a int;ALTER TABLE t ADD FOREIGN KEY(a) REFERENCES p(id) NOT VALID;",
    17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG013" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "audit dropping attached unique removes owned index evidence" {
  let a = @rules.analyze(
    "CREATE UNIQUE INDEX CONCURRENTLY ix ON t(a);ALTER TABLE t ADD CONSTRAINT uq UNIQUE USING INDEX ix;ALTER TABLE t DROP CONSTRAINT uq;ALTER TABLE t ADD FOREIGN KEY(a) REFERENCES p(id) NOT VALID;",
    17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG013" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "audit inline reference followed by NOT NULL" {
  let a = @rules.analyze(
    "ALTER TABLE t ADD a int REFERENCES p(id) NOT NULL;", 17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG007" && d.severity != @rules.Info),
    content="true",
  )
}

///|
test "audit empty index columns" {
  inspect(
    @rules.analyze("CREATE INDEX ix ON t();", 17, 15).complete,
    content="false",
  )
}

///|
test "audit mismatched delimiters" {
  inspect(
    @rules.analyze("ALTER TABLE t ADD a numeric(12,2];", 17, 15).complete,
    content="false",
  )
}

///|
test "audit control cast NULL is still fast metadata" {
  let a = @rules.analyze("ALTER TABLE t ADD a int DEFAULT NULL::int;", 17, 15)
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG006" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "audit control literal NULL spelling is nonnull" {
  let a = @rules.analyze(
    "ALTER TABLE t ADD a text NOT NULL DEFAULT 'NULL';", 17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG007" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "audit control pg_catalog now is stable" {
  let a = @rules.analyze(
    "ALTER TABLE t ADD a timestamp DEFAULT pg_catalog.now();", 17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG006" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "audit control enforced check remains proof" {
  let a = @rules.analyze(
    "ALTER TABLE t ADD CONSTRAINT nn CHECK(a IS NOT NULL);ALTER TABLE t ALTER a SET NOT NULL;",
    17, 15,
  )
  inspect(
    a.diagnostics.any(d => d.rule_id == "PG008" && d.severity != @rules.Info),
    content="false",
  )
}

///|
test "audit serial pseudo-types trigger PG006 rewrite risk" {
  let variants = [
    "smallserial", "serial", "bigserial", "BIGSERIAL", "serial2", "serial4", "serial8",
    "pg_catalog.bigserial", "pg_catalog.serial",
  ]
  for typ in variants {
    let sql = "SET lock_timeout = '2s'; SET statement_timeout = '30s'; ALTER TABLE accounts ADD COLUMN shard_id " +
      typ +
      ";"
    let a = @rules.analyze(sql, 17, 15)
    inspect(
      a.diagnostics.any(d => {
        d.rule_id == "PG006" && d.severity == @rules.Critical
      }),
      content="true",
    )
    inspect(a.critical_count > 0, content="true")
  }
}

///|
test "audit serial control nullable integer and new table remain safe" {
  let plain = @rules.analyze(
    "SET lock_timeout = '2s'; SET statement_timeout = '30s'; ALTER TABLE accounts ADD COLUMN shard_id bigint;",
    17, 15,
  )
  inspect(plain.critical_count, content="0")
  let new_tbl = @rules.analyze(
    "SET lock_timeout = '2s'; SET statement_timeout = '30s'; BEGIN; CREATE TABLE fresh_accounts (id int); ALTER TABLE fresh_accounts ADD COLUMN shard_id bigserial; COMMIT;",
    17, 15,
  )
  inspect(new_tbl.critical_count, content="0")
}

///|
test "savepoint rollback restores new-table exemption scope" {
  let a = @rules.analyze(
    "BEGIN;CREATE TABLE t(a int);SAVEPOINT s;CREATE TABLE u(a int);ROLLBACK TO s;ALTER TABLE t ADD b int NOT NULL;ALTER TABLE u ADD b int NOT NULL;COMMIT;",
    17, 15,
  )
  inspect(a.complete, content="true")
  inspect(a.diagnostics.filter(d => d.rule_id == "PG007").length(), content="1")
  inspect(a.diagnostics.filter(d => d.rule_id == "PG001").length(), content="1")
}

///|
test "new table exemption cannot hide IF NOT EXISTS or transaction conflict" {
  let conditional = @rules.analyze(
    "BEGIN;CREATE TABLE IF NOT EXISTS t(id int);ALTER TABLE t ADD a int NOT NULL;CREATE INDEX ix ON t(id);COMMIT;",
    17, 15,
  )
  inspect(
    conditional.diagnostics.any(d => {
      d.rule_id == "PG003" && d.severity != @rules.Info
    }),
    content="true",
  )
  inspect(
    conditional.diagnostics.any(d => {
      d.rule_id == "PG007" && d.severity != @rules.Info
    }),
    content="true",
  )
  inspect(conditional.complete, content="false")
  let concurrent = @rules.analyze_in(
    "BEGIN;CREATE TABLE t(id int);CREATE INDEX CONCURRENTLY ix ON t(id);COMMIT;",
    18, 15, "statement",
  )
  inspect(
    concurrent.diagnostics.any(d => {
      d.rule_id == "PG005" && d.severity != @rules.Info
    }),
    content="true",
  )
  inspect(concurrent.execution.compatibility, content="conflict")
}

///|
test "PG17 and PG18 native not null validation proof boundaries" {
  let ddl = "ALTER TABLE t ADD CONSTRAINT nn NOT NULL a NOT VALID;"
  let pg17 = @rules.analyze(ddl, 17, 15)
  inspect(
    pg17.diagnostics.any(d => d.rule_id == "PG008" && d.severity != @rules.Info),
    content="true",
  )
  let pg18 = @rules.analyze(ddl, 18, 15)
  inspect(
    pg18.diagnostics.any(d => d.rule_id == "PG008" && d.severity != @rules.Info),
    content="false",
  )
  let unvalidated = @rules.analyze(
    ddl + "ALTER TABLE t ALTER a SET NOT NULL;",
    18,
    15,
  )
  inspect(
    unvalidated.diagnostics.any(d => {
      d.rule_id == "PG008" && d.severity != @rules.Info
    }),
    content="true",
  )
  let validated = @rules.analyze(
    ddl +
    "ALTER TABLE t VALIDATE CONSTRAINT nn;ALTER TABLE t ALTER a SET NOT NULL;",
    18,
    15,
  )
  inspect(
    validated.diagnostics.any(d => {
      d.rule_id == "PG008" && d.severity != @rules.Info
    }),
    content="false",
  )
  let same_tx = @rules.analyze(
    "BEGIN;" + ddl + "ALTER TABLE t VALIDATE CONSTRAINT nn;COMMIT;",
    18,
    15,
  )
  inspect(
    same_tx.diagnostics.any(d => {
      d.rule_id == "PG012" && d.severity != @rules.Info
    }),
    content="true",
  )
  let rolled_back = @rules.analyze(
    "BEGIN;SAVEPOINT s;" +
    ddl +
    "ALTER TABLE t VALIDATE CONSTRAINT nn;ROLLBACK TO s;ALTER TABLE t ALTER a SET NOT NULL;COMMIT;",
    18,
    15,
  )
  inspect(
    rolled_back.diagnostics.any(d => {
      d.rule_id == "PG008" && d.severity != @rules.Info
    }),
    content="true",
  )
}
