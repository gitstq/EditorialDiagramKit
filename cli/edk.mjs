#!/usr/bin/env node
/**
 * EditorialDiagramKit CLI
 * -----------------------
 * A zero-dependency command-line companion for the EditorialDiagramKit
 * template library. List, copy, and preview templates from your terminal.
 *
 * Usage:
 *   edk list                 List all available templates
 *   edk copy <name> [dir]    Copy a template into a directory
 *   edk serve [port]         Start a local preview server for the gallery
 *   edk info <name>          Show details about a template
 *   edk --help               Show this help
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "node:http";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = join(__dirname, "..");
const TEMPLATES_DIR = join(ROOT, "templates");

const CATEGORIES = {
  compare: "Compare",
  time: "Time",
  flow: "Flow",
  structure: "Structure",
  data: "Data",
};

const MANIFEST = [
  { file: "comparison-matrix.html", name: "Comparison Matrix", cat: "compare" },
  { file: "feature-table.html", name: "Feature Table", cat: "compare" },
  { file: "swot.html", name: "SWOT Analysis", cat: "compare" },
  { file: "timeline.html", name: "Timeline", cat: "time" },
  { file: "roadmap.html", name: "Roadmap", cat: "time" },
  { file: "gantt.html", name: "Gantt Chart", cat: "time" },
  { file: "journey.html", name: "User Journey", cat: "time" },
  { file: "process-flow.html", name: "Process Flow", cat: "flow" },
  { file: "steps.html", name: "Steps", cat: "flow" },
  { file: "pipeline.html", name: "Pipeline", cat: "flow" },
  { file: "decision-tree.html", name: "Decision Tree", cat: "flow" },
  { file: "org-chart.html", name: "Org Chart", cat: "structure" },
  { file: "mindmap.html", name: "Mind Map", cat: "structure" },
  { file: "architecture.html", name: "Architecture", cat: "structure" },
  { file: "kanban.html", name: "Kanban Board", cat: "structure" },
  { file: "pyramid.html", name: "Pyramid", cat: "structure" },
  { file: "venn.html", name: "Venn Diagram", cat: "structure" },
  { file: "radial.html", name: "Radial Diagram", cat: "structure" },
  { file: "bubble-chart.html", name: "Bubble Chart", cat: "data" },
  { file: "metrics.html", name: "Metrics Dashboard", cat: "data" },
  { file: "before-after.html", name: "Before / After", cat: "data" },
];

const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".json": "application/json; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
};

function findTemplate(query) {
  const q = query.toLowerCase();
  return MANIFEST.find(t => t.file === query || t.name.toLowerCase() === q)
    || MANIFEST.find(t => t.file.includes(q) || t.name.toLowerCase().includes(q));
}

function cmdList() {
  console.log("EditorialDiagramKit — available templates\n");
  let lastCat = "";
  for (const t of MANIFEST) {
    const cat = CATEGORIES[t.cat] || t.cat;
    if (cat !== lastCat) {
      console.log(`\n  ${cat.toUpperCase()}`);
      lastCat = cat;
    }
    console.log(`    ${t.file.padEnd(26)} ${t.name}`);
  }
  console.log(`\n  ${MANIFEST.length} templates · 0 dependencies\n`);
}

function cmdCopy(query, dest) {
  const t = findTemplate(query);
  if (!t) {
    console.error(`✗ Template not found: "${query}"`);
    console.error(`  Run "edk list" to see all templates.`);
    process.exit(1);
  }
  const targetDir = dest || ".";
  if (!existsSync(targetDir)) mkdirSync(targetDir, { recursive: true });
  const src = readFileSync(join(TEMPLATES_DIR, t.file), "utf8");
  const out = join(targetDir, t.file);
  writeFileSync(out, src);
  console.log(`✓ Copied ${t.file} → ${out}`);
  console.log(`  Open it in any browser to view and edit.`);
}

function cmdInfo(query) {
  const t = findTemplate(query);
  if (!t) {
    console.error(`✗ Template not found: "${query}"`);
    process.exit(1);
  }
  const src = readFileSync(join(TEMPLATES_DIR, t.file), "utf8");
  const lines = src.split("\n").length;
  const bytes = Buffer.byteLength(src, "utf8");
  console.log(`Template:  ${t.name}`);
  console.log(`File:      ${t.file}`);
  console.log(`Category:  ${CATEGORIES[t.cat] || t.cat}`);
  console.log(`Size:      ${(bytes / 1024).toFixed(1)} KB`);
  console.log(`Lines:     ${lines}`);
  console.log(`Deps:      0 (self-contained HTML)`);
}

function cmdServe(port) {
  const p = Number(port) || 4173;
  const server = createServer((req, res) => {
    const url = new URL(req.url, `http://localhost:${p}`);
    let path = decodeURIComponent(url.pathname);
    if (path === "/") path = "/index.html";
    const filePath = join(ROOT, path);
    if (!filePath.startsWith(ROOT)) {
      res.writeHead(403); res.end("Forbidden"); return;
    }
    try {
      const data = readFileSync(filePath);
      const ext = filePath.slice(filePath.lastIndexOf("."));
      res.writeHead(200, { "Content-Type": MIME[ext] || "application/octet-stream" });
      res.end(data);
    } catch {
      res.writeHead(404); res.end("Not found");
    }
  });
  server.listen(p, () => {
    console.log(`✓ EditorialDiagramKit gallery running at http://localhost:${p}`);
    console.log(`  Press Ctrl+C to stop.`);
  });
}

function help() {
  console.log(`EditorialDiagramKit CLI v1.0.0

Usage:
  edk list                 List all available templates
  edk copy <name> [dir]    Copy a template into a directory
  edk serve [port]         Start a local preview server for the gallery
  edk info <name>          Show details about a template
  edk --help               Show this help

Examples:
  edk list
  edk copy timeline
  edk copy swot ./docs
  edk serve 8080
`);
}

const [,, cmd, ...rest] = process.argv;

switch (cmd) {
  case "list": cmdList(); break;
  case "copy": cmdCopy(rest[0], rest[1]); break;
  case "info": cmdInfo(rest[0]); break;
  case "serve": cmdServe(rest[0]); break;
  case "--help": case "-h": case undefined: help(); break;
  default:
    console.error(`✗ Unknown command: "${cmd}"`);
    help();
    process.exit(1);
}
