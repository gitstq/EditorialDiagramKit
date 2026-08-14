# 🤝 Contributing to EditorialDiagramKit

Thank you for your interest in contributing! This guide explains how to contribute effectively, whether you're fixing a bug, adding a template, improving docs, or extending the test suite.

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [How to Contribute](#how-to-contribute)
- [Adding a New Template](#adding-a-new-template)
- [Design System Rules](#design-system-rules)
- [Commit Convention](#commit-convention)
- [Pull Request Process](#pull-request-process)
- [Issue Reporting](#issue-reporting)

## Code of Conduct

Be kind, be respectful, and assume good faith. This project welcomes contributors of all experience levels and backgrounds.

## How to Contribute

1. **Fork** the repository and create your branch from `main`.
2. **Make your changes** following the guidelines below.
3. **Test locally** — run `npm test` and ensure all checks pass.
4. **Open a pull request** with a clear description of your changes.

## Adding a New Template

1. Create a new file in `templates/` named `your-template.html`.
2. Follow the existing design system (see below).
3. Add your template to the manifest in `cli/edk.mjs` (the `MANIFEST` array).
4. Add a card to the gallery in `index.html` (the `TEMPLATES` array).
5. Add a self-contained check in `test/run-tests.mjs` if you add new test logic.
6. Run `npm test` to verify everything passes.

## Design System Rules

Every template **must**:

- Be a single, self-contained HTML file (inline CSS + SVG, no external resources).
- Use the editorial aesthetic: serif display headings, restrained palette, no shadows.
- Define colors via CSS variables in `:root` (e.g., `--accent`, `--ink`, `--paper`).
- Be responsive and readable on mobile and desktop.
- Include a footer with `EditorialDiagramKit · Template NN` and a descriptive label.
- Use semantic HTML and include an `aria-label` on SVG diagrams where applicable.

**Do not:**

- Add external fonts, CDN links, or JavaScript libraries.
- Use Mermaid, chart libraries, or image generators.
- Add decorative shadows, gradients, or clutter.

## Commit Convention

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```
feat: add gantt chart template
fix: correct alignment in timeline template
docs: update README with new examples
refactor: simplify CLI argument parsing
test: add coverage for new templates
```

## Pull Request Process

1. Update the README (all three languages) if your change affects usage.
2. Ensure your branch is up to date with `main`.
3. Describe what you changed and why, and include a screenshot if visual.
4. A maintainer will review and merge once checks pass.

## Issue Reporting

When opening an issue, please include:

- **Bug reports:** steps to reproduce, expected vs. actual behavior, browser/OS.
- **Feature requests:** the problem you're solving and a suggested approach.
- **Template submissions:** a description of the template and its use case.

---

**Happy contributing! 🎉**
