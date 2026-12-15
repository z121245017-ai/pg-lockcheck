import test from "node:test";
import assert from "node:assert/strict";
import { execFileSync, spawnSync } from "node:child_process";
import { createHash } from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const cli = fileURLToPath(new URL("./public-commits.mjs", import.meta.url));
const one = { name: "Example One", email: "one@example.invalid" };
const two = { name: "Example Two", email: "two@example.invalid" };
const hidden = { name: "Hidden Fixture", email: "hidden@sample.invalid" };
const local = { name: "Build Fixture", email: "build@host.local" };
const ident = (i) => i.name + " <" + i.email + ">";

function fixture(t) {
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "pg-identity-"));
  t.after(() => fs.rmSync(tmp, { recursive: true, force: true }));
  const cwd = path.join(tmp, "candidate.git");
  const policy = path.join(tmp, "example-policy.json");
  fs.writeFileSync(policy, JSON.stringify([one, two, local]));
  const env = {
    PATH: process.env.PATH,
    HOME: tmp,
    GIT_CONFIG_NOSYSTEM: "1",
    PG_LOCKCHECK_PUBLIC_IDENTITIES_FILE: policy,
  };
  execFileSync("git", ["init", "--bare", "--quiet", "--template=", cwd], {
    env,
  });
  const git = (args, input) =>
    execFileSync("git", args, { cwd, env, input, encoding: "utf8" }).trim();
  const tree = git(["mktree"], "");
  let seq = 0;
  function commit(parents = [], author = one, committer = two) {
    const date = "1700000000 +0000";
    return git(
      ["hash-object", "-w", "-t", "commit", "--stdin"],
      [
        "tree " + tree,
        ...parents.map((p) => "parent " + p),
        "author " + ident(author) + " " + date,
        "committer " + ident(committer) + " " + date,
        "",
        "synthetic-" + ++seq,
        "",
      ].join("\n"),
    );
  }
  function check(args, exit, overrides = {}) {
    const r = spawnSync(process.execPath, [cli, ...args], {
      cwd,
      env: { ...env, ...overrides },
      encoding: "utf8",
    });
    for (const needle of [
      tmp,
      policy,
      ...[one, two, hidden, local].flatMap((i) => [i.name, i.email]),
    ])
      assert(
        !(r.stdout + r.stderr).includes(needle),
        "Output disclosed a fixture value",
      );
    assert.equal(r.stderr, "");
    assert.equal(r.status, exit);
    const report = JSON.parse(r.stdout);
    assert.equal(report.status, ["passed", "blocked", "unverified"][exit]);
    if (exit === 2) assert.equal(report.commits_checked, 0);
    return report;
  }
  return { cwd, tmp, git, commit, check };
}
const range = (base, tip) => ["--range", base + ".." + tip];

test("only the requested range, including merged ancestors behind a clean tip", (t) => {
  const { cwd, commit, check } = fixture(t);
  const base = commit([], hidden, hidden);
  const unrelated = commit([], hidden, hidden);
  const main = commit([base]);
  const side = commit(
    [base],
    { ...one, name: hidden.name },
    { ...two, email: hidden.email },
  );
  const merge = commit([main, side]);
  const tip = commit([merge]);
  // Local replacements must not hide the merge's original side branch.
  fs.mkdirSync(path.join(cwd, "refs", "replace"));
  fs.writeFileSync(path.join(cwd, "refs", "replace", side), main + "\n");
  const fingerprint = () => {
    const h = createHash("sha256");
    for (const f of fs.readdirSync(cwd, { recursive: true }).sort()) {
      const name = path.join(cwd, f);
      h.update(f);
      if (fs.statSync(name).isFile()) h.update(fs.readFileSync(name));
    }
    return h.digest("hex");
  };
  const before = fingerprint();
  const report = check(range(base, tip), 1);
  assert.equal(report.commits_checked, 4);
  assert.equal(report.commits_blocked, 1);
  assert.deepEqual(
    report.commits.map((c) => c.commit).sort(),
    [main, side, merge, tip].sort(),
  );
  assert.deepEqual(report.commits.find((c) => c.commit === side).issues, [
    "author.name",
    "committer.email",
  ]);
  assert.equal(check(range(merge, tip), 0).commits_checked, 1);
  assert.equal(check(["--initial", tip], 1).commits_checked, 5);
  check(range(unrelated, tip), 2);
  assert.equal(fingerprint(), before);
});
test("both roles, exact pairs, local mail and external denylist", (t) => {
  const { tmp, commit, check } = fixture(t);
  const base = commit();
  const good = commit([base], two, one);
  assert.equal(check(["--initial", good], 0).commits_checked, 2);
  const both = commit(
    [good],
    { ...one, email: hidden.email },
    { ...two, name: hidden.name },
  );
  assert.deepEqual(check(range(good, both), 1).commits[0].issues, [
    "author.email",
    "committer.name",
  ]);
  const swapped = commit([both], { ...one, email: two.email }, local);
  assert.deepEqual(check(range(both, swapped), 1).commits[0].issues, [
    "author.pair",
    "committer.email",
  ]);
  const deny = path.join(tmp, "exclude.txt");
  fs.writeFileSync(deny, two.name + "\n");
  assert.deepEqual(
    check(range(base, good), 1, { PG_LOCKCHECK_EXTRA_DENYLIST_FILE: deny })
      .commits[0].issues,
    ["author.name"],
  );
});
test("missing, invalid, ambiguous and shallow inputs never pass or leak", (t) => {
  const { cwd, tmp, commit, check } = fixture(t);
  const base = commit(),
    tip = commit([base]);
  const args = range(base, tip);
  for (const input of [
    [],
    ["--range"],
    ["--range", "HEAD"],
    ["--range", hidden.email],
    ["--initial", "--all"],
    range(base, base),
    range(tip, base),
    range(base, "0".repeat(40)),
    [...args, hidden.name],
  ])
    check(input, 2);
  const invalid = path.join(tmp, "bad.json"),
    inside = path.join(cwd, "ignored.json");
  fs.writeFileSync(invalid, hidden.email);
  fs.writeFileSync(inside, JSON.stringify([one, two]));
  for (const policy of ["", inside, invalid, invalid + ".absent"])
    check(args, 2, { PG_LOCKCHECK_PUBLIC_IDENTITIES_FILE: policy });
  check(args, 2, { PG_LOCKCHECK_EXTRA_DENYLIST_FILE: invalid + ".absent" });
  fs.writeFileSync(path.join(cwd, "shallow"), base + "\n");
  assert.equal(check(args, 2).reason, "incomplete_history");
});

test("display mappings cannot conceal the raw author or committer", (t) => {
  const { tmp, git, commit, check } = fixture(t);
  const map = path.join(tmp, "display.mailmap");
  fs.writeFileSync(map, ident(one) + " " + ident(hidden) + "\n");
  assert(
    git(["-c", "mailmap.file=" + map, "check-mailmap", ident(hidden)]) ===
      ident(one),
  );
  const tip = commit([], hidden, hidden);
  const r = check(["--initial", tip], 1, {
    GIT_CONFIG_COUNT: "1",
    GIT_CONFIG_KEY_0: "mailmap.file",
    GIT_CONFIG_VALUE_0: map,
  });
  assert.deepEqual(r.commits[0].issues, [
    "author.name",
    "author.email",
    "committer.name",
    "committer.email",
  ]);
});
