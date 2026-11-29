# Changelog

All notable changes to the `software-development-helper-skills` repository will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

---

## [Unreleased]

---

## [1.3.2] - 2026-11-30

Advanced `architecture-beta` grid layout authoring rules, Iconify icon pack integration, and English standardization.

### Added

- `architecture-beta` comprehensive 9-point rulebook (`skills/render-mermaid-diagram/references/architecture-beta-guide.md`) covering declaration ordering, the grid coordinate mental model, cardinal port pinning, router junction fan-out/fan-in, the `{group}` perimeter modifier, and 4 practical layout troubleshooting traps.
- First-class Iconify ecosystem integration in `render-mermaid.mjs` via `--icon-pack-urls` and `--icon-packs` CLI flags, supporting dynamic CDN fetching (e.g. `@iconify-json/logos`, AWS, GCP, Azure, Docker, Kubernetes, database logos) without requiring local npm installations.
- Canonical starter architecture template (`skills/render-mermaid-diagram/assets/architecture-template.mmd`) implementing a clean 4-column $\times$ 2-row grid.
- Production-grade distributed e-commerce microservices example diagram with pre-rendered SVG and high-DPI PNG in `docs/diagrams/`.

### Changed

- Expanded `skills/render-mermaid-diagram/references/diagram-authoring-guide.md` with multi-diagram selection (Flowchart, Architecture, Sequence, State, ER, Class), connection cheat sheets, grouping semantics, and icon guidelines.
- Standardized all architecture guides, diagram comments, and documentation to English.

---

## [1.3.1] - 2026-11-28

Standardize all skills to English default with configurable language support.

### Changed

- All skills (`kanban-task-breakdown`, `design-thinking`, `write-prd`, `render-mermaid-diagram`) now default to English (`en`).
- Added `language` parameter (default: `"en"`) across skills, allowing users to configure output in any language (such as Vietnamese `vi`) while preserving technical identifiers (branch names, HTTP codes, API endpoints, WBS prefixes).
- Updated `write-prd` templates (`prd-template-less.md`, `prd-template-normal.md`, `prd-template-fully.md`), checklists, and decomposition guides to English by default.
- Updated `render-mermaid-diagram` starter template (`diagram-template.mmd`) and guidelines to English by default with Unicode/multilingual font support.
- Rewrote `README.md` to reflect accurate skill parameters, realistic usage examples for all four skills, and updated installation commands for `buiandu/software-development-skill`.

---

## [1.3.0] - 2026-11-28

Bundles the new `render-mermaid-diagram` and `write-prd` skills.

### Added

- New `render-mermaid-diagram` skill: renders `.mmd`/`.mermaid` files,
  fenced `mermaid` blocks inside Markdown, and newly authored diagrams to
  SVG and high-DPI PNG using open-source `@mermaid-js/mermaid-cli`.
  - `SKILL.md` with parameters (`format`, `mode`, `theme`, `background`,
    `scale`), execution workflow, and autonomous decision matrix.
  - `scripts/render-mermaid.mjs` zero-dependency Node wrapper with
    preset `--mode` (`light`, `dark`, `transparent`), Markdown heading-based
    block extraction, PNG/SVG inspection, and automatic Chromium sandbox fallback.
  - `assets/mermaid-config.json` and `assets/mermaid-config.dark.json` (Modern
    Engineering theme), `assets/mermaid.theme.css` (custom rounded styling),
    `assets/puppeteer-config.json`, and `assets/diagram-template.mmd`.
  - `references/diagram-guidelines.md` (Modern Engineering visual style, 8-color
    semantic palette, and agent decision tree), `references/mermaid-cli-options.md`,
    and `references/diagram-authoring-guide.md`.

- New `write-prd` skill: guides users from a raw feature idea to a
  Vietnamese-first mini PRD at epic/feature scope.
  - `SKILL.md` with mode selection, nine-step workflow, validation rules,
    and filename-safe file output.
  - `references/prd-structure.md` with section purpose, prompts, examples,
    and common failures.
  - `references/capability-decomposition.md` with the vertical-slice
    method, task boundary, worked examples, and anti-patterns.
  - `references/quality-checklist.md` with the pre-output acceptance gate.
  - `assets/` templates for `less` (default), `normal`, and `fully`.
  - Registration in `.skills.json` and the README skill table/tree.

---

## [1.2.0] - 2026-10-28

Bundles the never-cut 1.1.0 kanban changes and the new `design-thinking`
skill; first tagged release.

### Added

- New `design-thinking` skill: facilitates the 5-step Design Thinking process (Empathize, Define, Ideate, Prototype, Test) to guide users from a vague problem to a validated solution.
  - `SKILL.md` with core facilitation rules (one step at a time, beginner support, Clear Output + Impact per step) and the agent execution workflow.
  - `references/step-guides.md` with full per-step facilitation scripts (Steps 0-5).
  - `references/frameworks.md` with the HMW formula, SCAMPER ideation method, Feedback Matrix, and User Persona fields.
  - `assets/` deliverable templates: `user-persona-template.md`, `hmw-statement-template.md`, `feedback-matrix-template.md`.
- GitHub contribution setup: PR template, issue templates (bug, feature, skill improvement, new skill), CODEOWNERS, CONTRIBUTING.md, SECURITY.md
- GitHub Actions CI workflow (`.github/workflows/ci.yml`) with markdown linting, skill structure validation, link checking, and template testing
- Repository documentation updates: Contributing and Security sections in README.md

### Changed

- Bumped `.skills.json` package version to 1.2.0 and registered the `design-thinking` skill.
- Updated README.md Available Skills table and Repository Structure to include `design-thinking`.
- `kanban-task-breakdown` skill version bumped to 1.1.0
- Added `detailed_mode` parameter (`less` | `normal` | `fully`) to control template verbosity
- Split `assets/card-template.md` into three templates:
  - `card-template-less.md` - Condensed for quick tasks
  - `card-template-normal.md` - Standard (default)
  - `card-template-fully.md` - Comprehensive with risk assessment, rollback plans, monitoring, security, accessibility
- Updated Execution Workflow in SKILL.md to select template based on `detailed_mode`

---

## [1.0.0] - 2026-09-01

### Added

- Initial release of `kanban-task-breakdown` skill complying with the Agent Skills Specification (agentskills.io).
- Standard 7-component ticket structure (Git Metadata, Technical Scope, Goal, Input, Output, Acceptance Criteria, Scope & Sprint Control).
- Work Breakdown Structure (WBS) principles: 3 I's Rule (Independent, Testable, Sizable <= 8h).
- Three breakdown strategies in `references/breakdown-methods.md` (Layer-based, Vertical Slicing, Data & Config).
- Status workflow definitions in `references/status-workflow.md` (Backlog, Ready/DoR, In Progress, Review/Testing, Done/DoD).
- Ready-to-use markdown card template in `assets/card-template.md`.
- Full package manifest `.skills.json` enabling `npx skills add` installation across 70+ AI agents.
