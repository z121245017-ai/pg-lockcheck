///|
fn hold(sql : String, zh : String, en : String) -> Plan {
  {
    original: sql,
    sql,
    manual_steps_zh: [zh],
    manual_steps: [en],
    deferred_sql: [],
    atomicity_changed: false,
    complete: false,
  }
}

///|
fn guard_lines(parsed : @parser.Parsed) -> Array[String] {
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
  out
}

///|
/// Only direct column builds qualify. Predicates, expressions, optional
/// creation, unique builds and custom access methods need a recovery plan.
fn ordinary_index(st : @parser.Statement) -> Bool {
  guard st.kind is @parser.CreateIndex(ix) else { return false }
  if ix.unique || ix.conditional || ix.partial || !ix.simple || ix.concurrent {
    return false
  }
  let tokens = @lexer.lex(st.raw).tokens
  tokens.length() > 2 &&
  tokens[1].norm == "index" &&
  tokens[tokens.length() - 1].text == ")" &&
  tokens.filter(t => t.text == ")").length() == 1 &&
  !tokens.any(t => {
    t.kind == @lexer.Word &&
    ["using", "only", "include", "with", "tablespace"].contains(t.norm)
  })
}

///|
/// Independent postcondition for automatically applicable SQL. Strip only
/// the exact generated guard prefix and the permitted insertions, then
/// compare the entire source. A final catalog comparison alone cannot
/// detect an omitted failing operation or two equal names across lifetimes.
fn Plan::preserves_intent(p : Plan, source : @parser.Parsed) -> Bool {
  let guards = guard_lines(source)
  let prefix = if guards.is_empty() { "" } else { guards.join("\n") + "\n" }
  if p.sql.length() < prefix.length() ||
    @common.slice(p.sql, 0, prefix.length()) != prefix {
    return false
  }
  let body = @common.slice(p.sql, prefix.length(), p.sql.length())
  if body == p.original {
    return true
  }
  let target = @parser.parse(body)
  if !target.diagnostics.is_empty() ||
    target.statements.length() != source.statements.length() {
    return false
  }
  let mut pos = 0
  let pieces : Array[String] = []
  for idx, st in target.statements {
    let original = source.statements[idx]
    if original.raw == st.raw {
      continue
    }
    guard st.kind is @parser.CreateIndex(ix) else { return false }
    if !ix.concurrent || !ordinary_index(original) {
      return false
    }
    let tokens = @lexer.lex(st.raw).tokens
    if tokens.length() < 3 ||
      tokens[2].kind != @lexer.Word ||
      tokens[2].norm != "concurrently" {
      return false
    }
    let start = st.span.start_offset + tokens[1].span.end_offset
    let end = st.span.start_offset + tokens[2].span.end_offset
    if @common.slice(body, start, end) != " CONCURRENTLY" {
      return false
    }
    pieces.push(@common.slice(body, pos, start))
    pos = end
  }
  pieces.push(@common.slice(body, pos, body.length()))
  pieces.join("") == p.original
}

///|
fn Plan::certify(p : Plan, source : @parser.Parsed) -> Plan {
  if p.complete && p.original != p.sql && !p.preserves_intent(source) {
    return hold(
      p.original,
      "无法逐句确认原始操作、顺序和校验条件均得到保留。请对照原文逐项审核。",
      "Could not verify preservation of all operations, ordering and checks. Review the original migration.",
    )
  }
  p
}
