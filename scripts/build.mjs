import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
process.chdir(root);
const moonHome = path.join(root, ".tools/moon");
const env = {
  ...process.env,
  MOON_HOME: moonHome,
  PATH: `${moonHome}/bin:${path.dirname(process.execPath)}:${process.env.PATH}`,
};
for (const target of ["js", "wasm-gc"])
  execFileSync(
    `${moonHome}/bin/moon`,
    ["build", "--target", target, "--release"],
    { env, stdio: "inherit" },
  );
fs.mkdirSync("dist/core", { recursive: true });
fs.copyFileSync(
  "_build/js/release/build/src/api/api.js",
  "dist/core/pg-lockcheck.mjs",
);
fs.copyFileSync(
  "_build/wasm-gc/release/build/src/api/api.wasm",
  "dist/core/pg-lockcheck.wasm",
);
if (fs.existsSync("scripts/package-web.mjs")) await import("./package-web.mjs");
