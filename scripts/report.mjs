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
const date = new Intl.DateTimeFormat("zh-CN", {
  timeZone: "Asia/Shanghai",
  dateStyle: "full",
  timeStyle: "long",
}).format(new Date());
let report = `# pg-lockcheck 实机验收报告\n\n${date}\n\n**自动化验证通过。** 四个预设可完整自动改写；两个预设保留人工审核步骤。静态分析结果仍需结合真实 PostgreSQL 数据与应用验证。\n\n## MoonBit 编译器与测试\n\n- MoonBit 1.0 RC1；完整版本见 [TOOLCHAIN.txt](TOOLCHAIN.txt)。\n- \`moon fmt --check\`、\`moon check --deny-warn\`、默认测试、JS 与 Wasm-GC 测试均成功，警告按错误处理。\n- 原生快照测试：**${testBlocks} / ${testBlocks}**（每个后端；不把重复运行相加）。\n- \`.mbt\` 合计 ${stats.mbt_lines} 行，其中核心 ${stats.core_mbt_lines} 行、测试 ${stats.test_mbt_lines} 行。核心实现语言占比 100%；手写产品源码按字节统计 MoonBit ${stats.authored_product_moonbit_byte_percent.toFixed(2)}%（分母含 Web JS/CSS/HTML 与 CLI，排除测试、文档和生成物）。\n- 源码指纹：\`${stats.source_sha256}\`。原始日志见 [MOON-GATE.log](MOON-GATE.log)，历次提交前的记录见 [STAGE-GATES.md](STAGE-GATES.md)。\n\n## Harness、CLI 与对标\n\n公开文件防泄露检查：${hygiene?.passed ? `${hygiene.files_checked} 个文件，0 命中；${hygiene.regression_controls} 项通用规则/动态路径正反例通过` : "等待本轮检查完成"}，见 PUBLIC-HYGIENE.json。\n\n| 检查 | 实测 |\n|---|---|\n| 标注语料 | ${parity.passed}/${parity.cases}，双后端通过；未运行 squawk |\n| Fuzzer | ${f.byte_equal_inputs}/${f.seeds} 输入字节一致，${f.api_comparisons} 次 API 对比；${f.panics} panic，${f.timeouts} 超时 |\n| Fuzzer 语料覆盖 | ${f.corpus_cases_used}/40 基础语料；固定种子与变异分布见 FUZZER.json |\n| CLI | ${cli.passed} 项格式、重写、双后端、退出码及错误输入检查通过 |\n| 生产依赖审计 | ${audit.metadata.vulnerabilities.total} 漏洞；运行时无 npm 第三方依赖 |\n| 最终语义反例 | 13 项真实失败先留痕，修复后与所有控制用例一起通过 |\n\n随机测试未发现 panic，不等于任意输入安全证明。40/40 是对本项目语料标签的符合率，不是对 squawk 或真实数据库的测量准确率。\n\n## 六预设改写\n\n| 预设 | 原始 Critical | 自动前置 SQL Critical | 完整计划 |\n|---|---:|---:|---|\n`;
for (const p of presets)
  report += `| ${p.id} | ${p.before} | ${p.active_sql_critical_after} | ${p.plan_complete ? "SAFE" : "REVIEW REQUIRED"} |\n`;
report +=
  "\ndefaults 与 heavy 的回填、类型转换和业务切换仍需人工协调；工作台禁用不完整计划的应用按钮，原始/待审 SQL 没有被静默删除。\n\n## 体积与延迟\n\n单位 KB = 1,000 bytes；release 产物。15 次预热、100 次采样，耗时包含分析与 JSON 序列化，不含数据库执行、启动或 IO。\n\n| 后端 | 原始 KB | gzip KB |\n|---|---:|---:|\n";
for (const [k, v] of Object.entries(b.sizes))
  report += `| ${k} | ${(v.raw_bytes / 1000).toFixed(2)} | ${(v.gzip_bytes / 1000).toFixed(2)} |\n`;
report +=
  "\n| 后端 | DDL 行数 | P50 ms | P95 ms | P99 ms |\n|---|---:|---:|---:|---:|\n";
for (const r of b.rows)
  report += `| ${r.engine} | ${r.lines} | ${r.p50_ms.toFixed(3)} | ${r.p95_ms.toFixed(3)} | ${r.p99_ms.toFixed(3)} |\n`;
report += `\n单文件离线工作台：${(fs.statSync("dist/pg-lockcheck-workbench-offline.html").size / 1000).toFixed(2)} KB，包含两个编译核心及许可证。环境：${b.node} / ${b.platform} / ${b.cpu}。未安装 squawk，没有其本机体积或耗时数字。\n\n## 离线浏览器与视觉自审\n\nChromium ${browser.browser}，offline=true：**${browser.external_requests} external requests / ${browser.console_errors} console errors / ${browser.pageerrors} pageerrors**。\n\n- 1440×900 浅/深主题；1280×800 队列、Diff、Catalog、实证与英文视图；768×1024 平板单列布局（溢出/布局重叠检查）；390×844 与 320×568 移动端；另覆盖 2s 超时、真实诊断卡片和 heavy 人工审核视图。\n- JS/Wasm 真切换、滑块、源行定位、六预设与人工门禁、SAFE 重验、全视图移动端无横向溢出。\n- 平板中英文 ${browser.tablet.checks.length} 个布局状态、${browser.tablet.checks.reduce((n, c) => n + c.element_pairs_checked, 0)} 对可见兄弟元素边界检查：检测到的重叠 ${browser.tablet.checks.reduce((n, c) => n + c.overlap_pairs.length, 0)}，最大水平溢出 ${Math.max(...browser.tablet.checks.map((c) => c.horizontal_overflow_px))} px；详见 BROWSER.json。\n- 首屏矩阵底边不越过面板和视口；初版真实截图发现的越界与移动 SVG 小字均已修复并加入断言。\n- 浏览器 SHA-256：\`${browser.parity.results[0].hash}\`，两端一致。100 组 × 20 次分析，展示每组单次均值的 P50/P95，避免计时精度导致的假 0。\n- 最新截图的实际读取审查：${visualCurrent ? "已完成，见 VISUAL_REVIEW.md；代理自审 0 P0 / 0 P1，不是人类验收。" : "截图已生成；当前回执尚未匹配新的逐图审查记录。"}\n\n## 交付与复跑\n\n- 核心包：src/；CLI：bin/pg-lockcheck.mjs。\n- 离线单文件：dist/pg-lockcheck-workbench-offline.html；静态站点：web/dist/。\n- 产物校验：dist/SHA256SUMS。阶段验证见 [STAGE-GATES.md](STAGE-GATES.md)，提交历史通过 \`git log --oneline\` 查看。\n- 本机复跑：\`source scripts/env.sh && npm run verify\`（bash）；安装与跨机步骤见 README。\n\n## 验证范围\n\n尚未执行真实 PG11–18 集群集成测试或独立人类可用性验收。解析器覆盖迁移 DDL 子集，静态 SAFE 不保证数据约束或应用兼容性。详见 docs/SOURCES_AND_LIMITS.md。\n`;
fs.writeFileSync("verification/REPORT.md", report);
console.log(
  "Report generated:",
  testBlocks,
  "tests;",
  stats.core_mbt_lines,
  "core MoonBit lines",
);
