///|
pub fn quote(s : String) -> String {
  @json.Json::string(s).stringify()
}

///|
pub fn obj(items : Array[(String, String)]) -> String {
  "{" + items.map(fn(p) { quote(p.0) + ":" + p.1 }).join(",") + "}"
}

///|
pub fn arr(items : Array[String]) -> String {
  "[" + items.join(",") + "]"
}

///|
pub fn strings(items : Array[String]) -> String {
  arr(items.map(quote))
}

///|
pub fn num(n : Int32) -> String {
  n.to_string()
}

///|
pub fn bool(b : Bool) -> String {
  if b {
    "true"
  } else {
    "false"
  }
}

///|
pub fn optional(n : Int32?) -> String {
  match n {
    Some(v) => num(v)
    None => "null"
  }
}

///|
pub fn slice(s : String, a : Int32, b : Int32) -> String {
  s[a:b].to_owned()
}

///|
pub fn unit(s : String, i : Int32) -> Int32 {
  s.get(i).map(fn(c) { c.to_int() }).unwrap_or(0)
}
