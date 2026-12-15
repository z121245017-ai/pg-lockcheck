///|
/// Select one lead diagnostic for both the CLI and workbench. Keep all
/// other findings in the two reports, including independent lock risks.
fn decision(
  before : @rules.Analysis,
  after : @rules.Analysis,
  p : Plan,
  ready : Bool,
) -> String {
  let a = before.execution
  let b = after.execution
  let changed = p.sql != p.original
  for kind in ["conflict", "review", "lock", "conditional"] {
    if before.statement_count == 0 && before.parse_errors.is_empty() {
      break
    }
    for target in ["original", "preview"] {
      let e = if target == "original" { a } else { b }
      if e.issues.iter().find_first(i => i.kind == kind) is Some(i) {
        let prefix = if target == "original" { "原句" } else { "改写后" }
        let title = match kind {
          _ if i.code == "EX011" =>
            ("仅完成待处理的分离", "Finish a pending detach only")
          _ if i.code == "EX012" && kind == "lock" =>
            ("保留普通分离", "Keep the regular detach")
          _ if i.code == "EX012" =>
            (
              "DEFAULT 分区阻止并发分离", "A DEFAULT partition prevents concurrent detach",
            )
          _ if i.code == "EX013" =>
            ("先确认分区状态", "Verify partition state")
          _ if i.code == "EX015" =>
            ("核对已删除的约束", "Check the dropped constraint")
          _ if i.code == "EX014" =>
            (
              "分区索引不能并发删除", "Partitioned indexes cannot be dropped concurrently",
            )
          _ if i.code == "EX009" =>
            (
              "系统目录不能并发重建", "System catalogs cannot be reindexed concurrently",
            )
          _ if i.code == "EX010" =>
            (
              "分区父表不能并发建索引", "Concurrent builds cannot target a partitioned parent",
            )
          "conflict" =>
            if i.code == "PG005" && e.runner.send == "file" {
              (
                prefix + "无法整批执行",
                "Cannot run " +
                (if target == "preview" {
                  "the rewrite"
                } else {
                  "the original"
                }) +
                " as one batch",
              )
            } else {
              (prefix + "与执行方式冲突", "Execution conflict")
            }
          "lock" =>
            (
              "验证时仍持有重锁", "Heavy lock retained through validation",
            )
          "conditional" =>
            ("需要确认执行方式", "Confirm how the file is sent")
          _ =>
            if i.code == "EX007" {
              ("分号会切开 SQL 原文", "The runner splits inside SQL")
            } else {
              ("需要人工复核", "Review needed")
            }
        }
        let risk = before.diagnostics
          .iter()
          .find_first(d => d.rule_id == "PG003" || d.rule_id == "PG010")
        let extra = if target == "preview" && risk is Some(d) {
          (d.message_zh + "。", d.message_en + ". ")
        } else {
          ("", "")
        }
        return @common.obj([
          ("target", @common.quote(target)),
          ("code", @common.quote(i.code)),
          ("span", i.span.json()),
          ("kind", @common.quote(kind)),
          ("title_zh", @common.quote(title.0)),
          ("title_en", @common.quote(title.1)),
          ("zh", @common.quote(extra.0 + i.zh)),
          ("en", @common.quote(extra.1 + i.en)),
          ("next_zh", @common.quote(i.next_zh)),
          ("next_en", @common.quote(i.next_en)),
        ])
      }
    }
  }
  let risk = before.diagnostics
    .iter()
    .find_first(d => d.severity == @rules.Critical && d.rule_id != "PG001")
  let first = if risk is Some(d) { Some(d) } else { before.diagnostics.get(0) }
  let (title, en, why, reason, next, hint) = if before.statement_count == 0 {
    (
      "粘贴迁移 SQL 开始检查", "Paste SQL to begin", "尚未识别出可检查的语句。",
      "No commands detected.", "输入 SQL 或选择示例。", "Enter SQL or choose an example.",
    )
  } else if !ready && !changed && p.manual_steps.length() > 0 {
    (
      "保留原句，需人工复核",
      "Keep the original and review",
      p.manual_steps_zh[0],
      p.manual_steps[0],
      "核对前置条件和失败后的对象状态，再安排执行。",
      "Check preconditions and object state after failure before scheduling the migration.",
    )
  } else if !ready && p.atomicity_changed {
    (
      "需要确认分步提交", "Confirm partial commits", "预览改变了事务或语句边界。后续失败时，已提交的更改不会自动回滚。",
      "The preview changes statement or transaction boundaries. Earlier commits survive later failures.",
      "先核对数据、依赖和重试方案，再分步执行。检查下方待审步骤。",
      "Check data, dependencies and recovery. Review the steps below before splitting the work.",
    )
  } else if !ready {
    (
      "仍有步骤需要复核", "Manual work remains", "预览尚未覆盖完整迁移，或重验仍发现风险。",
      "The preview is incomplete or still has blocking findings.", "检查待审 SQL、结构诊断及回填要求。不要只执行前置步骤。",
      "Review deferred SQL, findings and backfill needs. Do not run the prefix alone.",
    )
  } else if changed &&
    before.diagnostics.any(d => d.rule_id == "PG003") &&
    @parser.parse(p.original).statements.any(st => {
      match st.kind {
        @parser.AlterTable(_, actions) =>
          actions.any(a => a.kind is @parser.ValidateConstraint(_))
        _ => false
      }
    }) {
    (
      "保留校验，逐句建索引", "Keep validation and send separately", "改写保留每次显式校验及原有顺序。历史数据违反约束时，校验仍会失败，之前已提交的操作不会回滚。",
      "Each explicit validation stays in order. Invalid existing data still fails the check. Earlier commits survive.",
      "先核对存量数据和分区状态。使用同一连接，遇错停止，结束后恢复超时设置。并发建索引失败后检查无效索引。",
      "Check existing rows and partitions. Stop on error, restore timeouts on the same connection and check for invalid indexes after a failed build.",
    )
  } else if changed && before.diagnostics.any(d => d.rule_id == "PG003") {
    (
      "改写后可逐句执行", "Send the rewrite separately", "普通建索引会阻塞写入。逐句自动提交后，并发建索引可以单独执行。",
      "A regular index build blocks writes. Separate autocommit sends let the concurrent build run alone.",
      "确认目标不是分区父表。同一连接设置超时，完成后恢复。失败后先检查是否留下无效索引。",
      "Rule out a partitioned parent. Set and restore timeouts on one connection. Check for an invalid index after failure.",
    )
  } else if changed {
    (
      "改写通过执行检查", "Rewrite passes this check", "在当前发送方式下，改写未触发已知的执行冲突或阻断规则。",
      "The selected runner introduces no known conflict or blocking finding in the preview.",
      "按实际耗时调整超时值，在同一连接执行并恢复会话设置。应用只会更新编辑器。",
      "Tune timeouts, use the same connection and restore session settings. Apply edits the local SQL only.",
    )
  } else if before.diagnostics.any(d => d.rule_id == "PG002") {
    (
      "建议保留原句", "Keep the original SQL", "未发现执行冲突，脚本没有有效的执行超时。保留原句可避免添加额外命令。",
      "No execution conflict found. No statement timeout is evident. The original is preserved without additional SET commands.",
      "确认会话超时符合预期。如需单独设置，在同一连接先发送 SET，再执行原句并恢复设置。",
      "Check session timeouts. If necessary send SET separately on the same connection, then run the original and restore settings.",
    )
  } else {
    (
      "未发现执行冲突", "No execution conflict found", "已保留原句。当前模式下无需自动改写。",
      "The input is unchanged. No automatic rewrite is needed for this runner.",
      "查看结构诊断，并用实际数据核对约束、耗时及应用兼容性。",
      "Review findings and check constraints, timing and application compatibility with representative data.",
    )
  }
  @common.obj([
    ("target", "\"original\""),
    ("code", @common.quote(first.map(d => d.rule_id).unwrap_or(""))),
    ("span", first.map(d => d.span.json()).unwrap_or("null")),
    (
      "kind",
      @common.quote(
        if !ready {
          "review"
        } else if after.warning_count > 0 {
          "warning"
        } else {
          "ok"
        },
      ),
    ),
    ("title_zh", @common.quote(title)),
    ("title_en", @common.quote(en)),
    ("zh", @common.quote(why)),
    ("en", @common.quote(reason)),
    ("next_zh", @common.quote(next)),
    ("next_en", @common.quote(hint)),
  ])
}
