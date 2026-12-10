///|
pub(all) struct Plan {
  sql : String
  manual_steps : Array[String]
  deferred_sql : Array[String]
  atomicity_changed : Bool
  complete : Bool
}

///|
fn ident(s : String) -> String {
  "\"" + s.replace_all(old="\"", new="\"\"") + "\""
}

///|
fn fresh(sql : String, seed : Int32) -> String {
  let mut i = seed
  while sql.contains(("pglock_" + i.to_string()).to_string_view()) {
    i += 1
  }
  "pglock_" + i.to_string()
}

///|
fn phase(out : Array[String], label : String, sql : String) -> Unit {
  out.push("\n-- " + label + "\n" + sql + ";")
}

///|
fn not_null(
  out : Array[String],
  n : @parser.Name,
  col : String,
  name : String,
  pg : Int32,
) -> Unit {
  let t = "ALTER TABLE " + n.sql()
  if pg >= 18 {
    phase(
      out,
      "Phase 1 (Expand)",
      t +
      " ADD CONSTRAINT " +
      ident(name) +
      " NOT NULL " +
      ident(col) +
      " NOT VALID",
    )
    phase(
      out,
      "Phase 2 (Validate / Concurrent Index)",
      t + " VALIDATE CONSTRAINT " + ident(name),
    )
  } else {
    phase(
      out,
      "Phase 1 (Expand)",
      t +
      " ADD CONSTRAINT " +
      ident(name) +
      " CHECK (" +
      ident(col) +
      " IS NOT NULL) NOT VALID",
    )
    phase(
      out,
      "Phase 2 (Validate / Concurrent Index)",
      t + " VALIDATE CONSTRAINT " + ident(name),
    )
    phase(
      out,
      "Phase 3 (Contract)",
      t + " ALTER COLUMN " + ident(col) + " SET NOT NULL",
    )
    phase(out, "Phase 3 (Contract)", t + " DROP CONSTRAINT " + ident(name))
  }
}

///|
pub fn rewrite(sql : String, pg : Int32) -> Plan {
  let parsed = @parser.parse(sql)
  let analysis = @rules.analyze(sql, pg, 15)
  let manual : Array[String] = []
  let deferred : Array[String] = []
  let out = [
    "-- pg-lockcheck plan. Run with autocommit ON; stop on the first error.\n-- Inspect data, dependencies, names and application compatibility before execution.\nSET lock_timeout = '2s';\nSET statement_timeout = '30s';",
  ]
  let state = @catalog.initial()
  let mut split_transactions = false
  let emitted_validations : Array[String] = []
  // Rollback/savepoint scripts are not flattened: changing their control flow loses intent.
  let control = parsed.statements.any(s => {
    match s.kind {
      @parser.Rollback
      | @parser.RollbackTo(_)
      | @parser.Savepoint(_)
      | @parser.Release(_) => true
      _ => false
    }
  })
  if !analysis.complete || control {
    return {
      sql,
      manual_steps: [
        "Original SQL retained: resolve parse/coverage/transaction uncertainties before rewriting.",
      ],
      deferred_sql: [],
      atomicity_changed: false,
      complete: false,
    }
  }
  if analysis.critical_count == 0 {
    return {
      sql: out.join("\n") + "\n" + sql,
      manual_steps: [],
      deferred_sql: [],
      atomicity_changed: false,
      complete: true,
    }
  }
  for idx, st in parsed.statements {
    let base = (idx + 1) * 100
    match st.kind {
      @parser.Begin | @parser.Commit => split_transactions = true
      @parser.Setting(name, _, _, _) if name == "lock_timeout" ||
        name == "statement_timeout" => ()
      @parser.Setting(_, _, is_local, _) =>
        if is_local {
          manual.push(
            "SET LOCAL scope needs review after transaction splitting.",
          )
          deferred.push(st.raw + ";")
        } else {
          out.push(st.raw + ";")
        }
      @parser.CreateIndex(i) => {
        let raw = st.raw
        if i.concurrent {
          phase(out, "Phase 2 (Validate / Concurrent Index)", raw)
        } else {
          // Reconstruct only the CREATE prefix; preserve expressions, predicates and options exactly.
          let quoted_name = i.name.sql()
          // AST stores columns for coverage, so preserve the raw tail after INDEX via lexer-independent source offset.
          let orig = @parser.render_index_concurrent(raw)
          if orig == "" {
            manual.push("Index syntax needs manual review: " + quoted_name)
            deferred.push(raw + ";")
          } else {
            phase(out, "Phase 2 (Validate / Concurrent Index)", orig)
          }
        }
      }
      @parser.DropIndex(ns, _) =>
        if @parser.has_keyword(st.raw, "cascade") {
          manual.push(
            "DROP INDEX CONCURRENTLY cannot preserve CASCADE; inspect dependencies before choosing contract.",
          )
          deferred.push(st.raw + ";")
        } else {
          for n in ns {
            phase(
              out,
              "Phase 2 (Validate / Concurrent Index)",
              "DROP INDEX CONCURRENTLY " +
              (if @parser.has_keyword(st.raw, "if") {
                "IF EXISTS "
              } else {
                ""
              }) +
              n.sql(),
            )
          }
        }
      @parser.AlterTable(n, actions) => {
        let table = "ALTER TABLE " + n.sql()
        for ai, a in actions {
          let name = fresh(sql, base + ai)
          match a.kind {
            @parser.SetNotNull(col) =>
              if pg < 12 {
                manual.push(
                  "PG11 cannot avoid the final SET NOT NULL scan using a CHECK proof; schedule contract separately.",
                )
                deferred.push(table + " " + a.raw + ";")
              } else {
                not_null(out, n, col, name, pg)
              }
            @parser.AddConstraint(c) if c.kind == @parser.Check ||
              c.kind == @parser.ForeignKey ||
              c.kind == @parser.NotNull => {
              let cname = if c.name == "" { name } else { c.name }
              if c.kind == @parser.ForeignKey &&
                !state.index_covers(n, c.columns) &&
                !c.columns.is_empty() {
                phase(
                  out,
                  "Phase 1 (Expand — Supporting Concurrent Index)",
                  "CREATE INDEX CONCURRENTLY " +
                  ident(name + "_fk") +
                  " ON " +
                  n.sql() +
                  " (" +
                  c.columns.map(ident).join(", ") +
                  ")",
                )
              }
              let raw = if c.name == "" {
                "CONSTRAINT " + ident(cname) + " " + c.raw
              } else {
                c.raw
              }
              phase(
                out,
                "Phase 1 (Expand)",
                table +
                " ADD " +
                raw +
                (if c.not_valid { "" } else { " NOT VALID" }),
              )
              phase(
                out,
                "Phase 2 (Validate / Concurrent Index)",
                table + " VALIDATE CONSTRAINT " + ident(cname),
              )
              emitted_validations.push(state.key(n) + "\u0000" + cname)
            }
            @parser.ValidateConstraint(vname) => {
              let vkey = state.key(n) + "\u0000" + vname
              if !emitted_validations.contains(vkey) {
                phase(
                  out,
                  "Phase 2 (Validate / Concurrent Index)",
                  table + " " + a.raw,
                )
                emitted_validations.push(vkey)
              }
            }
            @parser.AddConstraint(c) if (
                c.kind == @parser.Unique || c.kind == @parser.PrimaryKey
              ) &&
              c.using_index == None =>
              if c.kind == @parser.PrimaryKey {
                manual.push(
                  "PRIMARY KEY may additionally SET NOT NULL; validate not-null proofs for every key column first.",
                )
                deferred.push(table + " " + a.raw + ";")
              } else {
                let cname = if c.name == "" { name } else { c.name }
                phase(
                  out,
                  "Phase 2 (Validate / Concurrent Index)",
                  "CREATE UNIQUE INDEX CONCURRENTLY " +
                  ident(name + "_uq") +
                  " ON " +
                  n.sql() +
                  " (" +
                  c.columns.map(ident).join(", ") +
                  ")",
                )
                phase(
                  out,
                  "Phase 3 (Contract)",
                  table +
                  " ADD CONSTRAINT " +
                  ident(cname) +
                  " UNIQUE USING INDEX " +
                  ident(name + "_uq"),
                )
              }
            @parser.AddColumn(c) if c.generated ||
              c.serial ||
              (
                c.default_expr != None &&
                !@rules.fast_default(c.default_expr, pg)
              ) ||
              (c.not_null && !@rules.safe_default(c.default_expr, pg)) =>
              if c.generated || c.serial || !c.constraints.is_empty() {
                manual.push(
                  if c.serial {
                    "Serial pseudo-type expands to NOT NULL DEFAULT nextval(...) and rewrites existing tables; add a nullable integer column, attach a sequence default, backfill in bounded batches, then validate NOT NULL."
                  } else {
                    "Generated/inline-constrained column requires a reviewed schema and backfill plan."
                  },
                )
                deferred.push(table + " " + a.raw + ";")
              } else {
                phase(
                  out,
                  "Phase 1 (Expand)",
                  table + " ADD COLUMN " + ident(c.name) + " " + c.type_sql,
                )
                if c.default_expr is Some(e) {
                  phase(
                    out,
                    "Phase 1 (Expand)",
                    table +
                    " ALTER COLUMN " +
                    ident(c.name) +
                    " SET DEFAULT " +
                    e.raw,
                  )
                }
                let expr = c.default_expr
                  .map(e => e.raw)
                  .unwrap_or(
                    "/* choose a business-correct non-null value */ NULL",
                  )
                let batch = "UPDATE " +
                  n.sql() +
                  " SET " +
                  ident(c.name) +
                  " = " +
                  expr +
                  " WHERE ctid IN (SELECT ctid FROM " +
                  n.sql() +
                  " WHERE " +
                  ident(c.name) +
                  " IS NULL LIMIT 1000 FOR UPDATE SKIP LOCKED);"
                manual.push(
                  "Repeat the bounded batch in independent transactions until no NULL rows remain; coordinate concurrent application writes. No primary key is assumed. Volatile defaults may change per row.",
                )
                deferred.push(batch)
                if c.not_null {
                  let contract : Array[String] = []
                  not_null(contract, n, c.name, name, pg)
                  deferred.push(contract.join("\n"))
                }
                out.push(
                  "-- REVIEW GATE: backfill and later contract are in deferred_sql; they are not silently considered executed.",
                )
              }
            @parser.SetType(col, typ, _, using_expr) =>
              if @rules.safe_type(state.column_type(n, col), typ, using_expr) {
                phase(out, "Phase 3 (Contract)", table + " " + a.raw)
              } else {
                manual.push(
                  "Type conversion needs shadow-column dual writes, reviewed conversion/backfill and application cutover; no semantics-preserving automatic rewrite is claimed.",
                )
                deferred.push(table + " " + a.raw + ";")
              }
            @parser.DropColumn(_)
            | @parser.RenameTable(_)
            | @parser.RenameColumn(_, _) => {
              manual.push(
                "Destructive/rename contract deferred until all old application versions retire.",
              )
              deferred.push(table + " " + a.raw + ";")
            }
            @parser.Partition("detach", part, _) if pg >= 14 =>
              phase(
                out,
                "Phase 2 (Validate / Concurrent Index)",
                table + " DETACH PARTITION " + part.sql() + " CONCURRENTLY",
              )
            _ => phase(out, "Phase 1 (Expand)", table + " " + a.raw)
          }
        }
      }
      @parser.Dml(k, _) if k == "update" || k == "delete" => {
        manual.push(
          "Existing backfill needs reviewed batch predicates and independently committed batches.",
        )
        deferred.push(st.raw + ";")
      }
      @parser.DropTable(_) | @parser.Lock(_, _) => {
        manual.push(
          "Operationally destructive/exclusive step requires explicit rollout coordination.",
        )
        deferred.push(st.raw + ";")
      }
      @parser.Maintenance("reindex", _, _, _) if pg >= 12 =>
        phase(
          out,
          "Phase 2 (Validate / Concurrent Index)",
          @parser.concurrent_reindex(st.raw),
        )
      @parser.Maintenance(_, _, _, _) => {
        manual.push(
          "Heavy maintenance is outside this automatic online rewrite.",
        )
        deferred.push(st.raw + ";")
      }
      _ => out.push(st.raw + ";")
    }
    ignore(state.apply(st, pg))
  }
  if split_transactions {
    out.insert(
      0, "-- TRANSACTION BOUNDARIES CHANGED: review application atomicity; execute each phase with autocommit ON.",
    )
  }
  {
    sql: out.join("\n"),
    manual_steps: manual,
    deferred_sql: deferred,
    atomicity_changed: split_transactions,
    complete: manual.is_empty(),
  }
}

///|
pub fn Plan::json(p : Plan, pg : Int32) -> String {
  let after = @rules.analyze(p.sql, pg, 15)
  let deferred_ok = p.deferred_sql.all(s => {
    @parser.parse(s).diagnostics.is_empty()
  })
  let plan_complete = p.complete && after.complete && deferred_ok
  @common.obj([
    ("sql", @common.quote(p.sql)),
    ("complete", @common.bool(plan_complete)),
    ("atomicity_changed", @common.bool(p.atomicity_changed)),
    ("manual_steps", @common.strings(p.manual_steps)),
    ("deferred_sql", @common.strings(p.deferred_sql)),
    ("critical_after", @common.num(after.critical_count)),
    (
      "status",
      @common.quote(
        if !plan_complete {
          "REVIEW REQUIRED"
        } else if after.critical_count > 0 {
          "OUTAGE RISK"
        } else {
          "SAFE"
        },
      ),
    ),
    ("analysis", after.json(pg)),
  ])
}
