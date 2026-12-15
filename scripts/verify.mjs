import fs from "node:fs";
import { spawnSync, execFileSync } from "node:child_process";
import { redactPaths } from "./public-output.mjs";
import { checkPublicFiles } from "../harness/public-hygiene.mjs";

const result = spawnSync(process.execPath, ["harness/verify.mjs"], {
  encoding: "utf8",
  maxBuffer: 16e6,
});
const log = redactPaths((result.stdout ?? "") + (result.stderr ?? "")).replace(
  /[ \t]+$/gm,
  "",
);
fs.writeFileSync("verification/FULL-VERIFY.log", log);
process.stdout.write(log);
try {
  if (result.error) throw result.error;
  if (result.status !== 0)
    throw Error(`Full verification exited ${result.status}`);
  checkPublicFiles();
  const receipt = JSON.parse(
    fs.readFileSync("verification/VERIFY.json", "utf8"),
  );
  receipt.public_hygiene_included = true;
  fs.writeFileSync(
    "verification/VERIFY.json",
    JSON.stringify(receipt, null, 2) + "\n",
  );
  execFileSync(process.execPath, ["scripts/report.mjs"], { stdio: "inherit" });
} catch (error) {
  fs.writeFileSync(
    "verification/VERIFY.json",
    JSON.stringify(
      { passed: false, error: redactPaths(error.message) },
      null,
      2,
    ) + "\n",
  );
  process.stderr.write(redactPaths(error.stack) + "\n");
  process.exitCode = 1;
}
