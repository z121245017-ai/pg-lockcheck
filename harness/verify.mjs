import { redactPaths } from "../scripts/public-output.mjs";
import { fileURLToPath } from "node:url";
import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
process.env.PLAYWRIGHT_BROWSERS_PATH = fileURLToPath(
  new URL("../.tools/browsers", import.meta.url),
);
const start = Date.now();
const gateRun = spawnSync("bash", ["scripts/gate.sh"], {
  encoding: "utf8",
  maxBuffer: 10e6,
});
const gate = redactPaths(gateRun.stdout + gateRun.stderr);
fs.writeFileSync("verification/MOON-GATE.log", gate);
console.log(gate);
if (gateRun.status !== 0) throw Error("MoonBit gate failed");
execFileSync(process.execPath, ["scripts/build.mjs"], { stdio: "inherit" });
await import("./checks.mjs");
await import("./presets.mjs");
await import("./execution.mjs");
await import("./fuzzer/run.mjs");
await import("./bench/run.mjs");
if (fs.existsSync("scripts/package-web.mjs"))
  await import("../scripts/package-web.mjs");
if (fs.existsSync("harness/browser.mjs"))
  execFileSync(process.execPath, ["harness/browser.mjs"], {
    stdio: "inherit",
    env: process.env,
  });
const postgres = process.env.PG_LOCKCHECK_POSTGRES === "1";
if (postgres)
  execFileSync(process.execPath, ["harness/postgres.mjs"], {
    stdio: "inherit",
    env: process.env,
  });
const audit = execFileSync("npm", ["audit", "--omit=dev", "--json"], {
  encoding: "utf8",
  env: {
    ...process.env,
    npm_config_cache: process.cwd() + "/.tools/npm-cache",
  },
});
fs.writeFileSync("verification/NPM-AUDIT.json", audit);
fs.writeFileSync(
  "verification/VERIFY.json",
  JSON.stringify(
    {
      completed: new Date().toISOString(),
      elapsed_ms: Date.now() - start,
      passed: true,
      postgres_included: postgres,
      browser_included: fs.existsSync("harness/browser.mjs"),
    },
    null,
    2,
  ) + "\n",
);
console.log("Verification passed in", Date.now() - start, "ms");

await import("../scripts/report.mjs");
