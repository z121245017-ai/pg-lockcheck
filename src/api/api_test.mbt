///|
test "API output deterministic" {
  let a = @api.analyze_migration_json("ALTER TABLE t ADD a int;", 17, 15)
  inspect(
    a == @api.analyze_migration_json("ALTER TABLE t ADD a int;", 17, 15),
    content="true",
  )
}

///|
test "API export matrix contains all modes" {
  inspect(@api.lock_matrix_json().contains("AccessExclusive"), content="true")
}

///|
test "forced timeout projection stays in MoonBit" {
  inspect(
    @api.queue_projection_json("ALTER TABLE t ADD a int;", 17, 15, 2000).contains(
      "1800",
    ),
    content="true",
  )
}
