///|
pub(all) struct Plan {
  original : String
  sql : String
  manual_steps : Array[String]
  manual_steps_zh : Array[String]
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
  propose(sql, pg, "statement")
}

///|
pub fn propose(sql : String, pg : Int32, mode : String) -> Plan {
  build_plan(sql, pg, @rules.analyze_in(sql, pg, 15, mode))
}

///|
pub fn check_json(
  sql : String,
  pg : Int32,
  seconds : Int32,
  mode : String,
) -> String {
  let original = @rules.analyze_in(sql, pg, seconds, mode)
  build_plan(sql, pg, original).report_with(pg, seconds, mode, original)
}

///|
fn build_plan(sql : String, pg : Int32, analysis : @rules.Analysis) -> Plan {
  let parsed = @parser.parse(sql)
  let manual : Array[String] = []
  let manual_zh : Array[String] = []
  let deferred : Array[String] = []
  let has_session = fn(name) {
    parsed.statements.any(st => {
      match st.kind {
        @parser.Setting(n, _, false, _) => n == name
        _ => false
      }
    })
  }
  let out : Array[String] = []
  if !has_session("lock_timeout") {
    out.push("SET lock_timeout = '2s';")
  }
  if !has_session("statement_timeout") {
    out.push("SET statement_timeout = '30s';")
  }
  let adds_timeouts = !out.is_empty()
  if adds_timeouts {
    out.insert(0, "-- Use one connection.\n-- Stop on the first error.")
  }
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
  if analysis.execution.issues
    .iter()
    .find_first(i => i.code == "EX009" || i.code == "EX010")
    is Some(issue) {
    return {
      original: sql,
      sql,
      manual_steps_zh: [issue.next_zh],
      manual_steps: [issue.next_en],
      deferred_sql: [],
      atomicity_changed: false,
      complete: false,
    }
  }
  if !analysis.complete ||
    control ||
    analysis.execution.issues.any(i => {
      i.code == "EX007" || i.code == "EX003" || i.code == "EX005"
    }) {
    return {
      original: sql,
      sql,
      manual_steps_zh: [
        "保留原文。请先确认语法、分句和事务边界，再决定是否改写。",
      ],
      manual_steps: [
        "Original SQL retained: resolve parse/coverage/transaction uncertainties before rewriting.",
      ],
      deferred_sql: [],
      atomicity_changed: false,
      complete: false,
    }
  }
  // Preserve input byte for byte if the only effect would be adding a
  // wrapper to an already suitable standalone command, or masking an error.
  let changes_ddl = analysis.diagnostics.any(d => {
    d.severity == @rules.Critical &&
    d.rule_id != "PG001" &&
    d.rule_id != "PG005" &&
    d.rule_id != "PG012"
  })
  let explicit = parsed.statements.any(s => s.kind is @parser.Begin)
  let needs_split = explicit &&
    analysis.diagnostics.any(d => d.rule_id == "PG005" || d.rule_id == "PG012")
  if analysis.critical_count == 0 || (!changes_ddl && !needs_split) {
    let keep = analysis.critical_count == 0 ||
      analysis.execution.review_required ||
      !adds_timeouts
    return {
      original: sql,
      sql: if keep {
        sql
      } else {
        out.join("\n") + "\n" + sql
      },
      manual_steps: [],
      manual_steps_zh: [],
      deferred_sql: [],
      atomicity_changed: false,
      complete: true,
    }
  }
  // For index-only edits splice the keyword into the source. Preserve
  // delimiters, directives, expression operators and leading/trailing comments.
  if parsed.statements.all(st => {
      match st.kind {
        @parser.CreateIndex(_) | @parser.Setting(_, _, false, _) => true
        _ => false
      }
    }) &&
    parsed.statements.any(st => st.kind is @parser.CreateIndex(_)) {
    let parts : Array[String] = []
    let mut pos = 0
    for st in parsed.statements {
      if st.kind is @parser.CreateIndex(ix) && !ix.concurrent {
        parts.push(@common.slice(sql, pos, st.span.start_offset))
        parts.push(@parser.render_index_concurrent(st.raw))
        pos = st.span.end_offset
      }
    }
    parts.push(@common.slice(sql, pos, sql.length()))
    out.push(parts.join(""))
    return {
      original: sql,
      sql: out.join("\n"),
      manual_steps: [],
      manual_steps_zh: [],
      deferred_sql: [],
      complete: true,
      atomicity_changed: false,
    }
  }
  let mut split_statement = false
  for idx, st in parsed.statements {
    let base = (idx + 1) * 100
    match st.kind {
      @parser.Begin | @parser.Commit => split_transactions = true
      @parser.Setting(_, _, is_local, _) =>
        if is_local {
          manual_zh.push(
            "事务拆分后，需为原有 SET LOCAL 重新确定作用域。请对照待审 SQL。",
          )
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
            manual_zh.push("核对索引语法和名称。")
            manual.push("Index syntax needs manual review: " + quoted_name)
            deferred.push(raw + ";")
          } else {
            phase(out, "Phase 2 (Validate / Concurrent Index)", orig)
          }
        }
      }
      @parser.DropIndex(ns, _) =>
        if @parser.has_keyword(st.raw, "cascade") {
          manual_zh.push(
            "并发删除索引不能保留 CASCADE。先核对依赖关系。",
          )
          manual.push(
            "DROP INDEX CONCURRENTLY cannot preserve CASCADE; inspect dependencies before choosing contract.",
          )
          deferred.push(st.raw + ";")
        } else {
          if ns.length() > 1 {
            split_statement = true
          }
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
        if actions.length() > 1 {
          split_statement = true
        }
        if @parser.has_keyword(st.raw, "only") ||
          @parser.has_keyword(st.raw, "if") {
          manual_zh.push(
            "请保留条件和 ONLY 的作用范围，单独核对这条 ALTER。",
          )
          manual.push(
            "Keep conditional or ONLY table scope intact. Review this ALTER separately.",
          )
          deferred.push(st.raw + ";")
          continue
        }
        let table = "ALTER TABLE " + n.sql()
        for ai, a in actions {
          let name = fresh(sql, base + ai)
          match a.kind {
            @parser.SetNotNull(col) =>
              if pg < 12 {
                manual_zh.push(
                  "PG11 无法用 CHECK 证明跳过 SET NOT NULL 的扫描，请另选执行窗口。",
                )
                manual.push(
                  "PG11 cannot avoid the final SET NOT NULL scan using a CHECK proof; schedule contract separately.",
                )
                deferred.push(table + " " + a.raw + ";")
              } else {
                split_statement = true
                not_null(out, n, col, name, pg)
              }
            @parser.AddConstraint(c) if c.kind == @parser.Check ||
              c.kind == @parser.ForeignKey ||
              c.kind == @parser.NotNull => {
              if c.not_valid {
                // Respect a deliberate NOT VALID. An explicit VALIDATE
                // stays at its original position, even after intervening DML.
                phase(out, "Phase 1 (Expand)", table + " " + a.raw)
                continue
              }
              split_statement = true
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
              c.using_index == None => {
              split_statement = true
              if @parser.has_keyword(c.raw, "deferrable") ||
                @parser.has_keyword(c.raw, "nulls") ||
                @parser.has_keyword(c.raw, "include") ||
                @parser.has_keyword(c.raw, "tablespace") ||
                @parser.has_keyword(c.raw, "with") {
                manual_zh.push(
                  "先核对 UNIQUE 的选项，再决定能否用索引替代。",
                )
                manual.push(
                  "Review UNIQUE options before replacing the constraint with an index.",
                )
                deferred.push(table + " " + a.raw + ";")
              } else if c.kind == @parser.PrimaryKey {
                manual_zh.push(
                  "PRIMARY KEY 可能额外设置非空约束。先验证各键列的非空性。",
                )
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
            }
            @parser.AddColumn(c) if c.generated ||
              c.serial ||
              (
                c.default_expr != None &&
                !@rules.fast_default(c.default_expr, pg)
              ) ||
              (c.not_null && !@rules.safe_default(c.default_expr, pg)) =>
              if c.generated || c.serial || !c.constraints.is_empty() {
                manual_zh.push(
                  "请单独检查列生成方式、约束与分批回填方案。序列列还要确认默认值和非空条件。",
                )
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
                manual_zh.push(
                  "每批单独提交，重复到没有 NULL 为止。协调应用并发写入，易失默认值可能逐行变化。",
                )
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
                  "-- REVIEW GATE: backfill and later contract are in deferred_sql. They are not silently considered executed.",
                )
              }
            @parser.SetType(col, typ, _, using_expr) =>
              if @rules.safe_type(state.column_type(n, col), typ, using_expr) {
                phase(out, "Phase 3 (Contract)", table + " " + a.raw)
              } else {
                manual_zh.push(
                  "类型转换需要影子列、双写、转换和回填验证，再协调应用切换。",
                )
                manual.push(
                  "Type conversion needs shadow-column dual writes, reviewed conversion/backfill and application cutover; no semantics-preserving automatic rewrite is claimed.",
                )
                deferred.push(table + " " + a.raw + ";")
              }
            @parser.DropColumn(_)
            | @parser.RenameTable(_)
            | @parser.RenameColumn(_, _) => {
              manual_zh.push(
                "等旧版应用全部退役后再删除或改名。",
              )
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
        manual_zh.push(
          "先核对已有回填的筛选条件，再分批独立提交。",
        )
        manual.push(
          "Existing backfill needs reviewed batch predicates and independently committed batches.",
        )
        deferred.push(st.raw + ";")
      }
      @parser.DropTable(_) | @parser.Lock(_, _) => {
        manual_zh.push(
          "删除或独占操作需要单独安排上线和恢复窗口。",
        )
        manual.push(
          "Operationally destructive/exclusive step requires explicit rollout coordination.",
        )
        deferred.push(st.raw + ";")
      }
      @parser.Maintenance("reindex", _, false, _) if @parser.has_keyword(
          st.raw,
          "concurrently",
        ) => {
        manual_zh.push(
          "已明确关闭并发重建，请安排维护窗口或先确认变更执行方式。",
        )
        manual.push(
          "An explicit non-concurrent REINDEX option needs a maintenance window or a reviewed change of mode.",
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
        manual_zh.push("请单独安排重型维护操作。")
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
    manual_zh.push(
      "预览移除了原事务。请确认回滚范围，恢复必要的 SET LOCAL 作用域。",
    )
    manual.push(
      "Transaction control removed in preview. Confirm rollback boundaries and re-establish any SET LOCAL scope before execution.",
    )
    out.insert(0, "-- REVIEW: transaction boundaries changed.")
  }
  if split_statement {
    manual_zh.push(
      "一条命令已拆为多步。先核对现有数据、对象名称和依赖，确认允许部分提交，并准备失败恢复方案。",
    )
    manual.push(
      "One command became several. Check existing data, names and dependencies. Approve partial commits and recovery before running phases.",
    )
  }
  {
    original: sql,
    sql: out.join("\n"),
    manual_steps: manual,
    manual_steps_zh: manual_zh,
    deferred_sql: deferred,
    atomicity_changed: split_transactions || split_statement,
    complete: manual.is_empty(),
  }
}

///|
pub fn Plan::json(p : Plan, pg : Int32) -> String {
  p.report(pg, 15, "unknown")
}

///|
/// All consumers use the same compatibility and application gate. The
/// candidate may be an incomplete preview. Never promote a partial plan
/// based on a clean re-analysis of just its preparatory SQL.
pub fn Plan::report(
  p : Plan,
  pg : Int32,
  seconds : Int32,
  mode : String,
) -> String {
  p.report_with(
    pg,
    seconds,
    mode,
    @rules.analyze_in(p.original, pg, seconds, mode),
  )
}

///|
fn Plan::report_with(
  p : Plan,
  pg : Int32,
  seconds : Int32,
  mode : String,
  original : @rules.Analysis,
) -> String {
  let changed = p.original != p.sql
  let after = if changed {
    @rules.analyze_in(p.sql, pg, seconds, mode)
  } else {
    original
  }
  let exec = after.execution
  let deferred_ok = p.deferred_sql.all(s => {
    @parser.parse(s).diagnostics.is_empty()
  })
  let blocked = exec.compatibility == "conflict" ||
    original.execution.compatibility == "conflict"
  let conditional = exec.compatibility == "conditional" ||
    original.execution.compatibility == "conditional"
  let ready = p.complete &&
    after.complete &&
    original.complete &&
    deferred_ok &&
    !p.atomicity_changed &&
    p.manual_steps.is_empty() &&
    p.deferred_sql.is_empty() &&
    !exec.review_required &&
    !original.execution.review_required &&
    after.critical_count == 0 &&
    after.statement_count > 0
  let status = if blocked {
    "EXECUTION CONFLICT"
  } else if !p.complete ||
    !original.complete ||
    !after.complete ||
    !deferred_ok ||
    p.atomicity_changed ||
    after.statement_count == 0 {
    "REVIEW REQUIRED"
  } else if conditional {
    "CONDITIONAL"
  } else if !ready {
    "REVIEW REQUIRED"
  } else if after.warning_count > 0 {
    "CAUTION"
  } else {
    "SAFE"
  }
  let can_apply = ready && changed && exec.runner.mode != "unknown"
  @common.obj([
    ("source_sql", @common.quote(p.original)),
    ("sql", @common.quote(p.sql)),
    ("complete", @common.bool(ready)),
    ("can_apply", @common.bool(can_apply)),
    ("decision", decision(original, after, p, ready)),
    ("changed", @common.bool(changed)),
    ("atomicity_changed", @common.bool(p.atomicity_changed)),
    ("manual_steps", @common.strings(p.manual_steps)),
    ("manual_steps_zh", @common.strings(p.manual_steps_zh)),
    ("deferred_sql", @common.strings(p.deferred_sql)),
    ("critical_after", @common.num(after.critical_count)),
    ("status", @common.quote(status)),
    ("original", original.json(pg)),
    ("analysis", after.json(pg)),
  ])
}
