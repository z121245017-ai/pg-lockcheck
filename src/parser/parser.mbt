///|
#derive(Debug)
suberror ParseError {
  Invalid(String)
}

///|
priv struct Cursor {
  ts : Array[@lexer.Token]
  mut pos : Int32
}

///|
fn Cursor::peek(c : Cursor) -> String {
  c.ts
  .get(c.pos)
  .map(t => {
    if t.kind == @lexer.Word || t.kind == @lexer.Symbol {
      t.norm
    } else {
      ""
    }
  })
  .unwrap_or("")
}

///|
fn Cursor::eat(c : Cursor, s : String) -> Bool {
  if c.peek() == s && c.pos < c.ts.length() {
    c.pos += 1
    true
  } else {
    false
  }
}

///|
fn Cursor::expect(c : Cursor, s : String) -> Unit raise ParseError {
  if !c.eat(s) {
    raise Invalid("Expected " + s)
  }
}

///|
fn Cursor::ident(c : Cursor) -> String raise ParseError {
  match c.ts.get(c.pos) {
    Some(t) if t.kind == @lexer.Word || t.kind == @lexer.QuotedIdentifier => {
      c.pos += 1
      t.norm
    }
    _ => raise Invalid("Expected identifier")
  }
}

///|
fn Cursor::name(c : Cursor) -> Name raise ParseError {
  let parts = [c.ident()]
  while c.eat(".") {
    parts.push(c.ident())
  }
  { parts, }
}

///|
fn Cursor::rest(c : Cursor) -> Array[@lexer.Token] {
  c.ts[c.pos:].to_owned()
}

///|
pub fn render(ts : Array[@lexer.Token]) -> String {
  ts.map(t => t.text).join(" ")
}

///|
fn keyword(t : @lexer.Token, s : String) -> Bool {
  t.kind == @lexer.Word && t.norm == s
}

///|
fn has(ts : Array[@lexer.Token], s : String) -> Bool {
  ts.any(t => keyword(t, s))
}

///|
fn span(ts : Array[@lexer.Token]) -> @lexer.Span {
  let first = ts[0].span
  let last = ts[ts.length() - 1].span
  {
    start_offset: first.start_offset,
    end_offset: last.end_offset,
    start_line: first.start_line,
    start_col: first.start_col,
    end_line: last.end_line,
    end_col: last.end_col,
  }
}

///|
fn split(
  ts : Array[@lexer.Token],
) -> Array[Array[@lexer.Token]] raise ParseError {
  let out : Array[Array[@lexer.Token]] = []
  let mut start = 0
  let stack : Array[String] = []
  for i, t in ts {
    if t.kind == @lexer.Symbol {
      if t.text == "(" || t.text == "[" {
        stack.push(t.text)
      } else if t.text == ")" || t.text == "]" {
        let expected = if t.text == ")" { "(" } else { "[" }
        if stack.pop() != Some(expected) {
          raise Invalid("Mismatched closing delimiter")
        }
      }
    }
    if stack.is_empty() && t.kind == @lexer.Symbol && t.text == "," {
      if start == i {
        raise Invalid("Empty clause")
      }
      out.push(ts[start:i].to_owned())
      start = i + 1
    }
  }
  if !stack.is_empty() {
    raise Invalid("Unclosed delimiter")
  }
  if start < ts.length() {
    out.push(ts[start:].to_owned())
  } else if ts.length() > 0 {
    raise Invalid("Trailing comma")
  }
  out
}

///|
fn Cursor::group(c : Cursor) -> Array[@lexer.Token] raise ParseError {
  c.expect("(")
  let start = c.pos
  let mut depth = 1
  while c.pos < c.ts.length() {
    let p = c.peek()
    if p == "(" {
      depth += 1
    } else if p == ")" {
      depth -= 1
    }
    c.pos += 1
    if depth == 0 {
      return c.ts[start:c.pos - 1].to_owned()
    }
  }
  raise Invalid("Unclosed parenthesis")
}

///|
fn names(ts : Array[@lexer.Token]) -> Array[String] raise ParseError {
  split(ts).map(part => {
    let c = Cursor::{ ts: part, pos: 0, }
    c.ident()
  })
}

///|
pub fn expression(ts : Array[@lexer.Token]) -> Expr {
  let mut kind = Constant
  for i, t in ts {
    if keyword(t, "current_timestamp") ||
      keyword(t, "current_date") ||
      keyword(t, "current_time") {
      if kind == Constant {
        kind = Stable
      }
    }
    if (t.kind == @lexer.Word || t.kind == @lexer.QuotedIdentifier) &&
      ts.get(i + 1).map(x => x.text == "(").unwrap_or(false) {
      let custom = t.kind == @lexer.QuotedIdentifier ||
        (
          i > 0 &&
          ts[i - 1].text == "." &&
          (i < 2 || ts[i - 2].norm != "pg_catalog")
        )
      if custom {
        if kind != Volatile {
          kind = Unknown
        }
      } else if [
          "clock_timestamp", "random", "gen_random_uuid", "uuid_generate_v4", "nextval",
          "setval",
        ].contains(t.norm) {
        kind = Volatile
      } else if ["now", "transaction_timestamp", "statement_timestamp"].contains(
          t.norm,
        ) {
        if kind == Constant {
          kind = Stable
        }
      } else if !["numeric", "varchar", "cast"].contains(t.norm) &&
        kind != Volatile {
        kind = Unknown
      }
    }
  }
  { raw: render(ts), kind, non_null: !has(ts, "null") && !ts.is_empty(), }
}

///|
fn is_serial_name(s : String) -> Bool {
  ["smallserial", "serial", "bigserial", "serial2", "serial4", "serial8"].contains(
    s,
  )
}

///|
fn is_serial_type(ts : Array[@lexer.Token]) -> Bool {
  if ts.any(t => t.text == "[") {
    return false
  }
  if ts.length() == 1 {
    let t = ts[0]
    (t.kind == @lexer.Word || t.kind == @lexer.QuotedIdentifier) &&
    is_serial_name(t.norm)
  } else if ts.length() == 3 {
    let s = ts[0]
    let dot = ts[1]
    let t = ts[2]
    (s.kind == @lexer.Word || s.kind == @lexer.QuotedIdentifier) &&
    s.norm == "pg_catalog" &&
    dot.kind == @lexer.Symbol &&
    dot.text == "." &&
    (t.kind == @lexer.Word || t.kind == @lexer.QuotedIdentifier) &&
    is_serial_name(t.norm)
  } else {
    false
  }
}

///|
fn parse_type(ts : Array[@lexer.Token]) -> ColumnType {
  let raw = render(ts)
  let first = ts.get(0).map(t => t.norm).unwrap_or("")
  if ts.any(t => t.text == "[") {
    return Named(raw)
  }
  if first == "varchar" || (first == "character" && has(ts, "varying")) {
    let n = ts
      .iter()
      .find_first(t => t.kind == @lexer.Number)
      .map(t => decimal(t.text))
    if n.map(v => v <= 0).unwrap_or(false) {
      Named(raw)
    } else {
      Varchar(n)
    }
  } else if ts.length() == 1 {
    match first {
      "text" => Text
      "inet" => Inet
      "cidr" => Cidr
      _ => Named(raw)
    }
  } else {
    Named(raw)
  }
}

///|
pub fn decimal(s : String) -> Int32 {
  let mut n = 0
  for ch in s.iter() {
    let x = ch.to_int() - 48
    if x >= 0 && x <= 9 && n < 100000000 {
      n = n * 10 + x
    } else {
      return -1
    }
  }
  n
}

///|
fn constraint(c : Cursor, inline_col : String?) -> Constraint raise ParseError {
  let start = c.pos
  let name = if c.eat("constraint") { c.ident() } else { "" }
  let kind = if c.eat("primary") {
    c.expect("key")
    PrimaryKey
  } else if c.eat("unique") {
    Unique
  } else if c.eat("foreign") {
    c.expect("key")
    ForeignKey
  } else if c.eat("references") {
    c.pos -= 1
    ForeignKey
  } else if c.eat("check") {
    Check
  } else if c.eat("not") {
    c.expect("null")
    NotNull
  } else {
    raise Invalid("Expected constraint kind")
  }
  let mut columns : Array[String] = inline_col.map(x => [x]).unwrap_or([])
  let mut parent = None
  let mut check_column = None
  let mut using_index = None
  if kind == Check {
    let body = c.group()
    if body.length() == 4 &&
      keyword(body[1], "is") &&
      keyword(body[2], "not") &&
      keyword(body[3], "null") &&
      (body[0].kind == @lexer.Word || body[0].kind == @lexer.QuotedIdentifier) {
      check_column = Some(body[0].norm)
    }
  } else if kind == NotNull {
    if inline_col is Some(col) {
      columns = [col]
    } else {
      columns = [c.ident()]
    }
    check_column = columns.get(0)
  } else if c.peek() == "(" {
    columns = names(c.group())
  }
  if kind == ForeignKey {
    c.expect("references")
    parent = Some(c.name())
    if c.peek() == "(" {
      ignore(c.group())
    }
  }
  if c.eat("using") {
    c.expect("index")
    using_index = Some(c.name())
  }
  let rest = c.rest()
  let not_valid = token_pair(rest, "not", "valid")
  let enforced = !token_pair(rest, "not", "enforced")
  if (kind == Unique || kind == PrimaryKey || kind == ForeignKey) &&
    columns.is_empty() &&
    using_index == None {
    raise Invalid("Constraint columns or USING INDEX missing")
  }
  // Constraint suffixes are preserved in raw SQL; only exact not-null checks prove scan avoidance.
  c.pos = c.ts.length()
  {
    name,
    kind,
    columns,
    parent,
    not_valid,
    enforced,
    using_index,
    check_column,
    raw: render(c.ts[start:].to_owned()),
  }
}

///|
fn column(ts : Array[@lexer.Token]) -> Column raise ParseError {
  let c = Cursor::{ ts, pos: 0, }
  let name = c.ident()
  let start = c.pos
  let mut depth = 0
  while c.pos < ts.length() {
    let s = c.peek()
    if depth == 0 &&
      [
        "default", "not", "null", "constraint", "primary", "unique", "references",
        "check", "generated",
      ].contains(s) {
      break
    }
    if s == "(" || s == "[" {
      depth += 1
    }
    if s == ")" || s == "]" {
      depth -= 1
    }
    c.pos += 1
  }
  if start == c.pos {
    raise Invalid("Column type missing")
  }
  let type_tokens = ts[start:c.pos].to_owned()
  let type_sql = render(type_tokens)
  let serial = is_serial_type(type_tokens)
  let mut default_expr = None
  let mut not_null = false
  let mut generated = false
  let constraints : Array[Constraint] = []
  while c.pos < ts.length() {
    if c.eat("default") {
      let a = c.pos
      let mut dep = 0
      while c.pos < ts.length() {
        let s = c.peek()
        if dep == 0 &&
          [
            "not", "null", "constraint", "primary", "unique", "references", "check",
            "generated",
          ].contains(s) &&
          c.pos > a {
          break
        }
        if s == "(" {
          dep += 1
        }
        if s == ")" {
          dep -= 1
        }
        c.pos += 1
      }
      if a == c.pos {
        raise Invalid("DEFAULT expression missing")
      }
      default_expr = Some(expression(ts[a:c.pos].to_owned()))
    } else if c.eat("not") {
      c.expect("null")
      not_null = true
    } else if c.eat("null") {
      ()
    } else if c.eat("generated") {
      generated = true
      c.pos = ts.length()
    } else {
      let rest = c.rest()
      let mut end = rest.length()
      let mut dep = 0
      for i, t in rest {
        if t.text == "(" {
          dep += 1
        }
        if t.text == ")" {
          dep -= 1
        }
        if i > 0 &&
          dep == 0 &&
          t.kind == @lexer.Word &&
          (
            [
              "constraint", "primary", "unique", "references", "check", "generated",
            ].contains(t.norm) ||
            (t.norm == "default" && rest[i - 1].norm != "set") ||
            (
              t.norm == "not" &&
              rest.get(i + 1).map(x => keyword(x, "null")).unwrap_or(false)
            )
          ) {
          end = i
          break
        }
      }
      let part = Cursor::{ ts: rest[:end].to_owned(), pos: 0, }
      constraints.push(constraint(part, Some(name)))
      c.pos += end
    }
  }
  {
    name,
    typ: parse_type(type_tokens),
    type_sql,
    default_expr,
    not_null,
    generated,
    serial,
    constraints,
  }
}

///|
fn alter(ts : Array[@lexer.Token]) -> Action raise ParseError {
  let c = Cursor::{ ts, pos: 0, }
  let kind = if c.eat("add") {
    if ["constraint", "foreign", "check", "unique", "primary", "not"].contains(
        c.peek(),
      ) {
      AddConstraint(constraint(c, None))
    } else {
      ignore(c.eat("column"))
      if c.eat("if") {
        c.expect("not")
        c.expect("exists")
      }
      AddColumn(column(c.rest()))
    }
  } else if c.eat("drop") {
    if c.eat("constraint") {
      if c.eat("if") {
        c.expect("exists")
      }
      DropConstraint(c.ident())
    } else {
      ignore(c.eat("column"))
      if c.eat("if") {
        c.expect("exists")
      }
      DropColumn(c.ident())
    }
  } else if c.eat("alter") {
    ignore(c.eat("column"))
    let col = c.ident()
    if c.eat("set") {
      if c.eat("not") {
        c.expect("null")
        SetNotNull(col)
      } else if c.eat("default") {
        SetDefault(col, Some(expression(c.rest())))
      } else if c.eat("data") {
        c.expect("type")
        let t = c.rest()
        SetType(col, parse_type(t), render(t), has(t, "using"))
      } else {
        OtherAction(render(ts))
      }
    } else if c.eat("drop") {
      if c.eat("not") {
        c.expect("null")
        DropNotNull(col)
      } else {
        c.expect("default")
        SetDefault(col, None)
      }
    } else if c.eat("type") {
      let t = c.rest()
      let end = t.search_by(p => keyword(p, "using")).unwrap_or(t.length())
      SetType(col, parse_type(t[:end].to_owned()), render(t), end < t.length())
    } else {
      OtherAction(render(ts))
    }
  } else if c.eat("validate") {
    c.expect("constraint")
    ValidateConstraint(c.ident())
  } else if c.eat("rename") {
    if c.eat("to") {
      RenameTable(c.ident())
    } else {
      ignore(c.eat("column"))
      let old = c.ident()
      c.expect("to")
      RenameColumn(old, c.ident())
    }
  } else if c.peek() == "attach" || c.peek() == "detach" {
    let op = c.peek()
    c.pos += 1
    c.expect("partition")
    let n = c.name()
    Partition(op, n, has(c.rest(), "concurrently"))
  } else if c.peek() == "enable" || c.peek() == "disable" {
    Trigger(render(ts))
  } else {
    OtherAction(render(ts))
  }
  { kind, raw: render(ts), span: span(ts), }
}

///|
fn parse_stmt(ts : Array[@lexer.Token]) -> Stmt raise ParseError {
  let c = Cursor::{ ts, pos: 0, }
  let head = c.peek()
  c.pos += 1
  match head {
    "begin" => Begin
    "start" => {
      c.expect("transaction")
      Begin
    }
    "commit" | "end" => Commit
    "rollback" | "abort" => {
      ignore(c.eat("work"))
      if c.eat("to") {
        ignore(c.eat("savepoint"))
        RollbackTo(c.ident())
      } else {
        Rollback
      }
    }
    "savepoint" => Savepoint(c.ident())
    "release" => {
      ignore(c.eat("savepoint"))
      Release(c.ident())
    }
    "set" | "reset" => {
      let is_local = c.eat("local")
      ignore(c.eat("session"))
      let name = c.ident()
      ignore(c.eat("="))
      ignore(c.eat("to"))
      Setting(name, render(c.rest()), is_local, head == "reset")
    }
    "create" => {
      let unique = c.eat("unique")
      ignore(c.eat("temp") || c.eat("temporary") || c.eat("unlogged"))
      if c.eat("table") {
        let conditional = c.eat("if")
        if conditional {
          c.expect("not")
          c.expect("exists")
        }
        let table = c.name()
        let body = c.group()
        let columns : Array[Column] = []
        let constraints : Array[Constraint] = []
        for part in split(body) {
          let pc = Cursor::{ ts: part, pos: 0, }
          if ["constraint", "primary", "unique", "foreign", "check"].contains(
              pc.peek(),
            ) {
            constraints.push(constraint(pc, None))
          } else {
            columns.push(column(part))
          }
        }
        CreateTable(
          table,
          columns,
          constraints,
          has(c.rest(), "partition"),
          conditional,
        )
      } else if c.eat("index") {
        let concurrent = c.eat("concurrently")
        if c.eat("if") {
          c.expect("not")
          c.expect("exists")
        }
        let name = c.name()
        c.expect("on")
        ignore(c.eat("only"))
        let table = c.name()
        if c.eat("using") {
          ignore(c.ident())
        }
        let parts = split(c.group())
        if parts.is_empty() {
          raise Invalid("Index column list is empty")
        }
        let columns = parts.map(p => p[0].norm)
        let simple = parts.all(p => {
          p.length() == 1 &&
          (p[0].kind == @lexer.Word || p[0].kind == @lexer.QuotedIdentifier)
        })
        CreateIndex({
          name,
          table,
          columns,
          concurrent,
          unique,
          partial: has(c.rest(), "where"),
          simple,
        })
      } else {
        OtherStmt(head)
      }
    }
    "alter" =>
      if !c.eat("table") {
        OtherStmt(head)
      } else {
        if c.eat("if") {
          c.expect("exists")
        }
        ignore(c.eat("only"))
        let table = c.name()
        let parts = split(c.rest())
        if parts.is_empty() {
          raise Invalid("ALTER action missing")
        }
        AlterTable(table, parts.map(alter))
      }
    "drop" => {
      let index = c.eat("index")
      if !index && !c.eat("table") {
        OtherStmt(head)
      } else {
        let concurrent = c.eat("concurrently")
        if c.eat("if") {
          c.expect("exists")
        }
        let tables = [c.name()]
        while c.eat(",") {
          tables.push(c.name())
        }
        if index {
          DropIndex(tables, concurrent)
        } else {
          DropTable(tables)
        }
      }
    }
    "update" | "insert" | "delete" => {
      ignore(c.eat("into") || c.eat("from"))
      ignore(c.eat("only"))
      Dml(head, c.name())
    }
    "lock" => {
      ignore(c.eat("table"))
      ignore(c.eat("only"))
      let tables = [c.name()]
      while c.eat(",") {
        tables.push(c.name())
      }
      c.expect("in")
      let modes : Array[String] = []
      while c.pos < ts.length() && c.peek() != "mode" {
        modes.push(c.peek())
        c.pos += 1
      }
      c.expect("mode")
      Lock(tables, modes.join(" "))
    }
    "vacuum" | "cluster" | "truncate" | "reindex" => {
      let full = has(c.rest(), "full")
      let concurrent = has(c.rest(), "concurrently")
      if c.peek() == "(" {
        ignore(c.group())
      }
      while [
              "full", "verbose", "analyze", "concurrently", "table", "index", "only",
            ].contains(c.peek()) {
        c.pos += 1
      }
      let tables : Array[Name] = []
      if c.pos < ts.length() {
        tables.push(c.name())
        while c.eat(",") {
          tables.push(c.name())
        }
      }
      Maintenance(head, tables, concurrent, full)
    }
    _ => OtherStmt(head)
  }
}

///|
pub fn parse(sql : String) -> Parsed {
  let lexed = @lexer.lex(sql)
  let diagnostics = lexed.diagnostics.map(d => ParseDiagnostic::{
    message: d.message,
    span: d.span,
  })
  let statements : Array[Statement] = []
  let mut start = 0
  let ts = lexed.tokens
  for i = 0; i <= ts.length(); i = i + 1 {
    if i == ts.length() || (ts[i].kind == @lexer.Symbol && ts[i].text == ";") {
      if start < i {
        let part = ts[start:i].to_owned()
        let loc = span(part)
        let raw = @common.slice(sql, loc.start_offset, loc.end_offset)
        let kind = try {
          ignore(split(part))
          parse_stmt(part)
        } catch {
          Invalid(msg) => {
            diagnostics.push({ message: msg, span: loc, })
            OtherStmt("invalid")
          }
        }
        statements.push({ kind, raw, span: loc, })
      }
      start = i + 1
    }
  }
  { statements, diagnostics, }
}

///|
pub fn render_index_concurrent(sql : String) -> String {
  let ts = @lexer.lex(sql).tokens
  let found = ts.search_by(t => keyword(t, "index"))
  if found is Some(i) {
    let before = render(ts[:i + 1].to_owned())
    before + " CONCURRENTLY " + render(ts[i + 1:].to_owned())
  } else {
    ""
  }
}

///|
pub fn concurrent_reindex(sql : String) -> String {
  let ts = @lexer.lex(sql).tokens
  if has(ts, "concurrently") {
    return sql
  }
  if ts.length() < 3 {
    return sql
  }
  render(ts[:2].to_owned()) + " CONCURRENTLY " + render(ts[2:].to_owned())
}

///|
fn token_pair(ts : Array[@lexer.Token], a : String, b : String) -> Bool {
  let mut found = false
  for i, t in ts {
    if keyword(t, a) && ts.get(i + 1).map(x => keyword(x, b)).unwrap_or(false) {
      found = true
    }
  }
  found
}

///|
pub fn has_keyword(sql : String, word : String) -> Bool {
  has(@lexer.lex(sql).tokens, word)
}
