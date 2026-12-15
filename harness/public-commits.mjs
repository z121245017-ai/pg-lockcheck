// Read only. Run from the target checkout or bare repository. Print no
// raw Git output, identity, ref, policy path, command argument or exception.
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import { hasLeak, readExtraDenylist, readExternal } from "./public-hygiene.mjs";

function git(...args) {
  return execFileSync(
    "git",
    ["--no-lazy-fetch", "--no-optional-locks", "--no-replace-objects", ...args],
    {
      stdio: ["ignore", "pipe", "pipe"],
      timeout: 30000,
      maxBuffer: 16 * 1024 * 1024,
    },
  );
}
const value = (...args) =>
  git(...args)
    .toString("utf8")
    .trim();
const unverified = (reason) => ({
  status: "unverified",
  reason,
  commits_checked: 0,
});

function readPolicy(repo) {
  const identities = JSON.parse(
    readExternal(repo, process.env.PG_LOCKCHECK_PUBLIC_IDENTITIES_FILE),
  );
  if (
    !Array.isArray(identities) ||
    !identities.length ||
    !identities.every(
      (i) =>
        typeof i?.name === "string" &&
        i.name.trim() === i.name &&
        i.name &&
        !/[<>\x00-\x1f\x7f]/.test(i.name) &&
        typeof i.email === "string" &&
        /^[^\s<>@\x00-\x1f\x7f]+@[^\s<>@\x00-\x1f\x7f]+$/.test(i.email),
    )
  )
    throw Error();
  return {
    identities,
    environment: { repo, home: os.homedir(), extra: readExtraDenylist(repo) },
  };
}

function inspectCommit(id, { identities, environment }) {
  // Raw object headers bypass mailmap and local Git pretty-print settings.
  const raw = git("cat-file", "commit", id);
  const end = raw.indexOf("\n\n");
  if (end < 0) throw Error();
  const headers = new TextDecoder("utf-8", { fatal: true })
    .decode(raw.subarray(0, end))
    .split("\n");
  const issues = [];
  for (const role of ["author", "committer"]) {
    const rows = headers.filter((line) => line.startsWith(role + " "));
    if (rows.length !== 1) throw Error();
    const match =
      /^([^<>\x00-\x1f\x7f]+) <([^<>\s\x00-\x1f\x7f]+)> -?\d+ [+-]\d{4}$/.exec(
        rows[0].slice(role.length + 1),
      );
    if (!match) throw Error();
    const [, name, email] = match;
    const badName =
      hasLeak(name, environment) || !identities.some((i) => i.name === name);
    const badEmail =
      hasLeak(email, environment) ||
      /@(?:localhost|[^@]*\.local(?:domain)?)$/i.test(email) ||
      !identities.some((i) => i.email === email);
    if (badName) issues.push(role + ".name");
    if (badEmail) issues.push(role + ".email");
    if (
      !badName &&
      !badEmail &&
      (!identities.some((i) => i.name === name && i.email === email) ||
        hasLeak(name + " <" + email + ">", environment))
    )
      issues.push(role + ".pair");
  }
  return { commit: id, issues };
}

function check([option, range, ...rest]) {
  if (!range || rest.length || !["--range", "--initial"].includes(option))
    return unverified("explicit_range_required");
  let scope, ids, repo;
  try {
    const format = value("rev-parse", "--show-object-format");
    const size = { sha1: 40, sha256: 64 }[format];
    const parts = range.split("..");
    if (
      !size ||
      parts.length !== (option === "--range" ? 2 : 1) ||
      !parts.every(
        (s) =>
          s.length === size &&
          /^[0-9a-f]+$/.test(s) &&
          value("cat-file", "-t", s) === "commit",
      )
    )
      return unverified("full_commit_ids_required");
    if (
      value("rev-parse", "--is-shallow-repository") !== "false" ||
      process.env.GIT_GRAFT_FILE ||
      process.env.GIT_SHALLOW_FILE ||
      fs.existsSync(value("rev-parse", "--git-path", "info/grafts"))
    )
      return unverified("incomplete_history");
    const tip = parts.at(-1),
      base = parts.length === 2 ? parts[0] : null;
    if (base) git("merge-base", "--is-ancestor", base, tip);
    // All parents, including commits on merged branches. No HEAD default.
    const list = value("rev-list", tip, ...(base ? ["^" + base] : []), "--");
    if (!list) return unverified("empty_range");
    ids = list.split("\n");
    if (!ids.includes(tip) || ids.includes(base))
      return unverified("unknown_range");
    scope = { mode: base ? "range" : "initial", base, tip };
    repo =
      value("rev-parse", "--is-bare-repository") === "true"
        ? value("rev-parse", "--absolute-git-dir")
        : value("rev-parse", "--show-toplevel");
  } catch {
    return unverified("unknown_range");
  }
  let policy;
  try {
    policy = readPolicy(repo);
  } catch {
    return unverified("missing_or_invalid_policy");
  }
  try {
    const commits = ids.map((id) => inspectCommit(id, policy));
    const blocked = commits.filter((c) => c.issues.length).length;
    return {
      status: blocked ? "blocked" : "passed",
      scope,
      commits_checked: commits.length,
      commits_blocked: blocked,
      commits,
    };
  } catch {
    return unverified("unreadable_commit");
  }
}

const result = check(process.argv.slice(2));
console.log(JSON.stringify(result, null, 2));
process.exitCode = { passed: 0, blocked: 1, unverified: 2 }[result.status];
