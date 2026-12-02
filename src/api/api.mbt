///|
#export_name("analyze_migration_json")
pub fn analyze_migration_json(
  sql : String,
  pg_version : Int32,
  long_query_sec : Int32,
) -> String {
  @rules.analyze(sql, pg_version, long_query_sec).json(pg_version)
}

///|
#export_name("rewrite_migration_json")
pub fn rewrite_migration_json(sql : String, pg_version : Int32) -> String {
  @rewriter.rewrite(sql, pg_version).json(pg_version)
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
  let a = @rules.analyze(sql, pg_version, long_query_sec)
  if timeout_override_ms > 0 {
    @locks.queue_json(a.queue_lock, long_query_sec, Some(timeout_override_ms))
  } else {
    a.queue
  }
}
