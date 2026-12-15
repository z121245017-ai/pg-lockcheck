///|
test "SQL and runner transactions block concurrent commands independently" {
  let sql = "CREATE INDEX CONCURRENTLY i ON t(a);"
  for mode in ["statement", "migrate", "migrate-multi", "batch"] {
    let a = @rules.analyze_in(sql, 18, 15, mode)
    inspect(a.execution.compatibility, content="compatible")
    inspect(a.execution.units.length(), content="1")
  }
  for mode in ["transaction", "migrate", "batch"] {
    let a = @rules.analyze_in("SET lock_timeout='1s';\n" + sql, 18, 15, mode)
    inspect(a.execution.compatibility, content="conflict")
    inspect(a.execution.issues[0].span.start_line, content="2")
  }
  let b = @rules.analyze_in("BEGIN;" + sql + "COMMIT;", 18, 15, "statement")
  inspect(b.execution.compatibility, content="conflict")
  inspect(b.execution.units.length(), content="3")
}

///|
test "implicit transaction applies and clears local timeout" {
  let sql = "SET LOCAL lock_timeout='1234ms';ALTER TABLE t ADD a int;"
  let batch = @rules.analyze_in(sql, 18, 15, "migrate")
  inspect(batch.complete, content="true")
  inspect(batch.diagnostics.any(d => d.rule_id == "PG001"), content="false")
  inspect(
    batch.final_state.contains("\"lock_timeout_ms\":null"),
    content="true",
  )
  let separate = @rules.analyze_in(sql, 18, 15, "statement")
  inspect(separate.execution.review_required, content="true")
  inspect(separate.diagnostics.any(d => d.rule_id == "PG001"), content="true")
}

///|
test "validation in an implicit transaction retains locks, not a syntax conflict" {
  let sql = "ALTER TABLE t ADD CONSTRAINT ck CHECK(a>0) NOT VALID; ALTER TABLE t VALIDATE CONSTRAINT ck;"
  let batch = @rules.analyze_in(sql, 18, 15, "batch")
  inspect(batch.execution.compatibility, content="compatible")
  inspect(batch.execution.review_required, content="true")
  inspect(batch.diagnostics.any(d => d.rule_id == "PG012"), content="true")
  let separate = @rules.analyze_in(sql, 18, 15, "statement")
  inspect(separate.diagnostics.any(d => d.rule_id == "PG012"), content="false")
}

///|
test "semicolons in SQL tokens and nested comments are not statement terminators" {
  for
    sql in [
      "-- x;y\nSET a=2;", "/* /* ; */ */ SET a=2;", "SET a=';';", "SET a=$t$;$t$;",
      "SET a=\";\";",
    ] {
    inspect(@rules.unsafe_delimiter(sql) != None, content="true")
    let a = @rules.analyze_in(sql, 18, 15, "migrate-multi")
    inspect(a.execution.compatibility, content="review")
    inspect(a.execution.units.length(), content="2")
  }
  inspect(@rules.unsafe_delimiter("SET a=2;SET b=3;") == None, content="true")
}

///|
test "reindex option value changes transaction compatibility" {
  let sql = "SET lock_timeout='1s'; REINDEX (CONCURRENTLY "
  let a = @rules.analyze_in(sql + "FALSE) INDEX i", 18, 15, "batch")
  let b = @rules.analyze_in(sql + "TRUE) INDEX i", 18, 15, "batch")
  inspect(a.execution.compatibility, content="compatible")
  inspect(b.execution.compatibility, content="conflict")
}

///|
test "system catalogs need a maintenance window even with separate sends" {
  for
    sql in [
      "REINDEX SYSTEM CONCURRENTLY postgres", "REINDEX (CONCURRENTLY) SYSTEM",
    ] {
    let a = @rules.analyze_in(sql, 18, 15, "statement")
    inspect(a.execution.compatibility, content="conflict")
    inspect(a.execution.issues[0].code, content="EX009")
  }
  let plain = @rules.analyze_in("REINDEX SYSTEM", 18, 15, "statement")
  inspect(plain.complete, content="true")
  inspect(plain.execution.compatibility, content="compatible")
  inspect(plain.execution.review_required, content="true")
}

///|
test "partitioned parents are identified from script evidence only" {
  let create = "CREATE TABLE p(a int) PARTITION BY RANGE(a);"
  let idx = "CREATE INDEX CONCURRENTLY ON p(a)"
  let known = @rules.analyze_in(create + idx, 18, 15, "statement")
  inspect(known.execution.issues[0].code, content="EX010")
  let unknown = @rules.analyze_in(idx, 18, 15, "statement")
  inspect(unknown.execution.compatibility, content="compatible")
}

///|
test "IF NOT EXISTS is not evidence that an FK has a supporting index" {
  let fk = "ALTER TABLE users ADD CONSTRAINT k FOREIGN KEY(team) REFERENCES teams(id);"
  let guarded = @rules.analyze_in(
    "CREATE INDEX IF NOT EXISTS ix ON users(team);" + fk,
    18,
    15,
    "statement",
  )
  let plain = @rules.analyze_in(
    "CREATE INDEX ix ON users(team);" + fk,
    18,
    15,
    "statement",
  )
  inspect(guarded.diagnostics.any(d => d.rule_id == "PG013"), content="true")
  inspect(plain.diagnostics.any(d => d.rule_id == "PG013"), content="false")
}
