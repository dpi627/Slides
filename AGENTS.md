# Repository Guidelines

## Project Structure & Module Organization

Read `doc/conventions.md` before contributing. Each topic has an independent lowercase kebab-case slug, such as `git-basics`:

- `doc/<slug>/`: research, plans, acceptance scripts, and optional `sources/`.
- `pub/<slug>/index.html`: standalone interactive deck; optional images belong in `assets/` alongside it.
- `doc/_template/`: research, plan, and player templates; `doc/_theme/`: shared theme tokens.
- `tools/`: validation, theme application, metadata generation, and portal generation.
- `.github/workflows/`: topic-specific CI checks.

For new decks, complete research and confirm the plan direction before production. Keep topics independent; update `plan.md` version history and the README topic index when revising decks.

## Build, Test, and Development Commands

Use Node.js 22, matching CI. There is no package manifest or application build. Open `pub/index.html` directly in a browser for local viewing.

Browser checks require Playwright and its Chromium browser installed separately. In PowerShell, point to the directory containing `node_modules/playwright`:

```powershell
$env:PLAYWRIGHT_DIR = 'C:/path/to/playwright-project'
```

Run commands from the repository root:

- `node tools/check-deck.mjs pub/<slug>/index.html`: validate playback/layout and generate screenshots.
- `node doc/mattpocock-skills/acceptance.mjs`: run that topic's static checks.
- `node tools/build-portal.mjs`: regenerate portal entries and changed covers.
- `node tools/build-portal.mjs --check`: verify portal freshness.
- `node tools/apply-theme.mjs doc/_theme/default.css --dry`: preview theme changes; omit `--dry` to apply.

## Coding Style & Naming Conventions

Follow surrounding formatting; use two-space indentation for new JavaScript and HTML blocks. Scripts use ES modules (`.mjs`); no formatter or linter is configured. Write slide content in zh-TW, preserving technical identifiers. Start decks with `<!DOCTYPE html>` and omit explicit `html`, `head`, and `body` wrappers. Preserve template engine boundaries and use THEME tokens for content styling.

## Testing Guidelines

Checks use Node assertions and Playwright. Keep topic tests under `doc/<slug>/`, using existing names such as `acceptance.mjs` and `check-explorer.mjs`. Run applicable topic checks and full deck validation, repeat with `--reduced`, and use `--block-cdn` for CDN-dependent decks. Inspect `contact.png` and manually verify navigation/replay. No numeric coverage threshold is configured.

## Commit & Pull Request Guidelines

Recent commits use `feat(scope):`, `fix(scope):`, `docs(scope):`, `test(scope):`, and `ci(scope):`. Deck releases should identify the topic/version; portal-only commits use `portal:`. PRs should describe changes, link relevant issues, list validation commands/results, and include screenshots for visual changes. Regenerate the portal with deck changes; never hand-edit its `DECKS:BEGIN`/`DECKS:END` region.

## Agent Instructions

When `.codegraph/` exists, use `codegraph_explore` or `codegraph explore` before searching or reading code. Without it, skip CodeGraph; do not initialize indexing automatically.
