# Matt Pocock Skills · DESIGN.md

> Scope: `pub/mattpocock-skills/index.html` only. This deck has its own established **skill-band** identity; do not apply the .NET Skills / GitHub-blue theme. Source of truth: the existing `/* THEME:BEGIN skill-band */` block and `doc/_theme/README.md`.

## Design principles
1. **Preserve the presentation**: keep the player engine, original 27 Skill scenes, sources, artifact trees, speaker notes, animation language and cover intact.
2. **Visual-first explanations**: show differences through branching flow paths and side-by-side scenario cards; use compact Chinese labels, not paragraphs.
3. **An optional explorer, not a replacement**: the 27-skill searchable list opens as a dialog without adding its own scene or changing the current scene/beat. It never runs a Skill.
4. **One data authority**: use the deck's existing `SKILLS` array, DOM descriptions and source snapshot directory trees; never create an unrelated parallel skill catalogue.
5. **Source fidelity**: source snapshots are pinned to Matt's `4ae2317` / plugin v1.3.2, distinct from instructional examples or potential outputs.

## Palette and typography

| Token | Value | Purpose |
| --- | --- | --- |
| `--void` | `#0A0B0E` | outer background |
| `--ink` | `#121318` | stage |
| `--panel` | `#1A1C23` | cards / explorer |
| `--raise` | `#252832` | hover / selected |
| `--fg` | `#F3EFE6` | primary text |
| `--dim` | `#BDB8AD` | secondary text |
| `--accent` | `#F7A8C4` | primary interaction / route emphasis |
| `--run` | `#7D98FF` | model-invoked / secondary hint |
| `--ok` | `#5BCB7E` | success / safety |
| `--fail` | `#FF5440` | warning |
| `--f-display` | Geist + Noto Sans TC | titles |
| `--f-body` | Noto Sans TC + PingFang TC | paragraphs |
| `--f-mono` | Geist Mono + Cascadia Mono | commands, paths |

Use token values in CSS, and derived `color-mix()` for tinted surfaces. Preserve existing Bauhaus bands/grain and `--radius` 14px. New components prefix `mse-` (Matt Skills Explorer) or `mpf-` (project flows) so that they cannot collide with the player.

## New teaching scenes

Insert three scenes before the original risk-summary/closing slides:
- **Project starting points**: Greenfield vs Brownfield. A repository with no code still has setup once, then `/grill-with-docs`; an existing repo needs codebase inventory and regression boundaries before modifying behaviour.
- **Feature-size fork**: a one-session behaviour change skips `/to-spec` and `/to-tickets`; a multi-session effort goes `/to-spec → /to-tickets → /implement` or `/implement-spec`. `/to-tickets` also accepts an already-approved conversation/plan.
- **Special entry points**: incoming issue `/triage`, hard bug `/diagnosing-bugs`, architectural survey `/improve-codebase-architecture`, uncertain multi-session endeavour `/wayfinder`. An initial conceptual discussion without a directory uses `/grill-me`, while in-repo discussions use `/grill-with-docs`.

Use **ReportTool** as the shared example to match earlier scenes. New scenes must have `data-dur`, progressive `.fx` steps and `template.say` speaker notes. Preserve the old 44 scenes and their 159 steps.

## Skill Explorer

- Launcher: in player's `.bar`, showing `27` and preserving the current slide position.
- UI: a stage-size modal / panel with header search, small filter column, scrollable results and detail pane. Follow the information architecture of the .NET Skills Explorer, not its colors or class names.
- Search: offline, case-/fullwidth-insensitive `NFKC` normalization, multiple tokens with AND. Match `id`, Chinese use-case descriptions, group, invoked mode, risk, file names and tags.
- Filters: category (engineering / productivity), invocation (user / model), impact level (L0/L1/L2/L3, treating L1/L3 as both), and attached script or other files where applicable.
- Detail: official usage summary, true physical source tree (`SKILL.md`, `agents/openai.yaml`, etc.), expected execution output as a **separate** view, pinned upstream URL, and jump-to-skill action.
- Safety: the deck's own L0–L3 labels are NOT an official rating. Having a `scripts/` folder does not mean it is executed.
- Access: `role=dialog`, labelled controls, keyboard focus trap and return focus, Esc closes, Enter selects, navigation shortcuts do not leak into the player. Opening pauses autoplay; closing does not resume it.
- The entire explorer must work offline from the self-contained HTML. No runtime fetch or CDN dependencies beyond the existing optional web fonts.

## Animation, accessibility & QA
- Use existing `.fx` progressive reveal for new scenes; overlays fade/translate ~180–220ms. No endless decorative motion. Honor `prefers-reduced-motion`.
- Use actual buttons for navigation and label fields; 44px minimum interactive targets where possible.
- Avoid raw user input in `innerHTML`: dynamic text must use `textContent` or an escape helper for controlled internal metadata.
- Validate source-map 27 count, all scene IDs, category/filter/search functionality, modal focus/escape/autoplay behaviour, existing skill-tree snapshots, and JS syntax.
- Update `doc/mattpocock-skills/acceptance.mjs` for the new scenes and add opt-in Playwright checks. Do not alter `pub/index.html` portal without rebuilding with the documented tool.
