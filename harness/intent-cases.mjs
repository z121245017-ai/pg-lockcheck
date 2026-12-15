// Inputs and expectations are independent of the analyzer. Used by CLI,
// both builds, the browser, and the private-cluster migration replay.
const reuse = `ALTER TABLE users ADD CONSTRAINT email_check CHECK (email IS NOT NULL) NOT VALID;
ALTER TABLE users VALIDATE CONSTRAINT email_check;
ALTER TABLE users DROP CONSTRAINT email_check;
ALTER TABLE users ADD CONSTRAINT email_check CHECK (length(email) > 1) NOT VALID;
ALTER TABLE users VALIDATE CONSTRAINT email_check;
CREATE INDEX by_email ON users (email);`;
const fk = `ALTER TABLE users ADD CONSTRAINT rel FOREIGN KEY(team_id) REFERENCES teams(id) NOT VALID;
ALTER TABLE users VALIDATE CONSTRAINT rel;
ALTER TABLE users DROP CONSTRAINT rel;
ALTER TABLE users ADD CONSTRAINT rel FOREIGN KEY(team_id) REFERENCES archived(id) NOT VALID;
ALTER TABLE users VALIDATE CONSTRAINT rel;
CREATE INDEX by_email ON users (email);`;
const finalize = "ALTER TABLE orders DETACH PARTITION p FINALIZE;";
const attach = "ALTER TABLE orders ATTACH PARTITION other_orders DEFAULT;\n";
const split = "ALTER TABLE orders DETACH PARTITION p";
const exclusion =
  "CREATE TABLE rooms(slot int4range); ALTER TABLE rooms ADD CONSTRAINT overlap EXCLUDE USING gist (slot WITH &&);";
const valid = { apply: true, lead: "PG003" };
export const intentCases = [
  { id: "reuse", sql: reuse, ...valid },
  {
    id: "reuse-short",
    sql: reuse,
    setup: "UPDATE users SET email='a';",
    error: "23514",
    ...valid,
  },
  {
    id: "missing-check",
    sql:
      reuse.split(
        "ALTER TABLE users ADD CONSTRAINT email_check CHECK (length",
      )[0] +
      "ALTER TABLE users VALIDATE CONSTRAINT email_check;\nCREATE INDEX by_email ON users (email);",
    error: "42704",
    lead: "EX015",
  },
  { id: "reuse-fk", sql: fk, error: "23503", ...valid },
  { id: "finalize", sql: finalize, error: "55000", lead: "EX011" },
  { id: "pending-finalize", sql: finalize, pending: true, lead: "EX011" },
  { id: "default", sql: attach + split + ";", lead: "EX012" },
  {
    id: "default-concurrent",
    sql: attach + split + " CONCURRENTLY;",
    lead: "EX012",
    error: "55000",
    conflict: true,
  },
  { id: "existing-default", sql: split + ";", setup: attach, lead: "EX013" },
  {
    id: "partitioned-reindex",
    sql: "CREATE TABLE items(id int) PARTITION BY RANGE(id);\nREINDEX TABLE items;",
    runner: "migrate",
    lead: "PG005",
    error: "25001",
    conflict: true,
  },
  {
    id: "partitioned-index",
    sql: "CREATE TABLE items(id int) PARTITION BY RANGE(id); CREATE INDEX item_ix ON items(id); REINDEX INDEX item_ix;",
    runner: "migrate",
    lead: "PG005",
    error: "25001",
    conflict: true,
  },
  {
    id: "partitioned-pk",
    sql: "CREATE TABLE items(id int, CONSTRAINT pk PRIMARY KEY(id)) PARTITION BY RANGE(id); REINDEX INDEX pk;",
    runner: "migrate",
    lead: "PG005",
    error: "25001",
    conflict: true,
  },
  {
    id: "drop-partitioned",
    sql: "DROP INDEX orders_i;",
    setup: "CREATE INDEX orders_i ON orders(id);",
    lead: "PG004",
  },
  {
    id: "drop-malformed",
    sql: "DROP INDEX ix_email trailing;",
    setup: "CREATE INDEX ix_email ON users(email);",
    lead: "COVERAGE",
    error: "42601",
  },
  {
    id: "exclusion-index",
    sql: "REINDEX INDEX overlap;",
    setup: exclusion,
    lead: "PG018",
  },
  {
    id: "exclusion-table",
    sql: "REINDEX TABLE rooms;",
    setup: exclusion,
    lead: "PG018",
  },
  {
    id: "duplicate-key",
    sql: "CREATE UNIQUE INDEX uq ON users(email);",
    setup: "INSERT INTO users VALUES(2,'abcd',1);",
    lead: "PG003",
    error: "23505",
  },
  {
    id: "expression-error",
    sql: "CREATE INDEX bad_cast ON users ((email::int));",
    lead: "PG003",
    error: "22P02",
  },
  {
    id: "quoted",
    sql: 'CREATE INDEX "idx;u" ON users(email);',
    lead: "EX007",
    error: "42601",
  },
];
