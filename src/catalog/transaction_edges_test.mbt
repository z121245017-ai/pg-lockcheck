///|
test "released savepoint is unknown and cannot restore a stale lock set" {
  let s = replay("BEGIN; SAVEPOINT s; ALTER TABLE t ADD a int; RELEASE s;")
  let notes = s.apply(@parser.parse("ROLLBACK TO s;").statements[0], 17)
  inspect(notes.any(n => n.contains("Unknown SAVEPOINT")), content="true")
  inspect(s.held.length(), content="1")
  inspect(
    s.held[0].table.contains("\"t\"") && s.held[0].modes.contains(7),
    content="true",
  )
  inspect(s.ddl.length(), content="1")
}

///|
test "foreign key records a parent lock distinct from the new child" {
  for
    ddl in [
      "CREATE TABLE c(id int REFERENCES p(id));", "CREATE TABLE c(id int, FOREIGN KEY(id) REFERENCES p(id));",
    ] {
    let s = replay("BEGIN;" + ddl)
    inspect(
      s.held.any(h => h.table.contains("\"p\"") && h.modes.contains(5)),
      content="true",
    )
    inspect(s.ddl.length(), content="1")
    inspect(s.ddl[0].contains("\"p\""), content="true")
  }
}

///|
test "drop and rename update created identities and rollback restores them" {
  let prefix = "BEGIN; CREATE TABLE t(a int); SAVEPOINT s;"
  let renamed = replay(prefix + "ALTER TABLE t RENAME TO u;")
  inspect(renamed.created.length(), content="1")
  inspect(renamed.created[0].contains("\"u\""), content="true")
  inspect(replay(prefix + "DROP TABLE t;").created.is_empty(), content="true")
  let restored = replay(prefix + "DROP TABLE t; ROLLBACK TO s;")
  inspect(restored.created[0].contains("\"t\""), content="true")
}
