# 🤖 Agent Guide — EditorialDiagramKit

This document helps AI coding agents (Claude Code, Codex, Cursor, etc.) use EditorialDiagramKit effectively. It is written for machines, not humans.

## What This Is

A library of **20 editorial-grade diagram templates**. Each template is a single self-contained HTML file with inline CSS and SVG. There are no dependencies, no build step, and no runtime.

## How to Use a Template

1. **Pick a template** from the manifest in `cli/edk.mjs` (the `MANIFEST` array) or list them with `node cli/edk.mjs list`.
2. **Read the template** — open the file under `templates/`.
3. **Edit the content** — replace the text inside `<h1>`, `<h3>`, `<p>`, and table cells. Keep the structure and classes intact.
4. **Adjust the accent color** — change the `--accent` variable in the `<style>` `:root` block.
5. **Preserve the design system** — do not add shadows, gradients, external fonts, or new dependencies.

## Design System Contract

When editing or creating templates, you MUST follow these rules:

- Single self-contained HTML file; inline CSS and SVG only.
- Editorial aesthetic: serif display headings (`Georgia, "Times New Roman", serif`), sans-serif body, restrained palette, thin rules, generous whitespace.
- Colors defined as CSS variables in `:root`: `--ink`, `--paper`, `--accent`, `--rule`, `--muted`.
- No Mermaid, no chart libraries, no image generators, no external resources.
- Footer format: `EditorialDiagramKit · Template NN` plus a short label.
- Responsive layout with a mobile breakpoint where appropriate.
- Semantic HTML; add `aria-label` to SVG diagrams.

## Common Tasks

### Generate a diagram for a user

```text
Use the timeline template from EditorialDiagramKit. Replace the content with
the user's milestones. Keep the editorial style and the existing structure.
```

### Copy a template into the user's project

```bash
node cli/edk.mjs copy timeline ./docs
```

### Verify your work

```bash
node test/run-tests.mjs
```

The test suite verifies every template is complete and self-contained. Run it after any change.

## File Map

| Path | Purpose |
| --- | --- |
| `templates/*.html` | The 20 diagram templates |
| `index.html` | Interactive gallery (preview + copy) |
| `cli/edk.mjs` | Zero-dependency CLI (list/copy/info/serve) |
| `test/run-tests.mjs` | Self-contained test suite |
| `README*.md` | Human documentation (EN / zh-CN / zh-TW) |
