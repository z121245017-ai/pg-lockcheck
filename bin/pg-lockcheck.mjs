#!/usr/bin/env node
import fs from "node:fs/promises";
import * as js from "../dist/core/pg-lockcheck.mjs";
const help =
  "pg-lockcheck check file.sql --pg 17 --runner unknown|statement|batch|transaction|migrate|migrate-multi --format text|json|sarif --rewrite --engine js|wasm-gc\nExit: 0 no blocking/unknown result, 1 critical or review required, 2 usage/IO failure.\nStatement: same connection, autocommit. Batch: one simple query. Transaction: runner wraps statements.\nmigrate / migrate-multi: golang-migrate v4.19.0 default / x-multi-statement=true. Unknown is the default. Conditional results exit 1.\nNo database connection or execution. --rewrite emits a plan, never executes SQL.";
try {
  const args = process.argv.slice(2);
  if (args.includes("--help") || args.length === 0) {
    console.log(help);
    process.exit(args.length ? 0 : 2);
  }
  if (args[0] !== "check" || !args[1] || args[1].startsWith("--"))
    throw Error(help);
  const opts = {
    pg: 17,
    runner: "unknown",
    format: "text",
    engine: "js",
    rewrite: false,
  };
  for (let i = 2; i < args.length; i++) {
    const flag = args[i];
    if (flag === "--rewrite") {
      opts.rewrite = true;
      continue;
    }
    if (
      !["--pg", "--format", "--engine", "--runner"].includes(flag) ||
      !args[i + 1]
    )
      throw Error("Unknown or missing option: " + flag);
    opts[flag.slice(2)] = args[++i];
  }
  opts.pg = Number(opts.pg);
  if (!Number.isInteger(opts.pg) || opts.pg < 11 || opts.pg > 18)
    throw Error("--pg must be 11–18");
  if (
    ![
      "unknown",
      "statement",
      "batch",
      "transaction",
      "migrate",
      "migrate-multi",
    ].includes(opts.runner)
  )
    throw Error("Invalid --runner");
  if (!["text", "json", "sarif"].includes(opts.format))
    throw Error("Invalid --format");
  if (!["js", "wasm-gc"].includes(opts.engine)) throw Error("Invalid --engine");
  if (opts.rewrite && opts.format === "sarif")
    throw Error(
      "--rewrite supports text/json; SARIF describes source findings",
    );
  const sql = await fs.readFile(args[1], "utf8");
  if (sql.length > 500000)
    throw Error("Input exceeds 500,000 UTF-16 code units");
  let core = js;
  if (opts.engine === "wasm-gc") {
    const bytes = await fs.readFile(
      new URL("../dist/core/pg-lockcheck.wasm", import.meta.url),
    );
    core = (
      await WebAssembly.instantiate(
        bytes,
        {},
        { builtins: ["js-string"], importedStringConstants: "_" },
      )
    ).instance.exports;
  }
  const result = JSON.parse(
    opts.rewrite
      ? core.execution_check_json(sql, opts.pg, 15, opts.runner)
      : core.analyze_runner_json(sql, opts.pg, 15, opts.runner),
  );
  const analysis = opts.rewrite ? result.analysis : result;
  if (opts.format === "json") console.log(JSON.stringify(result, null, 2));
  else if (opts.format === "sarif")
    console.log(
      JSON.stringify(
        {
          version: "2.1.0",
          $schema: "https://json.schemastore.org/sarif-2.1.0.json",
          runs: [
            {
              tool: {
                driver: {
                  name: "pg-lockcheck",
                  version: "0.2.0",
                  informationUri:
                    "https://github.com/moonbitlang/Hackathon2026",
                },
              },
              results: [
                ...analysis.diagnostics.map((d) => ({
                  ruleId: d.rule_id,
                  level:
                    d.severity === "Critical"
                      ? "error"
                      : d.severity === "Warning"
                        ? "warning"
                        : "note",
                  message: {
                    text:
                      analysis.execution.issues.find(
                        (i) =>
                          i.code === d.rule_id &&
                          i.span.start_offset === d.span.start_offset,
                      )?.en ?? d.message_en + " " + d.fix_hint,
                  },
                  locations: [
                    {
                      physicalLocation: {
                        artifactLocation: { uri: args[1] },
                        region: {
                          startLine: d.span.start_line,
                          startColumn: d.span.start_col,
                          endLine: d.span.end_line,
                          endColumn: d.span.end_col,
                        },
                      },
                    },
                  ],
                })),
                ...analysis.execution.issues
                  .filter(
                    (i) =>
                      !analysis.diagnostics.some(
                        (d) =>
                          d.rule_id === i.code &&
                          d.span.start_offset === i.span.start_offset,
                      ),
                  )
                  .map((i) => ({
                    ruleId: i.code,
                    level: "error",
                    message: { text: i.en + " " + i.next_en },
                    locations: [
                      {
                        physicalLocation: {
                          artifactLocation: { uri: args[1] },
                          region: {
                            startLine: i.span.start_line,
                            startColumn: i.span.start_col,
                          },
                        },
                      },
                    ],
                  })),
                ...analysis.parse_diagnostics.map((d) => ({
                  ruleId: "COVERAGE",
                  level: "error",
                  message: { text: d.message },
                })),
              ],
              invocations: [{ executionSuccessful: analysis.complete }],
            },
          ],
        },
        null,
        2,
      ),
    );
  else if (opts.rewrite) {
    console.error(
      result.status,
      "|",
      opts.runner,
      "| apply:",
      result.can_apply,
    );
    console.error(
      result.decision.title_en + ".",
      result.decision.en,
      result.decision.next_en,
    );
    for (const [label, a] of [
      ["source", result.original],
      ["preview", result.analysis],
    ]) {
      console.error(
        label,
        a.status,
        "|",
        a.execution.compatibility,
        "| sends:",
        a.execution.units.length || "?",
        "| critical:",
        a.critical_count,
      );
      for (const unit of a.execution.units)
        console.error(
          "  send",
          unit.commands.map((c) => c.tag + " [" + c.tx + "]").join(" | ") ||
            "raw fragment",
        );
      for (const i of a.execution.issues)
        console.error(
          label + " L" + i.span.start_line,
          i.code,
          i.en,
          i.next_en,
        );
      for (const d of a.diagnostics)
        if (d.rule_id !== "PG005")
          console.error(
            label + " L" + d.span.start_line,
            d.rule_id,
            d.message_en,
            d.fix_hint,
          );
    }
    if (result.complete) console.log(result.sql);
    else
      console.error("PREVIEW ONLY (not approved for execution)\n" + result.sql);
    if (result.atomicity_changed)
      console.error("REVIEW: transaction boundaries changed.");
    for (const step of result.manual_steps) console.error("REVIEW: " + step);
    for (const deferred of result.deferred_sql)
      console.error(
        "\nDEFERRED SQL (not part of executable plan):\n" + deferred,
      );
  } else {
    console.log(
      `${analysis.status} | PG ${opts.pg} | ${analysis.critical_count} critical, ${analysis.warning_count} warning | ${opts.engine}`,
    );
    console.log(
      "Runner",
      opts.runner,
      "|",
      analysis.execution.compatibility,
      "| sends:",
      analysis.execution.units.length || "?",
    );
    for (const i of analysis.execution.issues)
      console.log(
        args[1] + ":" + i.span.start_line + ":" + i.span.start_col,
        i.code,
        i.en,
        i.next_en,
      );
    for (const d of analysis.diagnostics)
      console.log(
        `${args[1]}:${d.span.start_line}:${d.span.start_col} ${d.rule_id} ${d.severity} ${d.lock_mode}\n  ${d.message_en}\n  ${d.fix_hint}`,
      );
    for (const d of analysis.parse_diagnostics)
      console.log(`REVIEW ${d.span.start_line}: ${d.message}`);
    if (analysis.unknown_count)
      console.log(`REVIEW: ${analysis.unknown_count} unsupported statement(s)`);
  }
  process.exitCode =
    analysis.critical_count ||
    !analysis.complete ||
    analysis.execution.review_required ||
    !analysis.statement_count ||
    (opts.rewrite && !result.complete)
      ? 1
      : 0;
} catch (error) {
  console.error(error.message);
  process.exitCode = 2;
}
