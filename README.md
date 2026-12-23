<div align="center">

# 📐 EditorialDiagramKit

**Editorial-grade, self-contained HTML+SVG diagram templates for AI coding agents and developers.**

[🌐 English](README.md) · [简体中文](README.zh-CN.md) · [繁體中文](README.zh-TW.md)

*Zero dependencies · Zero external assets · 21 template types · One shared design system*

</div>

---

## 🎉 Introduction

**EditorialDiagramKit** is a curated collection of **21 editorial-grade diagram templates**, each delivered as a single, self-contained HTML file with inline CSS and SVG. It was born from a simple frustration: most diagram tools produce output that looks like *software* — cluttered, generic, and instantly forgettable. We wanted diagrams that read like **print** — clean, deliberate, and beautiful enough to publish.

The project is designed first and foremost for **AI coding agents** (Claude Code, Codex, and friends). Because every template is deterministic, self-contained, and trivially editable, an agent can copy a template and fill it with your content in seconds — producing a diagram that looks hand-crafted rather than machine-generated.

> 💡 **Inspiration:** The rise of agent-generated visuals revealed a gap — agents default to Mermaid or generic chart libraries, which rarely produce editorial-quality results. EditorialDiagramKit fills that gap with a library of ready-made, beautifully designed starting points.

---

## ✨ Core Features

- 🎨 **Editorial design system** — Serif display type, restrained palettes, thin rules, and generous whitespace. One accent color per template. No shadows, no clutter.
- 📦 **Truly zero dependencies** — Every template is a single HTML file with inline CSS and SVG. No CDNs, no frameworks, no build step. Works offline, forever.
- 🤖 **Agent-friendly by design** — Deterministic, self-contained, and easy to edit. Perfect for AI coding agents that need to produce high-quality visuals on demand.
- 🖼️ **Interactive gallery** — A beautiful preview page where you can browse every template, copy its source with one click, or open it full-size.
- 🧰 **Zero-dependency CLI** — `list`, `copy`, `info`, and `serve` commands make templates scriptable and easy to integrate into any workflow.
- 🌍 **Multi-language docs** — Full documentation in English, 简体中文, and 繁體中文.
- ✅ **Tested** — A built-in test suite (27 checks) verifies every template is complete and self-contained.

---

## 🚀 Quick Start

### Environment Requirements

| Requirement | Version |
| --- | --- |
| Node.js (optional, for CLI) | ≥ 18.0.0 |
| Any modern browser | Chrome, Edge, Firefox, Safari |

No dependencies are required to *use* the templates — the CLI is optional.

### Installation

```bash
# Clone the repository
git clone https://github.com/gitstq/EditorialDiagramKit.git
cd EditorialDiagramKit

# (Optional) Install the CLI globally
npm install -g .
```

### One-Click Start

```bash
# Start the interactive gallery
npm start
# → opens http://localhost:4173

# Or serve with the CLI directly
node cli/edk.mjs serve 8080
```

### Use a Template in 3 Steps

```bash
# 1. See what's available
node cli/edk.mjs list

# 2. Copy a template into your project
node cli/edk.mjs copy timeline ./docs

# 3. Open it in any browser, edit the copy, and export
open ./docs/timeline.html
```

---

## 📖 Detailed Usage Guide

### Template Catalog

| Category | Templates |
| --- | --- |
| 🔍 **Compare** | Comparison Matrix, Feature Table, SWOT Analysis |
| ⏱️ **Time** | Timeline, Roadmap, Gantt Chart, User Journey |
| 🔀 **Flow** | Process Flow, Steps, Pipeline, Decision Tree |
| 🏗️ **Structure** | Org Chart, Mind Map, Architecture, Kanban, Pyramid, Venn, Radial |
| 📊 **Data** | Bubble Chart, Metrics Dashboard, Before / After |

### Editing a Template

Every template follows the same pattern:

1. Open the `.html` file in any text editor.
2. Replace the headings, labels, and copy inside the `<h1>`, `<h3>`, and `<p>` tags.
3. Adjust the accent color by changing the `--accent` variable in the `<style>` block.
4. Save and refresh the browser — the design system keeps everything aligned.

```html
<!-- Example: change the accent color -->
<style>
  :root{
    --accent:#b4532a;  /* ← change this to any color */
  }
</style>
```

### Using with AI Coding Agents

EditorialDiagramKit is built for agents. Here's a prompt pattern that works well:

> *"Use the timeline template from EditorialDiagramKit. Replace the content with our Q1–Q4 roadmap milestones. Keep the editorial style."*

Because templates are self-contained, agents can read, edit, and reproduce them without any external context.

### CLI Reference

```bash
edk list                 # List all 21 templates by category
edk copy <name> [dir]    # Copy a template into a directory
edk info <name>          # Show file size, lines, and category
edk serve [port]         # Start the gallery preview server
```

### Export Options

- **PDF:** Print the page (Ctrl/Cmd+P) and choose "Save as PDF".
- **PNG/SVG:** Screenshot the viewport, or copy the SVG markup directly.
- **HTML:** Paste the file into any document or web page.

> 🖼️ *Screenshots and demo animations coming soon — the gallery at `index.html` is the live preview.*

---

## 💡 Design Philosophy & Roadmap

### Why HTML + SVG?

- **Deterministic** — the output is pixel-perfect and reproducible, unlike image generators.
- **Self-contained** — no runtime, no network, no version drift.
- **Editable** — anyone (human or agent) can change the content without learning a DSL.

### Why an Editorial Aesthetic?

Generic chart libraries optimize for *data density*. Editorial design optimizes for *communication*. For reports, docs, and presentations, a restrained, typographic diagram communicates more clearly than a dense, colorful one.

### Roadmap

- [ ] **v1.1** — Dark mode and theme tokens across all templates
- [ ] **v1.2** — Template submission API and community gallery
- [ ] **v1.3** — Localization framework for template content
- [ ] **v2.0** — Plugin API for AI coding agents

### Contribution Directions

- New template types (e.g., Radar, Sankey)
- Accessibility improvements (ARIA labels, high-contrast variants)
- Localization of template content
- Tooling: VS Code snippets, Figma import, etc.

---

## 📦 Packaging & Deployment

EditorialDiagramKit is a **template library + CLI tool** (no compiled binaries required).

| Asset | How to use |
| --- | --- |
| Templates (`templates/*.html`) | Copy into any project; open in any browser |
| Gallery (`index.html`) | Serve statically, or open directly |
| CLI (`cli/edk.mjs`) | `npm install -g .` or run with `node` |
| npm package | `npm install editorial-diagram-kit` (when published) |

**Compatibility:** All templates work in every modern browser (Chrome 60+, Edge, Firefox, Safari 12+) and in any environment with a browser or headless renderer. No server required.

---

## 🤝 Contributing

We welcome contributions of all kinds!

- **🐛 Report bugs** — open an [Issue](https://github.com/gitstq/EditorialDiagramKit/issues) with a clear description.
- **✨ Submit templates** — add a new template to `templates/` following the existing design system, and update the manifest in `cli/edk.mjs`.
- **📖 Improve docs** — fix typos, add examples, or translate.
- **🧪 Add tests** — extend `test/run-tests.mjs` to cover new templates.

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for the full contribution guide.

---

## 📄 License

This project is licensed under the **MIT License** — see the [LICENSE](LICENSE) file for details. You are free to use, modify, and distribute it, including for commercial purposes, with attribution.

---

<div align="center">

**Made with 🖋️ for people who care about how things look.**

⭐ Star this repo if you find it useful — it helps others discover it!

</div>
