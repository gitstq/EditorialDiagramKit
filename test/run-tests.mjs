#!/usr/bin/env node
/**
 * EditorialDiagramKit test suite
 * ------------------------------
 * Zero-dependency smoke tests that verify every template is a valid,
 * self-contained HTML file and that the CLI behaves correctly.
 *
 * Run with:  npm test   or   node test/run-tests.mjs
 */
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const TEMPLATES_DIR = join(ROOT, "templates");

let passed = 0;
let failed = 0;

function ok(cond, label) {
  if (cond) { passed++; console.log(`  ✓ ${label}`); }
  else { failed++; console.error(`  ✗ ${label}`); }
}

console.log("\nEditorialDiagramKit tests\n");

// 1. Every template is a complete, self-contained HTML document
console.log("Template integrity");
const files = readdirSync(TEMPLATES_DIR).filter(f => f.endsWith(".html"));
ok(files.length >= 15, `at least 15 templates present (found ${files.length})`);

for (const f of files) {
  const src = readFileSync(join(TEMPLATES_DIR, f), "utf8");
  const checks = {
    doctype: src.startsWith("<!DOCTYPE html>"),
    hasTitle: /<title>/.test(src),
    hasCloseHtml: /<\/html>/.test(src),
    noExternalCss: !/<link[^>]+stylesheet/i.test(src),
    noExternalJs: !/<script[^>]+src=/i.test(src),
    noExternalImg: !/<img[^>]+src=["']https?:/i.test(src),
    noMermaid: !/mermaid\.(initialize|render)|class=["']mermaid|from ["']mermaid/i.test(src),
  };
  const allPass = Object.values(checks).every(Boolean);
  const detail = Object.entries(checks).filter(([,v]) => !v).map(([k]) => k).join(",");
  ok(allPass, `${f} is self-contained${allPass ? "" : ` (failed: ${detail})`}`);
}

// 2. CLI commands work
console.log("\nCLI behavior");
const cli = join(ROOT, "cli", "edk.mjs");

const listRes = spawnSync("node", [cli, "list"], { encoding: "utf8" });
ok(listRes.status === 0 && listRes.stdout.includes("templates"), "edk list works");

const copyRes = spawnSync("node", [cli, "copy", "timeline", join(ROOT, ".tmp-test")], { encoding: "utf8" });
ok(copyRes.status === 0 && existsSync(join(ROOT, ".tmp-test", "timeline.html")), "edk copy works");
if (existsSync(join(ROOT, ".tmp-test"))) {
  spawnSync("rm", ["-rf", join(ROOT, ".tmp-test")]);
}

const badRes = spawnSync("node", [cli, "copy", "does-not-exist"], { encoding: "utf8" });
ok(badRes.status !== 0, "edk copy rejects unknown template");

// 3. Gallery references only existing templates
console.log("\nGallery integrity");
const gallery = readFileSync(join(ROOT, "index.html"), "utf8");
const refs = [...gallery.matchAll(/templates\/([\w.-]+\.html)/g)].map(m => m[1]);
const missing = refs.filter(r => !existsSync(join(TEMPLATES_DIR, r)));
ok(missing.length === 0, `gallery references exist (${new Set(refs).size} unique)`);

// 4. Gantt is accessible and available through both entry points
const gantt = readFileSync(join(TEMPLATES_DIR, "gantt.html"), "utf8");
const ganttInfo = spawnSync("node", [cli, "info", "gantt"], { encoding: "utf8" });
ok(ganttInfo.status === 0 && ganttInfo.stdout.includes("Gantt Chart") && /Category:\s+Time/.test(ganttInfo.stdout) && /file:"gantt\.html"/i.test(gallery) && /<svg[^>]+aria-label=/.test(gantt) && /EditorialDiagramKit · Template 21/.test(gantt), "Gantt Chart is integrated and labelled");

console.log(`\nResult: ${passed} passed, ${failed} failed\n`);
process.exit(failed > 0 ? 1 : 0);
