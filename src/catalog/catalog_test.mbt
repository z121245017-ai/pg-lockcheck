///|
fn replay(sql : String) -> @catalog.State {
  let s = @catalog.initial()
  for st in @parser.parse(sql).statements {
    ignore(s.apply(st, 17))
  }
  s
}

///|
test "session survives commit" {
  let s = replay("SET lock_timeout='2s';BEGIN;COMMIT;")
  inspect(s.lock_timeout() == Some(2000), content="true")
}

///|
test "local clears commit" {
  let s = replay("BEGIN;SET LOCAL lock_timeout='2s';COMMIT;")
  inspect(s.lock_timeout() == None, content="true")
}

///|
test "local clears rollback" {
  let s = replay("BEGIN;SET LOCAL lock_timeout='2s';ROLLBACK;")
  inspect(s.lock_timeout() == None, content="true")
}

///|
test "session rollback" {
  let s = replay("SET lock_timeout='1s';BEGIN;SET lock_timeout='2s';ROLLBACK;")
  inspect(s.lock_timeout() == Some(1000), content="true")
}

///|
test "session commit" {
  let s = replay("BEGIN;SET lock_timeout='2s';COMMIT;")
  inspect(s.lock_timeout() == Some(2000), content="true")
}

///|
test "local shadows session" {
  let s = replay("SET lock_timeout='1s';BEGIN;SET LOCAL lock_timeout='2s';")
  inspect(s.lock_timeout() == Some(2000), content="true")
}

///|
test "set clears local" {
  let s = replay("BEGIN;SET LOCAL lock_timeout='1s';SET lock_timeout='2s';")
  inspect(s.lock_timeout() == Some(2000), content="true")
}

///|
test "local zero shadows" {
  let s = replay("SET lock_timeout='1s';BEGIN;SET LOCAL lock_timeout=0;")
  inspect(s.lock_timeout() == Some(0), content="true")
}

///|
test "statement local" {
  let s = replay("BEGIN;SET LOCAL statement_timeout='1min';")
  inspect(s.statement_timeout() == Some(60000), content="true")
}

///|
test "local outside ignored" {
  let s = replay("SET LOCAL lock_timeout='2s';")
  inspect(s.lock_timeout() == None, content="true")
}

///|
test "savepoint timeout restore" {
  let s = replay(
    "BEGIN;SET LOCAL lock_timeout='1s';SAVEPOINT s;SET LOCAL lock_timeout='2s';ROLLBACK TO s;",
  )
  inspect(s.lock_timeout() == Some(1000), content="true")
}

///|
test "savepoint lock release" {
  let s = replay("BEGIN;SAVEPOINT s;ALTER TABLE t ADD a int;ROLLBACK TO s;")
  inspect(s.held.length(), content="0")
}

///|
test "release keeps lock" {
  let s = replay("BEGIN;SAVEPOINT s;ALTER TABLE t ADD a int;RELEASE s;")
  inspect(s.held.length(), content="1")
}

///|
test "tx lock clear" {
  let s = replay("BEGIN;ALTER TABLE t ADD a int;COMMIT;")
  inspect(s.held.length(), content="0")
}

///|
test "created table tracks" {
  let s = replay("BEGIN;CREATE TABLE t(a int);ALTER TABLE t ADD b text;")
  inspect(s.created.length(), content="1")
}

///|
test "create commit clears exemption" {
  let s = replay("BEGIN;CREATE TABLE t(a int);COMMIT;")
  inspect(s.created.length(), content="0")
}

///|
test "rollback removes table" {
  let s = replay("BEGIN;CREATE TABLE t(a int);ROLLBACK;")
  inspect(s.data.tables.length(), content="0")
}

///|
test "savepoint removes table" {
  let s = replay("BEGIN;SAVEPOINT s;CREATE TABLE t(a int);ROLLBACK TO s;")
  inspect(s.data.tables.length(), content="0")
}

///|
test "conditional no exemption" {
  let s = replay("BEGIN;CREATE TABLE IF NOT EXISTS t(a int);")
  inspect(s.created.length(), content="0")
}

///|
test "quoted case distinct" {
  let s = replay("CREATE TABLE \"T\"(a int);CREATE TABLE t(a int);")
  inspect(s.data.tables.length(), content="2")
}

///|
test "public schema equivalence" {
  let s = replay("CREATE TABLE t(a int);CREATE TABLE public.t(a int);")
  inspect(s.data.tables.length(), content="1")
}

///|
test "search path restore" {
  let s = replay("BEGIN;SET LOCAL search_path=app;ROLLBACK;")
  inspect(s.schema(), content="public")
}

///|
test "check validation" {
  let s = replay(
    "ALTER TABLE t ADD CONSTRAINT nn CHECK(a IS NOT NULL) NOT VALID;ALTER TABLE t VALIDATE CONSTRAINT nn;",
  )
  inspect(s.data.checks[0].validated, content="true")
}

///|
test "check rollback" {
  let s = replay(
    "BEGIN;ALTER TABLE t ADD CONSTRAINT nn CHECK(a IS NOT NULL) NOT VALID;SAVEPOINT s;ALTER TABLE t VALIDATE CONSTRAINT nn;ROLLBACK TO s;",
  )
  inspect(s.data.checks[0].validated, content="false")
}

///|
test "index rollback" {
  let s = replay("BEGIN;CREATE INDEX ix ON t(a);ROLLBACK;")
  inspect(s.data.indexes.length(), content="0")
}

///|
test "drop removes index" {
  let s = replay("CREATE INDEX ix ON t(a);DROP INDEX ix;")
  inspect(s.data.indexes.length(), content="0")
}

///|
test "partial index excluded" {
  let s = replay("CREATE INDEX ix ON t(a) WHERE a>0;")
  inspect(s.data.indexes[0].usable, content="false")
}

///|
test "expression index excluded" {
  let s = replay("CREATE INDEX ix ON t(lower(a));")
  inspect(s.data.indexes[0].usable, content="false")
}

///|
test "different lock modes retained" {
  let s = replay(
    "BEGIN;CREATE INDEX CONCURRENTLY ix ON t(a);CREATE INDEX iy ON t(b);",
  )
  inspect(s.held[0].modes.length(), content="2")
}

///|
test "savepoint duplicate targets latest" {
  let s = replay(
    "BEGIN;SAVEPOINT s;SET lock_timeout=100;SAVEPOINT s;SET lock_timeout=200;ROLLBACK TO s;",
  )
  inspect(s.lock_timeout() == Some(100), content="true")
}

///|
test "reset all" {
  let s = replay("SET lock_timeout=100;SET statement_timeout=200;RESET ALL;")
  inspect(s.lock_timeout() == None, content="true")
}

///|
test "duration '2s'" {
  inspect(@catalog.timeout("'2s'") == Some(2000), content="true")
}

///|
test "duration '2000ms'" {
  inspect(@catalog.timeout("'2000ms'") == Some(2000), content="true")
}

///|
test "duration 2000" {
  inspect(@catalog.timeout("2000") == Some(2000), content="true")
}

///|
test "duration '1min'" {
  inspect(@catalog.timeout("'1min'") == Some(60000), content="true")
}

///|
test "duration '0'" {
  inspect(@catalog.timeout("'0'") == Some(0), content="true")
}

///|
test "duration '-1s'" {
  inspect(@catalog.timeout("'-1s'") == None, content="true")
}

///|
test "duration '999999999999999s'" {
  inspect(@catalog.timeout("'999999999999999s'") == None, content="true")
}

///|
test "duration 'garbage'" {
  inspect(@catalog.timeout("'garbage'") == None, content="true")
}

///|
test "PG18 native not null proof retains column" {
  let s = replay(
    "ALTER TABLE t ADD CONSTRAINT nn NOT NULL a NOT VALID;ALTER TABLE t VALIDATE CONSTRAINT nn;",
  )
  inspect(s.data.checks[0].column == Some("a"), content="true")
}

///|
test "savepoint rollback restores exact held lock snapshot" {
  let s = replay(
    "BEGIN;ALTER TABLE t ADD a int;SAVEPOINT s;ALTER TABLE t VALIDATE CONSTRAINT ck;ALTER TABLE p ADD a int;ROLLBACK TO s;",
  )
  inspect(s.held.length(), content="1")
  inspect(s.held[0].table.contains("\"t\""), content="true")
  inspect(s.held[0].modes.length(), content="1")
  inspect(s.held[0].modes[0], content="7")
  inspect(s.ddl.length(), content="1")
  inspect(s.ddl[0].contains("\"t\""), content="true")
}
