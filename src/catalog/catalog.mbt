///|
#derive(Debug)
pub(all) struct Table {
  key : String
  columns : Array[@parser.Column]
  partitioned : Bool
}

///|
#derive(Debug)
pub(all) struct Index {
  key : String
  table : String
  columns : Array[String]
  usable : Bool
  owner : String?
}

///|
#derive(Debug)
pub(all) struct Check {
  table : String
  name : String
  column : String?
  validated : Bool
  enforced : Bool
  added_tx : Int32
  kind : @parser.ConstraintKind
}

///|
#derive(Debug)
pub(all) struct Held {
  table : String
  modes : Array[Int32]
}

///|
/// Evidence established by ATTACH exists only in the corresponding
/// transaction snapshot. Absence of a link says nothing about a live DB.
#derive(Debug)
pub(all) struct PartitionLink {
  parent : String
  child : String
  is_default : Bool
}

///|
#derive(Debug)
pub(all) struct Data {
  mut partitions : Array[PartitionLink]
  mut tables : Array[Table]
  mut indexes : Array[Index]
  mut checks : Array[Check]
  // Absence from checks alone means unknown. A DROP is positive evidence.
  mut dropped_checks : Array[(String, String)]
  mut session_lock : Int32?
  mut local_lock : Int32?
  mut session_statement : Int32?
  mut local_statement : Int32?
  mut schema : String
  mut local_schema : String?
}

///|
fn Data::clone(d : Data) -> Data {
  {
    partitions: d.partitions.copy(),
    tables: d.tables.copy(),
    indexes: d.indexes.copy(),
    checks: d.checks.copy(),
    dropped_checks: d.dropped_checks.copy(),
    session_lock: d.session_lock,
    local_lock: d.local_lock,
    session_statement: d.session_statement,
    local_statement: d.local_statement,
    schema: d.schema,
    local_schema: d.local_schema,
  }
}

///|
#derive(Debug)
priv struct Frame {
  name : String
  data : Data
  created : Array[String]
  held : Array[Held]
  ddl : Array[String]
  dml : Bool
}

///|
#derive(Debug)
pub(all) struct State {
  mut data : Data
  mut in_tx : Bool
  mut tx_index : Int32
  mut created : Array[String]
  mut held : Array[Held]
  priv mut frames : Array[Frame]
  priv mut tx_start : Frame?
  mut ddl : Array[String]
  mut dml : Bool
}

///|
pub fn initial() -> State {
  {
    data: {
      partitions: [],
      tables: [],
      indexes: [],
      checks: [],
      dropped_checks: [],
      session_lock: None,
      local_lock: None,
      session_statement: None,
      local_statement: None,
      schema: "public",
      local_schema: None,
    },
    in_tx: false,
    tx_index: 0,
    created: [],
    held: [],
    frames: [],
    tx_start: None,
    ddl: [],
    dml: false,
  }
}

///|
pub fn State::schema(s : State) -> String {
  s.data.local_schema.unwrap_or(s.data.schema)
}

///|
pub fn State::key(s : State, n : @parser.Name) -> String {
  n.key(s.schema())
}

///|
pub fn State::lock_timeout(s : State) -> Int32? {
  if s.data.local_lock is Some(v) {
    Some(v)
  } else {
    s.data.session_lock
  }
}

///|
pub fn State::statement_timeout(s : State) -> Int32? {
  if s.data.local_statement is Some(v) {
    Some(v)
  } else {
    s.data.session_statement
  }
}

///|
pub fn timeout(raw : String) -> Int32? {
  let r = raw
    .trim()
    .to_owned()
    .replace_all(old="'", new="")
    .replace_all(old=" ", new="")
    .to_lower()
  let mut i = 0
  while i < r.length() && @common.unit(r, i) >= 48 && @common.unit(r, i) <= 57 {
    i += 1
  }
  if i == 0 {
    return None
  }
  let n = @parser.decimal(@common.slice(r, 0, i))
  let unit = @common.slice(r, i, r.length())
  let factor = match unit {
    "" | "ms" => 1
    "s" => 1000
    "min" => 60000
    "h" => 3600000
    _ => 0
  }
  if n < 0 || factor == 0 || n > 2147483647 / factor {
    None
  } else {
    Some(n * factor)
  }
}

///|
fn State::frame(s : State, name : String) -> Frame {
  {
    name,
    data: s.data.clone(),
    created: s.created.copy(),
    held: s.held.copy(),
    ddl: s.ddl.copy(),
    dml: s.dml,
  }
}

///|
fn State::restore(s : State, f : Frame) -> Unit {
  s.data = f.data.clone()
  s.created = f.created.copy()
  s.held = f.held.copy()
  s.ddl = f.ddl.copy()
  s.dml = f.dml
}

///|
pub fn State::start_tx(s : State) -> Unit {
  s.tx_start = Some(s.frame("$tx"))
  s.in_tx = true
  s.tx_index += 1
}

///|
pub fn State::clear_tx(s : State) -> Unit {
  s.in_tx = false
  s.created = []
  s.held = []
  s.frames = []
  s.tx_start = None
  s.ddl = []
  s.dml = false
  s.data.local_lock = None
  s.data.local_statement = None
  s.data.local_schema = None
}

///|
pub fn State::is_new(s : State, n : @parser.Name) -> Bool {
  s.in_tx && s.created.contains(s.key(n))
}

///|
fn State::partitioned_key(s : State, key : String) -> Bool {
  s.data.tables.any(t => t.key == key && t.partitioned)
}

///|
pub fn State::partitioned(s : State, n : @parser.Name) -> Bool {
  s.partitioned_key(s.key(n))
}

///|
pub fn State::partitioned_index(s : State, n : @parser.Name) -> Bool {
  let key = s.key(n)
  s.data.indexes.any(i => i.key == key && s.partitioned_key(i.table))
}

///|
pub fn State::has_default_partition(s : State, n : @parser.Name) -> Bool {
  let key = s.key(n)
  s.data.partitions.any(link => link.parent == key && link.is_default)
}

///|
pub fn State::table(s : State, n : @parser.Name) -> Table? {
  let k = s.key(n)
  s.data.tables.iter().find_first(t => t.key == k)
}

///|
pub fn State::column_type(
  s : State,
  n : @parser.Name,
  col : String,
) -> @parser.ColumnType? {
  s
  .table(n)
  .bind(t => t.columns.iter().find_first(c => c.name == col).map(c => c.typ))
}

///|
pub fn State::proved_not_null(
  s : State,
  n : @parser.Name,
  col : String,
) -> Bool {
  let k = s.key(n)
  s.data.checks.any(c => c.table == k && c.column == Some(col) && c.validated)
}

///|
pub fn State::same_tx_constraint(
  s : State,
  n : @parser.Name,
  name : String,
) -> Bool {
  s.in_tx &&
  s.data.checks.any(c => {
    c.table == s.key(n) &&
    c.name == name &&
    c.added_tx == s.tx_index &&
    !c.validated
  })
}

///|
pub fn State::index_covers(
  s : State,
  n : @parser.Name,
  cols : Array[String],
) -> Bool {
  s.data.indexes.any(i => {
    i.table == s.key(n) &&
    i.usable &&
    cols.length() > 0 &&
    i.columns.length() >= cols.length() &&
    i.columns[:cols.length()].to_owned() == cols
  })
}

///|
pub fn State::held_mode(s : State) -> Int32 {
  let mut m = 0
  for h in s.held {
    for l in h.modes {
      m = m.max(l)
    }
  }
  m
}

///|
fn State::hold(s : State, key : String, m : Int32) -> Unit {
  let found = s.held.search_by(h => h.table == key)
  if found is Some(i) {
    let h = s.held[i]
    if !h.modes.contains(m) {
      s.held[i] = { table: key, modes: h.modes + [m], }
    }
  } else {
    s.held.push({ table: key, modes: [m], })
  }
  if m >= 4 && !s.created.contains(key) && !s.ddl.contains(key) {
    s.ddl.push(key)
  }
}

///|
fn State::add_constraint(
  s : State,
  n : @parser.Name,
  c : @parser.Constraint,
) -> Unit {
  let k = s.key(n)
  if c.name != "" {
    s.data.dropped_checks = s.data.dropped_checks.filter(item => {
      item != (k, c.name)
    })
  }
  s.data.checks.push({
    table: k,
    name: c.name,
    column: c.check_column,
    validated: !c.not_valid && c.enforced,
    enforced: c.enforced,
    added_tx: if s.in_tx {
      s.tx_index
    } else {
      -1
    },
    kind: c.kind,
  })
  if c.kind == @parser.Unique || c.kind == @parser.PrimaryKey {
    if c.using_index == None {
      s.data.indexes.push({
        key: if c.name == "" {
          k + "#"
        } else {
          // A named UNIQUE or PRIMARY KEY creates an index in the table schema.
          let schema = if n.parts.length() >= 2 {
            n.parts[n.parts.length() - 2]
          } else {
            s.schema()
          }
          @parser.Name::{ parts: [c.name], }.key(schema)
        },
        table: k,
        columns: c.columns,
        usable: true,
        owner: Some(c.name),
      })
    } else if c.using_index is Some(ix) {
      s.data.indexes = s.data.indexes.map(i => {
        if i.key == s.key(ix) {
          { ..i, owner: Some(c.name), }
        } else {
          i
        }
      })
    }
  }
}

///|
pub fn State::apply(
  s : State,
  st : @parser.Statement,
  pg : Int32,
) -> Array[String] {
  let notes : Array[String] = []
  // Capture locks before schema mutations. Keep each mode: Share and SUE are not a total order.
  if s.in_tx {
    for pair in @locks.requests(st, pg) {
      let mut k = s.key(pair.0)
      match st.kind {
        @parser.DropIndex(_, _) | @parser.Maintenance("reindex", _, _, _) =>
          if s.data.indexes.iter().find_first(x => x.key == k) is Some(ix) {
            k = ix.table
          }
        _ => ()
      }
      s.hold(k, pair.1)
    }
  }
  match st.kind {
    @parser.Begin =>
      if s.in_tx {
        notes.push("Nested BEGIN does not start a new PostgreSQL transaction")
      } else {
        s.start_tx()
      }
    @parser.Commit => s.clear_tx()
    @parser.Rollback => {
      if s.tx_start is Some(f) {
        s.restore(f)
      }
      s.clear_tx()
    }
    @parser.Savepoint(name) =>
      if s.in_tx {
        s.frames.push(s.frame(name))
      } else {
        notes.push("SAVEPOINT requires an explicit transaction")
      }
    @parser.Release(name) | @parser.RollbackTo(name) => {
      let mut found = -1
      for i = 0; i < s.frames.length(); i = i + 1 {
        if s.frames[i].name == name {
          found = i
        }
      }
      if found < 0 {
        notes.push("Unknown SAVEPOINT: " + name)
      } else {
        match st.kind {
          @parser.RollbackTo(_) => {
            s.restore(s.frames[found])
            s.frames = s.frames[:found + 1].to_owned()
          }
          _ => s.frames = s.frames[:found].to_owned()
        }
      }
    }
    @parser.Setting(name, value, is_local, reset) =>
      if is_local && !s.in_tx {
        notes.push("SET LOCAL outside a transaction has no lasting effect")
      } else if name == "lock_timeout" || name == "statement_timeout" {
        let v = if reset || value.to_lower() == "default" {
          None
        } else {
          timeout(value)
        }
        if v == None && !reset && value.to_lower() != "default" {
          notes.push("Invalid or unsupported timeout value")
        }
        if name == "lock_timeout" {
          if is_local {
            s.data.local_lock = Some(v.unwrap_or(0))
          } else {
            s.data.session_lock = v
            s.data.local_lock = None
          }
        } else if is_local {
          s.data.local_statement = Some(v.unwrap_or(0))
        } else {
          s.data.session_statement = v
          s.data.local_statement = None
        }
      } else if name == "search_path" {
        let toks = @lexer.lex(value).tokens
        let schema = if reset {
          "public"
        } else {
          toks
          .get(0)
          .map(t => t.norm.replace_all(old="'", new=""))
          .unwrap_or("public")
        }
        if schema == "$user" || toks.any(t => t.text == ",") {
          notes.push(
            "search_path uses first explicit schema; existence and $user cannot be resolved offline",
          )
        }
        if is_local {
          s.data.local_schema = Some(schema)
        } else {
          s.data.schema = schema
          s.data.local_schema = None
        }
      } else if name == "all" && reset {
        s.data.session_lock = None
        s.data.local_lock = None
        s.data.session_statement = None
        s.data.local_statement = None
        s.data.schema = "public"
        s.data.local_schema = None
      }
    @parser.CreateTable(n, cols, cons, partitioned, conditional) => {
      let k = s.key(n)
      if s.table(n) is Some(_) {
        if !conditional {
          notes.push("Table already exists in virtual catalog")
        }
      } else {
        s.data.tables.push({ key: k, columns: cols, partitioned, })
        if s.in_tx && !conditional {
          s.created.push(k)
          s.ddl = s.ddl.filter(x => x != k)
        }
        if conditional {
          notes.push(
            "IF NOT EXISTS does not prove a new table; no concurrency exemption",
          )
        }
        for c in cons {
          s.add_constraint(n, c)
        }
        for col in cols {
          for c in col.constraints {
            s.add_constraint(n, c)
          }
        }
      }
    }
    @parser.CreateIndex(i) => {
      let schema = if i.table.parts.length() >= 2 {
        i.table.parts[i.table.parts.length() - 2]
      } else {
        s.schema()
      }
      // A name collision can leave an unrelated index in place. Neither
      // its key columns nor its validity follow from IF NOT EXISTS.
      s.data.indexes.push({
        key: i.name.key(schema),
        table: s.key(i.table),
        columns: i.columns,
        usable: i.simple && !i.partial && !i.conditional,
        owner: None,
      })
    }
    @parser.DropIndex(ns, _) =>
      for n in ns {
        s.data.indexes = s.data.indexes.filter(i => i.key != s.key(n))
      }
    @parser.DropTable(ns) =>
      for n in ns {
        let k = s.key(n)
        s.data.partitions = s.data.partitions.filter(link => {
          link.parent != k && link.child != k
        })
        s.data.tables = s.data.tables.filter(t => t.key != k)
        s.data.indexes = s.data.indexes.filter(i => i.table != k)
        s.data.checks = s.data.checks.filter(c => c.table != k)
        s.data.dropped_checks = s.data.dropped_checks.filter(item => item.0 != k)
        s.created = s.created.filter(x => x != k)
      }
    @parser.AlterTable(n, actions) =>
      for a in actions {
        let k = s.key(n)
        match a.kind {
          @parser.Partition(op, part) => {
            // A successful attach or detach identifies the parent, even
            // after removing its last child. Rollback restores both facts.
            if s.table(n) is None {
              s.data.tables.push({ key: k, columns: [], partitioned: true, })
            }
            let child = s.key(part)
            s.data.partitions = s.data.partitions.filter(link => {
              link.parent != k || link.child != child
            })
            if op is @parser.Attach(is_default) {
              s.data.partitions.push({ parent: k, child, is_default, })
            }
          }
          @parser.AddConstraint(c) => s.add_constraint(n, c)
          @parser.ValidateConstraint(name) =>
            s.data.checks = s.data.checks.map(c => {
              if c.table == k && c.name == name {
                { ..c, validated: c.enforced, }
              } else {
                c
              }
            })
          @parser.DropConstraint(name) => {
            s.data.dropped_checks.push((k, name))
            s.data.checks = s.data.checks.filter(c => {
              !(c.table == k && c.name == name)
            })
            s.data.indexes = s.data.indexes.filter(i => {
              !(i.table == k && i.owner == Some(name))
            })
          }
          @parser.AddColumn(col) => {
            s.data.tables = s.data.tables.map(t => {
              if t.key == k {
                { ..t, columns: t.columns + [col], }
              } else {
                t
              }
            })
            for c in col.constraints {
              s.add_constraint(n, c)
            }
          }
          @parser.DropColumn(col) => {
            s.data.indexes = s.data.indexes.filter(i => {
              !(i.table == k && i.columns.contains(col))
            })
            s.data.tables = s.data.tables.map(t => {
              if t.key == k {
                { ..t, columns: t.columns.filter(c => c.name != col), }
              } else {
                t
              }
            })
            s.data.checks = s.data.checks.filter(c => {
              !(c.table == k && c.column == Some(col))
            })
          }
          @parser.SetType(col, typ, raw, _) =>
            s.data.tables = s.data.tables.map(t => {
              if t.key == k {
                {
                  ..t,
                  columns: t.columns.map(c => {
                    if c.name == col {
                      { ..c, typ, type_sql: raw, }
                    } else {
                      c
                    }
                  }),
                }
              } else {
                t
              }
            })
          @parser.RenameTable(to) => {
            let parts = n.parts.copy()
            parts[parts.length() - 1] = to
            let nk = s.key(@parser.Name::{ parts, })
            s.data.dropped_checks = s.data.dropped_checks.map(item => {
              if item.0 == k {
                (nk, item.1)
              } else {
                item
              }
            })
            s.data.partitions = s.data.partitions.map(link => {
              ..link,
              parent: if link.parent == k {
                nk
              } else {
                link.parent
              },
              child: if link.child == k {
                nk
              } else {
                link.child
              },
            })
            s.data.tables = s.data.tables.map(t => {
              if t.key == k {
                { ..t, key: nk, }
              } else {
                t
              }
            })
            s.data.indexes = s.data.indexes.map(i => {
              if i.table == k {
                { ..i, table: nk, }
              } else {
                i
              }
            })
            s.data.checks = s.data.checks.map(c => {
              if c.table == k {
                { ..c, table: nk, }
              } else {
                c
              }
            })
            s.created = s.created.map(x => if x == k { nk } else { x })
          }
          @parser.RenameColumn(from, to) => {
            s.data.tables = s.data.tables.map(t => {
              if t.key == k {
                {
                  ..t,
                  columns: t.columns.map(c => {
                    if c.name == from {
                      { ..c, name: to, }
                    } else {
                      c
                    }
                  }),
                }
              } else {
                t
              }
            })
            s.data.checks = s.data.checks.map(c => {
              if c.table == k && c.column == Some(from) {
                { ..c, column: Some(to), }
              } else {
                c
              }
            })
            s.data.indexes = s.data.indexes.map(i => {
              if i.table == k {
                {
                  ..i,
                  columns: i.columns.map(x => if x == from { to } else { x }),
                }
              } else {
                i
              }
            })
          }
          _ => ()
        }
      }
    @parser.Dml(k, _) =>
      if s.in_tx && (k == "update" || k == "delete") {
        s.dml = true
      }
    _ => ()
  }
  notes
}

///|
pub fn State::json(s : State) -> String {
  @common.obj([
    ("in_tx", @common.bool(s.in_tx)),
    ("tx_index", @common.num(s.tx_index)),
    ("savepoints", @common.strings(s.frames.map(f => f.name))),
    ("session_lock_timeout_ms", @common.optional(s.data.session_lock)),
    ("local_lock_timeout_ms", @common.optional(s.data.local_lock)),
    ("lock_timeout_ms", @common.optional(s.lock_timeout())),
    ("session_statement_timeout_ms", @common.optional(s.data.session_statement)),
    ("local_statement_timeout_ms", @common.optional(s.data.local_statement)),
    ("statement_timeout_ms", @common.optional(s.statement_timeout())),
    ("search_path", @common.quote(s.schema())),
    ("created_in_current_tx", @common.strings(s.created)),
    (
      "held_locks_in_tx",
      @common.arr(
        s.held.map(h => {
          @common.obj([
            ("table", @common.quote(h.table)),
            ("modes", @common.strings(h.modes.map(m => @locks.names()[m]))),
          ])
        }),
      ),
    ),
    ("tables", @common.strings(s.data.tables.map(t => t.key))),
    (
      "indexes",
      @common.arr(
        s.data.indexes.map(i => {
          @common.obj([
            ("name", @common.quote(i.key)),
            ("table", @common.quote(i.table)),
            ("columns", @common.strings(i.columns)),
            ("usable", @common.bool(i.usable)),
          ])
        }),
      ),
    ),
    (
      "validated_not_null_checks",
      @common.strings(
        s.data.checks
        .filter(c => c.validated && c.column != None)
        .map(c => c.table + ":" + c.name),
      ),
    ),
    (
      "unvalidated_constraints",
      @common.strings(
        s.data.checks.filter(c => !c.validated).map(c => c.table + ":" + c.name),
      ),
    ),
  ])
}
