import { Worker } from "node:worker_threads";
import fs from "node:fs";
export const fuzzer = await new Promise((resolve, reject) => {
  const worker = new Worker(new URL("./worker.mjs", import.meta.url));
  const timer = setTimeout(() => {
    worker.terminate();
    reject(Error("Fuzzer exceeded 120s watchdog"));
  }, 120000);
  worker.on("message", (result) => {
    clearTimeout(timer);
    resolve(result);
  });
  worker.on("error", (error) => {
    clearTimeout(timer);
    reject(error);
  });
  worker.on("exit", (code) => {
    if (code) reject(Error("Fuzzer exited " + code));
  });
});
fs.writeFileSync(
  "verification/FUZZER.json",
  JSON.stringify(fuzzer, null, 2) + "\n",
);
console.log("Fuzzer:", JSON.stringify(fuzzer));
