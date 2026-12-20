///|
test "savepoint scripts retain transaction control and ordinary index creation" {
  for
    sql in [
      "BEGIN; SAVEPOINT s; CREATE INDEX ix ON t(a); RELEASE s; COMMIT;", "BEGIN; SAVEPOINT s; CREATE INDEX ix ON t(a); ROLLBACK TO s; COMMIT;",
      "SAVEPOINT s; CREATE INDEX ix ON t(a);",
    ] {
    let plan = @rewriter.rewrite(sql, 18)
    inspect(plan.complete, content="false")
    inspect(
      plan.sql == sql && !plan.sql.contains("CONCURRENTLY"),
      content="true",
    )
    for runner in ["statement", "batch", "migrate", "migrate-multi"] {
      inspect(
        plan.report(18, 15, runner).contains("\"can_apply\":false"),
        content="true",
      )
    }
  }
}
