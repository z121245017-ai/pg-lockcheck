///|
/// Execution contracts describe *sending*, not SQL validity or database state.
#derive(Debug)
pub(all) struct Profile {
  mode : String
  splitter : String
  send : String
  outer : Bool
}

///|
pub fn profile(mode : String) -> Profile {
  match mode {
    "statement" | "transaction" =>
      {
        mode,
        splitter: "postgres",
        send: "statement",
        outer: mode == "transaction",
      }
    "batch" | "migrate" =>
      { mode, splitter: "none", send: "file", outer: false, }
    "migrate-multi" =>
      { mode, splitter: "semicolon", send: "fragment", outer: false, }
    _ =>
      { mode: "unknown", splitter: "unknown", send: "unknown", outer: false, }
  }
}

///|
#derive(Debug)
pub(all) struct Issue {
  code : String
  kind : String
  span : @lexer.Span
  zh : String
  en : String
  next_zh : String
  next_en : String
}

///|
pub fn Issue::json(i : Issue) -> String {
  @common.obj([
    ("code", @common.quote(i.code)),
    ("kind", @common.quote(i.kind)),
    ("span", i.span.json()),
    ("zh", @common.quote(i.zh)),
    ("en", @common.quote(i.en)),
    ("next_zh", @common.quote(i.next_zh)),
    ("next_en", @common.quote(i.next_en)),
  ])
}

///|
#derive(Debug)
pub(all) struct Execution {
  runner : Profile
  issues : Array[Issue]
  units : Array[String]
  compatibility : String
  review_required : Bool
}

///|
pub fn Execution::json(e : Execution) -> String {
  let r = e.runner
  @common.obj([
    ("runner", @common.quote(r.mode)),
    ("splitter", @common.quote(r.splitter)),
    ("send", @common.quote(r.send)),
    (
      "outer_transaction",
      if r.mode == "unknown" {
        "null"
      } else {
        @common.bool(r.outer)
      },
    ),
    (
      "connection",
      @common.quote(
        if r.mode == "unknown" {
          "unknown"
        } else {
          "same_session"
        },
      ),
    ),
    ("compatibility", @common.quote(e.compatibility)),
    ("review_required", @common.bool(e.review_required)),
    ("units", @common.arr(e.units)),
    ("issues", @common.arr(e.issues.map(i => i.json()))),
  ])
}

///|
/// Use the lexer to identify real statement terminators. The migrate splitter
/// instead cuts at every literal semicolon, including in skipped comments.
pub fn unsafe_delimiter(sql : String) -> @lexer.Span? {
  let ends = @lexer.lex(sql).tokens.filter(t => {
    t.kind == @lexer.Symbol && t.text == ";"
  })
  let mut line = 1
  let mut col = 1
  let mut j = 0
  for i = 0; i < sql.length(); i = i + 1 {
    let c = @common.unit(sql, i)
    if c == 59 {
      if j >= ends.length() || ends[j].span.start_offset != i {
        return Some({
          start_offset: i,
          end_offset: i + 1,
          start_line: line,
          end_line: line,
          start_col: col,
          end_col: col + 1,
        })
      }
      j += 1
    }
    if c == 10 || (c == 13 && @common.unit(sql, i + 1) != 10) {
      line += 1
      col = 1
    } else {
      col += 1
    }
  }
  None
}

///|
fn partitioned_reindex(st : @parser.Statement, state : @catalog.State) -> Bool {
  guard st.kind is @parser.Maintenance("reindex", [target], _, _) else {
    return false
  }
  match @parser.reindex_scope(st.raw) {
    "table" => state.partitioned(target)
    "index" => state.partitioned_index(target)
    _ => false
  }
}

///|
fn standalone(st : @parser.Statement, state : @catalog.State) -> Bool {
  match st.kind {
    @parser.CreateIndex(i) => i.concurrent
    @parser.DropIndex(_, cc) => cc
    @parser.Maintenance(k, ns, cc, _) =>
      k == "vacuum" ||
      (k == "cluster" && ns.is_empty()) ||
      (
        k == "reindex" &&
        (
          cc ||
          partitioned_reindex(st, state) ||
          ["schema", "system", "database"].contains(
            @parser.reindex_scope(st.raw),
          )
        )
      )
    @parser.AlterTable(_, actions) =>
      actions.any(a => {
        a.kind is @parser.Partition(@parser.DetachConcurrently, _)
      })
    _ => false
  }
}

///|
fn command(st : @parser.Statement, state : @catalog.State) -> String {
  if st.kind is @parser.AlterTable(_, [{ kind: @parser.Partition(op, _), .. }]) {
    return match op {
      @parser.DetachConcurrently => "DETACH PARTITION CONCURRENTLY"
      @parser.Detach => "DETACH PARTITION"
      @parser.Finalize => "DETACH PARTITION FINALIZE"
      @parser.Attach(true) => "ATTACH PARTITION DEFAULT"
      @parser.Attach(false) => "ATTACH PARTITION"
    }
  }
  if standalone(st, state) {
    match st.kind {
      @parser.CreateIndex(_)
      | @parser.DropIndex(_, _)
      | @parser.Maintenance("reindex", _, true, _) => st.tag() + " CONCURRENTLY"
      @parser.Maintenance("reindex", _, false, _) =>
        "REINDEX " + @parser.reindex_scope(st.raw).to_upper()
      _ => st.tag()
    }
  } else if st.kind is @parser.Setting(_, _, true, _) {
    "SET LOCAL"
  } else {
    st.tag()
  }
}

///|
/// Pin the diagnostic to the command keyword, even in multiline statements.
fn pinpoint(st : @parser.Statement) -> @lexer.Span {
  let tokens = @lexer.lex(st.raw).tokens
  let t = if st.kind
    is @parser.AlterTable(
      _,
      [{ kind: @parser.Partition(@parser.Finalize, _), .. }],
    ) {
    tokens.last()
  } else {
    tokens
    .iter()
    .find_first(t => t.kind == @lexer.Word && t.norm == "concurrently")
  }
  guard t is Some(tok) else { return st.span }
  let s = tok.span
  let offset = st.span.start_offset
  let line = st.span.start_line - 1
  let col = if s.start_line == 1 { st.span.start_col - 1 } else { 0 }
  {
    start_offset: offset + s.start_offset,
    end_offset: offset + s.end_offset,
    start_line: line + s.start_line,
    end_line: line + s.end_line,
    start_col: col + s.start_col,
    end_col: col + s.end_col,
  }
}

///|
fn assess_statement(
  issues : Array[Issue],
  r : Profile,
  st : @parser.Statement,
  tx : String,
  count : Int32,
  state : @catalog.State,
) -> Unit {
  let span = st.span
  // Sending a command alone cannot make an unsupported target concurrent.
  // Keep valid non-concurrent commands and ask for a separate rollout plan.
  match st.kind {
    @parser.Maintenance("reindex", _, cc, _) if @parser.reindex_scope(st.raw) ==
      "system" =>
      issues.push({
        code: "EX009",
        kind: if cc {
          "conflict"
        } else {
          "lock"
        },
        span: if cc {
          pinpoint(st)
        } else {
          span
        },
        zh: "PostgreSQL 不支持并发重建系统目录索引。逐句发送也无法解除此限制。",
        en: "PostgreSQL cannot reindex system catalogs concurrently, even in a separate send.",
        next_zh: "确认维护窗口和数据库范围。在事务外单独执行普通 REINDEX SYSTEM，先评估阻塞影响。",
        next_en: "Review blocking and the database scope. Schedule plain REINDEX SYSTEM alone outside a transaction.",
      })
    @parser.CreateIndex(i) if (i.concurrent || !state.is_new(i.table)) &&
      state.partitioned(i.table) =>
      issues.push({
        code: "EX010",
        kind: if i.concurrent {
          "conflict"
        } else {
          "lock"
        },
        span: if i.concurrent {
          pinpoint(st)
        } else {
          span
        },
        zh: "脚本声明了分区父表。PostgreSQL 不允许在父表上直接并发建索引。",
        en: "The script declares a partitioned parent. PostgreSQL cannot build an index on that parent concurrently.",
        next_zh: "核对所有分区及索引定义。分别并发创建子索引，再规划父索引与挂接步骤，或为普通索引安排维护窗口。",
        next_en: "Check each partition and index definition. Plan concurrent child builds and attachment to the parent, or schedule a regular build.",
      })
    @parser.AlterTable(parent, actions) =>
      for a in actions {
        if a.kind is @parser.ValidateConstraint(name) &&
          state.data.dropped_checks.contains((state.key(parent), name)) {
          issues.push({
            code: "EX015",
            kind: "review",
            span: a.span,
            zh: "脚本已删除这个约束，后续没有看到同名约束的重建。继续校验可能报错，跳过校验又会掩盖失败。",
            en: "The script dropped this constraint without a known replacement. Validation may fail. Omitting it would hide the failure.",
            next_zh: "保留校验。确认目标表、约束定义和重建顺序，再执行后续语句。",
            next_en: "Keep the validation. Verify the table, definition and recreation order before continuing.",
          })
        }
        if a.kind is @parser.Partition(op, _) {
          let known_default = state.has_default_partition(parent)
          match op {
            @parser.Finalize =>
              issues.push({
                code: "EX011",
                kind: "review",
                span: pinpoint(st),
                zh: "FINALIZE 只完成已经中断的分离。改成 CONCURRENTLY 会发起新的分离，改变父表能查询到的数据。",
                en: "FINALIZE finishes an interrupted detach. CONCURRENTLY starts a new one and can change the rows visible through the parent.",
                next_zh: "保留原句。核对该父表与子分区在 pg_inherits 中的 inhdetachpending，确认确有待完成的分离。",
                next_en: "Keep FINALIZE. Check pg_inherits.inhdetachpending for this parent and child before finishing the detach.",
              })
            @parser.Detach | @parser.DetachConcurrently => {
              let cc = op == @parser.DetachConcurrently
              issues.push({
                code: if known_default {
                  "EX012"
                } else {
                  "EX013"
                },
                kind: if cc && known_default {
                  "conflict"
                } else if cc {
                  "review"
                } else {
                  "lock"
                },
                span: a.span,
                zh: if known_default && !cc {
                  "普通分离会在父表持有重锁。脚本已挂载 DEFAULT 分区，改成并发分离会失败，之前的挂载可能已经提交。"
                } else if known_default {
                  "脚本已为该父表挂载 DEFAULT 分区，不能并发分离。若分步执行，前面的挂载可能已经提交。"
                } else {
                  "普通分离会持有重锁。并发分离需要两个事务，且父表不能有 DEFAULT 分区。离线分析无法确认现有分区状态。"
                },
                en: if known_default && !cc {
                  "Regular detach locks the parent. The DEFAULT partition prevents a concurrent detach, and its attachment may already have committed."
                } else if known_default {
                  "This script attaches a DEFAULT partition to the same parent. Concurrent detach is forbidden. Earlier sends may already have committed."
                } else {
                  "Regular detach takes a heavy lock. Concurrent detach uses two transactions and requires a parent without a DEFAULT partition. Verify existing partitions."
                },
                next_zh: "保留原文，核对分区归属、默认分区及待完成状态。普通分离请安排锁等待和回滚窗口。",
                next_en: "Preserve the input. Check partition membership, defaults and pending detaches. Plan lock time and recovery for a regular detach.",
              })
            }
            @parser.Attach(_) => ()
          }
        }
      }
    @parser.DropIndex(names, cc) if names.any(n => state.partitioned_index(n)) =>
      issues.push({
        code: "EX014",
        kind: if cc {
          "conflict"
        } else {
          "lock"
        },
        span,
        zh: "脚本中的目标是分区索引。PostgreSQL 不支持并发删除这种索引。",
        en: "This script identifies a partitioned index. PostgreSQL cannot drop it concurrently.",
        next_zh: "核对父索引和子索引的依赖，安排普通删除的锁等待窗口。",
        next_en: "Check dependencies on parent and child indexes and schedule a regular drop.",
      })
    _ => ()
  }
  if standalone(st, state) {
    let name = command(st, state)
    let partitioned = partitioned_reindex(st, state)
    if tx != "autocommit" {
      let reason = match tx {
        "outer" =>
          (
            "运行器用外层事务包住整份迁移。", "The runner wraps the migration in a transaction. ",
          )
        "implicit" =>
          (
            "多条语句整批发送会开启隐式事务。", "PostgreSQL opens an implicit transaction for a multi-command send. ",
          )
        _ =>
          (
            "SQL 自带的事务尚未结束。", "The SQL transaction is still open. ",
          )
      }
      issues.push({
        code: "PG005",
        kind: "conflict",
        span: pinpoint(st),
        zh: reason.0 +
        (if partitioned { "脚本中的目标是分区对象。" } else { "" }) +
        name +
        " 不能在事务块内执行。",
        en: reason.1 +
        (if partitioned { "The target is partitioned. " } else { "" }) +
        name +
        " cannot run in a transaction block.",
        next_zh: "先确认允许分步提交。使用同一连接设置超时，在事务外单独发送该命令，完成后恢复设置。",
        next_en: "Send this command alone with autocommit and no wrapper. Confirm partial commits are acceptable and set timeouts on the same connection.",
      })
    } else if r.mode == "unknown" {
      issues.push({
        code: "EX001",
        kind: "conditional",
        span: pinpoint(st),
        zh: name +
        " 必须单独发送。外层事务" +
        (if count > 1 { "和整批发送" } else { "" }) +
        "会导致冲突。",
        en: name +
        " needs its own send. An outer transaction" +
        (if count > 1 { " or a multi-command batch" } else { "" }) +
        " will fail.",
        next_zh: "确认使用自动提交且没有外层事务，再选择实际的发送方式。",
        next_en: "Confirm autocommit without an outer transaction and select the actual runner.",
      })
    }
  }
  match st.kind {
    @parser.Begin | @parser.Commit | @parser.Rollback => {
      if r.outer || r.mode == "unknown" {
        issues.push({
          code: "EX002",
          kind: if r.outer {
            "review"
          } else {
            "conditional"
          },
          span,
          zh: "SQL 包含事务控制，外层事务与脚本可能争用提交边界。",
          en: "SQL transaction control can interfere with a runner-owned transaction.",
          next_zh: "确认由脚本或运行器中的一方负责提交，核对回滚范围。",
          next_en: "Choose one owner for transaction control and verify the rollback boundary.",
        })
      }
      if @parser.has_keyword(st.raw, "chain") ||
        @parser.has_keyword(st.raw, "prepared") {
        issues.push({
          code: "EX003",
          kind: "review",
          span,
          zh: "无法可靠推演链式或两阶段事务。",
          en: "Chained or prepared transactions are outside this model.",
          next_zh: "请按真实的事务边界逐步核查。",
          next_en: "Review the actual transaction boundaries.",
        })
      }
    }
    @parser.Setting(_, _, true, _) if tx == "autocommit" =>
      issues.push({
        code: "EX004",
        kind: if r.mode == "unknown" {
          "conditional"
        } else {
          "review"
        },
        span,
        zh: "逐句自动提交时，SET LOCAL 对下一条语句无效。它只在同一事务或同一多语句批次中有效。",
        en: "SET LOCAL expires before the next autocommit send. It applies within a transaction or a multi-command batch.",
        next_zh: "确认目标命令允许进入事务。若必须单独执行，请在同一连接设置会话超时并在完成后恢复。",
        next_en: "Check whether the command allows a transaction. For standalone work, set and restore session timeouts on one connection.",
      })
    @parser.DropIndex(ns, true) if ns.length() != 1 ||
      @parser.has_keyword(st.raw, "cascade") =>
      issues.push({
        code: "EX005",
        kind: "conflict",
        span,
        zh: "并发删索引只允许一个目标，且不支持 CASCADE。",
        en: "Concurrent index drops require one target and cannot cascade.",
        next_zh: "逐个检查索引依赖，再分别安排删除。",
        next_en: "Review dependencies and schedule each drop separately.",
      })
    @parser.Lock(_, _) | @parser.Savepoint(_) if tx == "autocommit" ||
      (tx == "implicit" && st.kind is @parser.Savepoint(_)) =>
      issues.push({
        code: "EX006",
        kind: if r.mode == "unknown" {
          "conditional"
        } else {
          "conflict"
        },
        span,
        zh: "此命令需要显式事务块。",
        en: "This command requires an explicit transaction block.",
        next_zh: "确认事务起止位置及锁的释放时间。",
        next_en: "Verify explicit transaction boundaries and lock lifetime.",
      })
    _ => ()
  }
}

///|
fn unit_json(start : Int32, end : Int32, commands : Array[String]) -> String {
  @common.obj([
    ("start_offset", @common.num(start)),
    ("end_offset", @common.num(end)),
    ("commands", @common.arr(commands)),
  ])
}

///|
/// Offsets reference the exact input (UTF-16, exclusive end). Never
/// reconstruct source by concatenating tags or parsed statement text.
fn send_units(
  sql : String,
  r : Profile,
  stmts : Array[@parser.Statement],
  commands : Array[String],
  broken : Bool,
) -> Array[String] {
  if r.mode == "unknown" || stmts.is_empty() {
    return []
  }
  if r.send == "file" {
    return [unit_json(0, sql.length(), commands)]
  }
  let units : Array[String] = []
  if r.send == "fragment" {
    let mut start = 0
    let mut idx = 0
    for i = 0; i <= sql.length(); i = i + 1 {
      if i == sql.length() || @common.unit(sql, i) == 59 {
        let end = (i + 1).min(sql.length())
        if start < end &&
          (
            i < sql.length() ||
            @common.slice(sql, start, end).trim().length() > 0
          ) {
          let group = []
          if !broken &&
            idx < stmts.length() &&
            stmts[idx].span.start_offset < end {
            group.push(commands[idx])
            idx += 1
          }
          units.push(unit_json(start, end, group))
        }
        start = end
      }
    }
  } else {
    for i, st in stmts {
      units.push(
        unit_json(st.span.start_offset, st.span.end_offset, [commands[i]]),
      )
    }
  }
  units
}

///|
fn execution(
  sql : String,
  parsed : @parser.Parsed,
  r : Profile,
  commands : Array[String],
  issues : Array[Issue],
  diagnostics : Array[Diagnostic],
  errors : Array[@parser.ParseDiagnostic],
  covered : Bool,
) -> Execution {
  let stmts = parsed.statements
  let mut broken = false
  if r.mode == "migrate-multi" || r.mode == "unknown" {
    if unsafe_delimiter(sql) is Some(span) {
      broken = true
      issues.insert(0, {
        code: "EX007",
        kind: if r.mode == "unknown" {
          "conditional"
        } else {
          "review"
        },
        span,
        zh: "这里的分号在注释或引号内。golang-migrate 的多语句模式仍会切开它，执行内容可能改变。",
        en: "A semicolon in a comment or quoted token still splits the file in golang-migrate multi-statement mode.",
        next_zh: "保留原文。改用能识别 SQL 的逐句发送，或确认整批发送兼容后再执行。",
        next_en: "Keep the input intact. Use a SQL-aware splitter or verify compatibility with a single batch.",
      })
    }
  }
  if !covered {
    let span = if errors.length() > 0 {
      errors[0].span
    } else {
      stmts
      .iter()
      .find_first(s => s.kind is @parser.OtherStmt(_))
      .map(s => s.span)
      .unwrap_or({
        start_line: 1,
        start_col: 1,
        start_offset: 0,
        end_line: 1,
        end_col: 1,
        end_offset: 0,
      })
    }
    if !issues.any(i => i.code == "EX004") ||
      errors.length() > 1 ||
      stmts.any(s => s.kind is @parser.OtherStmt(_)) {
      issues.push({
        code: "COVERAGE",
        kind: "review",
        span,
        zh: "解析、版本或事务状态超出支持范围。",
        en: "Parse, version or transaction coverage is incomplete.",
        next_zh: "查看结构诊断，修正 SQL 或逐句核对未覆盖的部分。",
        next_en: "Inspect the findings and verify unsupported commands separately.",
      })
    }
  }
  for d in diagnostics {
    if d.rule_id == "PG012" {
      issues.push({
        code: "PG012",
        kind: "lock",
        span: d.span,
        zh: "添加约束与验证在同一事务内。验证可以成功，但添加时的重锁要等到提交才释放。",
        en: "Validation may succeed, but the heavy lock taken by ADD remains until commit.",
        next_zh: "先提交 ADD … NOT VALID，再用独立事务 VALIDATE。核对已有数据和分步提交的影响。",
        next_en: "Commit ADD … NOT VALID before validating separately. Check existing data and partial commits.",
      })
    }
  }
  if r.mode == "unknown" && stmts.length() > 1 && issues.is_empty() {
    issues.push({
      code: "EX008",
      kind: "conditional",
      span: stmts[0].span,
      zh: "逐句提交可提前释放锁，整批或外层事务会延长持锁。跨连接时 SET 不能保护后续命令。",
      en: "Per-statement commits release locks earlier. A batch or wrapper retains them. SET cannot protect another connection.",
      next_zh: "确认连接是否复用、何时提交，以及运行器如何切分文件。",
      next_en: "Confirm connection reuse, commit boundaries and file splitting.",
    })
  }
  let compatibility = if issues.any(i => i.kind == "conflict") {
    "conflict"
  } else if issues.any(i => i.kind == "review") {
    "review"
  } else if issues.any(i => i.kind == "conditional") {
    "conditional"
  } else {
    "compatible"
  }
  {
    runner: r,
    issues,
    compatibility,
    review_required: !issues.is_empty() || !covered,
    units: send_units(sql, r, stmts, commands, broken),
  }
}
