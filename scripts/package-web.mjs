import fs from "node:fs";
import crypto from "node:crypto";
const read = (p) => fs.readFileSync(p, "utf8");
const boot = {
  licenses: [
    "LICENSE",
    "vendor/licenses/moonbit-core-LICENSE",
    "vendor/licenses/moonbit-core-NOTICE",
  ]
    .map((p) => p + "\n\n" + read(p))
    .join("\n\n"),
  js: fs.readFileSync("dist/core/pg-lockcheck.mjs").toString("base64"),
  wasm: fs.readFileSync("dist/core/pg-lockcheck.wasm").toString("base64"),
  presets: JSON.parse(read("web/presets.json")),
  benchmark: JSON.parse(read("verification/BENCHMARK.json")),
  fuzzer: JSON.parse(read("verification/FUZZER.json")),
};
let html = read("web/index.html")
  .replace("__STYLE__", () => read("web/style.css"))
  .replace(
    "__PG__",
    [11, 13, 15, 17, 18]
      .map(
        (n) =>
          `<button data-pg="${n}" class="${n === 17 ? "active" : ""}">${n}</button>`,
      )
      .join(""),
  )
  .replace("__BOOT_DATA__", () =>
    JSON.stringify(boot).replaceAll("<", "\\u003c"),
  )
  .replace("__APP__", () =>
    read("web/app.js").replaceAll("</script", "<\\/script"),
  );
const notice =
  "<!-- pg-lockcheck: Apache-2.0. Compiled with MoonBit; upstream core library Apache-2.0. See THIRD_PARTY_NOTICES.md. -->\n";
html = notice + html;
fs.mkdirSync("web/dist", { recursive: true });
fs.writeFileSync("web/dist/index.html", html);
fs.writeFileSync("dist/pg-lockcheck-workbench-offline.html", html);
fs.writeFileSync(
  "dist/SHA256SUMS",
  [
    "dist/core/pg-lockcheck.mjs",
    "dist/core/pg-lockcheck.wasm",
    "dist/pg-lockcheck-workbench-offline.html",
    "web/dist/index.html",
  ]
    .map(
      (p) =>
        `${crypto.createHash("sha256").update(fs.readFileSync(p)).digest("hex")}  ${p}`,
    )
    .join("\n") + "\n",
);
console.log(
  "Offline workbench:",
  fs.statSync("dist/pg-lockcheck-workbench-offline.html").size,
  "bytes",
);
