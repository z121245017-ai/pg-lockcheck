///|
pub fn names() -> Array[String] {
  [
    "AccessShare", "RowShare", "RowExclusive", "ShareUpdateExclusive", "Share", "ShareRowExclusive",
    "Exclusive", "AccessExclusive",
  ]
}

///|
pub fn conflict(a : Int32, b : Int32) -> Bool {
  if a < 0 || a > 7 || b < 0 || b > 7 {
    return false
  }
  let masks = [128, 192, 240, 248, 236, 252, 254, 255]
  (masks[a] & (1 << b)) != 0
}

///|
pub fn mode(s : String) -> Int32 {
  match s {
    "access share" => 0
    "row share" => 1
    "row exclusive" => 2
    "share update exclusive" => 3
    "share" => 4
    "share row exclusive" => 5
    "exclusive" => 6
    _ => 7
  }
}

///|
pub fn action_lock(a : @parser.AlterAction, pg : Int32) -> Int32 {
  match a {
    @parser.ValidateConstraint(_) => 3
    @parser.AddConstraint(c) if c.kind == @parser.ForeignKey => 5
    @parser.Partition(DetachConcurrently, _) | @parser.Partition(Finalize, _) if pg >=
      14 => 3
    @parser.Partition(Attach(_), _) if pg >= 12 => 3
    @parser.Trigger(_) => 5
    _ => 7
  }
}

///|
// PostgreSQL takes the parent lock for both column and table foreign keys.
// Feed the same requests to timeout checks and the transaction lock history.
fn request_parent(
  out : Array[(@parser.Name, Int32)],
  c : @parser.Constraint,
) -> Unit {
  if c.kind == @parser.ForeignKey {
    if c.parent is Some(parent) {
      out.push((parent, 5))
    }
  }
}

///|
pub fn requests(
  s : @parser.Statement,
  pg : Int32,
) -> Array[(@parser.Name, Int32)] {
  match s.kind {
    @parser.CreateTable(n, cols, cons, _, _) => {
      let out = [(n, 7)]
      for c in cons {
        request_parent(out, c)
      }
      for col in cols {
        for c in col.constraints {
          request_parent(out, c)
        }
      }
      out
    }
    @parser.AlterTable(n, actions) => {
      let out : Array[(@parser.Name, Int32)] = []
      for a in actions {
        out.push((n, action_lock(a.kind, pg)))
        match a.kind {
          @parser.AddConstraint(c) => request_parent(out, c)
          @parser.AddColumn(col) =>
            for c in col.constraints {
              request_parent(out, c)
            }
          @parser.Partition(_, p) => out.push((p, 7))
          _ => ()
        }
      }
      out
    }
    @parser.CreateIndex(i) => [(i.table, if i.concurrent { 3 } else { 4 })]
    @parser.DropIndex(ns, cc) => ns.map(n => (n, if cc { 3 } else { 7 }))
    @parser.DropTable(ns) => ns.map(n => (n, 7))
    @parser.Maintenance(k, ns, cc, full) =>
      ns.map(n => {
        (
          n,
          if (k == "vacuum" && !full) || (k == "reindex" && cc) {
            3
          } else {
            7
          },
        )
      })
    @parser.Dml(_, n) => [(n, 2)]
    @parser.Lock(ns, m) => ns.map(n => (n, mode(m)))
    _ => []
  }
}

///|
pub fn matrix_json() -> String {
  @common.obj([
    ("names", @common.strings(names())),
    (
      "matrix",
      @common.arr(
        Array::makei(8, a => {
          @common.arr(Array::makei(8, b => @common.bool(conflict(a, b))))
        }),
      ),
    ),
    (
      "operations",
      @common.strings([
        "SELECT", "SELECT FOR UPDATE", "INSERT / UPDATE / DELETE", "AUTOVACUUM / CONCURRENT INDEX",
      ]),
    ),
  ])
}

///|
pub fn queue_json(lock : Int32, long_sec : Int32, timeout : Int32?) -> String {
  let end = long_sec.max(0).min(30) * 1000
  let blocked = lock == 7 && end > 1000
  let limit = timeout.unwrap_or(0)
  let release = if blocked && limit > 0 {
    end.min(1000 + limit.min(1800000))
  } else {
    end
  }
  let timed_out = blocked && limit > 0 && 1000 + limit < end
  let wait = (release - 1200).max(0)
  let events : Array[String] = []
  events.push(
    @common.obj([
      ("at_ms", "0"),
      ("until_ms", @common.num(end)),
      ("actor", @common.quote("long_query")),
      ("state", @common.quote("holding AccessShare")),
    ]),
  )
  events.push(
    @common.obj([
      ("at_ms", "1000"),
      ("until_ms", @common.num(if blocked { release } else { 1000 })),
      ("actor", @common.quote("migration")),
      (
        "state",
        @common.quote(
          if blocked {
            "waiting AccessExclusive"
          } else {
            "no AccessShare conflict"
          },
        ),
      ),
    ]),
  )
  if blocked && release > 1200 {
    for i = 0; i < 8; i = i + 1 {
      let t = 1200 + i * 200
      if t < release {
        events.push(
          @common.obj([
            ("at_ms", @common.num(t)),
            ("until_ms", @common.num(release)),
            (
              "actor",
              @common.quote(if i % 2 == 0 { "SELECT" } else { "INSERT" }),
            ),
            ("state", @common.quote("queued behind conflicting waiter")),
          ]),
        )
      }
    }
  }
  @common.obj([
    (
      "model",
      @common.quote("Illustrative conflict queue; not a workload forecast"),
    ),
    ("migration_timed_out", @common.bool(timed_out)),
    ("queue_release_ms", @common.num(if blocked { release } else { 0 })),
    ("max_following_wait_ms", @common.num(if blocked { wait } else { 0 })),
    (
      "release_cause",
      @common.quote(
        if timed_out {
          "lock_timeout"
        } else if blocked {
          "long query ends; migration work follows"
        } else {
          "no modeled queue"
        },
      ),
    ),
    ("events", @common.arr(events)),
  ])
}
