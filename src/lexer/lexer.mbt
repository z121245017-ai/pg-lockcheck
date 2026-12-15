///|
#derive(Debug, Eq)
pub(all) struct Span {
  start_offset : Int32
  end_offset : Int32
  start_line : Int32
  start_col : Int32
  end_line : Int32
  end_col : Int32
}

///|
pub fn Span::json(self : Span) -> String {
  @common.obj([
    ("start_offset", @common.num(self.start_offset)),
    ("end_offset", @common.num(self.end_offset)),
    ("start_line", @common.num(self.start_line)),
    ("start_col", @common.num(self.start_col)),
    ("end_line", @common.num(self.end_line)),
    ("end_col", @common.num(self.end_col)),
  ])
}

///|
#derive(Debug, Eq)
pub(all) enum TokenKind {
  Word
  QuotedIdentifier
  Literal
  Number
  Symbol
}

///|
#derive(Debug, Eq)
pub(all) struct Token {
  kind : TokenKind
  text : String
  norm : String
  span : Span
}

///|
#derive(Debug, Eq)
pub(all) struct LexDiagnostic {
  message : String
  span : Span
}

///|
#derive(Debug)
pub(all) struct Lexed {
  tokens : Array[Token]
  diagnostics : Array[LexDiagnostic]
}

///|
fn letter(c : Int32) -> Bool {
  (c >= 65 && c <= 90) || (c >= 97 && c <= 122) || c == 95 || c >= 128
}

///|
fn digit(c : Int32) -> Bool {
  c >= 48 && c <= 57
}

///|
fn multi_op_len(sql : String, i : Int32, n : Int32) -> Int32 {
  if i + 3 <= n {
    let s3 = @common.slice(sql, i, i + 3)
    if [
        "->>", "#>>", "!~*", "<<=", ">>=", "||/", "<->", "<#>", "<=>", "<+>", "<<|",
        "|>>", "&<|", "|&>", "-|-",
      ].contains(s3) {
      return 3
    }
  }
  if i + 2 <= n {
    let s2 = @common.slice(sql, i, i + 2)
    if [
        ">=", "<=", "<>", "!=", "::", "||", "->", "#>", "@>", "<@", "&&", "<<", ">>",
        "!~", "~*", "?|", "?&", ":=", "=>", "@?", "@@", "|/", "!!", "&<", "&>", "..",
      ].contains(s2) {
      return 2
    }
  }
  1
}

///|
pub fn lex(sql : String) -> Lexed {
  let tokens : Array[Token] = []
  let diagnostics : Array[LexDiagnostic] = []
  let n = sql.length()
  let mut i = 0
  let mut line = 1
  let mut col = 1
  while i < n {
    let start = i
    let sl = line
    let sc = col
    let c = @common.unit(sql, i)
    let next = @common.unit(sql, i + 1)
    let mut emit = true
    let mut kind = Symbol
    let mut error = ""
    if c == 32 || c == 9 || c == 10 || c == 13 || c == 12 {
      i += 1
      emit = false
    } else if c == 45 && next == 45 {
      i += 2
      while i < n && @common.unit(sql, i) != 10 && @common.unit(sql, i) != 13 {
        i += 1
      }
      emit = false
    } else if c == 47 && next == 42 {
      i += 2
      let mut depth = 1
      while i < n && depth > 0 {
        if @common.unit(sql, i) == 47 && @common.unit(sql, i + 1) == 42 {
          depth += 1
          i += 2
        } else if @common.unit(sql, i) == 42 && @common.unit(sql, i + 1) == 47 {
          depth -= 1
          i += 2
        } else {
          i += 1
        }
      }
      if depth > 0 {
        error = "Unterminated nested block comment"
      }
      emit = false
    } else if c == 39 || c == 34 || ((c == 69 || c == 101) && next == 39) {
      let escaped = c != 39 && c != 34
      let quote = if c == 34 { 34 } else { 39 }
      kind = if c == 34 { QuotedIdentifier } else { Literal }
      i += if escaped { 2 } else { 1 }
      let mut closed = false
      while i < n {
        if escaped && @common.unit(sql, i) == 92 {
          i = (i + 2).min(n)
        } else if @common.unit(sql, i) == quote {
          if @common.unit(sql, i + 1) == quote {
            i += 2
          } else {
            i += 1
            closed = true
            break
          }
        } else {
          i += 1
        }
      }
      if !closed {
        error = "Unterminated quoted token"
      }
    } else if c == 36 {
      let mut j = i + 1
      if letter(@common.unit(sql, j)) {
        j += 1
        while j < n &&
              (letter(@common.unit(sql, j)) || digit(@common.unit(sql, j))) {
          j += 1
        }
      }
      if @common.unit(sql, j) == 36 {
        let delimiter = @common.slice(sql, i, j + 1)
        i = j + 1
        let mut closed = false
        while i < n {
          if @common.slice(sql, i, (i + delimiter.length()).min(n)) == delimiter {
            i += delimiter.length()
            closed = true
            break
          }
          i += 1
        }
        if !closed {
          error = "Unterminated dollar-quoted string"
        }
        kind = Literal
      } else {
        i += 1
      }
    } else if letter(c) {
      i += 1
      while i < n &&
            (
              letter(@common.unit(sql, i)) ||
              digit(@common.unit(sql, i)) ||
              @common.unit(sql, i) == 36
            ) {
        i += 1
      }
      kind = Word
    } else if digit(c) {
      i += 1
      while i < n && digit(@common.unit(sql, i)) {
        i += 1
      }
      kind = Number
    } else if c < 32 || c == 127 {
      i += 1
      error = "Invalid control character"
      emit = false
    } else {
      i += multi_op_len(sql, i, n)
    }
    for p = start; p < i; p = p + 1 {
      if @common.unit(sql, p) == 10 ||
        (@common.unit(sql, p) == 13 && @common.unit(sql, p + 1) != 10) {
        line += 1
        col = 1
      } else {
        col += 1
      }
    }
    let span = {
      start_offset: start,
      end_offset: i,
      start_line: sl,
      start_col: sc,
      end_line: line,
      end_col: col,
    }
    if error != "" {
      diagnostics.push({ message: error, span, })
    }
    if emit {
      let text = @common.slice(sql, start, i)
      let norm = if kind == Word {
        ascii_lower(text)
      } else if kind == QuotedIdentifier {
        @common.slice(text, 1, (text.length() - 1).max(1)).replace_all(
          old="\"\"",
          new="\"",
        )
      } else {
        text
      }
      tokens.push({ kind, text, norm, span, })
    }
  }
  { tokens, diagnostics, }
}

///|
fn ascii_lower(s : String) -> String {
  let out = StringBuilder()
  for ch in s.iter() {
    let n = ch.to_int()
    if n >= 65 && n <= 90 {
      out.write_string(
        @common.slice("abcdefghijklmnopqrstuvwxyz", n - 65, n - 64),
      )
    } else {
      out.write_char(ch)
    }
  }
  out.to_string()
}
