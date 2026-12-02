import fs from "node:fs";
import assert from "node:assert/strict";
import { js, wasm } from "./runtime.mjs";
const presets = JSON.parse(fs.readFileSync("web/presets.json", "utf8"));
const rows = presets.map((p) => {
  const before = JSON.parse(js.analyze_migration_json(p.sql, 17, 15));
  const raw = js.rewrite_migration_json(p.sql, 17);
  assert.equal(raw, wasm.rewrite_migration_json(p.sql, 17));
  const plan = JSON.parse(raw),
    after = JSON.parse(js.analyze_migration_json(plan.sql, 17, 15));
  assert.equal(after.critical_count, 0, p.id);
  assert.equal(plan.complete, !["defaults", "heavy"].includes(p.id), p.id);
  return {
    id: p.id,
    before: before.critical_count,
    active_sql_critical_after: after.critical_count,
    plan_complete: plan.complete,
    manual_steps: plan.manual_steps.length,
    status: plan.status,
  };
});
fs.writeFileSync(
  "verification/PRESETS.json",
  JSON.stringify(rows, null, 2) + "\n",
);
console.log("Preset reanalysis", rows);
