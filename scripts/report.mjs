import { intentCases } from "../harness/intent-cases.mjs";
import { redactPaths } from "./public-output.mjs";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { execFileSync } from "node:child_process";
const read = (p) => fs.readFileSync(p, "utf8");
const json = (p) => JSON.parse(read(p));
const files = (dir) =>
  fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((e) =>
      e.isDirectory()
        ? files(path.join(dir, e.name))
        : [path.join(dir, e.name)],
    );
const mbt = files("src").filter((f) => f.endsWith(".mbt"));
const core = mbt.filter(
  (f) => !f.endsWith("_test.mbt") && !f.endsWith("_wbtest.mbt"),
);
const tests = mbt.filter((f) => !core.includes(f));
const lines = (list) =>
  list.reduce((n, f) => n + read(f).split("\n").length - 1, 0);
const bytes = (list) => list.reduce((n, f) => n + fs.statSync(f).size, 0);
const testBlocks = tests.reduce(
  (n, f) => n + (read(f).match(/^test "/gm) || []).length,
  0,
);
const authored = [
  ...core,
  "web/app.js",
  "web/style.css",
  "web/index.html",
  "bin/pg-lockcheck.mjs",
];
const fingerprintFiles = [
  ...files("src"),
  ...files("scripts"),
  ...files("harness").filter((p) => p.endsWith(".mjs") || p.endsWith(".json")),
  ...authored.filter((p) => !p.startsWith("src/")),
  "web/presets.json",
  "moon.mod",
  "package.json",
  "package-lock.json",
  ".github/workflows/verify.yml",
]
  .filter((p) => !p.endsWith(".mbti"))
  .sort();
const fingerprint = crypto.createHash("sha256");
for (const f of [...new Set(fingerprintFiles)])
  fingerprint.update(f + "\0").update(fs.readFileSync(f));
const stats = {
  mbt_files: mbt.length,
  mbt_lines: lines(mbt),
  core_mbt_lines: lines(core),
  test_mbt_lines: lines(tests),
  test_blocks: testBlocks,
  core_implementation_moonbit_percent: 100,
  authored_product_moonbit_byte_percent: (bytes(core) / bytes(authored)) * 100,
  source_sha256: fingerprint.digest("hex"),
};
fs.writeFileSync(
  "verification/SOURCE-STATS.json",
  JSON.stringify(stats, null, 2) + "\n",
);
const toolchain = execFileSync(".tools/moon/bin/moon", ["version", "--all"], {
  encoding: "utf8",
  env: { ...process.env, MOON_HOME: process.cwd() + "/.tools/moon" },
});
fs.writeFileSync("verification/TOOLCHAIN.txt", redactPaths(toolchain));
const b = json("verification/BENCHMARK.json"),
  f = json("verification/FUZZER.json"),
  cli = json("verification/CLI.json"),
  parity = json("verification/PARITY.json"),
  browser = json("verification/BROWSER.json"),
  presets = json("verification/PRESETS.json"),
  audit = json("verification/NPM-AUDIT.json");
const browserHash = crypto
  .createHash("sha256")
  .update(read("verification/BROWSER.json"))
  .digest("hex");
const visualCurrent =
  fs.existsSync("verification/VISUAL-REVIEW.json") &&
  json("verification/VISUAL-REVIEW.json").browser_receipt_sha256 ===
    browserHash &&
  browser.screenshots?.length > 0 &&
  json("verification/VISUAL-REVIEW.json").screenshots.length ===
    browser.screenshots.length &&
  browser.screenshots.every((shot) => {
    const reviewed = json("verification/VISUAL-REVIEW.json").screenshots.find(
      (s) => s.file === shot.file,
    );
    return (
      reviewed?.sha256 === shot.sha256 &&
      shot.sha256 ===
        crypto
          .createHash("sha256")
          .update(fs.readFileSync("verification/" + shot.file))
          .digest("hex")
    );
  });
const hygiene = fs.existsSync("verification/PUBLIC-HYGIENE.json")
  ? json("verification/PUBLIC-HYGIENE.json")
  : null;
const inputs = json("verification/EXECUTION.json");
const run = json("verification/VERIFY.json");
const digest = (path) =>
  crypto.createHash("sha256").update(fs.readFileSync(path)).digest("hex");
const pg =
  run.postgres_included && fs.existsSync("verification/POSTGRES.json")
    ? json("verification/POSTGRES.json")
    : null;
const hasBaseline = pg?.baseline?.status === "available";
const replay =
  pg?.passed &&
  pg.stopped &&
  pg.cleaned &&
  pg.intent?.candidate_js === digest("dist/core/pg-lockcheck.mjs") &&
  pg.intent.migrations === intentCases.length * (hasBaseline ? 3 : 2) &&
  pg.intent.cases.length === intentCases.length &&
  pg.intent.cases.every(
    (c, i) =>
      c.candidate_matches &&
      !!c.runs.source &&
      !!c.runs.candidate &&
      !!c.runs.prior === hasBaseline &&
      c.id === intentCases[i].id &&
      c.source === intentCases[i].sql &&
      c.setup === intentCases[i].setup &&
      c.candidate.can_apply === !!intentCases[i].apply,
  ) &&
  pg.artifacts.candidate?.js === digest("dist/core/pg-lockcheck.mjs") &&
  pg.artifacts.candidate?.wasm === digest("dist/core/pg-lockcheck.wasm") &&
  pg.artifacts.candidate?.cli === digest("bin/pg-lockcheck.mjs");
const tested = [
  ...read("verification/MOON-GATE.log").matchAll(
    /Total tests: (\d+), passed: (\d+), failed: (\d+)/g,
  ),
];
if (
  !run.passed ||
  parity.js_sha256 !== digest("dist/core/pg-lockcheck.mjs") ||
  parity.wasm_sha256 !== digest("dist/core/pg-lockcheck.wasm") ||
  !browser.passed ||
  browser.workbench_sha256 !==
    digest("dist/pg-lockcheck-workbench-offline.html") ||
  tested.length !== 3 ||
  tested.some((row) => row[1] !== row[2] || row[3] !== "0") ||
  (run.postgres_included && !replay)
)
  throw Error("Missing or mismatched verification receipts");
const tbl = (titles, rows) =>
  [titles, titles.map(() => "---"), ...rows]
    .map((cells) => "| " + cells.join(" | ") + " |")
    .join("\n");
const links = [
  "batch",
  "statement",
  "conditional",
  "retained",
  "reuse",
  "finalize",
  "quoted",
].map((name, i) => [
  [
    "整批",
    "逐句",
    "待确认",
    "保留原句",
    "同名约束重建",
    "分离收尾",
    "引号内分号",
  ][i],
  ...[1440, 390].map(
    (w) => "[" + w + "](screenshots/" + w + "-" + name + ".png)",
  ),
]);
const pgTable = () =>
  tbl(
    ["版本", "用例", "运行器", "CLI 改写判断", "原句实跑", "预览实跑"],
    pg.plans.map((p) => {
      const runs = pg.runs.filter(
        (r) =>
          r.label === p.label && r.scenario === p.scenario && r.mode === p.mode,
      );
      return [
        p.label,
        p.scenario,
        p.mode,
        p.status + " / " + p.exit,
        ...runs.map((r) =>
          [
            r.exit,
            ...r.sqlstates,
            r.dirty ? "dirty" : "clean",
            ...r.indexes.map(
              (i) => i.name + (i.valid && i.ready ? " ✓" : " ?"),
            ),
            r.fk_validated ? "FK ✓" : "",
            r.note_added ? "column ✓" : "",
          ]
            .filter((x) => x !== "")
            .join(" "),
        ),
      ];
    }),
  );
const intentTable = () =>
  tbl(
    [
      "用例",
      "原文",
      ...(hasBaseline ? ["基线"] : []),
      "本轮",
      ...(hasBaseline ? ["原文与基线匹配"] : []),
      "原文与本轮匹配",
      "本轮诊断 / CLI 退出码",
    ],
    pg.intent.cases.map((c) => [
      c.id,
      ...["source", ...(hasBaseline ? ["prior"] : []), "candidate"].map(
        (side) => {
          const r = c.runs[side];
          return [
            r.sqlstates.join(",") || (r.exit === 0 ? "成功" : "失败"),
            r.dirty ? "dirty" : "clean",
          ].join(" ");
        },
      ),
      ...(hasBaseline ? [c.prior_matches ? "是" : "否"] : []),
      c.candidate_matches ? "是" : "否",
      c.candidate.diagnostic +
        " / " +
        c.candidate.cli_exit +
        (c.candidate.can_apply ? " · 可改写" : " · 原文"),
    ]),
  );
const report = `# pg-lockcheck v${json("package.json").version} 本地验收

${run.completed} · ${b.node} · ${b.platform} · ${b.cpu}

**自动验证通过。** ${replay ? "本轮在全新、仅 Unix socket 的临时集群上核对了迁移实际结果。" : "本轮未纳入实库复验。"}不同发送方式可能改变结论。请结合数据、依赖和回滚要求审阅。

[产物 SHA-256](../dist/SHA256SUMS) · [完整日志](FULL-VERIFY.log) · [验证入口](../docs/EXECUTION.md)

## 构建和回归

${tbl(
  ["检查", "实测"],
  [
    [
      "[MoonBit](MOON-GATE.log)",
      "格式、零警告检查、默认 / JS / Wasm-GC 分别通过 " +
        tested.map((x) => x[2]).join(" / ") +
        " 项",
    ],
    [
      "[原始标签](PARITY.md)",
      parity.passed +
        "/" +
        parity.cases +
        "，事务扩展 " +
        parity.extension.passed +
        "/" +
        parity.extension.cases +
        "。" +
        (parity.external_squawk_executed
          ? "实跑 " + parity.version
          : parity.external_source === "recorded"
            ? "沿用已记录的 Squawk 对照"
            : "未运行外部对照"),
    ],
    [
      "[v0.2 执行用例](EXECUTION.json)",
      inputs.passed + "/" + inputs.cases + "，分别断言两个后端的实际产物",
    ],
    [
      "[CLI](CLI.json)",
      cli.passed +
        " 项回归，另有 " +
        inputs.cli.length +
        " 项运行器及退出码测试",
    ],
    [
      "[随机对拍](FUZZER.json)",
      f.byte_equal_inputs +
        "/" +
        f.seeds +
        " 个固定种子，" +
        f.api_comparisons +
        " 次 API 比较，" +
        f.corpus_cases_used +
        "/" +
        parity.cases +
        " 条语料，" +
        f.panics +
        " panic，" +
        f.timeouts +
        " 超时",
    ],
    [
      "[生产依赖审计](NPM-AUDIT.json)",
      "npm audit --omit=dev 记录 " +
        audit.metadata.vulnerabilities.total +
        " 项",
    ],
    [
      "[公开文件](PUBLIC-HYGIENE.json)",
      hygiene?.passed && run.public_hygiene_included
        ? hygiene.files_checked +
          " 个文件，" +
          hygiene.leak_matches +
          " 命中，" +
          hygiene.regression_controls +
          " 项回归对照"
        : "等待本轮检查",
    ],
    [
      "[拟公开的 Git 提交身份](../README.md#公开前核对)",
      (hygiene?.identity_controls_passed && run.public_hygiene_included
        ? "合成身份回归通过。"
        : "") + "实际范围未核。需按每个目标分支的公开基线与候选提交单独检查。",
    ],
  ],
)}

[工具链](TOOLCHAIN.txt) · [源码统计](SOURCE-STATS.json) · 核心 MoonBit ${stats.core_mbt_lines} 行，测试 ${stats.test_mbt_lines} 行，${stats.test_blocks} 个测试块。手写产品源码按字节计算 MoonBit 占 ${stats.authored_product_moonbit_byte_percent.toFixed(2)}%，含 Web 和 CLI，排除测试、文档及生成物。

源码指纹 \`${stats.source_sha256}\`。

## PostgreSQL 与迁移器

${
  replay
    ? `${pg.server}，golang-migrate ${pg.runner}。基础组 ${pg.runs.length} 次实际迁移，含 ${pg.runs.filter((x) => x.exit !== 0).length} 次预期失败。每行的原句和预览都在独立库执行，拒绝应用的预览只用于反向验证。CLI 列显示状态和退出码，实跑列显示迁移器退出码、实际采集的 SQLSTATE、版本状态和对象核验。

${pgTable()}

[实跑凭据](POSTGRES.json) 含完整输入、实际生成物、产物哈希、错误、索引状态、外键与版本核验，以及 ${pg.probes.length} 组直接命令和 ${pg.observations.length} 组同连接观测。SET LOCAL 在同批或显式事务内可见，结束后恢复。添加外键和验证同事务时仍持有 ShareRowExclusiveLock，分开提交后验证阶段没有这把锁。列内、具名、标识列、存储生成列、表级外键和 ADD COLUMN REFERENCES 都在父表取得 ShareRowExclusiveLock。保存点回滚释放后取的锁，RELEASE 保留它们。临时实例已停止并核验清理。

### 操作意图和失败条件

另有 ${pg.intent.cases.length} 组原文和本轮输出的实库对照，共 ${pg.intent.migrations} 次迁移。每次装入相同的前置数据。共 ${pg.intent.cases.filter((c) => c.candidate.can_apply).length} 组允许改写，其余逐字保留并拦截自动应用。表中“匹配”要求退出码、版本、dirty、SQLSTATE 和采集的对象、数据状态全部一致。原样保留也要在新库执行验证。${hasBaseline ? "本次另外重放基线 " + pg.baseline.revision + "，其中 " + pg.intent.cases.filter((c) => !c.prior_matches).length + " 组与原文不同。" : pg.baseline.status === "unavailable" ? "指定基线不可用，未做历史比较。" : "本轮仅验证当前构建，未请求历史比较。"}

${intentTable()}

[对照输入](../harness/intent-cases.mjs) · [实测断言](../harness/intent-postgres.mjs) · [详细结果](POSTGRES.json) 中的 intent.cases。可检查约束定义和验证位、索引有效与就绪位、父子表可见行、分区挂载和待分离状态。pending-finalize 实际超时中断并发分离，观测收尾锁后回滚并检查待处理标志，再交给迁移器。排斥索引以物理文件号是否改变核实重建。这里的匹配仅限指定版本、数据和观测项，未证明任意 SQL 等价。`
    : "本轮无与产物匹配的实库回执。使用文档中的 PG_LOCKCHECK_POSTGRES=1 选项复跑。"
}

## 逐句自动提交下的预设

${tbl(
  ["预设", "原始 Critical", "预览 Critical", "整体判断", "允许替换"],
  presets.map((p) => [
    p.id,
    p.before,
    p.active_sql_critical_after,
    p.status,
    p.can_apply ? "是" : "否",
  ]),
)}

Critical 保留兼容计数，包含 PG005。锁风险和发送兼容性在 JSON 中另列。未改变 SQL、存在冲突、拆分事务、缺失覆盖或有人工步骤时均不能一键替换。

## 离线工作台

Chrome / Chromium ${browser.browser}。实际载入单文件 ${(fs.statSync("dist/pg-lockcheck-workbench-offline.html").size / 1000).toFixed(1)} KB，${browser.external_requests} 次外部请求，${browser.console_errors} 次控制台错误，${browser.pageerrors} 次页面异常。另测 1280、768、320 宽度，含中英文、深浅主题、触屏模拟、行定位、编辑失效、文件导入、剪贴板拒绝和回读、应用和撤销。平板 ${browser.tablet.checks.length} 个布局状态，${browser.tablet.checks.reduce((sum, c) => sum + c.overlap_pairs.length, 0)} 处检测到的重叠。

${tbl(["同一离线文件", "桌面", "手机视口"], links)}

[浏览器回执](BROWSER.json) · ${visualCurrent ? "[匹配本轮截图的视觉自审](VISUAL_REVIEW.md)" : "本轮截图尚未匹配逐图审阅记录"}。浏览器执行检查对拍 SHA-256 为 \`${browser.parity.results[0].hash}\`，两端相同。单端计时取 100 组，每组 20 次的均值。

## 构建体积与实测耗时

[完整基准](BENCHMARK.md) 记录 15 次预热、100 次采样的分析和序列化耗时。单位为十进制 KB 和毫秒。未计入数据库执行时间。

${tbl(
  ["后端", "原始 KB", "gzip KB"],
  Object.entries(b.sizes).map(([k, v]) => [
    k,
    (v.raw_bytes / 1000).toFixed(2),
    (v.gzip_bytes / 1000).toFixed(2),
  ]),
)}

${tbl(
  ["后端", "DDL 行数", "P50", "P95", "P99"],
  b.rows.map((r) => [
    r.engine,
    r.lines,
    r.p50_ms.toFixed(3),
    r.p95_ms.toFixed(3),
    r.p99_ms.toFixed(3),
  ]),
)}

## 边界

仅覆盖受支持的 DDL 和列出的测试条件。未在 PG 11–17 上集成执行，未验证其他驱动、真实负载、Safari、Firefox、物理手机或独立人类可用性。自动测试和静态判断无法证明生产迁移成功。详见 [依据与限制](../docs/SOURCES_AND_LIMITS.md)。
`;
fs.writeFileSync("verification/REPORT.md", report);
console.log(
  "Report generated:",
  tested.map((t) => t[2]),
  "postgres:",
  !!replay,
  "visual receipt:",
  visualCurrent,
);
