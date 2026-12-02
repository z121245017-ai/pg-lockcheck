import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import assert from "node:assert/strict";
import { randomUUID, generateKeyPairSync } from "node:crypto";
import { execFileSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import { redactPaths } from "../scripts/public-output.mjs";

const structuralRules = [
  /\/(?:Users|home)\/[^/\s"'`]+/i,
  /[A-Za-z]:\\+Users\\+[^\\\s"'`]+/i,
  /-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----/,
];
const inside = (repo, file) => {
  const relative = path.relative(repo, file);
  return (
    relative === "" ||
    (!relative.startsWith(".." + path.sep) &&
      relative !== ".." &&
      !path.isAbsolute(relative))
  );
};
const parseDenylist = (text) =>
  text
    .replace(/^\uFEFF/, "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line && !line.startsWith("#"));
function readExtraDenylist(repo) {
  const configured = process.env.PG_LOCKCHECK_EXTRA_DENYLIST_FILE;
  if (!configured) return [];
  try {
    const file = fs.realpathSync(configured);
    if (inside(fs.realpathSync(repo), file))
      throw Error("External file required");
    return parseDenylist(
      new TextDecoder("utf-8", { fatal: true }).decode(fs.readFileSync(file)),
    );
  } catch {
    // Do not disclose the configured path, contents, or OS exception text.
    throw Error(
      "Cannot load external denylist: use a readable UTF-8 file outside the repository.",
    );
  }
}
function hasLeak(text, { home, repo, extra = [] }) {
  if (structuralRules.some((rule) => rule.test(text))) return true;
  for (const absolute of [home, repo]) {
    if (
      !absolute ||
      !path.isAbsolute(absolute) ||
      absolute === path.parse(absolute).root
    )
      continue;
    if (
      [
        absolute,
        encodeURI(absolute),
        JSON.stringify(absolute).slice(1, -1),
      ].some((form) => text.includes(form))
    )
      return true;
  }
  return extra.some((word) => text.includes(word));
}
function regressionControls(environment) {
  const fixture = randomUUID();
  const unix = path.posix.join(path.posix.sep, "home", fixture, "file");
  const mac = path.posix.join(path.posix.sep, "Users", fixture, "file");
  const windows = path.win32.join(
    "C:" + path.win32.sep,
    "Users",
    fixture,
    "file",
  );
  const keys = generateKeyPairSync("ed25519");
  const privatePem = keys.privateKey.export({ type: "pkcs8", format: "pem" });
  const publicPem = keys.publicKey.export({ type: "spki", format: "pem" });
  const outside = path.join(path.parse(environment.repo).root, fixture);
  const neutral = { home: "", repo: "" };
  const cases = [
    [hasLeak(unix, neutral), true],
    [hasLeak(mac, neutral), true],
    [hasLeak(windows, neutral), true],
    [hasLeak(JSON.stringify(windows), neutral), true],
    [hasLeak(privatePem, neutral), true],
    [
      hasLeak(privatePem.replace("PRIVATE KEY", "RSA PRIVATE KEY"), neutral),
      true,
    ],
    [hasLeak(publicPem, neutral), false],
    [hasLeak("<repo>/src/file.mbt and ~/tool", neutral), false],
    [hasLeak(environment.home, environment), true],
    [hasLeak(environment.repo, environment), true],
    [hasLeak(encodeURI(environment.repo), environment), true],
    [hasLeak(outside, { home: "", repo: outside }), true],
    [hasLeak(fixture, { ...neutral, extra: [fixture] }), true],
    [hasLeak("portable project", { ...neutral, extra: [fixture] }), false],
    [inside(environment.repo, path.join(environment.repo, fixture)), true],
    [
      inside(environment.repo, path.join(environment.repo + fixture, "file")),
      false,
    ],
    [inside(environment.repo, environment.repo), true],
  ];
  cases.forEach(([actual, expected], i) =>
    assert.equal(actual, expected, `Privacy control ${i + 1}`),
  );
  assert.deepEqual(parseDenylist(`\ufeff# comment\n\n${fixture}\r\n`), [
    fixture,
  ]);
  assert.equal(
    redactPaths(`${environment.repo}/src/file.mbt`),
    "<repo>/src/file.mbt",
  );
  assert.equal(redactPaths(environment.home), "~");
  // Synthetic values and ephemeral keys stay in memory; no personal fixtures.
  return cases.length + 3;
}
export function checkPublicFiles() {
  const environment = { home: os.homedir(), repo: process.cwd() };
  const controls = regressionControls(environment);
  const extra = readExtraDenylist(environment.repo);
  const paths = [
    ...new Set(
      execFileSync(
        "git",
        ["ls-files", "-z", "--cached", "--others", "--exclude-standard"],
        { encoding: "utf8" },
      )
        .split("\0")
        .filter(Boolean),
    ),
  ];
  let failures = 0;
  for (const file of paths) {
    if (!fs.existsSync(file)) continue;
    if (
      hasLeak(file, { ...environment, extra }) ||
      hasLeak(fs.readFileSync(file).toString("utf8"), { ...environment, extra })
    )
      failures++;
  }
  assert.equal(
    failures,
    0,
    `Public privacy check failed in ${failures} file(s); values are withheld.`,
  );
  const result = {
    passed: true,
    files_checked: paths.length,
    leak_matches: 0,
    structural_rules: structuralRules.length,
    dynamic_environment_checks: true,
    extra_denylist_enabled: extra.length > 0,
    regression_controls: controls,
  };
  fs.writeFileSync(
    "verification/PUBLIC-HYGIENE.json",
    JSON.stringify(result, null, 2) + "\n",
  );
  console.log(
    `Public file privacy: ${paths.length} files checked, 0 matches; ${controls} regression controls passed.`,
  );
  return result;
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href)
  checkPublicFiles();
