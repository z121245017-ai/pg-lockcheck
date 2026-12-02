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
