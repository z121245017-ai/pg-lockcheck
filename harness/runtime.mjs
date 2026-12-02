import fs from "node:fs/promises";
import * as js from "../dist/core/pg-lockcheck.mjs";
const bytes = await fs.readFile(
  new URL("../dist/core/pg-lockcheck.wasm", import.meta.url),
);
const { instance } = await WebAssembly.instantiate(
  bytes,
  {},
  { builtins: ["js-string"], importedStringConstants: "_" },
);
export { js };
export const wasm = instance.exports;
