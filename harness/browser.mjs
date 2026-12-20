import fs from "node:fs";
import crypto from "node:crypto";
import { intentCases } from "./intent-cases.mjs";
import { redactPaths } from "../scripts/public-output.mjs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
process.env.PLAYWRIGHT_BROWSERS_PATH = path.resolve(".tools/browsers");
process.env.TMPDIR = path.resolve(".tools/tmp");
fs.mkdirSync(process.env.TMPDIR, { recursive: true });
const { chromium } = await import("playwright");
const browser = await chromium.launch({
  headless: true,
  executablePath: process.env.PG_LOCKCHECK_CHROMIUM || undefined,
});
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
  offline: true,
  locale: "zh-CN",
  reducedMotion: "reduce",
});
let page = await context.newPage();
page.setDefaultTimeout(5500);
const errors = [],
  consoleErrors = [],
  external = [];
const checks = [];
const screenshots = [];
const geometryChecks = [];
const tabletChecks = [];
const sha256 = (file) =>
  crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex");
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => {
  if (m.type() === "error") consoleErrors.push(m.text());
});
await context.route("**/*", (route) => {
  const u = route.request().url();
  if (/^https?:/.test(u)) {
    external.push(u);
    return route.abort();
  }
  return route.continue();
});
const url = pathToFileURL(
  path.resolve("dist/pg-lockcheck-workbench-offline.html"),
).href;
async function ready() {
  await page.waitForFunction(
    () => document.body.dataset.ready === "true",
    {},
    { timeout: 20000 },
  );
  assert.equal(await page.locator("#boot-error").isVisible(), false);
}
async function screenshot(name) {
  if (await page.locator("#toast").isVisible())
    await page.waitForFunction(() => document.getElementById("toast").hidden);
  await page.evaluate(() =>
    document.fonts.ready.then(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() =>
            requestAnimationFrame(() => resolve(true)),
          ),
        ),
    ),
  );
  await page.screenshot({
    path: `verification/screenshots/${name}.png`,
    fullPage: name !== "320-execution",
  });
  screenshots.push({
    file: `screenshots/${name}.png`,
    sha256: sha256(`verification/screenshots/${name}.png`),
  });
  checks.push(name);
}
async function noOverflow() {
  const d = await page.evaluate(() => ({
    width: innerWidth,
    scroll: document.documentElement.scrollWidth,
  }));
  assert(d.scroll <= d.width, JSON.stringify(d));
}
async function queueGeometry(label) {
  const geometry = await page.evaluate(() => {
    const svg = document.querySelector("#timeline svg");
    const axis = svg.querySelector(".axis");
    const left = Number(axis.getAttribute("x1"));
    const release = svg.querySelector(".release-label");
    const releaseBox = release?.getBBox();
    const blueBottom = Number(
      svg.querySelector(".long-query-line").getAttribute("y1"),
    );
    const lanes = [...svg.querySelectorAll(".lane-label, .lane-detail")].map(
      (n) => n.getBBox(),
    );
    return {
      layout: svg.dataset.layout,
      left,
      vertical_gap: releaseBox ? releaseBox.y - blueBottom : null,
      release_left: releaseBox?.x ?? null,
      release_right: releaseBox ? releaseBox.x + releaseBox.width : null,
      canvas: svg.viewBox.baseVal.width,
      lane_gap: left - Math.max(...lanes.map((b) => b.x + b.width)),
      anchor: release?.getAttribute("text-anchor"),
      hatch_height: Number(svg.querySelector("pattern").getAttribute("height")),
    };
  });
  assert(
    geometry.vertical_gap === null || geometry.vertical_gap >= 14,
    JSON.stringify(geometry),
  );
  assert(
    geometry.release_left === null || geometry.release_left >= geometry.left,
    JSON.stringify(geometry),
  );
  assert(
    geometry.release_right === null ||
      geometry.release_right <= geometry.canvas,
    JSON.stringify(geometry),
  );
  assert(geometry.lane_gap >= 10, JSON.stringify(geometry));
  assert.equal(geometry.hatch_height, 6);
  geometryChecks.push({ label, ...geometry });
}
async function matrixFits() {
  const cells = await page
    .locator(".matrix-row .row-name")
    .evaluateAll((nodes) =>
      nodes.map((n) => ({
        width: n.clientWidth,
        content: n.scrollWidth,
        next: n.nextElementSibling.getBoundingClientRect().left,
        end: n.getBoundingClientRect().right,
      })),
    );
  assert(
    cells.every((c) => c.content <= c.width && c.end <= c.next),
    JSON.stringify(cells),
  );
}
async function tabletLayout(label) {
  const measured = await page.evaluate(() => {
    const visible = (node) => {
      const r = node.getBoundingClientRect();
      const style = getComputedStyle(node);
      return (
        r.width > 0 &&
        r.height > 0 &&
        style.visibility !== "hidden" &&
        style.display !== "none"
      );
    };
    const selectors = [
      ".topbar > *",
      "#source-sheet .sheet-header > *",
      "#preview-sheet .sheet-header > *",
      ".actions > button",
      ".runner-label > *",
      ".workspace > section",
      ".tabs > button",
      ".presets > button",
      ".counters > div",
      ".simulation-controls > label",
      "#view-queue .view-title > *",
      ".matrix-heading > *",
      ".queue-caption > *",
      ".matrix-legend > span",
      ".catalog-heading > *",
      ".jumps > button",
      ".tools > *",
      "#parity-output > div",
      ".app-footer > span",
    ];
    const groups = selectors.map((selector) => [
      ...document.querySelectorAll(selector),
    ]);
    for (const row of document.querySelectorAll(
      ".matrix-row, .finding-top, .catalog-table tr",
    ))
      groups.push([...row.children]);
    const overlaps = [];
    let pairs = 0;
    groups.forEach((nodes, group) => {
      const boxes = nodes
        .filter(visible)
        .map((node) => node.getBoundingClientRect());
      for (let i = 0; i < boxes.length; i++)
        for (let j = i + 1; j < boxes.length; j++) {
          pairs++;
          const a = boxes[i],
            b = boxes[j];
          if (
            Math.min(a.right, b.right) - Math.max(a.left, b.left) > 0.5 &&
            Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 0.5
          )
            overlaps.push({ group, i, j });
        }
    });
    const editor = document
      .querySelector(".editor-panel")
      .getBoundingClientRect();
    const analysis = document
      .querySelector(".analysis-panel")
      .getBoundingClientRect();
    return {
      horizontal_overflow_px: Math.max(
        0,
        document.documentElement.scrollWidth - innerWidth,
      ),
      overlap_pairs: overlaps,
      layout_groups_checked: groups.length,
      element_pairs_checked: pairs,
      panel_gap_px: editor.top - analysis.bottom,
      panel_left_difference_px: Math.abs(analysis.left - editor.left),
      editor_width_px: editor.width,
      analysis_width_px: analysis.width,
    };
  });
  assert.equal(measured.horizontal_overflow_px, 0, label);
  assert.deepEqual(measured.overlap_pairs, [], label);
  assert(measured.panel_gap_px >= 8, label);
  assert(measured.panel_left_difference_px < 1, label);
  assert(
    measured.editor_width_px >= 700 && measured.analysis_width_px >= 700,
    label,
  );
  tabletChecks.push({ label, ...measured });
}
async function example(id) {
  await page.locator("#example-name").click();
  await page.locator('[data-preset="' + id + '"]').click();
}
async function executionFlow(width) {
  const runner = page.locator("#runner");
  const text = page.locator("#sql");
  const apply = page.locator("#apply-rewrite");
  const sql = await text.inputValue();
  const count = () => page.locator(".send-row").last().locator(".send").count();
  await noOverflow();
  assert.equal(
    await page.locator(".view.active").getAttribute("id"),
    "view-execution",
  );
  assert.equal(await runner.inputValue(), "migrate");
  assert.equal(await page.locator("#pg-select").inputValue(), "18");
  assert.equal(await count(), 1);
  assert.equal(await page.locator(".send.bad button").count(), 3);
  assert.equal(
    await page.locator("#preview-code .break-line").getAttribute("data-line"),
    "5",
  );
  assert.equal(
    await page.locator(".break-line .mark").innerText(),
    "CONCURRENTLY",
  );
  assert(await apply.isDisabled());
  await apply.evaluate((el) => el.click());
  assert.equal(await text.inputValue(), sql);
  assert(
    await apply.evaluate(
      (el) => el.getBoundingClientRect().bottom <= innerHeight,
    ),
  );
  await screenshot(width + "-batch");
  assert.equal(
    await page.locator("#lead-location code").textContent(),
    "PG005",
  );
  await page.locator(".send.bad button").first().click();
  assert.equal(
    await page.locator("#preview-code .active-line").getAttribute("data-line"),
    "3",
  );
  await runner.selectOption("migrate");
  await page.evaluate(() => scrollTo(0, 0));
  if (width === 1440) {
    await screenshot("1440-light");
    // The headless shell and desktop Chrome have different clipboard defaults.
    // Exercise both real permission states inside this isolated context.
    await context.grantPermissions([]);
    await page.locator("#copy-source").click();
    await page.waitForFunction(() =>
      document.getElementById("toast").textContent.includes("请手动复制"),
    );
    assert(
      await text.evaluate(
        (el) =>
          document.activeElement === el &&
          el.selectionStart === 0 &&
          el.selectionEnd === el.value.length,
      ),
    );
    assert.equal(await text.inputValue(), sql);
    checks.push("denied clipboard access selects the full original SQL");
    await context.grantPermissions(["clipboard-read", "clipboard-write"]);
    await page.locator("#copy-source").click();
    await page.waitForFunction(
      () => document.getElementById("toast").textContent === "已复制原始 SQL",
      null,
      { timeout: 3000 },
    );
    assert.equal(await text.inputValue(), sql);
    assert(await apply.isDisabled());
    assert(
      await page.evaluate(
        async (original) => (await navigator.clipboard.readText()) === original,
        sql,
      ),
    );
    await context.clearPermissions();
    checks.push(
      "granted clipboard readback matches the original SQL without applying",
    );
    await page.locator("#theme").click();
    await screenshot("1440-dark");
    await page.locator("#theme").click();
  }
  await page.locator("#lead-location").click();
  assert.equal(
    await page.locator("#preview-code .active-line").getAttribute("data-line"),
    "5",
  );
  if (width < 901) {
    assert(
      await page
        .locator("#preview-code .active-line")
        .evaluate((el) => el.getBoundingClientRect().bottom <= innerHeight),
    );
    await page.locator("#preview-sheet .back").click();
    assert(await runner.evaluate((el) => el.getBoundingClientRect().top >= 0));
  }
  const compare = page.locator(".compare");
  assert.match(await compare.innerText(), /分号/);
  await compare.click();
  assert.equal(await runner.inputValue(), "migrate-multi");
  assert.equal(await count(), 3);
  assert(await apply.isEnabled());
  assert.equal(await text.inputValue(), sql);
  assert.match(await compare.innerText(), /整批/);
  await compare.click();
  assert.equal(await runner.inputValue(), "migrate");
  assert.equal(await count(), 1);
  assert(await apply.isDisabled());
  await runner.selectOption("statement");
  assert.equal(await runner.inputValue(), "statement");
  assert.equal(await count(), 3);
  assert.equal(await page.locator(".break-line,.active-line").count(), 0);
  assert.equal(await text.inputValue(), sql);
  assert(await apply.isEnabled());
  await page.evaluate(() => scrollTo(0, 0));
  await screenshot(width + "-statement");
  assert.equal(
    await page.locator("#lead-location code").textContent(),
    "PG003",
  );
  await runner.selectOption("unknown");
  assert.equal(await text.inputValue(), sql);
  assert.equal(await count(), 0);
  assert(await apply.isDisabled());
  assert.equal(
    await page.locator("#view-execution").getAttribute("data-state"),
    "conditional",
  );
  await page.evaluate(() => scrollTo(0, 0));
  await screenshot(width + "-conditional");
  await runner.selectOption("batch");
  assert.equal(await count(), 1);
  assert(await apply.isDisabled());
  await runner.selectOption("migrate-multi");
  assert(await apply.isEnabled());
  const expected = await page.evaluate(() => window.pgLockcheck.ui.plan.sql);
  await apply.click();
  assert.equal(await text.inputValue(), expected);
  assert.equal(
    await page.evaluate(() => window.pgLockcheck.ui.plan.changed),
    false,
  );
  await page.locator("#undo").click();
  assert.equal(await text.inputValue(), sql);
  assert(await apply.isEnabled());
  const pending = await text.evaluate((el) => {
    el.value = "BEGIN;\nCREATE INDEX\nCONCURRENTLY i ON t(x);\nCOMMIT;";
    el.dispatchEvent(new Event("input", { bubbles: true }));
    return [
      document.querySelector("#apply-rewrite").disabled,
      window.pgLockcheck.ui.plan,
      document.querySelector("#preview-code").textContent,
      document.querySelectorAll(".send").length,
    ];
  });
  assert.deepEqual(pending, [true, null, "", 0]);
  await page.waitForFunction(
    () => window.pgLockcheck.ui.plan?.decision.code === "PG005",
  );
  await page.locator("#lead-location").click();
  assert.equal(
    await text.evaluate((el) =>
      el.value.slice(el.selectionStart, el.selectionEnd),
    ),
    "CONCURRENTLY",
  );
  assert.equal(
    await page.locator("#mirror .active-line").getAttribute("data-line"),
    "3",
  );
  if (width < 901) await page.locator("#source-sheet .back").click();
  await text.fill("ALTER TABLE t DETACH PARTITION p CONCURRENTLY;");
  await page.locator("#pg-select").selectOption("13");
  assert.equal(
    await page.evaluate(() => window.pgLockcheck.ui.analysis.complete),
    false,
  );
  await page.locator("#pg-select").selectOption("18");
  assert.equal(
    await page.evaluate(() => window.pgLockcheck.ui.analysis.complete),
    true,
  );
  await text.fill("");
  await page.waitForFunction(
    () => window.pgLockcheck.ui.plan?.original.statement_count === 0,
  );
  assert(await apply.isDisabled());
  assert(await page.locator("#copy-source").isDisabled());
  await page.locator("#file").setInputFiles({
    name: "migration.sql",
    mimeType: "text/plain",
    buffer: Buffer.from("CREATE INDEX CONCURRENTLY idx_u ON users(email);"),
  });
  await page.waitForFunction(
    () => window.pgLockcheck.ui.file === "migration.sql",
  );
  assert.equal(await runner.inputValue(), "unknown");
  await runner.selectOption("migrate");
  assert.equal(
    await page.evaluate(() => window.pgLockcheck.ui.plan.changed),
    false,
  );
  assert(await apply.isDisabled());
  await page.evaluate(() => scrollTo(0, 0));
  await screenshot(width + "-retained");
  await text.fill('CREATE INDEX CONCURRENTLY "idx;u" ON users(email);');
  await runner.selectOption("migrate-multi");
  assert.equal(
    await page.evaluate(() => window.pgLockcheck.ui.plan.decision.code),
    "EX007",
  );
  assert(await apply.isDisabled());
  for (const id of [
    "reuse",
    "finalize",
    "default",
    "partitioned-reindex",
    "missing-check",
    "quoted",
  ]) {
    const sc = intentCases.find((c) => c.id === id);
    await text.fill(sc.sql);
    await runner.selectOption(
      id === "quoted" ? "migrate" : (sc.runner ?? "migrate-multi"),
    );
    if (id === "quoted") {
      assert(await apply.isDisabled());
      await compare.click();
      assert.equal(await runner.inputValue(), "migrate-multi");
    }
    assert.equal(await text.inputValue(), sc.sql);
    assert.equal(
      await page.locator("#lead-location code").textContent(),
      sc.lead,
    );
    assert.equal(await apply.isEnabled(), !!sc.apply);
    const plan = await page.evaluate(() => window.pgLockcheck.ui.plan);
    assert.equal(
      plan.original.execution.compatibility === "conflict",
      !!sc.conflict,
    );
    await page.evaluate(() => scrollTo(0, 0));
    await noOverflow();
    assert(await page.locator("#undo").isHidden());
    if (id === "finalize" || id === "partitioned-reindex") {
      assert.equal(
        await page.locator("#mirror .mark").textContent(),
        id === "finalize" ? "FINALIZE" : "REINDEX",
      );
      await page.locator("#lead-location").click();
      assert.equal(
        await text.evaluate((el) =>
          el.value.slice(el.selectionStart, el.selectionEnd),
        ),
        id === "finalize" ? "FINALIZE" : "REINDEX TABLE items",
      );
      if (width < 901) await page.locator("#source-sheet .back").click();
      await runner.selectOption(sc.runner ?? "migrate-multi");
      await page.evaluate(() => scrollTo(0, 0));
    }
    if (
      (width === 1440 && id !== "missing-check") ||
      ["reuse", "finalize", "quoted"].includes(id)
    )
      await screenshot(width + "-" + id);
    if (sc.apply) {
      assert.match(await page.locator("#verdict").textContent(), /仍会失败/);
      assert(
        await apply.evaluate(
          (el) => el.getBoundingClientRect().bottom <= innerHeight,
        ),
      );
      if (width === 1440)
        assert(
          await text.evaluate((el) => el.scrollHeight <= el.clientHeight + 1),
        );
      await apply.click();
      assert.equal(await text.inputValue(), plan.sql);
      assert.equal(plan.sql.match(/VALIDATE CONSTRAINT/g).length, 2);
      await page.locator("#undo").click();
      assert.equal(await runner.inputValue(), "migrate-multi");
    } else {
      assert.equal(plan.sql, sc.sql);
      await apply.evaluate((el) => el.click());
    }
    assert.equal(await text.inputValue(), sc.sql);
    if (id === "quoted") {
      await compare.click();
      assert.equal(await runner.inputValue(), "migrate");
      assert(await apply.isDisabled());
    }
  }
  checks.push(
    width +
      " intent: exact validation + undo, absent constraint, FINALIZE, DEFAULT, partitioned REINDEX, quoted delimiter in both driver configurations",
  );
  await runner.selectOption("migrate-multi");
  await example("foreign");
  assert(await apply.isDisabled());
  assert(await page.locator(".manual-note").count());
  await runner.selectOption("transaction");
  assert.equal(
    await page.evaluate(
      () => window.pgLockcheck.ui.plan.analysis.execution.compatibility,
    ),
    "conflict",
  );
  await noOverflow();
  checks.push(
    width +
      " execution: mode, boundaries, source and preview targets, apply + undo, stale edits, PG version, file import, preserved SQL, split risk and manual gates",
  );
}

try {
  await page.goto(url);
  await ready();
  await executionFlow(1440);
  await page.locator("#runner").selectOption("statement");
  await example("cascade");
  await page.locator('[data-tab="queue"]').click();
  assert.equal(await page.locator("#status").textContent(), "OUTAGE RISK");
  await noOverflow();
  const defaultQueue = await page.evaluate(
    () => window.pgLockcheck.queue.max_following_wait_ms,
  );
  assert.equal(defaultQueue, 13800);
  await page.locator("#licenses-button").click();
  assert(await page.locator("#licenses-dialog").isVisible());
  const licenseText = await page.locator("#licenses-text").textContent();
  assert(licenseText.includes("Apache License"));
  assert(licenseText.includes("moonbit-core-NOTICE"));
  await page.locator("#close-licenses").click();
  assert.equal(await page.locator("#licenses-dialog").isVisible(), false);
  checks.push("embedded licenses open and close offline");
  await queueGeometry("1440 default");
  await screenshot("1440-queue");
  await page.locator("#engine").selectOption("wasm-gc");
  await page.waitForFunction(
    () => window.pgLockcheck.last.engine === "wasm-gc",
  );
  assert.equal(await page.locator("#status").textContent(), "OUTAGE RISK");
  await page.locator("#force-timeout").check();
  assert.equal(
    await page.evaluate(() => window.pgLockcheck.queue.max_following_wait_ms),
    1800,
  );
  await queueGeometry("1440 2s timeout");
  await page.locator("#long-query").fill("0");
  await page.locator("#long-query").dispatchEvent("input");
  assert.equal(
    await page.evaluate(() => window.pgLockcheck.queue.max_following_wait_ms),
    0,
  );
  await page.locator("#long-query").fill("15");
  await page.locator("#long-query").dispatchEvent("input");
  await page.locator("#force-timeout").uncheck();
  checks.push("runtime switch and simulation sliders");
  await page.setViewportSize({ width: 1280, height: 800 });
  await page.waitForFunction(
    () =>
      document.querySelector("#timeline svg").dataset.layout ===
      "compact-desktop",
  );
  await queueGeometry("1280 default");
  assert(
    (await page.locator("#timeline").textContent()).includes(
      "Long SELECT (AS)",
    ),
  );
  assert(
    (await page.locator("#timeline").textContent()).includes("Migration (AX)"),
  );
  await screenshot("1280-queue");
  await page.locator("#force-timeout").check();
  await queueGeometry("1280 2s timeout");
  assert.equal(
    await page.locator(".release-label").getAttribute("text-anchor"),
    "start",
  );
  await screenshot("1280-timeout");
  await page.locator("#force-timeout").uncheck();
  await noOverflow();
  const bounds = await page.evaluate(() => ({
    matrix: document.getElementById("matrix").getBoundingClientRect().bottom,
    panel: document.querySelector(".analysis-panel").getBoundingClientRect()
      .bottom,
    viewport: innerHeight,
  }));
  assert(
    bounds.matrix <= bounds.panel && bounds.panel <= bounds.viewport,
    JSON.stringify(bounds),
  );
  checks.push("desktop matrix stays inside panel and viewport");
  await page.locator('[data-tab="execution"]').click();
  await screenshot("1280-rewrite");
  await page.locator("#apply-rewrite").click();
  assert.equal(await page.locator("#status").textContent(), "SAFE");
  checks.push("apply rewrite reruns real engine");
  await page.locator('[data-tab="diagnostics"]').click();
  const timeoutCells = await page.locator(".catalog-timeout").allTextContents();
  assert(timeoutCells.includes("2000 ms"));
  assert(timeoutCells.every((v) => v === "—" || /^\d+ ms$/.test(v)));
  await example("newtable");
  assert.equal(await page.locator("#status").textContent(), "SAFE");
  await page.locator('[data-tab="diagnostics"]').click();
  assert.equal(await page.locator("#finding-total").textContent(), "0 条发现");
  assert.equal(
    await page.locator("#critical-count").getAttribute("class"),
    "mono",
  );
  assert.equal(
    await page.locator("#warning-count").getAttribute("class"),
    "mono",
  );
  assert.deepEqual(await page.locator(".catalog-table th").allTextContents(), [
    "行号",
    "语句",
    "事务",
    "锁超时",
    "累计持锁 / 豁免",
  ]);
  assert.equal(
    await page.locator(".catalog-timeout").first().textContent(),
    "—",
  );
  assert.equal(
    await page.locator(".catalog-tx").first().textContent(),
    "#1 · IN",
  );
  assert.equal(
    await page.locator(".catalog-tx").last().textContent(),
    "#1 · OUT",
  );
  assert.equal(
    await page.locator(".catalog-tx br, .catalog-timeout br").count(),
    0,
  );
  await screenshot("1280-catalog");
  assert((await page.locator(".exempt").count()) > 0);
  await page.locator('[data-snapshot="2"]').click();
  assert(await page.locator("#catalog-detail").isVisible());
  checks.push(
    "catalog localization, single-line values, safe KPI colors and source selection",
  );
  await example("cascade");
  await page.locator('[data-tab="diagnostics"]').click();
  assert(
    (await page.locator(".finding .rule-id").allTextContents()).includes(
      "PG001",
    ),
  );
  assert.equal(await page.locator("#finding-total").textContent(), "2 条发现");
  assert(
    (await page.locator("#critical-count").getAttribute("class")).includes(
      "critical",
    ),
  );
  assert(
    (await page.locator("#warning-count").getAttribute("class")).includes(
      "warning",
    ),
  );
  assert.equal(await page.locator("#catalog-detail").isVisible(), false);
  await screenshot("1280-findings");
  await page.locator(".finding").first().click();
  assert((await page.locator(".active-line").count()) > 0);
  await example("heavy");
  await page.locator('[data-tab="execution"]').click();
  assert(await page.locator("#apply-rewrite").isDisabled());
  assert((await page.locator(".manual-note").count()) > 0);
  const beforeDisabledClick = await page.locator("#sql").inputValue();
  await page.locator("#apply-rewrite").evaluate((button) => button.click());
  assert.equal(await page.locator("#sql").inputValue(), beforeDisabledClick);
  await page.locator("#apply-rewrite").scrollIntoViewIfNeeded();
  await screenshot("1280-heavy-rewrite");
  checks.push("incomplete rewrite never applies as SAFE");
  await example("cascade");
  await page.locator('[data-tab="evidence"]').click();
  await page.locator("#run-parity").click();
  await page.waitForFunction(() => window.pgLockcheck.parity?.equal === true);
  const parity = await page.evaluate(() => window.pgLockcheck.parity);
  assert.equal(parity.results[0].hash, parity.results[1].hash);
  await screenshot("1280-evidence");
  await page.locator("#language").click();
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  assert(
    (await page.locator("#parity-output").textContent()).includes(
      "SHA-256 MATCH",
    ),
  );
  assert(
    !(await page.locator("#parity-output").textContent()).includes("哈希一致"),
  );
  assert.equal(
    await page.locator("#finding-total").textContent(),
    "2 findings",
  );
  assert(
    (await page.locator("#source-meta").textContent()).includes("5 lines"),
  );
  assert.deepEqual(await page.locator(".catalog-table th").allTextContents(), [
    "Line",
    "Statement",
    "Transaction",
    "Lock timeout",
    "Held locks / exemption",
  ]);
  await page.locator("#language").click();
  assert(
    (await page.locator("#parity-output").textContent()).includes("哈希一致"),
  );
  await page.locator("#language").click();
  await page.evaluate(() => {
    document.getElementById("sql").value = "SELECT 1;";
    window.pgLockcheck.analyze();
  });
  assert(
    (await page.locator("#source-meta").textContent()).includes("1 line ·"),
  );
  await example("cascade");
  await page.locator('[data-tab="queue"]').click();
  await noOverflow();
  await screenshot("1280-english");
  await page.locator("#language").click();
  assert.equal(await page.locator("#parity-output").textContent(), "");
  await page.evaluate(() => {
    const original = performance.now;
    try {
      performance.now = () => 100;
      window.pgLockcheck.analyze(); // Real core, deliberately coarse browser clock.
    } finally {
      performance.now = original;
    }
  });
  assert.equal(await page.locator("#latency").textContent(), "< 0.05");
  await page.evaluate(() => window.pgLockcheck.analyze());
  assert.notEqual(await page.locator("#latency").textContent(), "0.00");
  checks.push(
    "latency resolution floor, line plurals and existing parity localization",
  );
  for (const p of [
    "index",
    "standalone",
    "foreign",
    "defaults",
    "cascade",
    "concurrent",
    "validate",
    "newtable",
    "heavy",
  ]) {
    await example(p);
    await page.locator('[data-tab="execution"]').click();
    const plan = await page.evaluate(() => window.pgLockcheck.ui.plan);
    assert.equal(plan.critical_after, 0, p);
    assert.equal(
      plan.complete,
      ["cascade", "newtable", "index", "standalone"].includes(p),
      p,
    );
    if (p === "validate") {
      assert(plan.sql.includes("CHECK (total >= 0) NOT VALID"));
      assert(!plan.sql.includes("> ="));
      assert.equal((plan.sql.match(/VALIDATE CONSTRAINT/g) ?? []).length, 1);
      await screenshot("1280-validate-rewrite");
    }
  }
  checks.push("all nine presets reanalyzed with honest completeness gates");
  await example("cascade");
  await page.locator('[data-tab="queue"]').click();
  for (const [width, height] of [
    [768, 1024],
    [390, 844],
    [320, 568],
  ]) {
    await page.setViewportSize({ width, height });
    await page.locator('[data-tab="queue"]').click();
    await page.waitForFunction(
      () => document.querySelector("#timeline svg").dataset.layout === "mobile",
    );
    await noOverflow();
    await matrixFits();
    await queueGeometry(`${width} default`);
    if (width === 768) {
      await tabletLayout("768 Chinese queue");
      await page.evaluate(() => {
        const panel = document.querySelector(".analysis-panel");
        const previous = panel.style.display;
        panel.style.display = "none";
        window.dispatchEvent(new Event("resize"));
        panel.style.display = previous;
        window.dispatchEvent(new Event("resize"));
      });
      await queueGeometry("768 after zero-width layout recovery");
      for (const engine of ["js", "wasm-gc"]) {
        await page.locator("#engine").selectOption(engine);
        await page.waitForFunction(
          (expected) => window.pgLockcheck.last.engine === expected,
          engine,
        );
        assert.equal(
          await page.locator("#status").textContent(),
          "OUTAGE RISK",
        );
      }
    }
    await screenshot(width === 768 ? "768-tablet" : `${width}-mobile`);
    await page.locator("#force-timeout").check();
    await queueGeometry(`${width} 2s timeout`);
    if (width === 768) await tabletLayout("768 Chinese 2s timeout");
    else await screenshot(`${width}-timeout`);
    await page.locator("#force-timeout").uncheck();
    for (const tab of ["diagnostics", "execution", "evidence"]) {
      await page.locator(`[data-tab="${tab}"]`).click();
      await noOverflow();
      if (width === 768) await tabletLayout(`768 Chinese ${tab}`);
    }
    await page.locator("#language").click();
    for (const tab of ["queue", "diagnostics", "execution", "evidence"]) {
      await page.locator(`[data-tab="${tab}"]`).click();
      await noOverflow();
      if (tab === "queue") await queueGeometry(`${width} English`);
      if (width === 768) await tabletLayout(`768 English ${tab}`);
    }
    await page.locator("#language").click();
    checks.push(
      `${width} mobile all views in both languages: no horizontal overflow`,
    );
  }
  const touch = await browser.newContext({
    viewport: { width: 390, height: 844 },
    deviceScaleFactor: 1,
    hasTouch: true,
    isMobile: true,
    locale: "zh-CN",
    offline: true,
    reducedMotion: "reduce",
  });
  await touch.route("**/*", (route) => {
    if (/^https?:/.test(route.request().url())) {
      external.push(route.request().url());
      return route.abort();
    }
    return route.continue();
  });
  page = await touch.newPage();
  page.setDefaultTimeout(5500);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") consoleErrors.push(m.text());
  });
  await page.goto(url);
  await ready();
  await executionFlow(390);
  await page.setViewportSize({ width: 320, height: 568 });
  await page.goto(url + "?narrow");
  await ready();
  await noOverflow();
  await screenshot("320-execution");
  assert(
    await page
      .locator("#apply-rewrite")
      .evaluate((el) => el.getBoundingClientRect().bottom <= innerHeight),
  );
  await page.locator("#lead-location").tap();
  await page.locator("#preview-sheet .back").tap();
  assert(
    await page
      .locator("#runner")
      .evaluate((el) => el.getBoundingClientRect().top >= 0),
  );
  await page.locator("#language").tap();
  await noOverflow();
  checks.push("320 touch navigation and English execution");
  const raw =
    "SET lock_timeout='1s';\r\nCREATE INDEX\r\n CONCURRENTLY idx ON t(a);";
  await page.locator("#file").setInputFiles({
    name: "crlf.sql",
    mimeType: "text/plain",
    buffer: Buffer.from(raw),
  });
  await page.waitForFunction(() => window.pgLockcheck.ui.file === "crlf.sql");
  await page.locator("#runner").selectOption("batch");
  assert.equal(
    await page.evaluate(() => window.pgLockcheck.ui.plan.source_sql),
    raw,
  );
  await page.locator("#lead-location").tap();
  assert.equal(
    await page
      .locator("#sql")
      .evaluate((el) => el.value.slice(el.selectionStart, el.selectionEnd)),
    "CONCURRENTLY",
  );
  checks.push("CRLF preserved and textarea offsets mapped");
  await page.locator("#sql").evaluate((el) => {
    el.value = "x".repeat(500001);
    el.dispatchEvent(new Event("input", { bubbles: true }));
  });
  await page.waitForFunction(
    () => !document.querySelector("#boot-error").hidden,
  );
  assert(await page.locator("#apply-rewrite").isDisabled());
  assert.equal(await page.locator(".send").count(), 0);
  assert.equal(await page.locator("#preview-code").innerText(), "");
  await page.locator("#sql").fill("ALTER TABLE t ADD a int;");
  await page.waitForFunction(
    () => window.pgLockcheck.ui.plan?.can_apply === true,
  );
  assert(!(await page.locator("#boot-error").isVisible()));
  checks.push("oversized input invalidates the result and recovers");
  await page
    .locator("#sql")
    .fill(
      "-- <img src=x onerror=throw>\n" +
        "-- long line\n".repeat(32) +
        "SET lock_timeout='1s';\nCREATE INDEX CONCURRENTLY idx ON t(x);",
    );
  await page.waitForFunction(
    () => window.pgLockcheck.ui.plan?.decision.span?.start_line === 35,
  );
  await page.locator("#lead-location").tap();
  assert.equal(await page.locator("#mirror img,#preview-code img").count(), 0);
  assert(
    await page.locator("#mirror .active-line").evaluate((el) => {
      const b = el.getBoundingClientRect(),
        p = el.parentNode.getBoundingClientRect();
      return b.top >= p.top && b.bottom <= p.bottom + 1;
    }),
  );
  checks.push("long migration scroll and escaped comment");
  assert.deepEqual(errors, []);
  assert.deepEqual(consoleErrors, []);
  assert.deepEqual(external, []);
  const result = {
    passed: true,
    browser: browser.version(),
    offline: true,
    external_requests: external.length,
    console_errors: consoleErrors.length,
    pageerrors: errors.length,
    checks,
    parity,
    geometry: geometryChecks,
    screenshots,
    tablet: {
      viewport: { width: 768, height: 1024 },
      offline: true,
      external_requests: external.length,
      console_errors: consoleErrors.length,
      pageerrors: errors.length,
      checks: tabletChecks,
    },
    workbench_sha256: sha256("dist/pg-lockcheck-workbench-offline.html"),
  };
  fs.writeFileSync(
    "verification/BROWSER.json",
    JSON.stringify(result, null, 2) + "\n",
  );
  console.log(JSON.stringify(result, null, 2));
} catch (error) {
  await page.evaluate(() =>
    document.fonts.ready.then(
      () =>
        new Promise((resolve) =>
          requestAnimationFrame(() =>
            requestAnimationFrame(() => resolve(true)),
          ),
        ),
    ),
  );
  await page.screenshot({
    path: "verification/screenshots/browser-failure.png",
    fullPage: true,
  });
  fs.writeFileSync(
    "verification/BROWSER-FAILURE.json",
    JSON.stringify(
      {
        error: redactPaths(error.stack),
        errors: errors.map((e) => redactPaths(e)),
        consoleErrors,
        external,
      },
      null,
      2,
    ),
  );
  throw error;
} finally {
  await browser.close();
}
