///|
test "begin" {
  let p = @parser.parse("BEGIN")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="BEGIN")
}

///|
test "start" {
  let p = @parser.parse("START TRANSACTION")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="BEGIN")
}

///|
test "commit" {
  let p = @parser.parse("COMMIT")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="COMMIT")
}

///|
test "end" {
  let p = @parser.parse("END")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="COMMIT")
}

///|
test "rollback" {
  let p = @parser.parse("ROLLBACK")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="ROLLBACK")
}

///|
test "savepoint" {
  let p = @parser.parse("SAVEPOINT s")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="SAVEPOINT")
}

///|
test "release" {
  let p = @parser.parse("RELEASE SAVEPOINT s")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="RELEASE")
}

///|
test "rollback to" {
  let p = @parser.parse("ROLLBACK TO SAVEPOINT s")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="ROLLBACK TO")
}

///|
test "local timeout" {
  let p = @parser.parse("SET LOCAL lock_timeout = '2s'")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="SET")
}

///|
test "session timeout" {
  let p = @parser.parse("SET SESSION statement_timeout TO 2000")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="SET")
}

///|
test "reset" {
  let p = @parser.parse("RESET ALL")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="SET")
}

///|
test "create table" {
  let p = @parser.parse(
    "CREATE TABLE t (id int PRIMARY KEY, n numeric(12,2), tags int[])",
  )
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="CREATE TABLE")
}

///|
test "temporary" {
  let p = @parser.parse("CREATE TEMP TABLE IF NOT EXISTS t (id int)")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="CREATE TABLE")
}

///|
test "partition" {
  let p = @parser.parse(
    "CREATE UNLOGGED TABLE t(id int) PARTITION BY RANGE(id)",
  )
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="CREATE TABLE")
}

///|
test "table constraints" {
  let p = @parser.parse(
    "CREATE TABLE t(id int, CONSTRAINT pk PRIMARY KEY (id), UNIQUE(id), CHECK(id > 0), FOREIGN KEY(id) REFERENCES p(id))",
  )
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="CREATE TABLE")
}

///|
test "add multi" {
  let p = @parser.parse(
    "ALTER TABLE IF EXISTS ONLY public.t ADD COLUMN x varchar(255), ADD y timestamp with time zone DEFAULT now()",
  )
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="ALTER TABLE")
}

///|
test "drop col" {
  let p = @parser.parse("ALTER TABLE t DROP COLUMN IF EXISTS a CASCADE")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="ALTER TABLE")
}

///|
test "type using" {
  let p = @parser.parse(
    "ALTER TABLE t ALTER COLUMN a TYPE bigint USING a::bigint",
  )
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="ALTER TABLE")
}

///|
test "set nn" {
  let p = @parser.parse("ALTER TABLE t ALTER a SET NOT NULL")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="ALTER TABLE")
}

///|
test "drop nn" {
  let p = @parser.parse("ALTER TABLE t ALTER a DROP NOT NULL")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="ALTER TABLE")
}

///|
test "set default" {
  let p = @parser.parse("ALTER TABLE t ALTER a SET DEFAULT 3")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="ALTER TABLE")
}

///|
test "add fk" {
  let p = @parser.parse(
    "ALTER TABLE t ADD CONSTRAINT f FOREIGN KEY(a) REFERENCES p(id) NOT VALID",
  )
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="ALTER TABLE")
}

///|
test "add check" {
  let p = @parser.parse(
    "ALTER TABLE t ADD CONSTRAINT c CHECK(a IS NOT NULL) NOT VALID",
  )
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="ALTER TABLE")
}

///|
test "using index" {
  let p = @parser.parse("ALTER TABLE t ADD CONSTRAINT u UNIQUE USING INDEX ix")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="ALTER TABLE")
}

///|
test "validate" {
  let p = @parser.parse("ALTER TABLE t VALIDATE CONSTRAINT c")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="ALTER TABLE")
}

///|
test "drop constraint" {
  let p = @parser.parse("ALTER TABLE t DROP CONSTRAINT c")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="ALTER TABLE")
}

///|
test "rename table" {
  let p = @parser.parse("ALTER TABLE t RENAME TO x")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="ALTER TABLE")
}

///|
test "rename column" {
  let p = @parser.parse("ALTER TABLE t RENAME COLUMN a TO b")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="ALTER TABLE")
}

///|
test "detach" {
  let p = @parser.parse("ALTER TABLE t DETACH PARTITION p CONCURRENTLY")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="ALTER TABLE")
}

///|
test "attach" {
  let p = @parser.parse(
    "ALTER TABLE t ATTACH PARTITION p FOR VALUES FROM(1) TO(3)",
  )
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="ALTER TABLE")
}

///|
test "trigger" {
  let p = @parser.parse("ALTER TABLE t DISABLE TRIGGER ALL")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="ALTER TABLE")
}

///|
test "index" {
  let p = @parser.parse(
    "CREATE UNIQUE INDEX CONCURRENTLY IF NOT EXISTS ix ON public.t (a,b)",
  )
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="CREATE INDEX")
}

///|
test "drop index" {
  let p = @parser.parse("DROP INDEX CONCURRENTLY IF EXISTS ix")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="DROP INDEX")
}

///|
test "drop table" {
  let p = @parser.parse("DROP TABLE IF EXISTS t,p CASCADE")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="DROP TABLE")
}

///|
test "vacuum full" {
  let p = @parser.parse("VACUUM (FULL) t")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="VACUUM")
}

///|
test "cluster" {
  let p = @parser.parse("CLUSTER t USING ix")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="CLUSTER")
}

///|
test "truncate" {
  let p = @parser.parse("TRUNCATE TABLE t,p")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="TRUNCATE")
}

///|
test "reindex" {
  let p = @parser.parse("REINDEX INDEX CONCURRENTLY ix")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="REINDEX")
}

///|
test "lock" {
  let p = @parser.parse("LOCK TABLE t,p IN ACCESS EXCLUSIVE MODE")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="LOCK")
}

///|
test "update" {
  let p = @parser.parse("UPDATE t SET a=1")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="UPDATE")
}

///|
test "delete" {
  let p = @parser.parse("DELETE FROM t")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="DELETE")
}

///|
test "insert" {
  let p = @parser.parse("INSERT INTO t VALUES(1)")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="INSERT")
}

///|
test "function body" {
  let p = @parser.parse("DO $f$ BEGIN; END; $f$")
  inspect(p.diagnostics.length(), content="0")
  inspect(p.statements[0].tag(), content="OTHER do")
}

///|
test "truncated alter" {
  inspect(
    @parser.parse("ALTER TABLE t ADD COLUMN").diagnostics.length(),
    content="1",
  )
}

///|
test "unbalanced" {
  inspect(
    @parser.parse("ALTER TABLE t ADD x numeric(12,2").diagnostics.length(),
    content="1",
  )
}

///|
test "empty clause" {
  inspect(
    @parser.parse("ALTER TABLE t ADD x int,, DROP y").diagnostics.length(),
    content="1",
  )
}

///|
test "bad index" {
  inspect(@parser.parse("CREATE INDEX i ON").diagnostics.length(), content="1")
}

///|
test "recover after malformed statement" {
  let p = @parser.parse("ALTER TABLE; CREATE TABLE t(id int);")
  inspect(p.statements.length(), content="2")
  inspect(p.diagnostics.length(), content="1")
}

///|
test "reject split multi-char operators in expressions" {
  let bad_check = @parser.parse(
    "ALTER TABLE public.orders ADD CONSTRAINT ck CHECK (total > = 0) NOT VALID;",
  )
  inspect(bad_check.diagnostics.length() > 0, content="true")
  let bad_cast = @parser.parse(
    "ALTER TABLE public.orders ALTER COLUMN total TYPE numeric(14,2) USING total : : numeric;",
  )
  inspect(bad_cast.diagnostics.length() > 0, content="true")
  let bad_where = @parser.parse(
    "CREATE INDEX CONCURRENTLY ix ON public.orders (a) WHERE a ! = 1;",
  )
  inspect(bad_where.diagnostics.length() > 0, content="true")
  let empty_check = @parser.parse(
    "ALTER TABLE public.orders ADD CONSTRAINT ck CHECK () NOT VALID;",
  )
  inspect(empty_check.diagnostics.length() > 0, content="true")
}

///|
test "concurrent index and reindex preserve source expressions" {
  let ix = @parser.render_index_concurrent(
    "CREATE INDEX ix ON public.orders ((meta->>'tier')) WHERE total >= 0 AND status != 'void'",
  )
  inspect(ix.contains("CONCURRENTLY ix"), content="true")
  inspect(ix.contains("meta->>'tier'"), content="true")
  inspect(ix.contains("total >= 0"), content="true")
  inspect(ix.contains("status != 'void'"), content="true")
  let ri = @parser.concurrent_reindex("REINDEX (VERBOSE) TABLE public.orders")
  inspect(ri, content="REINDEX (VERBOSE) TABLE CONCURRENTLY public.orders")
}
