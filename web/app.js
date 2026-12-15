const boot = JSON.parse(document.getElementById("boot-data").textContent);
const $ = (id) => document.getElementById(id);
const ui = {
  lang: "zh",
  theme: "light",
  pg: 18,
  runner: "migrate",
  engine: "js",
  preset: "index",
  tab: "execution",
  selected: 7,
  activeLine: 0,
  analysis: null,
  plan: null,
};
const messages = {
  zh: {
    engine: "运行时",
    critical: "阻断风险",
    warning: "待留意",
    statements: "条语句",
    transactions: "个事务",
    queueTab: "锁与队列",
    cascadeLabel: "LOCK QUEUE CASCADE",
    cascadeTitle: "一条 DDL，怎样堵住整张表？",
    longQuery: "线上慢查询",
    forceTimeout: "模拟强制 2s 超时",
    modelLabel: "确定性示意 · 非流量预测",
    matrixTitle: "8 × 8 锁冲突矩阵",
    compatible: "兼容",
    findingsTitle: "每条结论，都有事务证据。",
    catalogHint: "点击语句查看完整前后状态",
    catalogLine: "行号",
    catalogStatement: "语句",
    catalogTx: "事务",
    catalogTimeout: "锁超时",
    catalogLocks: "累计持锁 / 豁免",
    findingCount: (n) => `${n} 条发现`,
    sourceLines: (n) => `${n} 行`,
    evidenceTitle: "让结果一致，而非仅仅相似。",
    evidenceIntro:
      "同一份 MoonBit 源码编译到 JS 与 Wasm-GC。现场比较完整 JSON 的字节与 SHA-256，分别测量 100 组 × 20 次分析（每组折算单次均值）。",
    runParity: "浏览器内实测双后端",
    benchTitle: "构建时实测基准",
    fuzzerLabel: "固定种子双后端对拍通过",
    baselineScope:
      "42 条标注语料全通过。本机未运行 squawk；不宣称外部准确率或性能领先。静态分析不能证明生产迁移成功。",
    noFindings: "未发现规则风险。静态结果仍需真实数据与应用验证。",
    readBlock: "阻塞读取",
    writeBlock: "阻塞写入",
    line: "行",
    exempt: "同事务新表豁免",
    parityRunning: "正在实测 100 组…",
    parityMatch: "BYTE IDENTICAL · 哈希一致",
    hold: "持有",
    wait: "等待",
    followers: "后续请求",
    timedOut: "超时退出",
    released: "等待结束",
    noQueue: "无本模型中的队列阻塞",
    queueWait: "后续请求最长等待",
    protected: "2s 限制等待窗口，仍存在短暂排队",
    unprotected: "等待中的重锁会继续阻塞新请求",
    notes: "覆盖与状态提示",
    deferred: "待审 SQL（未执行）",
  },
  en: {
    engine: "Runtime",
    critical: "Critical risks",
    warning: "Warnings",
    statements: "Statements",
    transactions: "Transactions",
    queueTab: "Locks & queue",
    cascadeLabel: "LOCK QUEUE CASCADE",
    cascadeTitle: "One DDL. A table full of waiting requests.",
    longQuery: "Long query",
    forceTimeout: "Simulate 2s timeout",
    modelLabel: "Illustrative · Not a traffic forecast",
    matrixTitle: "8 × 8 lock conflict matrix",
    compatible: "Compatible",
    findingsTitle: "Every finding has a transaction trail.",
    catalogHint: "Select a statement to inspect its state",
    catalogLine: "Line",
    catalogStatement: "Statement",
    catalogTx: "Transaction",
    catalogTimeout: "Lock timeout",
    catalogLocks: "Held locks / exemption",
    findingCount: (n) => `${n} ${n === 1 ? "finding" : "findings"}`,
    sourceLines: (n) => `${n} ${n === 1 ? "line" : "lines"}`,
    evidenceTitle: "Identical results. Independent runtimes.",
    evidenceIntro:
      "The same MoonBit source targets JS and Wasm-GC. Compare full JSON bytes and SHA-256, then measure 100 batches of 20 calls, using per-call batch means.",
    runParity: "Measure both backends here",
    benchTitle: "Measured build benchmark",
    fuzzerLabel: "fixed-seed backend matches",
    baselineScope:
      "42 labeled fixtures pass. Squawk was not run locally; no external accuracy or performance advantage is claimed. Static analysis does not prove production migration success.",
    noFindings:
      "No rule findings. Validate against real data and application behavior.",
    readBlock: "Blocks reads",
    writeBlock: "Blocks writes",
    line: "Line",
    exempt: "New table in this transaction",
    parityRunning: "Measuring 100 batches…",
    parityMatch: "BYTE IDENTICAL · SHA-256 MATCH",
    hold: "held",
    wait: "waiting",
    followers: "Next requests",
    timedOut: "timed out",
    released: "wait ended",
    noQueue: "No queue in this model",
    queueWait: "Longest following wait",
    protected: "2s caps the wait; short queueing still occurs",
    unprotected: "A waiting heavy lock can block new requests",
    notes: "Coverage & state notes",
    deferred: "Deferred SQL (not executed)",
  },
};
const t = (key) => messages[ui.lang][key] ?? key;
const esc = (s) =>
  String(s ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const abbr = ["AS", "RS", "RX", "SUX", "S", "SRX", "X", "AX"];
let runtimes, matrix, timer;
function showError(error) {
  $("boot-error").hidden = false;
  $("boot-error").textContent = String(error?.message ?? error);
  $("status").textContent = "REVIEW REQUIRED";
  $("status").className = "badge caution";
}
function toast(message) {
  $("toast").hidden = false;
  $("toast").textContent = message;
  clearTimeout(ui.toastTimer);
  ui.toastTimer = setTimeout(() => ($("toast").hidden = true), 2000);
}
function translate() {
  document.documentElement.lang = ui.lang === "zh" ? "zh-CN" : "en";
  for (const node of document.querySelectorAll("[data-i18n]"))
    node.textContent = t(node.dataset.i18n);
  $("language").textContent = ui.lang === "zh" ? "中文" : "EN";
  setupRunner();
  renderPresets();
  renderParity();
  if (ui.analysis) {
    renderAnalysis();
    renderBenchmark();
  }
}
const labels = {
  source: ["原始 SQL", "Original SQL"],
  preview: ["改写预览", "Rewrite preview"],
  openFile: ["打开 SQL", "Open SQL"],
  nextStep: ["下一步", "Next step"],
  undo: ["撤销替换", "Undo replacement"],
  back: ["回到结论 ↑", "Result ↑"],
  added: ["新增语句", "Added"],
  conflictKey: ["执行冲突", "Conflict"],
  same: ["保留原句", "Unchanged"],
  execution: ["执行检查", "Execution"],
  runner: ["执行方式", "Runner"],
  copySource: ["复制原始 SQL", "Copy original SQL"],
  applyRewrite: ["应用改写", "Apply rewrite"],
  compare: ["查看预览 ↓", "Preview ↓"],
  jumpTo: ["编辑 SQL ↓", "Edit SQL ↓"],
  diagnosticsTab: ["结构诊断", "Findings"],
  evidenceTab: ["后端对照", "Engines"],
  offline: [
    "本地静态分析　·　未连接数据库",
    "Local analysis · No database connection",
  ],
  original: ["原始", "Original"],
  rewrite: ["改写后", "Rewrite"],
  outline: ["每个边框代表一次发送", "Each outline is one send"],
  outer: [
    "逐句发送，共用一个外层事务",
    "Separate sends in one outer transaction",
  ],
  noExecutionConflict: ["无执行冲突", "Compatible"],
  conflict: ["冲突", "Conflict"],
  conditional: ["待确认", "Conditional"],
  review: ["需复核", "Review"],
  lock: ["持锁", "Lock risk"],
  uncertain: ["尚不能确定发送边界", "Send boundaries unknown"],
  fragment: ["原文片段", "Fragment"],
  unknown: ["尚未确认", "Unknown runner"],
  statement: [
    "逐句发送 · 同连接自动提交",
    "Separate · same session, autocommit",
  ],
  batch: ["整批发送 · 单次请求", "Batch · one simple query"],
  transaction: ["外层事务 · 逐句发送", "Outer transaction · separate sends"],
  migrate: ["golang-migrate · 默认整批发送", "golang-migrate · default batch"],
  "migrate-multi": [
    "golang-migrate · 按分号切分",
    "golang-migrate · split at semicolons",
  ],
  switchBatch: ["对比整批发送", "Compare batch"],
  switchSingle: ["对比 SQL 感知逐句发送", "Compare SQL-aware sends"],
  switchMulti: ["对比按分号切分", "Compare semicolon splitting"],
  switchDefault: ["对比默认整批发送", "Compare default batch"],
  pick: ["选择执行方式", "Choose a runner"],
  sample: ["示例", "Example"],
  custom: ["自定义 SQL", "Custom SQL"],
  waiting: ["重新分析中…", "Checking…"],
  noInput: ["粘贴 SQL 或打开本地文件", "Paste SQL or open a local file"],
  copyDone: ["已复制原始 SQL", "Original SQL copied"],
  copyFailed: [
    "无法访问剪贴板，已选中原句，请手动复制。",
    "Clipboard unavailable. Copy the selected SQL manually.",
  ],
  applied: [
    "已更新编辑器并重验，未执行 SQL。",
    "Rechecked locally. No SQL executed.",
  ],
  invalidFile: [
    "请打开 UTF-8 编码的 SQL 文件，最多 500,000 个字符。",
    "Open a UTF-8 SQL file with at most 500,000 characters.",
  ],
  manual: ["人工复核", "Manual review"],
  more: ["其他诊断", "Other findings"],
  check: ["已检查", "Checked"],
  fixed: ["已处理", "Addressed"],
  planHint: ["只更新编辑器并重新检查", "Edit and recheck locally"],
  boundHint: ["原句仍需检查锁风险", "Check the original lock risks"],
  lineReview: ["需复核", "Review"],
  noRunner: [
    "确认执行方式后显示发送边界。",
    "Choose a runner to see the send boundaries.",
  ],
  compareTip: ["切换视图不会执行 SQL", "Changing the mode never executes SQL"],
  risk: ["阻断风险", "critical"],
  warn: ["提醒", "warnings"],
  localFile: ["本地文件", "Local file"],
};
for (const [key, [zh, en]] of Object.entries(labels)) {
  messages.zh[key] = zh;
  messages.en[key] = en;
}
const tr = (zh, en) => (ui.lang === "zh" ? zh : en);
const modes = [
  "unknown",
  "statement",
  "batch",
  "transaction",
  "migrate",
  "migrate-multi",
];
function setupRunner() {
  $("runner").innerHTML = modes
    .map((m) => '<option value="' + m + '">' + t(m) + "</option>")
    .join("");
  $("runner").value = ui.runner;
  $("runner").title = ui.runner.startsWith("migrate")
    ? "golang-migrate v4.19.0 · x-multi-statement=" +
      (ui.runner === "migrate-multi")
    : t(ui.runner);
  $("apply-rewrite").title = t("planHint");
  $("sql").placeholder = t("noInput");
}
function renderPresets() {
  $("example-name").textContent =
    ui.file ||
    (ui.preset
      ? boot.presets.find((p) => p.id === ui.preset)?.[ui.lang]
      : "") ||
    t("custom");
  $("example-name").title = tr("切换示例迁移", "Choose a migration example");
  $("presets").innerHTML = boot.presets
    .map(
      (p) =>
        '<button data-preset="' +
        p.id +
        '" class="' +
        (p.id === ui.preset ? "active" : "") +
        '">' +
        esc(p[ui.lang]) +
        "</button>",
    )
    .join("");
}
function sourceText() {
  const text = $("sql").value;
  return ui.verbatim != null && ui.normalized === text ? ui.verbatim : text;
}
function displayOffset(n) {
  const sql = sourceText();
  return sql.includes("\r")
    ? sql.slice(0, n).replaceAll("\r\n", "\n").length
    : n;
}
function replaceSource(sql, preset = null, file = null) {
  if (ui.plan || $("sql").value) {
    ui.undo = {
      sql: sourceText(),
      preset: ui.preset,
      file: ui.file,
      runner: ui.runner,
    };
    $("undo").hidden = false;
  }
  ui.preset = preset;
  ui.file = file;
  $("sql").value = sql;
  ui.verbatim = sql;
  ui.normalized = $("sql").value;
  $("sql").scrollTop = $("sql").scrollLeft = 0;
  $("examples").open = false;
  renderPresets();
  analyze();
}
function selectPreset(id) {
  ui.selected = id === "newtable" ? 4 : 7;
  replaceSource(boot.presets.find((p) => p.id === id).sql, id);
}
function invalidate() {
  clearTimeout(timer);
  if (
    ui.plan &&
    matchMedia("(max-width:900px)").matches &&
    document.activeElement === $("sql")
  ) {
    const panel = document.querySelector(".analysis-panel");
    panel.style.minHeight = panel.offsetHeight + "px";
  }
  $("preview-code").scrollTop = $("preview-code").scrollLeft = 0;
  $("view-execution").scrollTop = 0;
  ui.findings = [];
  ui.snapshot = null;
  ui.activeLine = 0;
  ui.previewLine = 0;
  ui.plan = ui.analysis = null;
  window.pgLockcheck.last =
    window.pgLockcheck.queue =
    window.pgLockcheck.parity =
      null;
  for (const id of [
    "preview-code",
    "next",
    "boundaries",
    "manual-steps",
    "other-findings",
    "status",
    "catalog",
    "findings",
    "parity-output",
    "source-count",
    "preview-count",
    "timeline",
    "queue-summary",
    "catalog-detail",
    "critical-count",
    "warning-count",
    "statement-count",
    "tx-count",
    "finding-total",
    "queue-badge",
    "source-meta",
    "latency",
  ])
    $(id).replaceChildren();
  $("apply-rewrite").disabled = true;
  $("apply-rewrite").className = "";
  $("copy-source").disabled = !$("sql").value;
  $("verdict").textContent = t("waiting");
  $("boot-error").hidden = true;
  $("view-execution").dataset.state = "pending";
  $("mirror").textContent = "";
  $("source-count").classList.remove("wide");
  $("preview-count").classList.remove("wide");
  for (const id of ["conflict-key", "same", "added-key"]) $(id).hidden = true;
  $("copy-source").className = "";
  document.body.classList.add("pending");
}
function analyze() {
  if (!runtimes) return;
  invalidate();
  try {
    const sql = sourceText();
    if (sql.length > 500000) throw Error(t("invalidFile"));
    const start = performance.now();
    const raw = runtimes[ui.engine].execution_check_json(
      sql,
      ui.pg,
      Number($("long-query").value),
      ui.runner,
    );
    const elapsed = performance.now() - start;
    ui.plan = JSON.parse(raw);
    ui.analysis = ui.plan.original;
    ui.snapshot = { sql, pg: ui.pg, runner: ui.runner };
    $("latency").textContent = elapsed < 0.05 ? "< 0.05" : elapsed.toFixed(2);
    $("size").textContent = (
      boot.benchmark.sizes[ui.engine].raw_bytes / 1000
    ).toFixed(1);
    $("catalog-detail").hidden = true;
    renderAnalysis();
    document.body.classList.remove("pending");
    document.querySelector(".analysis-panel").style.minHeight = "";
    window.pgLockcheck.last = { raw, elapsed_ms: elapsed, engine: ui.engine };
    document.body.dataset.ready = "true";
  } catch (error) {
    invalidate();
    $("verdict").textContent = t("lineReview");
    showError(error);
  }
}

function renderAnalysis() {
  const a = ui.analysis;
  $("status").textContent = a.status;
  $("status").className =
    "badge " +
    (a.critical_count
      ? "danger"
      : !a.complete || a.warning_count
        ? "caution"
        : "ok");
  $("critical-count").textContent = a.critical_count;
  $("warning-count").textContent = a.warning_count;
  $("critical-count").classList.toggle("critical", a.critical_count > 0);
  $("warning-count").classList.toggle("warning", a.warning_count > 0);
  $("statement-count").textContent = a.statement_count;
  $("tx-count").textContent = a.final_catalog.tx_index;
  $("source-meta").textContent =
    `SQL · ${messages[ui.lang].sourceLines($("sql").value.split("\n").length)} · UTF-16`;
  $("finding-total").textContent = messages[ui.lang].findingCount(
    a.diagnostics.length,
  );
  renderGutter();
  renderQueue();
  renderMatrix();
  renderFindings();
  renderCatalog();
  renderExecution();
}
// Syntax paint only. Semantic ranges, diagnostics and send units come from MoonBit.
function paint(text, span, offset) {
  const re =
    /--[^\n]*|\/\*.*?\*\/|"(?:[^"]|"")*"|'(?:[^']|'')*'|\b(?:CREATE|ADD|COLUMN|INDEX|ON|CONCURRENTLY|DETACH|ATTACH|PARTITION|FINALIZE|REINDEX|SET|LOCAL|UNIQUE|TABLE|ALTER|BEGIN|COMMIT|NOT|VALID|VALIDATE|CONSTRAINT|DEFAULT|DROP|CHECK|FOREIGN|KEY|REFERENCES|UPDATE|WHERE|USING|AS|IN|FROM|NULL|AND|OR|IS|IF|EXISTS|TYPE|SELECT|ROLLBACK|TO|WITH)\b/gi;
  let last = 0,
    html = "";
  for (const m of text.matchAll(re)) {
    const v = m[0];
    const kind =
      v.startsWith("--") || v.startsWith("/*")
        ? "comment"
        : v[0] === "'"
          ? "literal"
          : v[0] === '"'
            ? "identifier"
            : "kw";
    const mark = span && offset + m.index === span.start_offset;
    html +=
      esc(text.slice(last, m.index)) +
      '<span class="' +
      kind +
      (mark ? " mark" : "") +
      '">' +
      esc(v) +
      "</span>";
    last = m.index + v.length;
  }
  return html + esc(text.slice(last));
}
function lines(sql, report, preview) {
  const byLine = new Map();
  for (const i of report.execution.issues) {
    const line = i.span.start_line;
    if (i.kind === "conflict" || !byLine.has(line)) byLine.set(line, i);
  }
  const lead = ui.plan.decision;
  if (
    !preview &&
    lead.kind === "review" &&
    lead.span &&
    !byLine.has(lead.span.start_line)
  )
    byLine.set(lead.span.start_line, lead);
  const original = new Set(ui.analysis.snapshots.map((s) => s.raw));
  const adds = new Set();
  if (preview && ui.plan.changed)
    for (const s of report.snapshots)
      if (!original.has(s.raw)) adds.add(s.span.start_line);
  let offset = 0;
  const result = sql
    .split(/\r\n?|\n/)
    .map((line, i) => {
      const n = i + 1,
        issue = byLine.get(n);
      const focus = (preview ? ui.previewLine : ui.activeLine) === n;
      const cls =
        (issue
          ? issue.kind === "conflict"
            ? "break-line"
            : "review-line"
          : adds.has(n)
            ? "new-line"
            : "") + (focus ? " active-line" : "");
      const html =
        '<div class="row ' +
        cls +
        '" data-line="' +
        n +
        '"><span class="num" aria-hidden="true">' +
        n +
        "</span><span>" +
        paint(line, issue?.span, offset) +
        "</span></div>";
      offset +=
        line.length + (sql.startsWith("\r\n", offset + line.length) ? 2 : 1);
      return html;
    })
    .join("");
  if (preview) $("added-key").hidden = !adds.size;
  return result;
}
function renderGutter() {
  if (!ui.analysis) return;
  $("mirror").innerHTML = lines(sourceText(), ui.analysis, false);
  syncScroll();
}
function syncScroll() {
  $("mirror").scrollTop = $("sql").scrollTop;
  $("mirror").scrollLeft = $("sql").scrollLeft;
}
function selectSpan(span, lock) {
  if (!span || !ui.analysis) return;
  ui.activeLine = span.start_line;
  if (lock !== undefined && lock >= 0) ui.selected = lock;
  const el = $("sql");
  el.focus({ preventScroll: true });
  el.setSelectionRange(
    displayOffset(span.start_offset),
    displayOffset(span.end_offset),
  );
  el.scrollTop = Math.max(
    0,
    (span.start_line - 2) * parseFloat(getComputedStyle(el).lineHeight),
  );
  el.scrollLeft = Math.max(
    0,
    (span.start_col - 1) * parseFloat(getComputedStyle(el).fontSize) * 0.6 -
      el.clientWidth * 0.45,
  );
  renderGutter();
  renderMatrix();
  if (matchMedia("(max-width:900px)").matches)
    $("source-sheet").scrollIntoView({ block: "start" });
}
function locate(target, span) {
  if (!ui.plan) return;
  if (target === "original") {
    if (span) selectSpan(span);
    else {
      $("source-sheet").scrollIntoView({ block: "start" });
      $("sql").focus({ preventScroll: true });
    }
  } else {
    const el = $("preview-code");
    ui.previewLine = span?.start_line || 1;
    el.querySelector(".active-line")?.classList.remove("active-line");
    const row = el.querySelector('[data-line="' + ui.previewLine + '"]');
    row?.classList.add("active-line");
    el.focus({ preventScroll: true });
    el.scrollTop = Math.max(0, (row?.offsetTop || 0) - el.clientHeight * 0.32);
    el.scrollLeft = Math.max(
      0,
      ((span?.start_col || 1) - 1) *
        parseFloat(getComputedStyle(el).fontSize) *
        0.6 -
        el.clientWidth * 0.45,
    );
    if (matchMedia("(max-width:900px)").matches)
      $("preview-sheet").scrollIntoView({ block: "start" });
  }
}
function locationLabel(d) {
  const n = d.span?.start_line;
  const target =
    d.target === "original" ? tr("原句", "Original") : t("rewrite");
  return n ? target + tr("第 " + n + " 行", " · line " + n) : t("check");
}
function sendRow(report, target) {
  const e = report.execution;
  const label = target === "original" ? t("original") : t("rewrite");
  const state = e.compatibility;
  const groups = e.units
    .map((u) => {
      const broken = !u.commands.length;
      const hot = e.issues.some(
        (i) =>
          i.kind === "conflict" &&
          i.span.start_offset >= u.start_offset &&
          i.span.start_offset < u.end_offset,
      );
      return (
        '<span class="send ' +
        (hot ? "bad" : "") +
        '">' +
        (broken
          ? "<span>" + t("fragment") + "</span>"
          : u.commands
              .map(
                (c) =>
                  '<button data-command="' +
                  c.index +
                  '" data-target="' +
                  target +
                  '" title="' +
                  esc(c.tag + " · " + c.tx) +
                  '">' +
                  esc(c.tag) +
                  "</button>",
              )
              .join("")) +
        "</span>"
      );
    })
    .join("");
  return (
    '<div class="send-row"><strong>' +
    label +
    '</strong><div class="groups">' +
    groups +
    '</div><span class="compat ' +
    state +
    '">' +
    t(state === "compatible" ? "noExecutionConflict" : state) +
    "</span></div>"
  );
}
function renderExecution() {
  const p = ui.plan,
    d = p.decision;
  const view = $("view-execution");
  view.dataset.state = d.kind;
  const count = (a) =>
    a.statement_count +
    tr(" 条语句", a.statement_count === 1 ? " statement" : " statements");
  $("source-count").textContent = count(p.original);
  $("preview-count").textContent = count(p.analysis);
  requestAnimationFrame(() => {
    for (const [el, id] of [
      [$("sql"), "source-count"],
      [$("preview-code"), "preview-count"],
    ]) {
      $(id).classList.toggle("wide", el.scrollWidth > el.clientWidth + 1);
      $(id).title =
        el.scrollWidth > el.clientWidth + 1
          ? tr("左右滚动查看整行", "Scroll horizontally to read long lines")
          : "";
    }
  });
  $("preview-code").innerHTML = lines(p.sql, p.analysis, true);
  $("same").hidden = p.changed;
  $("conflict-key").hidden = d.kind !== "conflict";
  $("conflict-key").textContent = t("conflictKey");
  $("conflict-key").classList.toggle("review", d.kind !== "conflict");
  if (["conditional", "lock", "review"].includes(d.kind)) {
    $("conflict-key").hidden = false;
    $("conflict-key").textContent = t("lineReview");
  }
  const empty =
    !p.original.statement_count && !p.original.parse_diagnostics.length;
  if (empty)
    for (const id of ["conflict-key", "same", "added-key"]) $(id).hidden = true;
  const lead = empty ? t("noInput") : d["title_" + ui.lang];
  const loc =
    d.span && !empty
      ? '<button id="lead-location" data-lead><i>' +
        (d.kind === "ok" ? "✓" : "!") +
        "</i><code>" +
        esc(d.code) +
        "</code>" +
        esc(locationLabel(d)) +
        (d.kind === "ok" ? " · " + t("fixed") : "") +
        "</button>"
      : "";
  $("verdict").innerHTML =
    loc +
    "<h1>" +
    esc(lead) +
    "</h1><p>" +
    esc(
      empty
        ? tr(
            "在本地比较原句和改写后的执行方式。",
            "Compare execution before and after rewriting locally.",
          )
        : d[ui.lang],
    ) +
    "</p>";
  // Keep the same driver. Its delimiter is not a SQL-aware parser.
  const [alt, switchLabel] = {
    migrate: ["migrate-multi", "switchMulti"],
    "migrate-multi": ["migrate", "switchDefault"],
    statement: ["batch", "switchBatch"],
  }[ui.runner] ?? ["statement", "switchSingle"];
  const compare =
    '<button class="compare" data-compare="' +
    alt +
    '">' +
    t(switchLabel) +
    " <span>→</span></button>";
  $("boundaries").innerHTML = empty
    ? ""
    : ui.runner === "unknown"
      ? "<p>" + t("noRunner") + "</p>" + compare
      : '<div class="send-caption">' +
        (p.original.execution.outer_transaction ? t("outer") : t("outline")) +
        "</div>" +
        sendRow(p.original, "original") +
        sendRow(p.analysis, "preview") +
        compare;
  $("next").textContent = empty
    ? tr(
        "从顶部示例菜单选择一份迁移，或编辑下方 SQL。",
        "Choose an example or edit the SQL.",
      )
    : d["next_" + ui.lang];
  $("apply-rewrite").disabled = !p.can_apply;
  $("apply-rewrite").className = p.can_apply ? "primary-action" : "";
  $("copy-source").className = p.can_apply ? "" : "primary-action";
  const manual = (ui.lang === "zh" ? p.manual_steps_zh : p.manual_steps).filter(
    (step) => step !== d[ui.lang] && step !== d["next_" + ui.lang],
  );
  $("manual-steps").innerHTML =
    (!empty && manual.length
      ? "<h3>" +
        t("manual") +
        "</h3>" +
        manual
          .map((s) => '<div class="manual-note">' + esc(s) + "</div>")
          .join("")
      : "") +
    (p.deferred_sql.length
      ? '<details class="manual-note"><summary>' +
        t("deferred") +
        " · " +
        p.deferred_sql.length +
        "</summary>" +
        p.deferred_sql.map((s) => "<pre>" + esc(s) + "</pre>").join("") +
        "</details>"
      : "");
  const findings = [];
  for (const [a, target] of [
    [p.original, "original"],
    [p.analysis, "preview"],
  ]) {
    if (target === "preview" && !p.changed) continue;
    for (const issue of a.execution.issues)
      if (!(
        target === d.target &&
        d.code === issue.code &&
        issue.span.start_offset === d.span?.start_offset
      ))
        findings.push({ ...issue, target });
    for (const f of a.diagnostics)
      if (!a.execution.issues.some((i) => i.code === f.rule_id))
        findings.push({
          target,
          span: f.span,
          code: f.rule_id,
          zh: f.message_zh,
          en: f.message_en,
        });
  }
  ui.findings = findings;
  $("other-findings").innerHTML =
    findings.length && !empty
      ? "<details><summary>" +
        t("more") +
        " · " +
        findings.length +
        "　" +
        tr("静态阻断 ", "Static blockers ") +
        p.original.lock_risk.critical +
        " → " +
        p.analysis.lock_risk.critical +
        "</summary>" +
        findings
          .map(
            (f, i) =>
              '<button class="extra" data-extra="' +
              i +
              '"><b>' +
              esc(f.code + " · " + locationLabel(f)) +
              "</b> " +
              esc(f[ui.lang]) +
              "</button>",
          )
          .join("") +
        "</details>"
      : "";
}

function renderQueue() {
  if (!ui.analysis) return;
  const force = $("force-timeout").checked;
  const sec = Number($("long-query").value);
  $("long-value").textContent = sec + " s";
  const q = JSON.parse(
    runtimes[ui.engine].queue_runner_json(
      $("sql").value,
      ui.pg,
      sec,
      force ? 2000 : 0,
      ui.runner,
    ),
  );
  window.pgLockcheck.queue = q;
  const events = q.events;
  const hasQueue = q.max_following_wait_ms > 0;
  const end = Math.max(5000, sec * 1000, 3000);
  const mobile = matchMedia("(max-width:900px)").matches;
  const compactDesktop = !mobile && innerHeight <= 850;
  const panelWidth = document.querySelector(".analysis-panel").clientWidth;
  if (mobile && panelWidth <= 24) return; // Wait for a measurable layout.
  // Each layout keeps text, bars, and hatch geometry independent.
  const geometry = mobile
    ? {
        mode: "mobile",
        canvas: Math.min(690, panelWidth - 24),
        height: 200,
        left: 112,
        blueY: 12,
        blueHeight: 18,
        labelY: 59,
        migrationY: 69,
        migrationHeight: 18,
        followersY: 104,
        followerStep: 7,
        followerHeight: 4,
        axisBottom: 181,
        tickY: 196,
      }
    : compactDesktop
      ? {
          mode: "compact-desktop",
          canvas: 690,
          height: 140,
          left: 132,
          blueY: 8,
          blueHeight: 12,
          labelY: 49,
          migrationY: 58,
          migrationHeight: 12,
          followersY: 82,
          followerStep: 4,
          followerHeight: 3,
          axisBottom: 120,
          tickY: 137,
        }
      : {
          mode: "normal",
          canvas: 690,
          height: 200,
          left: 132,
          blueY: 12,
          blueHeight: 18,
          labelY: 59,
          migrationY: 69,
          migrationHeight: 18,
          followersY: 104,
          followerStep: 7,
          followerHeight: 4,
          axisBottom: 181,
          tickY: 196,
        };
  const g = geometry;
  const extent = g.canvas - g.left - 20;
  const x = (ms) => g.left + (Math.max(0, ms) / end) * extent;
  const width = (ms) => (ms / end) * extent;
  let svg = `<svg data-layout="${g.mode}" viewBox="0 0 ${g.canvas} ${g.height}" role="img" aria-label="${esc(t("cascadeTitle"))}"><defs><pattern id="wait-hatch" patternUnits="userSpaceOnUse" width="6" height="6"><path d="M-1 1L1-1M0 6L6 0M5 7L7 5" stroke="var(--red)" stroke-width="1" opacity=".28"/></pattern></defs>`;
  for (let i = 0; i <= 5; i++) {
    const ms = (end * i) / 5;
    svg += `<line class="axis" x1="${x(ms)}" x2="${x(ms)}" y1="4" y2="${g.axisBottom}" stroke-dasharray="2 4"/><text x="${x(ms)}" y="${g.tickY}" text-anchor="middle">${(ms / 1000).toFixed(ms % 1000 ? 1 : 0)}s</text>`;
  }
  if (compactDesktop) {
    svg += `<text class="lane-label" x="0" y="18">Long SELECT (AS)</text><text class="lane-label" x="0" y="68">Migration (AX)</text><text class="lane-label" x="0" y="100">${esc(t("followers"))}</text>`;
  } else {
    svg += `<text class="lane-label" x="0" y="24">Long SELECT</text><text class="lane-detail" x="0" y="37">AccessShare</text><text class="lane-label" x="0" y="81">Migration</text><text class="lane-detail" x="0" y="94">AccessExclusive</text><text class="lane-label" x="0" y="120">${esc(t("followers"))}</text><text class="lane-detail" x="0" y="133">SELECT/INSERT</text>`;
  }
  const blueBottom = g.blueY + g.blueHeight;
  svg += `<rect x="${x(0)}" y="${g.blueY}" width="${width(sec * 1000)}" height="${g.blueHeight}" fill="var(--blue)" opacity=".18"/><line class="long-query-line" x1="${x(0)}" x2="${x(sec * 1000)}" y1="${blueBottom}" y2="${blueBottom}" stroke="var(--blue)" stroke-width="1.5"/>`;
  const migration = events.find((e) => e.actor === "migration");
  const mEnd = migration?.until_ms ?? 1000;
  const mWidth = Math.max(1, x(mEnd) - x(1000));
  const migrationBottom = g.migrationY + g.migrationHeight;
  svg += `<rect class="queue-bar" x="${x(1000)}" y="${g.migrationY}" width="${mWidth}" height="${g.migrationHeight}" fill="var(--red-bg)"/><rect class="queue-bar" x="${x(1000)}" y="${g.migrationY}" width="${mWidth}" height="${g.migrationHeight}" fill="url(#wait-hatch)"/><line x1="${x(1000)}" x2="${x(mEnd)}" y1="${migrationBottom}" y2="${migrationBottom}" stroke="${hasQueue ? "var(--red)" : "var(--safe)"}" stroke-width="1.5"/>`;
  events
    .filter((e) => e.actor === "SELECT" || e.actor === "INSERT")
    .forEach((e, i) => {
      const y = g.followersY + i * g.followerStep;
      svg += `<rect class="queue-bar" x="${x(e.at_ms)}" y="${y}" width="${Math.max(0, x(e.until_ms) - x(e.at_ms))}" height="${g.followerHeight}" fill="${q.migration_timed_out ? "var(--amber)" : "var(--red)"}" opacity="${0.85 - i * 0.055}"/>`;
    });
  if (hasQueue) {
    const px = x(q.queue_release_ms);
    const anchor = px - g.left < 120 ? "start" : "end";
    const labelX = anchor === "start" ? px + 6 : px - 4;
    svg += `<line x1="${px}" x2="${px}" y1="${g.labelY + 4}" y2="${g.axisBottom}" stroke="${q.migration_timed_out ? "var(--safe)" : "var(--red)"}" stroke-dasharray="3 3"/><text class="release-label" x="${labelX}" text-anchor="${anchor}" y="${g.labelY}" style="fill:${q.migration_timed_out ? "var(--safe)" : "var(--red)"}">${(q.queue_release_ms / 1000).toFixed(1)}s ${esc(q.migration_timed_out ? t("timedOut") : t("released"))}</text>`;
  }
  svg += "</svg>";
  $("timeline").innerHTML = svg;
  $("queue-badge").textContent = hasQueue
    ? q.migration_timed_out
      ? "BOUNDED WAIT"
      : "QUEUE CASCADE"
    : "NO QUEUE";
  $("queue-badge").className =
    "mini-status " + (hasQueue && !q.migration_timed_out ? "critical" : "safe");
  $("queue-summary").textContent = hasQueue
    ? `${t("queueWait")} ${(q.max_following_wait_ms / 1000).toFixed(1)}s · ${q.migration_timed_out ? t("protected") : t("unprotected")}`
    : t("noQueue");
}
function renderMatrix() {
  const selected = ui.selected;
  $("selected-lock").textContent = matrix.names[selected];
  $("matrix").innerHTML =
    `<div class="matrix-row header" role="row"><span></span>${abbr.map((s, i) => `<span role="columnheader" title="${matrix.names[i]}">${s}</span>`).join("")}</div>` +
    matrix.matrix
      .map(
        (row, i) =>
          `<div class="matrix-row ${i === selected ? "selected" : ""}" role="row"><button class="row-name" data-lock="${i}" role="rowheader">${matrix.names[i]}</button>${row.map((v, j) => `<button data-lock="${i}" class="matrix-cell ${v ? "conflict" : ""}" role="cell" aria-label="${matrix.names[i]} / ${matrix.names[j]}: ${v ? "conflict" : "compatible"}" title="${matrix.names[i]} × ${matrix.names[j]}: ${v ? t("conflict") : t("compatible")}">${v ? "×" : "·"}</button>`).join("")}</div>`,
      )
      .join("");
}
function renderFindings() {
  const a = ui.analysis;
  $("findings").innerHTML =
    a.diagnostics
      .map(
        (d, i) =>
          `<article class="finding ${d.severity.toLowerCase()}" data-finding="${i}" tabindex="0"><div class="finding-top"><span class="rule-id">${d.rule_id}</span><span>${t("line")} ${d.span.start_line}</span>${d.blocks_reads ? `<span class="critical">${t("readBlock")}</span>` : ""}${d.blocks_writes ? `<span class="warning">${t("writeBlock")}</span>` : ""}<span class="small-lock">${d.lock_mode}</span></div><h3>${esc(ui.lang === "zh" ? d.message_zh : d.message_en)}</h3><p>${esc(d.fix_hint)}</p><div class="version-note">${esc(d.pg_version_note)}</div></article>`,
      )
      .join("") +
    (a.diagnostics.length || !a.complete
      ? ""
      : `<div class="empty-state">${t("noFindings")}</div>`) +
    (a.parse_diagnostics.length
      ? `<div class="manual-note"><strong>${t("notes")}</strong>${a.parse_diagnostics.map((d) => `<p>${t("line")} ${d.span.start_line} · ${esc(d.message)}</p>`).join("")}</div>`
      : "");
}
function renderCatalog() {
  const snaps = ui.analysis.snapshots;
  $("catalog").innerHTML =
    `<table class="catalog-table"><thead><tr><th>${t("catalogLine")}</th><th>${t("catalogStatement")}</th><th>${t("catalogTx")}</th><th>${t("catalogTimeout")}</th><th>${t("catalogLocks")}</th></tr></thead><tbody>${snaps.map((s) => `<tr data-snapshot="${s.statement_index}" tabindex="0"><td class="mono">${s.span.start_line}</td><td class="mono">${s.kind}</td><td class="mono catalog-tx">#${s.after.tx_index} · ${s.after.in_tx ? "IN" : "OUT"}</td><td class="mono catalog-timeout">${s.after.lock_timeout_ms == null ? "—" : `${s.after.lock_timeout_ms} ms`}</td><td>${s.after.held_locks_in_tx.map((h) => `<span class="mono" title="${esc(h.table)}">${esc(h.modes.join(" + "))}</span>`).join("<br>") || "—"}${s.exempted_reason ? `<div class="exempt">${t("exempt")}</div>` : ""}</td></tr>`).join("")}</tbody></table>`;
}

function tab(name) {
  ui.tab = name;
  document.querySelectorAll("[data-tab]").forEach((b) => {
    b.classList.toggle("active", b.dataset.tab === name);
    b.setAttribute("aria-selected", String(b.dataset.tab === name));
  });
  document
    .querySelectorAll(".view")
    .forEach((v) => v.classList.toggle("active", v.id === "view-" + name));
  if (name === "queue" && ui.analysis) renderQueue();
  if (name === "evidence") renderBenchmark();
}
function renderBenchmark() {
  const b = boot.benchmark;
  $("bench-environment").textContent =
    `${b.node} · ${b.platform} · ${b.samples} samples · ${b.cpu}`;
  $("benchmark").innerHTML =
    `<table class="metric-table"><thead><tr><th>Runtime / DDL lines</th><th>P50 ms</th><th>P95 ms</th><th>P99 ms</th></tr></thead><tbody>${b.rows.map((r) => `<tr><td>${r.engine} / ${r.lines}</td><td>${r.p50_ms.toFixed(3)}</td><td>${r.p95_ms.toFixed(3)}</td><td>${r.p99_ms.toFixed(3)}</td></tr>`).join("")}</tbody></table><table class="metric-table"><thead><tr><th>Compiled core</th><th>Raw KB</th><th>Gzip KB</th></tr></thead><tbody>${Object.entries(
      b.sizes,
    )
      .map(
        ([k, v]) =>
          `<tr><td>${k}</td><td>${(v.raw_bytes / 1000).toFixed(2)}</td><td>${(v.gzip_bytes / 1000).toFixed(2)}</td></tr>`,
      )
      .join("")}</tbody></table>`;
  document.querySelector(".verification-strip strong").textContent =
    `${boot.fuzzer.byte_equal_inputs.toLocaleString()} / ${boot.fuzzer.seeds.toLocaleString()}`;
}
function renderParity() {
  const result = window.pgLockcheck?.parity;
  if (!result) return;
  $("parity-output").innerHTML =
    `<div class="hash-result ${result.equal ? "safe" : "critical"}">${result.equal ? t("parityMatch") : "MISMATCH"}</div>${result.results.map((r) => `<div class="hash-card"><strong>${r.name}</strong><span class="mono muted"> · P50 ${r.p50_ms.toFixed(3)} ms / P95 ${r.p95_ms.toFixed(3)} ms</span><code>SHA-256 ${r.hash}</code></div>`).join("")}`;
}
async function parity() {
  if (!ui.plan) return;
  const button = $("run-parity");
  button.disabled = true;
  button.textContent = t("parityRunning");
  await new Promise((r) => requestAnimationFrame(r));
  try {
    const snapshot = ui.snapshot;
    const sql = sourceText(),
      pg = ui.pg,
      sec = Number($("long-query").value);
    const digest = async (s) =>
      Array.from(
        new Uint8Array(
          await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)),
        ),
      )
        .map((x) => x.toString(16).padStart(2, "0"))
        .join("");
    const results = await Promise.all(
      ["js", "wasm-gc"].map(async (name) => {
        const core = runtimes[name],
          raw = core.execution_check_json(sql, pg, sec, ui.runner);
        for (let i = 0; i < 10; i++)
          core.execution_check_json(sql, pg, sec, ui.runner);
        const values = [];
        for (let i = 0; i < 100; i++) {
          const start = performance.now();
          for (let k = 0; k < 20; k++)
            core.execution_check_json(sql, pg, sec, ui.runner);
          values.push((performance.now() - start) / 20);
        }
        values.sort((a, b) => a - b);
        return {
          name,
          raw,
          hash: await digest(raw),
          p50_ms: values[49],
          p95_ms: values[94],
          samples: 100,
          calls_per_sample: 20,
          statistic: "per-call mean in each batch",
        };
      }),
    );
    if (!ui.plan || ui.snapshot !== snapshot) return;
    const equal = results[0].raw === results[1].raw;
    window.pgLockcheck.parity = {
      equal,
      results: results.map(({ raw, ...r }) => r),
    };
    renderParity();
  } catch (error) {
    showError(error);
  } finally {
    button.disabled = false;
    button.textContent = t("runParity");
  }
}
$("presets").onclick = (e) => {
  const b = e.target.closest("[data-preset]");
  if (b) selectPreset(b.dataset.preset);
};
document.addEventListener("click", (e) => {
  if (!e.target.closest("#examples")) $("examples").open = false;
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") $("examples").open = false;
});
$("open-file").onclick = () => $("file").click();
$("file").onchange = async () => {
  const file = $("file").files[0];
  if (!file) return;
  $("file").value = "";
  try {
    if (file.size > 2000000) throw Error();
    const sql = new TextDecoder("utf-8", { fatal: true }).decode(
      await file.arrayBuffer(),
    );
    if (sql.length > 500000 || sql.includes("\0")) throw Error();
    replaceSource(sql, null, file.name);
    setRunner("unknown");
    tab("execution");
  } catch {
    toast(t("invalidFile"));
  }
};
$("undo").onclick = () => {
  if (!ui.undo) return;
  const { sql, preset, file, runner } = ui.undo;
  ui.runner = runner;
  setupRunner();
  replaceSource(sql, preset, file);
  ui.undo = null;
  $("undo").hidden = true;
};
$("sql").oninput = () => {
  // Editing starts a new draft. Do not restore a stale replacement over it.
  ui.undo = null;
  $("undo").hidden = true;
  ui.preset = null;
  ui.file = ui.verbatim = ui.normalized = null;
  renderPresets();
  invalidate();
  timer = setTimeout(analyze, 180);
};
$("sql").addEventListener("scroll", syncScroll);
$("sql").onclick = () => {
  const pos = $("sql").selectionStart;
  const snap = ui.analysis?.snapshots.find(
    (s) =>
      pos >= displayOffset(s.span.start_offset) &&
      pos <= displayOffset(s.span.end_offset),
  );
  if (snap) {
    ui.selected = snap.lock_index;
    ui.activeLine = snap.span.start_line;
    renderMatrix();
    renderGutter();
  }
};
$("engine").onchange = () => {
  ui.engine = $("engine").value;
  analyze();
};
$("pg-select").onchange = () => {
  ui.pg = Number($("pg-select").value);
  analyze();
};
function setRunner(value) {
  ui.runner = value;
  setupRunner();
  analyze();
  $("view-execution").scrollTop = 0;
}
$("runner").onchange = () => setRunner($("runner").value);
$("view-execution").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b || !ui.plan) return;
  const data = b.dataset;
  if (data.compare) {
    setRunner(data.compare);
    if (matchMedia("(max-width:900px)").matches)
      $("view-execution").scrollIntoView({ block: "start" });
  } else if (b.hasAttribute("data-lead"))
    locate(ui.plan.decision.target, ui.plan.decision.span);
  else if (data.jump) locate(data.jump, null);
  else if (data.command)
    locate(
      data.target,
      (data.target === "preview" ? ui.plan.analysis : ui.analysis).snapshots[
        +data.command
      ].span,
    );
  else if (data.extra) {
    const f = ui.findings[+data.extra];
    locate(f.target, f.span);
  }
};
for (const b of document.querySelectorAll(".back"))
  b.onclick = () => {
    tab("execution");
    document
      .querySelector(".analysis-panel")
      .scrollIntoView({ block: "start" });
    $("runner").focus({ preventScroll: true });
  };

$("long-query").oninput = () => renderQueue();
$("force-timeout").onchange = () => renderQueue();
$("theme").onclick = () => {
  ui.theme = ui.theme === "light" ? "dark" : "light";
  document.body.dataset.theme = ui.theme;
  renderQueue();
};
$("language").onclick = () => {
  ui.lang = ui.lang === "zh" ? "en" : "zh";
  translate();
};
document.querySelector(".tabs").onclick = (e) => {
  const b = e.target.closest("[data-tab]");
  if (b) {
    tab(b.dataset.tab);
    if (matchMedia("(max-width:900px)").matches && scrollY > 120)
      document.querySelector(".tabs").scrollIntoView({ block: "start" });
  }
};
$("matrix").onclick = (e) => {
  const b = e.target.closest("[data-lock]");
  if (b) {
    ui.selected = Number(b.dataset.lock);
    renderMatrix();
  }
};
$("findings").onclick = (e) => {
  const b = e.target.closest("[data-finding]");
  if (b) {
    const d = ui.analysis.diagnostics[Number(b.dataset.finding)];
    selectSpan(d.span, matrix.names.indexOf(d.lock_mode));
  }
};
$("catalog").onclick = (e) => {
  const b = e.target.closest("[data-snapshot]");
  if (b) {
    const snap = ui.analysis.snapshots[Number(b.dataset.snapshot)];
    selectSpan(snap.span, snap.lock_index);
    $("catalog-detail").hidden = false;
    $("catalog-detail").textContent = JSON.stringify(
      {
        before: snap.before,
        after: snap.after,
        exempted_reason: snap.exempted_reason,
      },
      null,
      2,
    );
  }
};
for (const id of ["findings", "catalog"])
  $(id).addEventListener("keydown", (e) => {
    if (e.key === "Enter") e.target.click();
  });
$("apply-rewrite").onclick = () => {
  const s = ui.snapshot;
  if (
    !ui.plan?.can_apply ||
    s.sql !== sourceText() ||
    s.pg !== ui.pg ||
    s.runner !== ui.runner
  )
    return;
  replaceSource(ui.plan.sql);
  tab("execution");
  toast(t("applied"));
};
$("copy-source").onclick = async () => {
  try {
    await navigator.clipboard.writeText(sourceText());
    toast(t("copyDone"));
  } catch {
    $("sql").focus();
    $("sql").select();
    toast(t("copyFailed"));
  }
};

$("run-parity").onclick = parity;
window.pgLockcheck = { ui, boot, analyze, selectPreset, tab };
try {
  const js = await import("data:text/javascript;base64," + boot.js);
  const wasmBytes = Uint8Array.from(atob(boot.wasm), (c) => c.charCodeAt(0));
  const { instance } = await WebAssembly.instantiate(
    wasmBytes,
    {},
    { builtins: ["js-string"], importedStringConstants: "_" },
  );
  runtimes = { js, "wasm-gc": instance.exports };
  matrix = JSON.parse(js.lock_matrix_json());
  translate();
  selectPreset("index");
  tab("execution");
  renderBenchmark();
} catch (error) {
  showError(error);
}

window.addEventListener("resize", () => {
  if (ui.analysis) renderQueue();
});

$("licenses-button").onclick = () => {
  $("licenses-text").textContent = boot.licenses;
  $("licenses-dialog").showModal();
};
$("close-licenses").onclick = () => $("licenses-dialog").close();
