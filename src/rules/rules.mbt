///|
#derive(Debug, Eq)
pub(all) enum Severity {
  Critical
  Warning
  Info
}

///|
pub fn Severity::text(s : Severity) -> String {
  match s {
    Critical => "Critical"
    Warning => "Warning"
    Info => "Info"
  }
}

///|
#derive(Debug)
pub(all) struct Diagnostic {
  rule_id : String
  slug : String
  severity : Severity
  lock : Int32
  span : @lexer.Span
  message_zh : String
  message_en : String
  fix_hint : String
  pg_version_note : String
  statement_index : Int32
}

///|
pub fn Diagnostic::json(d : Diagnostic) -> String {
  @common.obj([
    ("rule_id", @common.quote(d.rule_id)),
    ("slug", @common.quote(d.slug)),
    ("severity", @common.quote(d.severity.text())),
    ("lock_mode", @common.quote(@locks.names()[d.lock])),
    ("blocks_reads", @common.bool(@locks.conflict(d.lock, 0))),
    ("blocks_writes", @common.bool(@locks.conflict(d.lock, 2))),
    ("pg_version_note", @common.quote(d.pg_version_note)),
    ("span", d.span.json()),
    ("message_zh", @common.quote(d.message_zh)),
    ("message_en", @common.quote(d.message_en)),
    ("fix_hint", @common.quote(d.fix_hint)),
    ("statement_index", @common.num(d.statement_index)),
  ])
}

///|
fn rule(id : Int32) -> (String, String, String, String) {
  match id {
    1 =>
      (
        "missing-lock-timeout", "重锁操作缺少不超过 5s 的有效锁等待上限",
        "Heavy lock without an effective lock timeout of at most 5s", "SET lock_timeout = '2s'; use short isolated transactions; retry after abort.",
      )
    2 =>
      (
        "missing-statement-timeout", "DDL、索引或回填缺少执行时长上限",
        "DDL, index build or backfill lacks a statement timeout", "SET statement_timeout = '30s'; tune to measured work and use bounded backfills.",
      )
    3 =>
      (
        "require-concurrent-index-creation", "普通建索引持有 SHARE 锁，阻塞写入",
        "Non-concurrent index build blocks writes", "Check partitions, keys and cleanup after failure before considering a concurrent build outside a transaction.",
      )
    4 =>
      (
        "require-concurrent-index-deletion", "普通删除索引需要 ACCESS EXCLUSIVE 锁",
        "Non-concurrent index drop takes AccessExclusive", "Check partitions, dependencies and CASCADE before considering a concurrent drop outside a transaction.",
      )
    5 =>
      (
        "concurrent-op-in-transaction", "此命令不能在事务块内执行", "This command cannot run in a transaction block",
        "Send the command alone outside a transaction. Review the change in atomicity.",
      )
    6 =>
      (
        "volatile-default-table-rewrite", "默认值或生成列可能触发表重写",
        "Default or generated column can rewrite the table", "Add nullable column first, set future default separately, backfill bounded batches; now() is STABLE.",
      )
    7 =>
      (
        "adding-not-nullable-field", "新非空列缺少已知安全且非 NULL 的默认值",
        "New required column lacks a known safe non-null default", "Add nullable column, backfill, validate a not-null proof, then constrain.",
      )
    8 =>
      (
        "setting-not-null-full-scan", "缺少已验证非空证明，SET NOT NULL 会在重锁下扫描",
        "SET NOT NULL scans without a validated not-null proof", "PG12+: add CHECK NOT VALID, commit, validate, commit, SET NOT NULL. PG18: named NOT NULL NOT VALID.",
      )
    9 =>
      (
        "changing-column-type-rewrite", "类型变更缺少免重写证明", "Type change has no known no-rewrite proof",
        "Use shadow-column expand/contract with application dual writes and reviewed conversion.",
      )
    10 =>
      (
        "adding-fk-without-not-valid", "外键会立即校验存量数据并锁住父子表",
        "Foreign key immediately validates existing rows and locks both relations",
        "ADD ... FOREIGN KEY ... NOT VALID; commit; VALIDATE separately.",
      )
    11 =>
      (
        "adding-check-without-not-valid", "CHECK 约束在 ACCESS EXCLUSIVE 下扫描存量数据",
        "CHECK validates existing rows under AccessExclusive", "ADD CHECK ... NOT VALID; commit; VALIDATE in a separate transaction.",
      )
    12 =>
      (
        "validate-in-same-transaction", "NOT VALID 与 VALIDATE 同事务，先前重锁仍未释放",
        "Validation in the adding transaction retains the earlier heavy lock", "Commit the ADD NOT VALID transaction before validation.",
      )
    13 =>
      (
        "foreign-key-missing-index", "脚本中没有可证明覆盖外键前导列的索引",
        "No usable leading-column child index is known from this script", "Verify the real catalog or create a non-partial leading-column index concurrently.",
      )
    14 =>
      (
        "adding-unique-without-using-index", "UNIQUE/PRIMARY KEY 直接构建索引并持重锁",
        "UNIQUE/PRIMARY KEY builds an index under a heavy lock", "Build a unique index concurrently, then attach USING INDEX; validate data uniqueness first.",
      )
    15 =>
      (
        "ban-destructive-drop", "删除可能破坏仍在运行的旧版应用",
        "Destructive drop may break old application versions", "Defer contract until old readers/writers are retired and recovery is approved.",
      )
    16 =>
      (
        "ban-rename-breaking-live-app", "直接重命名会打断旧 SQL", "Direct rename can break live application SQL",
        "Expand with compatible names, migrate clients, then schedule contract.",
      )
    17 =>
      (
        "detach-partition-without-concurrently", "普通分离分区会在父表持有重锁",
        "Regular partition detach takes a heavy parent lock", "Verify default partitions and the recovery plan before considering two-transaction concurrent detach.",
      )
    18 =>
      (
        "ban-heavy-maintenance-lock", "维护操作持高冲突锁，可能阻断线上流量",
        "Heavy maintenance can block live traffic", "Check exclusion indexes and transaction restrictions before scheduling REINDEX. TRUNCATE needs explicit operational approval.",
      )
    19 =>
      (
        "mixed-ddl-and-dml-backfill", "DDL 与回填同事务，事务持锁时间被延长",
        "DDL and backfill in one transaction extend heavy-lock lifetime", "Commit DDL promptly; backfill in independent bounded batches with monitoring.",
      )
    _ =>
      (
        "multi-table-lock-deadlock-risk", "单事务涉及多张存量表重锁或显式独占锁",
        "Multiple existing-table heavy locks or explicit exclusive locking", "Use short transactions and a consistent global lock order; deadlock is a possibility, not a prediction.",
      )
  }
}

///|
fn emit(
  out : Array[Diagnostic],
  id : Int32,
  sev : Severity,
  lock : Int32,
  span : @lexer.Span,
  index : Int32,
  pg : Int32,
  note : String,
) -> Unit {
  let r = rule(id)
  let rule_id = "PG" + id.to_string().pad_start(3, '0')
  if !out.any(d => {
      d.rule_id == rule_id &&
      d.span.start_offset == span.start_offset &&
      d.statement_index == index
    }) {
    out.push({
      rule_id,
      slug: r.0,
      severity: sev,
      lock,
      span,
      message_zh: r.1,
      message_en: r.2,
      fix_hint: r.3,
      pg_version_note: "PG " + pg.to_string() + ": " + note,
      statement_index: index,
    })
  }
}

///|
pub fn safe_default(e : @parser.Expr?, pg : Int32) -> Bool {
  match e {
    Some(v) =>
      pg >= 11 &&
      (v.kind == @parser.Constant || v.kind == @parser.Stable) &&
      v.non_null
    None => false
  }
}

///|
pub fn fast_default(e : @parser.Expr?, pg : Int32) -> Bool {
  match e {
    Some(v) =>
      pg >= 11 && (v.kind == @parser.Constant || v.kind == @parser.Stable)
    None => true
  }
}

///|
pub fn safe_type(
  old : @parser.ColumnType?,
  new : @parser.ColumnType,
  using_expr : Bool,
) -> Bool {
  if using_expr {
    return false
  }
  match (old, new) {
    (Some(@parser.Varchar(Some(a))), @parser.Varchar(Some(b))) => b >= a
    (Some(@parser.Varchar(_)), @parser.Varchar(None)) => true
    (Some(@parser.Varchar(_)), @parser.Text) => true
    (Some(@parser.Text), @parser.Varchar(None)) => true
    (Some(@parser.Cidr), @parser.Inet) => true
    (Some(a), b) => a == b
    _ => false
  }
}

///|
fn constraints(
  out : Array[Diagnostic],
  c : @parser.Constraint,
  n : @parser.Name,
  state : @catalog.State,
  loc : @lexer.Span,
  idx : Int32,
  pg : Int32,
  exempt : Bool,
) -> Unit {
  let lock = if c.kind == @parser.ForeignKey { 5 } else { 7 }
  if c.kind == @parser.ForeignKey {
    if !exempt && !c.not_valid {
      emit(
        out,
        10,
        Critical,
        lock,
        loc,
        idx,
        pg,
        "Immediate validation; parent and child locks",
      )
    }
    if !exempt && !state.index_covers(n, c.columns) {
      emit(
        out,
        13,
        Warning,
        lock,
        loc,
        idx,
        pg,
        "Unknown pre-existing indexes are not assumed absent",
      )
    }
  } else if !exempt && c.kind == @parser.Check && !c.not_valid && c.enforced {
    emit(
      out,
      11,
      Critical,
      lock,
      loc,
      idx,
      pg,
      "Use separate transactions to reduce lock lifetime",
    )
  } else if !exempt && c.kind == @parser.NotNull {
    if pg < 18 || !c.not_valid {
      emit(
        out,
        8,
        Critical,
        lock,
        loc,
        idx,
        pg,
        "Native NOT NULL NOT VALID requires PG18",
      )
    }
  } else if !exempt &&
    (c.kind == @parser.Unique || c.kind == @parser.PrimaryKey) &&
    c.using_index == None {
    emit(
      out,
      14,
      Critical,
      lock,
      loc,
      idx,
      pg,
      "Attach a prebuilt unique index",
    )
  }
}

///|
#derive(Debug)
pub(all) struct Analysis {
  execution : Execution
  diagnostics : Array[Diagnostic]
  snapshots : Array[String]
  parse_errors : Array[@parser.ParseDiagnostic]
  unknown_count : Int32
  final_state : String
  queue : String
  queue_lock : Int32
  critical_count : Int32
  warning_count : Int32
  info_count : Int32
  statement_count : Int32
  complete : Bool
}

///|
pub fn analyze(sql : String, pg : Int32, long_sec : Int32) -> Analysis {
  analyze_in(sql, pg, long_sec, "statement")
}

///|
pub fn analyze_in(
  sql : String,
  pg : Int32,
  long_sec : Int32,
  mode : String,
) -> Analysis {
  let parsed = @parser.parse(sql)
  let runner = profile(mode)
  let batch = runner.send == "file" && parsed.statements.length() > 1
  let issues : Array[Issue] = []
  let commands : Array[String] = []
  let mut explicit = false
  let state = @catalog.initial()
  let out : Array[Diagnostic] = []
  let snapshots : Array[String] = []
  let errors = parsed.diagnostics.copy()
  let mut unknown = 0
  let mut queue_lock = 0
  let mut queue_timeout : Int32? = None
  let mut queue_wait = -1
  for idx, st in parsed.statements {
    // A multi-command simple Query starts an implicit block even if
    // the command following COMMIT is the last one in that message.
    let opening = st.kind is @parser.Begin
    let promote = opening && state.in_tx && !explicit && batch
    if !state.in_tx && (runner.outer || (batch && !opening)) {
      state.start_tx()
    }
    let tx = if explicit || opening {
      "sql"
    } else if runner.outer {
      "outer"
    } else if batch {
      "implicit"
    } else {
      "autocommit"
    }
    assess_statement(issues, runner, st, tx, parsed.statements.length(), state)
    commands.push(
      @common.obj([
        ("tag", @common.quote(command(st, state))),
        ("index", @common.num(idx)),
        (
          "tx",
          @common.quote(
            if runner.mode == "unknown" && tx == "autocommit" {
              "unknown"
            } else {
              tx
            },
          ),
        ),
        ("span", st.span.json()),
      ]),
    )
    let requests = @locks.requests(st, pg)
    let mut max_lock = 0
    let mut online_lock = 0
    let mut all_new = !requests.is_empty()
    let creating = match st.kind {
      @parser.CreateTable(_, _, _, _, _) => true
      _ => false
    }
    for pair in requests {
      max_lock = max_lock.max(pair.1)
      let mut is_new = state.is_new(pair.0) || creating
      match st.kind {
        @parser.DropIndex(_, _) => {
          let ix = state.data.indexes
            .iter()
            .find_first(x => x.key == state.key(pair.0))
          is_new = ix
            .map(x => state.in_tx && state.created.contains(x.table))
            .unwrap_or(false)
        }
        _ => ()
      }
      if !is_new {
        all_new = false
        online_lock = online_lock.max(pair.1)
      }
    }
    if standalone(st, state) && state.in_tx {
      emit(
        out,
        5,
        Critical,
        max_lock,
        pinpoint(st),
        idx,
        pg,
        "Transaction context: " + tx,
      )
    }
    if online_lock >= 4 {
      let limit = state.lock_timeout().unwrap_or(0)
      if limit <= 0 || limit > 5000 {
        emit(
          out,
          1,
          Critical,
          online_lock,
          st.span,
          idx,
          pg,
          "Timeout limits waiting, not execution or all queueing",
        )
      }
    }
    let timed_work = match st.kind {
      @parser.CreateIndex(_) | @parser.Dml(_, _) => true
      _ => online_lock >= 3
    }
    if !all_new && timed_work && state.statement_timeout().unwrap_or(0) <= 0 {
      emit(
        out,
        2,
        Warning,
        max_lock,
        st.span,
        idx,
        pg,
        "Separate statement execution budget",
      )
    }
    if online_lock == 7 {
      let limit = state.lock_timeout().unwrap_or(0)
      let wait = if limit > 0 {
        limit.min(long_sec.max(0).min(30) * 1000)
      } else {
        long_sec.max(0).min(30) * 1000
      }
      if wait > queue_wait {
        queue_wait = wait
        queue_lock = 7
        queue_timeout = state.lock_timeout()
      }
    }
    match st.kind {
      @parser.CreateIndex(i) =>
        if !i.concurrent && !state.is_new(i.table) {
          emit(
            out,
            3,
            Critical,
            4,
            st.span,
            idx,
            pg,
            "SHARE blocks RowExclusive writes",
          )
        }
      @parser.DropIndex(_, cc) =>
        if !cc && !all_new {
          emit(
            out,
            4,
            Critical,
            7,
            st.span,
            idx,
            pg,
            "Unknown index owner conservatively treated as existing",
          )
        }
      @parser.AlterTable(n, actions) => {
        let exempt = state.is_new(n)
        for a in actions {
          let lock = @locks.action_lock(a.kind, pg)
          match a.kind {
            @parser.AddColumn(c) if !exempt => {
              if c.generated ||
                c.serial ||
                (
                  c.default_expr != None &&
                  !fast_default(c.default_expr, pg) &&
                  c.default_expr
                  .map(e => e.raw.to_lower() != "null")
                  .unwrap_or(false)
                ) {
                emit(
                  out,
                  6,
                  Critical,
                  lock,
                  a.span,
                  idx,
                  pg,
                  if c.serial {
                    "SERIAL/BIGSERIAL/SMALLSERIAL (serial2/serial4/serial8) expands to NOT NULL DEFAULT nextval(...), a volatile default that rewrites existing tables"
                  } else {
                    "PG11+ non-volatile defaults are fast; now() is STABLE; unknown functions require review"
                  },
                )
              }
              if c.not_null && !safe_default(c.default_expr, pg) {
                emit(
                  out,
                  7,
                  Critical,
                  lock,
                  a.span,
                  idx,
                  pg,
                  "Existing rows require a non-null value",
                )
              }
              for cst in c.constraints {
                constraints(out, cst, n, state, a.span, idx, pg, false)
              }
            }
            @parser.SetNotNull(col) if !exempt => {
              let dropping_proof = actions.any(action => {
                match action.kind {
                  @parser.DropConstraint(name) =>
                    state.data.checks.any(c => {
                      c.table == state.key(n) &&
                      c.name == name &&
                      c.column == Some(col)
                    })
                  _ => false
                }
              })
              if pg < 12 || !state.proved_not_null(n, col) || dropping_proof {
                emit(
                  out,
                  8,
                  Critical,
                  lock,
                  a.span,
                  idx,
                  pg,
                  "PG12+ skips scan only with an already validated proof",
                )
              }
            }
            @parser.SetType(col, typ, _, using_expr) if !exempt => {
              let safe = safe_type(state.column_type(n, col), typ, using_expr)
              emit(
                out,
                9,
                if safe {
                  Info
                } else {
                  Critical
                },
                lock,
                a.span,
                idx,
                pg,
                if safe {
                  "Known binary-compatible widening; AccessExclusive is still required"
                } else {
                  "Source type or conversion is unknown or requires rewrite"
                },
              )
            }
            @parser.AddConstraint(c) =>
              constraints(out, c, n, state, a.span, idx, pg, exempt)
            @parser.ValidateConstraint(name) if !exempt =>
              if state.same_tx_constraint(n, name) ||
                actions.any(prior => {
                  match prior.kind {
                    @parser.AddConstraint(c) => c.name == name && c.not_valid
                    _ => false
                  }
                }) {
                emit(
                  out,
                  12,
                  Critical,
                  state.held_mode().max(5),
                  a.span,
                  idx,
                  pg,
                  "Earlier ADD lock is held to transaction end",
                )
              }
            @parser.DropColumn(_) | @parser.DropConstraint(_) if !exempt =>
              if a.kind is @parser.DropColumn(_) {
                emit(
                  out,
                  15,
                  Critical,
                  7,
                  a.span,
                  idx,
                  pg,
                  "Application compatibility cannot be proven offline",
                )
              }
            @parser.RenameTable(_) | @parser.RenameColumn(_, _) if !exempt =>
              emit(
                out,
                16,
                Critical,
                7,
                a.span,
                idx,
                pg,
                "Requires application rollout coordination",
              )
            @parser.Partition(op, _) => {
              if (op == @parser.DetachConcurrently || op == @parser.Finalize) &&
                pg < 14 {
                errors.push({
                  message: "DETACH CONCURRENTLY and FINALIZE require PG14+",
                  span: a.span,
                })
              }
              if op == @parser.Detach && pg >= 14 && !exempt {
                emit(
                  out,
                  17,
                  Critical,
                  7,
                  a.span,
                  idx,
                  pg,
                  "Regular detach preserves one transaction. Check default partitions before considering concurrent detach",
                )
              }
            }
            @parser.OtherAction(_) => {
              unknown += 1
              errors.push({
                message: "Unsupported ALTER action; review required",
                span: a.span,
              })
            }
            _ => ()
          }
        }
      }
      @parser.CreateTable(n, cols, cons, _, _) => {
        for c in cons {
          if c.kind == @parser.ForeignKey {
            if c.parent is Some(parent) {
              if !state.is_new(parent) && state.lock_timeout().unwrap_or(0) <= 0 {
                emit(
                  out,
                  1,
                  Critical,
                  5,
                  st.span,
                  idx,
                  pg,
                  "New child does not exempt an existing referenced parent",
                )
              }
            }
          }
        }
        for col in cols {
          for c in col.constraints {
            constraints(out, c, n, state, st.span, idx, pg, true)
          }
        }
      }
      @parser.DropTable(_) if !all_new =>
        emit(
          out,
          15,
          Critical,
          7,
          st.span,
          idx,
          pg,
          "Destructive contract requires application retirement",
        )
      @parser.Maintenance(k, targets, cc, full) => {
        if k == "reindex" && targets.is_empty() && pg < 18 {
          errors.push({
            message: "Omitted database name verified only on PG18. Specify the database to check this version.",
            span: st.span,
          })
        }
        if k == "truncate" ||
          k == "cluster" ||
          (k == "vacuum" && full) ||
          (k == "reindex" && !cc) {
          emit(
            out,
            18,
            Critical,
            7,
            st.span,
            idx,
            pg,
            "No online safety guarantee from a timeout alone",
          )
        }
        if cc && k == "reindex" && pg < 12 {
          errors.push({
            message: "REINDEX CONCURRENTLY requires PG12+",
            span: st.span,
          })
        }
      }
      @parser.Lock(_, m) if @locks.mode(m) >= 6 =>
        emit(
          out,
          20,
          Critical,
          @locks.mode(m),
          st.span,
          idx,
          pg,
          "Explicit high-conflict lock",
        )
      @parser.OtherStmt(_) => unknown += 1
      _ => ()
    }
    let before = state.json()
    let notes = if promote { [] } else { state.apply(st, pg) }
    match st.kind {
      @parser.Begin => explicit = true
      @parser.Commit | @parser.Rollback => explicit = false
      _ => ()
    }
    if state.in_tx && state.dml && !state.ddl.is_empty() {
      emit(
        out,
        19,
        Critical,
        state.held_mode(),
        st.span,
        idx,
        pg,
        "Order-independent DDL + UPDATE/DELETE detection",
      )
    }
    if state.in_tx && state.ddl.length() > 1 {
      emit(
        out,
        20,
        Critical,
        state.held_mode(),
        st.span,
        idx,
        pg,
        "Multiple relations; inspect consistent lock acquisition order",
      )
    }
    for note in notes {
      errors.push({ message: note, span: st.span, })
    }
    snapshots.push(
      @common.obj([
        ("statement_index", @common.num(idx)),
        ("kind", @common.quote(st.tag())),
        ("raw", @common.quote(st.raw)),
        ("span", st.span.json()),
        ("lock_mode", @common.quote(@locks.names()[max_lock])),
        ("lock_index", @common.num(max_lock)),
        (
          "exempted_reason",
          if all_new {
            @common.quote("created_in_current_tx")
          } else {
            "null"
          },
        ),
        ("before", before),
        ("after", state.json()),
      ]),
    )
  }
  if state.in_tx && !explicit {
    state.clear_tx()
  }
  if state.in_tx && !parsed.statements.is_empty() {
    errors.push({
      message: "Explicit transaction remains open at end of script",
      span: parsed.statements[parsed.statements.length() - 1].span,
    })
  }
  let critical_count = out.filter(d => d.severity == Critical).length()
  let warning_count = out.filter(d => d.severity == Warning).length()
  let info_count = out.filter(d => d.severity == Info).length()
  let complete = !parsed.statements.is_empty() &&
    errors.is_empty() &&
    unknown == 0 &&
    pg >= 11 &&
    pg <= 18
  {
    execution: execution(
      sql, parsed, runner, commands, issues, out, errors, complete,
    ),
    diagnostics: out,
    snapshots,
    parse_errors: errors,
    unknown_count: unknown,
    final_state: state.json(),
    queue_lock,
    queue: @locks.queue_json(queue_lock, long_sec, queue_timeout),
    critical_count,
    warning_count,
    info_count,
    statement_count: parsed.statements.length(),
    complete,
  }
}

///|
pub fn Analysis::json(a : Analysis, pg : Int32) -> String {
  let lock_critical = a.diagnostics
    .filter(d => d.severity == Critical && d.rule_id != "PG005")
    .length()
  @common.obj([
    ("schema_version", "2"),
    (
      "lock_risk",
      @common.obj([
        ("critical", @common.num(lock_critical)),
        ("warnings", @common.num(a.warning_count)),
        ("coverage_complete", @common.bool(a.complete)),
      ]),
    ),
    ("execution", a.execution.json()),
    ("pg_version", @common.num(pg)),
    (
      "status",
      @common.quote(
        if a.execution.compatibility == "conflict" {
          "EXECUTION CONFLICT"
        } else if a.execution.compatibility == "conditional" {
          "CONDITIONAL"
        } else if a.execution.review_required {
          "REVIEW REQUIRED"
        } else if a.critical_count > 0 {
          "OUTAGE RISK"
        } else if !a.complete {
          "REVIEW REQUIRED"
        } else if a.warning_count > 0 {
          "CAUTION"
        } else {
          "SAFE"
        },
      ),
    ),
    ("complete", @common.bool(a.complete)),
    ("critical_count", @common.num(a.critical_count)),
    ("warning_count", @common.num(a.warning_count)),
    ("info_count", @common.num(a.info_count)),
    ("statement_count", @common.num(a.statement_count)),
    ("unknown_count", @common.num(a.unknown_count)),
    ("diagnostics", @common.arr(a.diagnostics.map(d => d.json()))),
    (
      "parse_diagnostics",
      @common.arr(
        a.parse_errors.map(d => {
          @common.obj([
            ("message", @common.quote(d.message)),
            ("span", d.span.json()),
          ])
        }),
      ),
    ),
    ("snapshots", @common.arr(a.snapshots)),
    ("final_catalog", a.final_state),
    ("queue_timeline", a.queue),
    (
      "scope",
      @common.quote(
        "Static script-only model; no data, real catalog, application compatibility or migration success proof",
      ),
    ),
  ])
}
