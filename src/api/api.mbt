///|
#export_name("analyze_migration_json")
pub fn analyze_migration_json(
  sql : String,
  pg_version : Int32,
  long_query_sec : Int32,
) -> String {
  analyze_runner_json(sql, pg_version, long_query_sec, "unknown")
}

///|
#export_name("rewrite_migration_json")
pub fn rewrite_migration_json(sql : String, pg_version : Int32) -> String {
  execution_check_json(sql, pg_version, 15, "unknown")
}

///|
#export_name("lock_matrix_json")
pub fn lock_matrix_json() -> String {
  @locks.matrix_json()
}

///|
#export_name("queue_projection_json")
pub fn queue_projection_json(
  sql : String,
  pg_version : Int32,
  long_query_sec : Int32,
  timeout_override_ms : Int32,
) -> String {
  queue_runner_json(
    sql, pg_version, long_query_sec, timeout_override_ms, "statement",
  )
}

///|
#export_name("queue_runner_json")
pub fn queue_runner_json(
  sql : String,
  pg_version : Int32,
  long_query_sec : Int32,
  timeout_override_ms : Int32,
  mode : String,
) -> String {
  let a = @rules.analyze_in(sql, pg_version, long_query_sec, mode)
  if timeout_override_ms > 0 {
    @locks.queue_json(a.queue_lock, long_query_sec, Some(timeout_override_ms))
  } else {
    a.queue
  }
}

///|
#export_name("analyze_runner_json")
pub fn analyze_runner_json(
  sql : String,
  pg : Int32,
  seconds : Int32,
  runner : String,
) -> String {
  @rules.analyze_in(sql, pg, seconds, runner).json(pg)
}

///|
#export_name("execution_check_json")
pub fn execution_check_json(
  sql : String,
  pg : Int32,
  seconds : Int32,
  runner : String,
) -> String {
  @rewriter.check_json(sql, pg, seconds, runner)
}
