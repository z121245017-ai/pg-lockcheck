const boot = JSON.parse(document.getElementById("boot-data").textContent);
const $ = (id) => document.getElementById(id);
const ui = {
  lang: "zh",
  theme: "light",
  pg: 17,
  engine: "js",
  preset: "cascade",
  tab: "queue",
  selected: 7,
  activeLine: 0,
  analysis: null,
  plan: null,
};
const messages = {
  zh: {
    heading: "在上线之前，看见锁的代价。",
    local: "本地分析 · 无数据库连接 · 双后端同源",
    engine: "运行时",
    reset: "重置示例",
    presets: "真实迁移场景",
    live: "输入后自动重算",
    critical: "阻断风险",
    warning: "待留意",
    statements: "条语句",
    transactions: "个事务",
    queueTab: "锁与队列",
    diagnosticsTab: "诊断 / Catalog",
    rewriteTab: "安全改写",
    evidenceTab: "双后端实证",
    cascadeLabel: "LOCK QUEUE CASCADE",
    cascadeTitle: "一条 DDL，怎样堵住整张表？",
    longQuery: "线上慢查询",
    forceTimeout: "模拟强制 2s 超时",
    modelLabel: "确定性示意 · 非流量预测",
    matrixTitle: "8 × 8 锁冲突矩阵",
    conflict: "冲突",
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
    rewriteTitle: "把风险拆成可审查的阶段。",
    before: "原始迁移",
    after: "分阶段计划",
    applyRewrite: "应用安全改写并立即重验",
    copyPlan: "复制计划",
    rewriteScope:
      "验证数据和应用兼容性后再执行。事务拆分会改变原子性；待审步骤不会被静默执行。",
    evidenceTitle: "让结果一致，而非仅仅相似。",
    evidenceIntro:
      "同一份 MoonBit 源码编译到 JS 与 Wasm-GC。现场比较完整 JSON 的字节与 SHA-256，分别测量 100 组 × 20 次分析（每组折算单次均值）。",
    runParity: "浏览器内实测双后端",
    benchTitle: "构建时实测基准",
    fuzzerLabel: "固定种子双后端对拍通过",
    baselineScope:
      "40 条标注语料全通过。本机未运行 squawk；不宣称外部准确率或性能领先。静态分析不能证明生产迁移成功。",
    offline: "OFFLINE READY",
    footerScope: "规则发现风险，数据库与应用验证决定上线。",
    noFindings: "未发现规则风险。静态结果仍需真实数据与应用验证。",
    readBlock: "阻塞读取",
    writeBlock: "阻塞写入",
    line: "行",
    exempt: "同事务新表豁免",
    analyzed: "已分析",
    pending: "待审步骤",
    completePlan: "自动阶段重验通过",
    atomic: "事务边界已拆分：执行前确认原子性变化。",
    reviewPlan: "保留待审步骤；不能把部分计划称为完整安全迁移。",
    applyBlocked: "存在待审步骤，完整应用已禁用",
    copied: "已复制计划",
    copyFailed: "剪贴板不可用，请选中右侧 SQL 复制",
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
    activeOnly: "可执行前置阶段",
    deferred: "待审 SQL（未执行）",
  },
  en: {
    heading: "See the cost before the commit.",
    local: "Local analysis · No database · One MoonBit core",
    engine: "Runtime",
    reset: "Reset example",
    presets: "PRODUCTION MIGRATION SCENARIOS",
    live: "Recomputed as you type",
    critical: "Critical risks",
    warning: "Warnings",
    statements: "Statements",
    transactions: "Transactions",
    queueTab: "Locks & queue",
    diagnosticsTab: "Findings / Catalog",
    rewriteTab: "Safe rewrite",
    evidenceTab: "Runtime evidence",
    cascadeLabel: "LOCK QUEUE CASCADE",
    cascadeTitle: "One DDL. A table full of waiting requests.",
    longQuery: "Long query",
    forceTimeout: "Simulate 2s timeout",
    modelLabel: "Illustrative · Not a traffic forecast",
    matrixTitle: "8 × 8 lock conflict matrix",
    conflict: "Conflict",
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
    rewriteTitle: "Turn risks into reviewable phases.",
    before: "Original migration",
    after: "Phased plan",
    applyRewrite: "Apply safe rewrite & recheck",
    copyPlan: "Copy plan",
    rewriteScope:
      "Validate data and application compatibility before execution. Splitting transactions changes atomicity. Deferred steps are never silently executed.",
    evidenceTitle: "Identical results. Independent runtimes.",
    evidenceIntro:
      "The same MoonBit source targets JS and Wasm-GC. Compare full JSON bytes and SHA-256, then measure 100 batches of 20 calls, using per-call batch means.",
    runParity: "Measure both backends here",
    benchTitle: "Measured build benchmark",
    fuzzerLabel: "fixed-seed backend matches",
    baselineScope:
      "40 labeled fixtures pass. Squawk was not run locally; no external accuracy or performance advantage is claimed. Static analysis does not prove production migration success.",
    offline: "OFFLINE READY",
    footerScope:
      "Rules expose risk. Database and application checks authorize rollout.",
    noFindings:
      "No rule findings. Validate against real data and application behavior.",
    readBlock: "Blocks reads",
    writeBlock: "Blocks writes",
    line: "Line",
    exempt: "New table in this transaction",
    analyzed: "Analyzed",
    pending: "Manual gates",
    completePlan: "Automatic phases rechecked",
    atomic:
      "Transaction boundaries changed: review application atomicity before execution.",
    reviewPlan:
      "Manual steps remain. A partial plan is not a complete safe migration.",
    applyBlocked: "Manual review required — apply disabled",
    copied: "Plan copied",
    copyFailed: "Clipboard unavailable; select and copy the SQL",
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
    activeOnly: "Executable preparatory phases",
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
  setTimeout(() => ($("toast").hidden = true), 2400);
}
function translate() {
  document.documentElement.lang = ui.lang === "zh" ? "zh-CN" : "en";
  for (const node of document.querySelectorAll("[data-i18n]"))
    node.textContent = t(node.dataset.i18n);
  $("language").textContent = ui.lang === "zh" ? "EN" : "中";
  renderPresets();
  renderParity();
  if (ui.analysis) {
    renderAnalysis();
    renderBenchmark();
    if (ui.tab === "rewrite") renderRewrite();
  }
}
function renderPresets() {
  $("presets").innerHTML = boot.presets
    .map(
      (p) =>
        `<button data-preset="${p.id}" class="${ui.preset === p.id ? "active" : ""}" title="${esc(p[ui.lang])}">${esc(p[ui.lang])}</button>`,
    )
    .join("");
}
function selectPreset(id) {
  ui.preset = id;
  const p = boot.presets.find((p) => p.id === id);
  $("sql").value = p.sql;
  ui.activeLine = 0;
  ui.plan = null;
  ui.selected = id === "newtable" ? 4 : 7;
  renderPresets();
  analyze();
}
function analyze() {
  try {
    if (!runtimes) return;
    const sql = $("sql").value;
    if (sql.length > 500000)
      throw Error("Maximum input: 500,000 UTF-16 code units");
    const start = performance.now();
    const raw = runtimes[ui.engine].analyze_migration_json(
      sql,
      ui.pg,
      Number($("long-query").value),
    );
    const elapsed = performance.now() - start;
    ui.analysis = JSON.parse(raw);
    ui.plan = null;
    $("catalog-detail").hidden = true;
    $("catalog-detail").textContent = "";
    $("latency").textContent = elapsed < 0.05 ? "< 0.05" : elapsed.toFixed(2);
    $("size").textContent = (
      boot.benchmark.sizes[ui.engine].raw_bytes / 1000
    ).toFixed(1);
    $("boot-error").hidden = true;
    renderAnalysis();
    if (ui.tab === "rewrite") renderRewrite();
    window.pgLockcheck.last = { raw, elapsed_ms: elapsed, engine: ui.engine };
    document.body.dataset.ready = "true";
  } catch (error) {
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
}
function renderGutter() {
  const a = ui.analysis;
  const lines = $("sql").value.split("\n");
  $("line-numbers").innerHTML = lines
    .map((_, i) => {
      const d = a.diagnostics.find((d) => d.span.start_line === i + 1);
      const snap = a.snapshots.find((s) => s.span.start_line === i + 1);
      return `<div class="${ui.activeLine === i + 1 ? "active-line" : ""}">${d ? `<i class="line-mark ${d.severity === "Info" ? "info" : ""}"></i>` : ""}${snap && d ? `<span class="line-lock">${abbr[snap.lock_index]}</span>` : ""}${i + 1}</div>`;
    })
    .join("");
  syncScroll();
}
function syncScroll() {
  $("line-numbers").style.transform = `translateY(-${$("sql").scrollTop}px)`;
}
function selectSpan(span, lock) {
  ui.activeLine = span.start_line;
  if (lock !== undefined) ui.selected = lock;
  const editor = $("sql");
  editor.focus({ preventScroll: true });
  editor.setSelectionRange(span.start_offset, span.end_offset);
  editor.scrollTop = Math.max(0, (span.start_line - 4) * 24);
  renderGutter();
  renderMatrix();
}
function renderQueue() {
  const force = $("force-timeout").checked;
  const sec = Number($("long-query").value);
  $("long-value").textContent = sec + " s";
  const q = JSON.parse(
    runtimes[ui.engine].queue_projection_json(
      $("sql").value,
      ui.pg,
      sec,
      force ? 2000 : 0,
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
    (a.diagnostics.length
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
function renderRewrite() {
  ui.plan = JSON.parse(
    runtimes[ui.engine].rewrite_migration_json($("sql").value, ui.pg),
  );
  const p = ui.plan;
  $("before-code").textContent = $("sql").value;
  $("after-code").textContent = p.sql;
  $("rewrite-status").className =
    "rewrite-status " + (p.complete ? "" : "review");
  $("rewrite-status").textContent =
    `${p.complete ? t("completePlan") : t("reviewPlan")} · ${p.critical_after} Critical${p.atomicity_changed ? " · " + t("atomic") : ""}`;
  $("manual-steps").innerHTML =
    p.manual_steps
      .map((s) => `<div class="manual-note">${esc(s)}</div>`)
      .join("") +
    (p.deferred_sql.length
      ? `<div class="manual-note"><details><summary>${t("deferred")} · ${p.deferred_sql.length}</summary>${p.deferred_sql.map((sql) => `<pre>${esc(sql)}</pre>`).join("")}</details></div>`
      : "");
  $("apply-rewrite").disabled = !p.complete || p.critical_after > 0;
  $("apply-rewrite").textContent = p.complete
    ? t("applyRewrite")
    : t("applyBlocked");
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
  if (name === "rewrite") renderRewrite();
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
  const button = $("run-parity");
  button.disabled = true;
  button.textContent = t("parityRunning");
  await new Promise((r) => requestAnimationFrame(r));
  try {
    const sql = $("sql").value,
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
          raw = core.analyze_migration_json(sql, pg, sec);
        for (let i = 0; i < 10; i++) core.analyze_migration_json(sql, pg, sec);
        const values = [];
        for (let i = 0; i < 100; i++) {
          const start = performance.now();
          for (let k = 0; k < 20; k++)
            core.analyze_migration_json(sql, pg, sec);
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
$("presets").addEventListener("click", (e) => {
  const b = e.target.closest("[data-preset]");
  if (b) selectPreset(b.dataset.preset);
});
$("reset").onclick = () => selectPreset(ui.preset);
$("sql").addEventListener("input", () => {
  clearTimeout(timer);
  ui.activeLine = 0;
  timer = setTimeout(analyze, 180);
});
$("sql").addEventListener("scroll", syncScroll);
$("sql").addEventListener("click", () => {
  const pos = $("sql").selectionStart;
  const snap = ui.analysis?.snapshots.find(
    (s) => pos >= s.span.start_offset && pos <= s.span.end_offset,
  );
  if (snap) {
    ui.selected = snap.lock_index;
    ui.activeLine = snap.span.start_line;
    renderMatrix();
    renderGutter();
  }
});
$("engine").onchange = () => {
  ui.engine = $("engine").value;
  analyze();
};
$("pg-select").onclick = (e) => {
  const b = e.target.closest("[data-pg]");
  if (b) {
    ui.pg = Number(b.dataset.pg);
    $("pg-select")
      .querySelectorAll("button")
      .forEach((n) => n.classList.toggle("active", n === b));
    analyze();
  }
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
  if (b) tab(b.dataset.tab);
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
  if (!ui.plan?.complete) return;
  $("sql").value = ui.plan.sql;
  ui.activeLine = 0;
  analyze();
  tab("queue");
  toast(
    ui.lang === "zh"
      ? "已应用并重新分析：" + ui.analysis.status
      : "Applied and rechecked: " + ui.analysis.status,
  );
};
$("copy-rewrite").onclick = async () => {
  try {
    await navigator.clipboard.writeText(
      ui.plan.sql +
        (ui.plan.deferred_sql.length
          ? "\n\n-- DEFERRED / REVIEW REQUIRED\n" +
            ui.plan.deferred_sql
              .map((s) => "-- " + s.replaceAll("\n", "\n-- "))
              .join("\n")
          : ""),
    );
    toast(t("copied"));
  } catch {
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
  selectPreset("cascade");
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
