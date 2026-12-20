// Compare target rules only. Warnings unrelated to the target remain in the
// machine-readable record, and do not turn a negative control into a hit.
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { execFileSync, spawnSync } from "node:child_process";
import { js, wasm } from "../runtime.mjs";

const read = (file) => JSON.parse(fs.readFileSync(file, "utf8"));
const write = (file, data) =>
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
const hash = (data) => createHash("sha256").update(data).digest("hex");
const dir = "harness/squawk_parity/";
const corpus = read(dir + "cases.json");
const extension = read(dir + "transactions.json");
const inputs = [...corpus, ...extension];
const fixtureHash = hash(JSON.stringify(inputs));
const rule = {
  PG001: "require-lock-timeout",
  PG002: "require-statement-timeout",
  PG003: "require-concurrent-index-creation",
  PG004: "require-concurrent-index-deletion",
  PG005: "ban-concurrent-index-creation-in-transaction",
  PG006: "adding-field-with-default",
  PG007: "adding-required-field",
  PG008: "adding-not-nullable-field",
  PG009: "changing-column-type",
  PG010: "adding-foreign-key-constraint",
  PG011: "constraint-missing-not-valid",
  PG012: "constraint-missing-not-valid",
  PG014: "disallowed-unique-constraint",
  PG015: "ban-drop-column",
  PG016: "renaming-column",
  PG017: "require-concurrent-partition-detach",
};
function analyze(c) {
  const call = (core) => {
    if (c.rule_id === "REWRITE_BLOCKED")
      return core.execution_check_json(c.sql, c.pg, 15, c.runner);
    return c.runner
      ? core.analyze_runner_json(c.sql, c.pg, 15, c.runner)
      : core.analyze_migration_json(c.sql, c.pg, 15);
  };
  const json = call(js);
  assert.equal(json, call(wasm), c.name);
  const result = JSON.parse(json);
  const analysis = result.original ?? result;
  const at = (index) =>
    c.statement_index === undefined || c.statement_index === index;
  const hits = analysis.diagnostics
    .filter((d) => d.severity !== "Info" && at(d.statement_index))
    .map((d) => d.rule_id);
  if (c.statement_index !== undefined)
    assert.equal(
      analysis.snapshots[c.statement_index].span.start_line,
      c.statement_index + 1,
      c.name,
    );
  let risk = hits.includes(c.rule_id);
  if (c.rule_id === "REWRITE_BLOCKED")
    risk = !result.can_apply && result.sql === c.sql;
  if (c.rule_id === "UNKNOWN_SAVEPOINT")
    risk =
      analysis.parse_diagnostics.some(
        (d) =>
          d.message.startsWith("Unknown SAVEPOINT") &&
          at(d.span.start_line - 1),
      ) &&
      analysis.snapshots[c.statement_index].after.held_locks_in_tx.some((l) =>
        l.modes.includes("AccessExclusive"),
      );
  assert.equal(risk, c.expect_risk, c.name);
  return {
    name: c.name,
    rule_id: c.rule_id,
    runner: c.runner ?? "unknown",
    pg: c.pg,
    target_line: c.statement_index === undefined ? null : c.statement_index + 1,
    risk,
    diagnostics: hits,
    passed: true,
  };
}

const receipt = "verification/SQUAWK.json";
function measure(executable) {
  const bin = fs.realpathSync(executable);
  const cwd = fs.mkdtempSync(path.join(os.tmpdir(), "pg-lockcheck-squawk-"));
  try {
    fs.writeFileSync(path.join(cwd, "empty.toml"), "");
    const version = execFileSync(bin, ["--version"], {
      cwd,
      encoding: "utf8",
    }).trim();
    assert.equal(version, "squawk 2.75.0");
    const results = inputs.map((c) => {
      const args = [
        "--config",
        "empty.toml",
        "--reporter=json",
        "--pg-version=" + c.pg + ".0",
      ];
      const r = spawnSync(bin, args, {
        cwd,
        input: c.sql,
        encoding: "utf8",
        timeout: 15000,
      });
      if (r.error) throw r.error;
      assert([0, 1].includes(r.status), c.name);
      const warnings = JSON.parse(r.stdout);
      assert(
        Array.isArray(warnings) &&
          warnings.every(
            (w) =>
              w.file === "stdin" &&
              w.level === "Warning" &&
              w.rule_name &&
              Number.isInteger(w.line),
          ),
        c.name,
      );
      assert.equal(r.status, Number(warnings.length > 0), c.name);
      return {
        name: c.name,
        sql_sha256: hash(c.sql),
        args,
        exit: r.status,
        warnings: warnings.map((w) => ({
          rule: w.rule_name,
          line: w.line + 1,
          column: w.column + 1,
        })),
      };
    });
    return {
      version,
      platform: process.platform + "-" + process.arch,
      executable_sha256: hash(fs.readFileSync(bin)),
      fixture_sha256: fixtureHash,
      results,
    };
  } finally {
    fs.rmSync(cwd, { recursive: true, force: true });
  }
}
const local = inputs.map(analyze);
const bin = process.env.SQUAWK_BIN;
if (process.argv.includes("--live") && !bin)
  throw Error("Set SQUAWK_BIN to the Squawk 2.75.0 executable");
let external;
if (bin) {
  external = measure(bin);
  write(receipt, external);
} else if (fs.existsSync(receipt)) {
  const saved = read(receipt);
  if (
    saved.fixture_sha256 === fixtureHash &&
    saved.results.length === inputs.length
  )
    external = saved;
}
const rows = local.map((row, i) => {
  const observed = external?.results[i];
  const key = rule[row.rule_id];
  if (observed) {
    assert.equal(observed.name, row.name);
    assert.equal(observed.sql_sha256, hash(inputs[i].sql));
  }
  const hit =
    observed && key
      ? observed.warnings.some(
          (w) =>
            w.rule === key && (!row.target_line || w.line === row.target_line),
        )
      : null;
  return {
    ...row,
    squawk_rule: key ?? null,
    squawk_hit: hit,
    agreement: hit === null ? null : row.risk === hit,
  };
});
const base = rows.slice(0, corpus.length),
  extras = rows.slice(corpus.length);
const summary = (items) => ({
  cases: items.length,
  passed: items.filter((r) => r.passed).length,
  comparable: items.filter((r) => r.agreement !== null).length,
  agreed: items.filter((r) => r.agreement === true).length,
});
const stats = summary(base),
  extra = summary(extras);
write("verification/PARITY.json", {
  ...stats,
  accuracy_on_labeled_corpus: stats.passed / stats.cases,
  extension: extra,
  external_squawk_executed: !!bin,
  external_source: bin ? "live" : external ? "recorded" : "unavailable",
  version: external?.version,
  fixture_sha256: fixtureHash,
  js_sha256: hash(fs.readFileSync("dist/core/pg-lockcheck.mjs")),
  wasm_sha256: hash(fs.readFileSync("dist/core/pg-lockcheck.wasm")),
  rows: base,
  extension_rows: extras,
});
const mark = (x) => (x === null ? "—" : x ? "是" : "否");
function table(items) {
  return [
    "| 输入 | PG / 行 | 关注项 | 本项目触发 | Squawk 对应规则 | 触发 | 一致 |",
    "|---|---|---|---|---|---|---|",
    ...items
      .map((r) =>
        [
          r.name,
          r.pg + " / " + (r.target_line ?? "全篇"),
          r.rule_id,
          mark(r.risk),
          r.squawk_rule ?? "—",
          mark(r.squawk_hit),
          mark(r.agreement),
        ].join(" | "),
      )
      .map((r) => "| " + r + " |"),
  ].join("\n");
}
const describe = (s) =>
  s.passed +
  "/" +
  s.cases +
  " 条符合本项目标签。" +
  (external
    ? "可比 " +
      s.comparable +
      " 条，其中 " +
      s.agreed +
      " 条一致，" +
      (s.comparable - s.agreed) +
      " 条有差异。"
    : "");
const md = [
  "# 迁移规则逐条对照",
  external
    ? (bin ? "本次实际运行 " : "本次复用同一语料的已记录输出，未重新启动 ") +
      external.version +
      "（" +
      external.platform +
      "）。[命令、逐行告警和可执行文件 SHA-256](SQUAWK.json) · [两端构建指纹和判断](PARITY.json)"
    : "本次仅校验本地标签，没有匹配的外部记录。",
  "使用 [Squawk CLI](https://squawkhq.com/docs/cli/) 默认规则和空配置，逐条从标准输入传入相同 SQL 与 PostgreSQL 目标版本。未额外开启外层事务。pg-lockcheck 对每条输入比较 JS 和 Wasm-GC 的完整 JSON。原始集沿用默认 unknown，扩展集显式指定运行器。每行代表一次检查，同一 SQL 可在不同运行器或不同检查项下复用。",
  "两端仅比较指定风险。原始集取全文，扩展集每句一行，按指定行对齐。Info 不计为风险。破折号表示没有映射或没有记录，不计入一致率。其他告警保留在 JSON 中。PG012 对应同一事务内验证的提示。标签符合数和双方一致数均不能估计生产准确率。",
  "## 原始语料",
  "[cases.json](../harness/squawk_parity/cases.json) · " + describe(stats),
  table(base),
  "## 事务、锁与保存点",
  "[transactions.json](../harness/squawk_parity/transactions.json) · " +
    describe(extra),
  "除表中注明的运行器外，扩展集按 statement 逐句发送。UNKNOWN_SAVEPOINT 同时检查未知保存点和原锁仍在。REWRITE_BLOCKED 要求保留原文并拒绝自动应用。DROP 后的 ALTER 仅检查新表豁免是否清除，执行时还可能因表不存在失败。",
  table(extras),
  ...(external
    ? [
        "## 如何理解差异",
        "原始集的 PG009 负例把已知的 varchar(50) 扩至 varchar(200)。pg-lockcheck 将类型重写风险降到 Info，仍提示元数据锁。扩展集把存量父表和同事务刚创建的父表分开，外键锁在两种声明形式下都要记录，但后者不需等待外部会话访问未提交的新表。",
        "检查 COMMIT 后的并发索引时，整批与逐句模式使用相同 SQL。pg-lockcheck 按发送边界给出不同结论，Squawk 此处使用同一配置，没有运行器参数。[真实 PG18 对照](POSTGRES.json) 中 afterCommit 记录两种驱动配置。PG17 的非空证明只在静态测试中比较。",
        "对比 ROLLBACK TO 与 RELEASE 时，仅看最后一次 ALTER。回滚应清除保存点后的回填、持锁和已验证证明，释放则保留。PG019 和 PG020 没有纳入 Squawk 规则映射。不能把其他告警算作同类命中，也不能据此推断其他版本不具备相关能力。",
      ]
    : []),
  "## 复现",
  "在仓库根目录运行以下命令。设置 SQUAWK_BIN 后，npm run verify 也会重新执行外部对照。未设置时只重跑本地断言，并单独标明是否复用了匹配的历史记录。",
  [
    "~~~bash",
    "tools=$(mktemp -d)",
    'npm install --prefix "$tools" --ignore-scripts --no-audit --no-fund squawk-cli@2.75.0',
    'SQUAWK_BIN="$tools/node_modules/.bin/squawk" npm run test:squawk',
    "~~~",
  ].join("\n"),
].join("\n\n");
fs.writeFileSync("verification/PARITY.md", md + "\n");
console.log(
  "Corpus",
  stats,
  "transactions",
  extra,
  bin ? "live Squawk" : external ? "recorded Squawk" : "no Squawk",
);
