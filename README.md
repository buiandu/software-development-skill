# Software Development Helper Skills

[![Agent Skills Specification](https://img.shields.io/badge/Agent_Skills-1.0-blue)](https://agentskills.io)
[![Release](https://img.shields.io/github/v/release/buiandu/software-development-skill)](https://github.com/buiandu/software-development-skill/releases)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A collection of open [Agent Skills](https://agentskills.io) compliant capabilities for AI coding assistants (Claude Code, Cursor, OpenCode, GitHub Copilot, Codex, etc.) to streamline software engineering workflows, product discovery, specification writing, task breakdown, and technical architecture visualization.

---

## Available Skills

| Skill | Description | Parameters | Path |
|-------|-------------|------------|------|
| **`kanban-task-breakdown`** | Break down features into standardized Trello/Kanban tickets using Work Breakdown Structure (WBS) principles, 7-component card structure, and status workflows. | `detailed_mode` (`less`\|`normal`\|`fully`), `language` (default: `en`) | `skills/kanban-task-breakdown` |
| **`design-thinking`** | Facilitate the 5-step Design Thinking process (Empathize, Define, Ideate, Prototype, Test) to guide users from a vague problem to a validated solution. Interactive step-by-step facilitation with HMW, SCAMPER, and Feedback Matrix frameworks. | `language` (default: `en`) | `skills/design-thinking` |
| **`write-prd`** | Guide the user in writing a structured Product Requirement Document (mini PRD) for a feature or epic, covering persona, objective, success metrics, key capabilities, business rules, DoD, test criteria, UI/UX, and data needs. | `detailed_mode` (`less`\|`normal`\|`fully`), `language` (default: `en`) | `skills/write-prd` |
| **`render-mermaid-diagram`** | Render `.mmd`/`.mermaid` files, fenced `mermaid` blocks in Markdown, or newly authored diagrams (Flowcharts, `architecture-beta`, Sequence, State, ER, Class) into crisp SVG and high-DPI PNG images via `@mermaid-js/mermaid-cli` with Modern Engineering pastel styling, 3 theme modes, and Unicode font support. | `format` (`both`\|`svg`\|`png`), `mode` (`light`\|`dark`\|`transparent`), `scale` (`1`-`4`), `language` (default: `en`) | `skills/render-mermaid-diagram` |

---

## Language Support: English Default & Configurable Localization

All skills in this repository are designed with a **consistent multilingual policy**:

1. **English by Default (`language: en`):** All templates, generated tickets, PRD documents, facilitation scripts, and diagram labels default to clear, professional English.
2. **Selectable Language:** You can select any preferred language (e.g. Vietnamese `vi`, Japanese `ja`, etc.) by:
   - Setting the `language` parameter (e.g., `language: vi`).
   - Prompting the agent in your target language (e.g., *"Viết PRD cho tính năng này bằng tiếng Việt"*).
3. **Preserved Technical Identifiers:** When localizing into another language, the skills automatically preserve standard technical terms where appropriate (Git branch names, HTTP status codes, API endpoints, and WBS prefixes like `[P2-F01-001]`).

---

## Installation & Setup

Install using the open agent skills CLI (`npx skills@latest`):

### Project-Level Installation (Recommended for Teams)

Installs to `.agents/skills/` (shared by universal agents) and creates symlinks for agent-specific directories:

```bash
# Install a specific skill with exact version tag
npx skills@latest add buiandu/software-development-skill@v1.3.2 \
  --skill render-mermaid-diagram

# Install all skills in this repository
npx skills@latest add buiandu/software-development-skill@v1.3.2

# Target specific agents explicitly
npx skills@latest add buiandu/software-development-skill@v1.3.2 \
  --skill render-mermaid-diagram \
  -a claude-code -a cursor
```

### Global Installation (User-Level)

Installs to your home directory so skills are available across all local projects:

```bash
npx skills@latest add buiandu/software-development-skill@v1.3.2 -g
```

---

## How to Update Installed Skills

Releases are marked with `vX.Y.Z` git tags and a GitHub Release. To pin a specific release, use the `@vX.Y.Z` tag syntax:

```bash
npx skills@latest add buiandu/software-development-skill@v1.3.2 \
  --skill render-mermaid-diagram
```

### 1. Updating Project Skills

Re-run `npx skills@latest add` to pull the latest version or upgrade:

```bash
# Update all skills in the project to latest
npx skills@latest add buiandu/software-development-skill

# Update a single skill to a specific release
npx skills@latest add buiandu/software-development-skill@v1.3.2 \
  --skill render-mermaid-diagram
```

> **Symlink Mode (Default):** Updating `.agents/skills/` instantly updates all connected agents (Claude Code, Cursor, OpenCode, etc.) without extra configuration.

### 2. Updating Global Skills

```bash
npx skills@latest add buiandu/software-development-skill@v1.3.2 -g
```

### 3. Listing & Managing Installed Skills

```bash
# List all skills installed in current project
npx skills@latest ls

# List global skills
npx skills@latest ls -g

# Filter by agent
npx skills@latest ls -a cursor

# Remove a skill
npx skills@latest rm render-mermaid-diagram
```

---

## Skills Overview & Realistic Examples

### 1. `render-mermaid-diagram`

Renders `.mmd` files, fenced code blocks from `.md` files, or newly created diagrams to SVG and crisp high-DPI PNG images with the custom **Modern Engineering** pastel semantic palette.

- **Supported Diagram Types:** Flowcharts, Architecture (`architecture-beta`), Sequence Diagrams, State Diagrams (`stateDiagram-v2`), Entity Relationship (`erDiagram`), and Class Diagrams (`classDiagram`).
- **Connection & Arrow Cheatsheet:** Exhaustive guidance for link styles (`-->`, `-.->`, `==>`, `~~~` for invisible layout constraints, compass anchors `L`/`R`/`T`/`B`, Crow's foot cardinality, activation bars).
- **Architecture-Beta Guide & Grid Mental Model:** Dedicated 8-point rulebook covering declaration ordering, port-driven grid positioning (`A:R -- L:B`), junction fan-out/fan-in, the `{group}` boundary modifier, and pre-render checklists.
- **Iconify & Cloud Logos:** First-class Iconify ecosystem integration (`--icon-pack-urls`, `--icon-packs`, AWS, GCP, Azure, Docker, K8s) alongside Font Awesome and universal Unicode emojis.
- **Architectural Grouping Rules:** Guidelines for database transaction boundaries (Outbox pattern), VPC & subnet zones, internal direction overrides (`direction TB`), architecture-beta hierarchies, and sequence boxes.
- **3 Theme Modes:**
  - `light`: Clean `#FFFFFF` canvas, optimal for formal PRDs, printable docs, and light themes.
  - `dark`: `#0F172A` Slate canvas, optimal for terminal docs and dark presentation slides.
  - `transparent`: Clear canvas, seamlessly adapting to both GitHub Light and Dark modes.
- **Autonomous Agent Decision:** Agents automatically select the optimal mode based on context (e.g. `transparent` for READMEs, `light` for PRDs).

#### Usage Example

```bash
# Render a cloud architecture diagram into SVG and 3x PNG
node skills/render-mermaid-diagram/scripts/render-mermaid.mjs \
  skills/render-mermaid-diagram/assets/architecture-template.mmd \
  --out-dir ./docs/diagrams \
  --name cloud-infrastructure \
  --mode transparent \
  --format both \
  --scale 3
```

Prompting your AI agent:

> "Create an architecture flow for our Outbox message relay using the render-mermaid-diagram skill and export it to docs/diagrams/outbox-flow.png with a transparent background."

---

### 2. `write-prd`

Guides the user from a feature idea to an actionable, structured mini PRD at epic/feature scope. It separates business intent from implementation details, establishes measurable success metrics, and stops at capabilities so technical breakdown can follow cleanly.

- **Modes:**
  - `less` (default): Fast mini PRD covering epic overview, features, UI/UX, data needs, and handoff.
  - `normal`: Adds assumptions, open questions, edge cases, full UI states, and data mapping.
  - `fully`: Comprehensive enterprise PRD adding risk mitigations, rollout/rollback strategies, analytics events, NFRs, traceability matrix, and sign-offs.

#### Usage Example

Prompting your AI agent:

> "Write a mini PRD for a Bulk Refund feature using the write-prd skill with detailed_mode=normal."

Output structure:

```markdown
# PRD: Bulk Refund Operations

## Epic Overview
- **Epic Name:** Bulk Refund Operations
- **Target Persona:** Operations Admin reviewing 50-200 failed orders per shift
- **Core Objective:** Manual refunds take 20 minutes/order -> Bulk process under 2 minutes for 100 orders
- **Success Metrics:** Median handling time drops below 2 minutes within 30 days (Audit Log)
- **Out of Scope:** Partial refunds and multi-currency conversions

## Features
### F01 - Bulk Refund Execution
- **Key Capabilities:**
  - **C01 - Select and submit batch:** Admin filters failed orders and submits up to 100 refunds in one action
...
```

---

### 3. `kanban-task-breakdown`

Splits complex product features into standardized Trello/Kanban tickets using Work Breakdown Structure (WBS) principles and the 3 I's Rule (Independent, Testable, Sizable $\le$ 8h).

- **Standard 7-Component Card Structure:**
  1. Git Metadata (Target branch, PR targets)
  2. Technical Scope (Files, DB schemas, services)
  3. Goal (Business value & context)
  4. Input (Pre-conditions, specs, mockups)
  5. Output (Concrete deliverables & migrations)
  6. Acceptance Criteria (Checkboxes for happy path, edge cases, error states)
  7. Scope & Sprint Control (Size estimate `S`/`M`/`L` and Out of Scope boundary)

#### Usage Example

Prompting your AI agent:

> "Break down the User Authentication feature into Kanban tickets using kanban-task-breakdown with detailed_mode=normal."

Output sample:

```markdown
### [P2-F01-001] - Implement POST /auth/login API with JWT generation

#### 1. Git Metadata
- **Branch:** `feat/P2-F01-001-auth-login-api`
- **Target PR:** `develop`

#### 2. Technical Scope
- **Files Affected:** `app/controllers/auth_controller.py`, `app/services/jwt_service.py`
- **DB Schema:** None (reads `users` table)

#### 3. Goal
- Allow registered users to authenticate securely and obtain access + refresh tokens.

#### 4. Input
- [ ] User schema and password hashing verified
- [ ] Auth spec approved

#### 5. Output
- Endpoint returns `200 OK` with `{ "access_token": "...", "expires_in": 3600 }`
- Returns `401 Unauthorized` on invalid credentials

#### 6. Acceptance Criteria
- [ ] Valid credentials return JWT with subject claim matching user UUID
- [ ] Invalid credentials return 401 with generic error message
- [ ] Rate limiting triggers 429 after 5 failed attempts per minute

#### 7. Scope & Sprint Control
- **Size Estimate:** `M` (3-5 hours)
- **Out of Scope:** Social OAuth login (covered in [P2-F01-003])
```

---

### 4. `design-thinking`

Facilitates an interactive, step-by-step Design Thinking session across any domain (product, business, process, or technical architecture).

- **5-Step Facilitation Flow:**
  - `Step 0`: Context Setting & Problem Scoping
  - `Step 1`: Empathize (User Persona & Pain Points)
  - `Step 2`: Define (How Might We Core Problem Statement)
  - `Step 3`: Ideate (SCAMPER & Divergent Idea Generation)
  - `Step 4`: Prototype (Low-fidelity flow & tangible representation)
  - `Step 5`: Test (Feedback Matrix & Next Action Decision)
- **Strict One-Step-at-a-Time Rule:** The agent never dumps multiple steps at once, ensuring thoughtful alignment and concrete outputs before proceeding.

---

## Repository Structure

```text
software-development-skill/
├── .github/
│   ├── CODEOWNERS                       # Auto-assign reviewers
│   ├── ISSUE_TEMPLATE/                  # Issue templates (bug, feature, proposal)
│   ├── scripts/
│   │   ├── verify-release.sh            # Release integrity verification
│   │   └── publish-release.sh           # GitHub Release publisher
│   └── workflows/
│       ├── ci.yml                       # CI validation pipeline
│       └── release.yml                  # Automated release workflow on v*.*.* tags
├── skills/
│   ├── kanban-task-breakdown/           # Skill: Kanban Task Breakdown & WBS
│   │   ├── SKILL.md                     # Core rules, parameters, and workflow
│   │   ├── references/
│   │   │   ├── breakdown-methods.md     # WBS strategies (Layer, Vertical, Config)
│   │   │   ├── ticket-structure.md      # Standard 7-component ticket guide
│   │   │   └── status-workflow.md       # Status lifecycle, DoR, DoD definitions
│   │   └── assets/
│   │       ├── card-template-less.md    # Condensed ticket template
│   │       ├── card-template-normal.md  # Standard ticket template (default)
│   │       └── card-template-fully.md   # Comprehensive ticket template
│   ├── design-thinking/                 # Skill: Design Thinking Facilitator
│   │   ├── SKILL.md                     # Core facilitation rules & workflow
│   │   ├── references/
│   │   │   ├── step-guides.md           # Facilitation scripts for Steps 0-5
│   │   │   └── frameworks.md            # HMW, SCAMPER, Feedback Matrix frameworks
│   │   └── assets/
│   │       ├── user-persona-template.md     # Persona & Pain Points template
│   │       ├── hmw-statement-template.md    # HMW Core Problem template
│   │       └── feedback-matrix-template.md  # Feedback Matrix template
│   ├── write-prd/                       # Skill: Product Requirement Document (PRD)
│   │   ├── SKILL.md                     # Core workflow, parameters, write safety
│   │   ├── references/
│   │   │   ├── prd-structure.md         # Section purpose, prompts, examples
│   │   │   ├── capability-decomposition.md  # Vertical slicing & task boundaries
│   │   │   └── quality-checklist.md     # Pre-output quality gate
│   │   └── assets/
│   │       ├── prd-template-less.md     # Mini PRD template (default)
│   │       ├── prd-template-normal.md   # Standard PRD template
│   │       └── prd-template-fully.md    # Comprehensive enterprise PRD template
│   └── render-mermaid-diagram/          # Skill: Modern Engineering Mermaid Renderer
│       ├── SKILL.md                     # Workflow, parameters, common mistakes
│       ├── scripts/
│       │   └── render-mermaid.mjs       # CLI wrapper for mmdc with sandbox fallback
│       ├── references/
│       │   ├── diagram-guidelines.md    # Modern Engineering visual style & palette
│       │   ├── mermaid-cli-options.md   # Scale, themes, fonts, troubleshooting
│       │   └── diagram-authoring-guide.md # Syntax traps, quoting rules, types
│       └── assets/
│           ├── mermaid-config.json      # Light theme configuration
│           ├── mermaid-config.dark.json # Dark theme configuration
│           ├── mermaid.theme.css        # Rounded nodes & clean styling CSS
│           ├── puppeteer-config.json    # Chromium sandbox fallback configuration
│           ├── diagram-template.mmd     # Starter template with 8 semantic classes
│           └── architecture-template.mmd # Starter cloud architecture-beta template
├── .skills.json                         # Ecosystem package manifest
├── CHANGELOG.md                         # Release history and version tracking
├── CONTRIBUTING.md                      # Contribution guidelines
├── README.md                            # Repository documentation
├── SECURITY.md                          # Security policy
└── LICENSE                              # MIT License
```

---

## Contributing

We welcome contributions! See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on:

- Improving existing skills
- Adding new skills
- Commit message conventions
- Testing and validation

---

## Security

See [SECURITY.md](SECURITY.md) for vulnerability reporting and supported versions.

---

## License

[MIT](LICENSE)
