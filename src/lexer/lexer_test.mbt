///|
test "nested comments" {
  let result = @lexer.lex("/* a /* b */ c */ SELECT 1;")
  inspect(result.tokens.length(), content="3")
  inspect(result.diagnostics.length(), content="0")
}

///|
test "line comments" {
  let result = @lexer.lex("-- hi\nSELECT 2;")
  inspect(result.tokens.length(), content="3")
  inspect(result.diagnostics.length(), content="0")
}

///|
test "semicolon literal" {
  let result = @lexer.lex("SELECT 'a;b';")
  inspect(result.tokens.length(), content="3")
  inspect(result.diagnostics.length(), content="0")
}

///|
test "doubled quote" {
  let result = @lexer.lex("SELECT 'it''s';")
  inspect(result.tokens.length(), content="3")
  inspect(result.diagnostics.length(), content="0")
}

///|
test "escaped quote" {
  let result = @lexer.lex("SELECT E'it\\'s;';")
  inspect(result.tokens.length(), content="3")
  inspect(result.diagnostics.length(), content="0")
}

///|
test "dollar body" {
  let result = @lexer.lex("DO $$BEGIN; END;$$;")
  inspect(result.tokens.length(), content="3")
  inspect(result.diagnostics.length(), content="0")
}

///|
test "tag body" {
  let result = @lexer.lex("DO $f$BEGIN; END;$f$;")
  inspect(result.tokens.length(), content="3")
  inspect(result.diagnostics.length(), content="0")
}

///|
test "quoted case" {
  let result = @lexer.lex("SELECT \"OrderItems\";")
  inspect(result.tokens.length(), content="3")
  inspect(result.diagnostics.length(), content="0")
}

///|
test "schema name" {
  let result = @lexer.lex("public.orders")
  inspect(result.tokens.length(), content="3")
  inspect(result.diagnostics.length(), content="0")
}

///|
test "array type" {
  let result = @lexer.lex("int[]")
  inspect(result.tokens.length(), content="3")
  inspect(result.diagnostics.length(), content="0")
}

///|
test "numeric modifier" {
  let result = @lexer.lex("numeric(12,2)")
  inspect(result.tokens.length(), content="6")
  inspect(result.diagnostics.length(), content="0")
}

///|
test "timezone" {
  let result = @lexer.lex("timestamp with time zone")
  inspect(result.tokens.length(), content="4")
  inspect(result.diagnostics.length(), content="0")
}

///|
test "unicode" {
  let result = @lexer.lex("SELECT 中文;")
  inspect(result.tokens.length(), content="3")
  inspect(result.diagnostics.length(), content="0")
}

///|
test "empty" {
  let result = @lexer.lex("")
  inspect(result.tokens.length(), content="0")
  inspect(result.diagnostics.length(), content="0")
}

///|
test "unclosed block" {
  let result = @lexer.lex("/* a /* b */")
  inspect(result.tokens.length(), content="0")
  inspect(result.diagnostics.length(), content="1")
}

///|
test "unclosed dollar" {
  let result = @lexer.lex("DO $f$ hi;")
  inspect(result.tokens.length(), content="2")
  inspect(result.diagnostics.length(), content="1")
}

///|
test "unclosed string" {
  let result = @lexer.lex("SELECT 'a")
  inspect(result.tokens.length(), content="2")
  inspect(result.diagnostics.length(), content="1")
}

///|
test "null character" {
  let result = @lexer.lex("SELECT \u0000 x;")
  inspect(result.tokens.length(), content="3")
  inspect(result.diagnostics.length(), content="1")
}

///|
test "tag case sensitive" {
  let result = @lexer.lex("DO $X$ x $x$;")
  inspect(result.tokens.length(), content="2")
  inspect(result.diagnostics.length(), content="1")
}

///|
test "comment quote" {
  let result = @lexer.lex("/* ' */ SELECT 1;")
  inspect(result.tokens.length(), content="3")
  inspect(result.diagnostics.length(), content="0")
}

///|
test "UTF16 span after astral character" {
  let r = @lexer.lex("SELECT '😀';\nALTER")
  inspect(r.tokens[3].span.start_offset, content="13")
}

///|
test "UTF8 identifiers only fold ASCII" {
  let r = @lexer.lex("ÄBC")
  inspect(r.tokens[0].norm, content="Äbc")
}

///|
test "multi-character SQL operators stay intact" {
  let r = @lexer.lex(
    "CHECK (total >= 0 AND total <= 10 AND a <> b AND c != d AND (x::text || data->>'k') !~* 'z')",
  )
  let texts = r.tokens.map(t => t.text)
  inspect(texts.contains(">="), content="true")
  inspect(texts.contains("<="), content="true")
  inspect(texts.contains("<>"), content="true")
  inspect(texts.contains("!="), content="true")
  inspect(texts.contains("::"), content="true")
  inspect(texts.contains("||"), content="true")
  inspect(texts.contains("->>"), content="true")
  inspect(texts.contains("!~*"), content="true")
  inspect(r.diagnostics.length(), content="0")
}
