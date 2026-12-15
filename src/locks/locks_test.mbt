///|
test "official lock row 0" {
  inspect(@locks.conflict(0, 0), content="false")
  inspect(@locks.conflict(0, 1), content="false")
  inspect(@locks.conflict(0, 2), content="false")
  inspect(@locks.conflict(0, 3), content="false")
  inspect(@locks.conflict(0, 4), content="false")
  inspect(@locks.conflict(0, 5), content="false")
  inspect(@locks.conflict(0, 6), content="false")
  inspect(@locks.conflict(0, 7), content="true")
}

///|
test "official lock row 1" {
  inspect(@locks.conflict(1, 0), content="false")
  inspect(@locks.conflict(1, 1), content="false")
  inspect(@locks.conflict(1, 2), content="false")
  inspect(@locks.conflict(1, 3), content="false")
  inspect(@locks.conflict(1, 4), content="false")
  inspect(@locks.conflict(1, 5), content="false")
  inspect(@locks.conflict(1, 6), content="true")
  inspect(@locks.conflict(1, 7), content="true")
}

///|
test "official lock row 2" {
  inspect(@locks.conflict(2, 0), content="false")
  inspect(@locks.conflict(2, 1), content="false")
  inspect(@locks.conflict(2, 2), content="false")
  inspect(@locks.conflict(2, 3), content="false")
  inspect(@locks.conflict(2, 4), content="true")
  inspect(@locks.conflict(2, 5), content="true")
  inspect(@locks.conflict(2, 6), content="true")
  inspect(@locks.conflict(2, 7), content="true")
}

///|
test "official lock row 3" {
  inspect(@locks.conflict(3, 0), content="false")
  inspect(@locks.conflict(3, 1), content="false")
  inspect(@locks.conflict(3, 2), content="false")
  inspect(@locks.conflict(3, 3), content="true")
  inspect(@locks.conflict(3, 4), content="true")
  inspect(@locks.conflict(3, 5), content="true")
  inspect(@locks.conflict(3, 6), content="true")
  inspect(@locks.conflict(3, 7), content="true")
}

///|
test "official lock row 4" {
  inspect(@locks.conflict(4, 0), content="false")
  inspect(@locks.conflict(4, 1), content="false")
  inspect(@locks.conflict(4, 2), content="true")
  inspect(@locks.conflict(4, 3), content="true")
  inspect(@locks.conflict(4, 4), content="false")
  inspect(@locks.conflict(4, 5), content="true")
  inspect(@locks.conflict(4, 6), content="true")
  inspect(@locks.conflict(4, 7), content="true")
}

///|
test "official lock row 5" {
  inspect(@locks.conflict(5, 0), content="false")
  inspect(@locks.conflict(5, 1), content="false")
  inspect(@locks.conflict(5, 2), content="true")
  inspect(@locks.conflict(5, 3), content="true")
  inspect(@locks.conflict(5, 4), content="true")
  inspect(@locks.conflict(5, 5), content="true")
  inspect(@locks.conflict(5, 6), content="true")
  inspect(@locks.conflict(5, 7), content="true")
}

///|
test "official lock row 6" {
  inspect(@locks.conflict(6, 0), content="false")
  inspect(@locks.conflict(6, 1), content="true")
  inspect(@locks.conflict(6, 2), content="true")
  inspect(@locks.conflict(6, 3), content="true")
  inspect(@locks.conflict(6, 4), content="true")
  inspect(@locks.conflict(6, 5), content="true")
  inspect(@locks.conflict(6, 6), content="true")
  inspect(@locks.conflict(6, 7), content="true")
}

///|
test "official lock row 7" {
  inspect(@locks.conflict(7, 0), content="true")
  inspect(@locks.conflict(7, 1), content="true")
  inspect(@locks.conflict(7, 2), content="true")
  inspect(@locks.conflict(7, 3), content="true")
  inspect(@locks.conflict(7, 4), content="true")
  inspect(@locks.conflict(7, 5), content="true")
  inspect(@locks.conflict(7, 6), content="true")
  inspect(@locks.conflict(7, 7), content="true")
}

///|
test "matrix symmetry" {
  for a = 0; a < 8; a = a + 1 {
    for b = 0; b < 8; b = b + 1 {
      inspect(@locks.conflict(a, b) == @locks.conflict(b, a), content="true")
    }
  }
}

///|
test "PG18 pending detach finalization takes different parent and child locks" {
  let st = @parser.parse("ALTER TABLE orders DETACH PARTITION p FINALIZE;").statements[0]
  let locks = @locks.requests(st, 18)
  inspect(locks.length(), content="2")
  inspect(locks[0].1, content="3")
  inspect(locks[1].1, content="7")
}
