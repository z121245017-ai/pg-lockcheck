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
fn slice_tokens(sql : String, ts : Array[@lexer.Token]) -> String {
  if ts.is_empty() {
    ""
  } else {
    let first = ts[0].span.start_offset
    let last = ts[ts.length() - 1].span.end_offset
    @common.slice(sql, first, last)
  }
}

///|
fn no_space_before(s : String) -> Bool {
  [".", ",", ")", "]", "::", "->", "->>", "#>", "#>>"].contains(s)
}

///|
fn no_space_after(s : String) -> Bool {
  [".", "(", "[", "::", "->", "->>", "#>", "#>>"].contains(s)
}

///|
pub fn render(ts : Array[@lexer.Token]) -> String {
  let out = StringBuilder()
  let mut prev : @lexer.Token? = None
  for t in ts {
    if prev is Some(p) {
      let tight = (p.kind == @lexer.Symbol && no_space_after(p.text)) ||
        (t.kind == @lexer.Symbol && no_space_before(t.text)) ||
        (
          (p.kind == @lexer.Word || p.kind == @lexer.QuotedIdentifier) &&
          t.kind == @lexer.Symbol &&
          (t.text == "(" || t.text == "[")
        )
      if !tight {
        out.write_string(" ")
      }
    }
    out.write_string(t.text)
    prev = Some(t)
  }
  out.to_string()
}

///|
fn is_binary_only_op(s : String) -> Bool {
  [
    "=", ">", "<", ">=", "<=", "<>", "!=", "::", ":", "||", "->", "->>", "#>", "#>>",
    "@>", "<@", "&&", "<<", ">>", "/", "%", "^", "|", "&", "!~", "!~*", "~*", "?|",
    "?&", ":=", "=>", "@?", "@@", "<<=", ">>=",
  ].contains(s)
}

///|
fn is_op_prefix_blocker(s : String) -> Bool {
  is_binary_only_op(s) || ["+", "-", "*", "!", "~", "."].contains(s)
}

///|
fn validate_expr(
  ts : Array[@lexer.Token],
  context : String,
) -> Unit raise ParseError {
  if ts.is_empty() {
    raise Invalid("Empty " + context + " expression")
  }
  for i, t in ts {
    if t.kind == @lexer.Symbol && is_binary_only_op(t.text) {
      if i == 0 || i == ts.length() - 1 {
        raise Invalid("Malformed operator in " + context + " expression")
      }
      let prev = ts[i - 1]
      let next = ts[i + 1]
      if prev.kind == @lexer.Symbol &&
        (
          prev.text == "(" ||
          prev.text == "[" ||
          prev.text == "," ||
          is_op_prefix_blocker(prev.text)
        ) {
        raise Invalid(
          "Malformed operator sequence in " + context + " expression",
        )
      }
      if next.kind == @lexer.Symbol &&
        (next.text == ")" || next.text == "]" || next.text == ",") {
        raise Invalid(
          "Malformed trailing operator in " + context + " expression",
        )
      }
    }
  }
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
fn expression_with_raw(ts : Array[@lexer.Token], raw : String) -> Expr {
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
  { raw, kind, non_null: !has(ts, "null") && !ts.is_empty(), }
}

///|
pub fn expression(ts : Array[@lexer.Token]) -> Expr {
  expression_with_raw(ts, render(ts))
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
fn parse_type(sql : String, ts : Array[@lexer.Token]) -> ColumnType {
  let raw = slice_tokens(sql, ts)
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
fn constraint(
  sql : String,
  c : Cursor,
  inline_col : String?,
) -> Constraint raise ParseError {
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
    validate_expr(body, "CHECK")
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
    raw: slice_tokens(sql, c.ts[start:].to_owned()),
  }
}

///|
fn column(sql : String, ts : Array[@lexer.Token]) -> Column raise ParseError {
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
  let type_sql = slice_tokens(sql, type_tokens)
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
      let expr_tokens = ts[a:c.pos].to_owned()
      validate_expr(expr_tokens, "DEFAULT")
      default_expr = Some(
        expression_with_raw(expr_tokens, slice_tokens(sql, expr_tokens)),
      )
    } else if c.eat("not") {
      c.expect("null")
      not_null = true
    } else if c.eat("null") {
      ()
    } else if c.eat("generated") {
      // Consume the generation clause only. An inline REFERENCES may follow.
      generated = true
      let always = c.eat("always")
      if !always {
        c.expect("by")
        c.expect("default")
      }
      c.expect("as")
      if c.eat("identity") {
        if c.peek() == "(" {
          ignore(c.group())
        }
      } else {
        if !always {
          raise Invalid("Expected IDENTITY after GENERATED BY DEFAULT AS")
        }
        validate_expr(c.group(), "GENERATED")
        if !c.eat("stored") {
          ignore(c.eat("virtual"))
        }
      }
    } else {
      let rest = c.rest()
      let mut end = rest.length()
      // CONSTRAINT <name> introduces the following kind, including REFERENCES.
      let kind_at = if keyword(rest[0], "constraint") { 2 } else { 0 }
      let mut dep = 0
      for i, t in rest {
        if t.text == "(" {
          dep += 1
        }
        if t.text == ")" {
          dep -= 1
        }
        if i > kind_at &&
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
      constraints.push(constraint(sql, part, Some(name)))
      c.pos += end
    }
  }
  {
    name,
    typ: parse_type(sql, type_tokens),
    type_sql,
    default_expr,
    not_null,
    generated,
    serial,
    constraints,
  }
}

///|
fn alter(sql : String, ts : Array[@lexer.Token]) -> Action raise ParseError {
  let c = Cursor::{ ts, pos: 0, }
  let raw_all = slice_tokens(sql, ts)
  let kind = if c.eat("add") {
    if ["constraint", "foreign", "check", "unique", "primary", "not"].contains(
        c.peek(),
      ) {
      AddConstraint(constraint(sql, c, None))
    } else {
      ignore(c.eat("column"))
      if c.eat("if") {
        c.expect("not")
        c.expect("exists")
      }
      AddColumn(column(sql, c.rest()))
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
        let expr_tokens = c.rest()
        validate_expr(expr_tokens, "DEFAULT")
        SetDefault(
          col,
          Some(expression_with_raw(expr_tokens, slice_tokens(sql, expr_tokens))),
        )
      } else if c.eat("data") {
        c.expect("type")
        let t = c.rest()
        let end = t.search_by(p => keyword(p, "using")).unwrap_or(t.length())
        if end < t.length() {
          validate_expr(t[end + 1:].to_owned(), "USING")
        }
        SetType(
          col,
          parse_type(sql, t[:end].to_owned()),
          slice_tokens(sql, t),
          end < t.length(),
        )
      } else {
        OtherAction(raw_all)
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
      if end < t.length() {
        validate_expr(t[end + 1:].to_owned(), "USING")
      }
      SetType(
        col,
        parse_type(sql, t[:end].to_owned()),
        slice_tokens(sql, t),
        end < t.length(),
      )
    } else {
      OtherAction(raw_all)
    }
  } else if c.eat("validate") {
    c.expect("constraint")
    let name = c.ident()
    if c.pos != ts.length() {
      raise Invalid("Unexpected suffix after VALIDATE CONSTRAINT")
    }
    ValidateConstraint(name)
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
    let action = if op == "attach" {
      if c.eat("default") {
        PartitionOp::Attach(true)
      } else {
        c.expect("for")
        c.expect("values")
        if !["from", "in", "with"].contains(c.peek()) {
          raise Invalid("Unsupported ATTACH PARTITION bound")
        }
        // Retain the full bound in Action.raw. Do not infer options from
        // identifiers or literals in the bound expression.
        c.pos = ts.length()
        Attach(false)
      }
    } else if c.eat("finalize") {
      Finalize
    } else if c.eat("concurrently") {
      DetachConcurrently
    } else {
      Detach
    }
    if c.pos != ts.length() {
      raise Invalid("Unsupported partition operation suffix")
    }
    Partition(action, n)
  } else if c.peek() == "enable" || c.peek() == "disable" {
    Trigger(raw_all)
  } else {
    OtherAction(raw_all)
  }
  { kind, raw: raw_all, span: span(ts), }
}

///|
fn parse_stmt(sql : String, ts : Array[@lexer.Token]) -> Stmt raise ParseError {
  let c = Cursor::{ ts, pos: 0, }
  let head = c.peek()
  c.pos += 1
  if head == "" {
    return OtherStmt("unknown")
  }
  match head {
    "begin" => Begin
    "start" => {
      c.expect("transaction")
      Begin
    }
    "commit" | "end" => Commit
    "rollback" | "abort" => {
      ignore(c.eat("work") || c.eat("transaction"))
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
      Setting(name, slice_tokens(sql, c.rest()), is_local, head == "reset")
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
            constraints.push(constraint(sql, pc, None))
          } else {
            columns.push(column(sql, part))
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
        let conditional = c.eat("if")
        if conditional {
          c.expect("not")
          c.expect("exists")
        }
        // PostgreSQL chooses the index schema from the table. Only an
        // unconditional creation can omit the name.
        let name = if c.peek() == "on" {
          if conditional {
            raise Invalid("IF NOT EXISTS requires an explicit index name")
          }
          Name::{ parts: [], }
        } else {
          let ident = c.ident()
          if c.peek() == "." {
            raise Invalid("Qualify the indexed table, not the index name")
          }
          Name::{ parts: [ident], }
        }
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
        for part in parts {
          validate_expr(part, "INDEX")
        }
        let columns = parts.map(p => p[0].norm)
        let simple = parts.all(p => {
          p.length() == 1 &&
          (p[0].kind == @lexer.Word || p[0].kind == @lexer.QuotedIdentifier)
        })
        let tail = c.rest()
        if tail.search_by(t => keyword(t, "where")) is Some(wi) {
          validate_expr(tail[wi + 1:].to_owned(), "WHERE")
        }
        CreateIndex({
          name,
          table,
          columns,
          concurrent,
          conditional,
          unique,
          partial: has(tail, "where"),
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
        let actions = parts.map(p => alter(sql, p))
        if actions.length() > 1 && actions.any(a => a.kind is Partition(_, _)) {
          raise Invalid("A partition operation must be a separate ALTER TABLE")
        }
        AlterTable(table, actions)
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
          ignore(c.eat("cascade") || c.eat("restrict"))
          if c.pos != ts.length() {
            raise Invalid("Unsupported DROP INDEX suffix")
          }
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
      let mut full = false
      let mut option_cc : Bool? = None
      if c.peek() == "(" {
        for option in split(c.group()) {
          if option.is_empty() {
            raise Invalid("Empty maintenance option")
          }
          let key = option[0].norm
          if (head == "reindex" && key == "concurrently") ||
            (head == "vacuum" && key == "full") {
            let value = option
              .get(1)
              .map(t => t.norm.to_lower().replace_all(old="'", new=""))
              .unwrap_or("true")
            let on = match value {
              "true" | "on" | "1" | "yes" => true
              "false" | "off" | "0" | "no" => false
              _ => raise Invalid("Expected a boolean maintenance option")
            }
            if key == "full" {
              full = on
            } else {
              option_cc = Some(on)
            }
          }
        }
      } else if head == "vacuum" {
        full = has(c.rest(), "full")
      }
      if head == "reindex" {
        let scope = c.peek()
        if !["index", "table", "schema", "system", "database"].contains(scope) {
          raise Invalid("Expected REINDEX scope")
        }
        c.pos += 1
        let concurrent = c.eat("concurrently") || option_cc.unwrap_or(false)
        let targets = if c.pos < ts.length() {
          [c.name()]
        } else if scope == "database" || scope == "system" {
          []
        } else {
          raise Invalid("Missing REINDEX target")
        }
        if c.pos != ts.length() {
          raise Invalid("REINDEX accepts a single target")
        }
        return Maintenance(head, targets, concurrent, full)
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
      Maintenance(head, tables, false, full)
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
          parse_stmt(sql, part)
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
    let cut = ts[i].span.end_offset
    @common.slice(sql, 0, cut) +
    " CONCURRENTLY" +
    @common.slice(sql, cut, sql.length())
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
  let mut idx = 1
  if ts
    .get(idx)
    .map(t => t.kind == @lexer.Symbol && t.text == "(")
    .unwrap_or(false) {
    let mut depth = 1
    idx += 1
    while idx < ts.length() && depth > 0 {
      if ts[idx].kind == @lexer.Symbol && ts[idx].text == "(" {
        depth += 1
      } else if ts[idx].kind == @lexer.Symbol && ts[idx].text == ")" {
        depth -= 1
      }
      idx += 1
    }
  }
  if idx + 1 >= ts.length() {
    return sql
  }
  let cut = ts[idx].span.end_offset
  @common.slice(sql, 0, cut) +
  " CONCURRENTLY" +
  @common.slice(sql, cut, sql.length())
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

///|
/// Return the scope keyword after options, independently of the object name.
pub fn reindex_scope(sql : String) -> String {
  let ts = @lexer.lex(sql).tokens
  let mut depth = 0
  for i, t in ts {
    if i == 0 {
      continue
    }
    if t.text == "(" {
      depth += 1
      continue
    }
    if t.text == ")" {
      depth -= 1
      continue
    }
    if depth == 0 {
      return if t.kind == @lexer.Word { t.norm } else { "" }
    }
  }
  ""
}
