import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";
import assert from "node:assert/strict";
process.env.PLAYWRIGHT_BROWSERS_PATH = path.resolve(".tools/browsers");
process.env.TMPDIR = path.resolve(".tools/tmp");
fs.mkdirSync(process.env.TMPDIR, { recursive: true });
const { chromium } = await import("playwright");
const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
  offline: true,
  locale: "zh-CN",
  reducedMotion: "reduce",
});
const page = await context.newPage();
const errors = [],
  consoleErrors = [],
  external = [];
const checks = [];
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
  await page.screenshot({
    path: `verification/screenshots/${name}.png`,
    fullPage: true,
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
try {
  await page.goto(url);
  await ready();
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
  await screenshot("1440-light");
  await page.locator("#theme").click();
  await screenshot("1440-dark");
  await page.locator("#theme").click();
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
  await screenshot("1280-queue");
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
  await page.locator('[data-tab="rewrite"]').click();
  await screenshot("1280-rewrite");
  await page.locator("#apply-rewrite").click();
  assert.equal(await page.locator("#status").textContent(), "SAFE");
  checks.push("apply rewrite reruns real engine");
  await page.locator('[data-preset="newtable"]').click();
  assert.equal(await page.locator("#status").textContent(), "SAFE");
  await page.locator('[data-tab="diagnostics"]').click();
  await screenshot("1280-catalog");
  assert((await page.locator(".exempt").count()) > 0);
  await page.locator('[data-snapshot="2"]').click();
  assert(await page.locator("#catalog-detail").isVisible());
  checks.push("catalog and source selection");
  await page.locator('[data-preset="heavy"]').click();
  await page.locator('[data-tab="rewrite"]').click();
  assert(await page.locator("#apply-rewrite").isDisabled());
  assert((await page.locator(".manual-note").count()) > 0);
  checks.push("incomplete rewrite never applies as SAFE");
  await page.locator('[data-preset="cascade"]').click();
  await page.locator('[data-tab="evidence"]').click();
  await page.locator("#run-parity").click();
  await page.waitForFunction(() => window.pgLockcheck.parity?.equal === true);
  const parity = await page.evaluate(() => window.pgLockcheck.parity);
  assert.equal(parity.results[0].hash, parity.results[1].hash);
  await screenshot("1280-evidence");
  await page.locator("#language").click();
  assert.equal(await page.locator("html").getAttribute("lang"), "en");
  await page.locator('[data-tab="queue"]').click();
  await noOverflow();
  await screenshot("1280-english");
  await page.locator("#language").click();
  for (const p of [
    "defaults",
    "cascade",
    "concurrent",
    "validate",
    "newtable",
    "heavy",
  ]) {
    await page.locator(`[data-preset="${p}"]`).click();
    await page.locator('[data-tab="rewrite"]').click();
    const plan = await page.evaluate(() => window.pgLockcheck.ui.plan);
    assert.equal(plan.critical_after, 0, p);
    assert.equal(plan.complete, !["defaults", "heavy"].includes(p), p);
  }
  checks.push("all six presets reanalyzed with honest completeness gates");
  await page.locator('[data-preset="cascade"]').click();
  await page.locator('[data-tab="queue"]').click();
  await page.setViewportSize({ width: 390, height: 844 });
  await noOverflow();
  await screenshot("390-mobile");
  for (const tab of ["diagnostics", "rewrite", "evidence"]) {
    await page.locator(`[data-tab="${tab}"]`).click();
    await noOverflow();
  }
  checks.push("mobile all views no horizontal overflow");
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
  };
  fs.writeFileSync(
    "verification/BROWSER.json",
    JSON.stringify(result, null, 2) + "\n",
  );
  console.log(JSON.stringify(result, null, 2));
} catch (error) {
  await page.screenshot({
    path: "verification/screenshots/browser-failure.png",
    fullPage: true,
  });
  fs.writeFileSync(
    "verification/BROWSER-FAILURE.json",
    JSON.stringify(
      { error: error.stack, errors, consoleErrors, external },
      null,
      2,
    ),
  );
  throw error;
} finally {
  await browser.close();
}
