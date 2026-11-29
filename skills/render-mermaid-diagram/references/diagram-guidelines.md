# Diagram Design Guidelines (Modern Engineering)

Design rules, semantic color palettes, and autonomous theme selection heuristics for authoring clean, consistent, production-grade Mermaid.js diagrams.

## 1. Visual Style Principles

- **Theme Base:** Use Mermaid.js with the shared Modern Engineering theme (`theme: base`, `look: classic`).
- **Minimal & Technical:** Clean visual style, thin borders (`1.5px`), rounded corners (`rx: 8px`).
- **Semantic Pastel Palette:** Color components strictly by responsibility, never randomly.
- **Typography:** Use Inter or clean system sans-serif (`font-size: 14px`, line-height `1.5`).
- **No Heavy Effects:** Avoid drop-shadow filters, heavy gradients, emojis, or arbitrary icon clutter.
- **Visual Hierarchy:** Consistent spacing (`nodeSpacing: 45`, `rankSpacing: 60`, `padding: 20`).

## 2. Semantic Color Palettes

Color carries architectural meaning across both Light and Dark themes:

| Category | Primary Usage | Light (Fill / Stroke / Color) | Dark (Fill / Stroke / Color) |
| --- | --- | --- | --- |
| **API / Application** (`api`) | Public endpoints, API Gateways, controllers | `#DBEAFE` / `#2563EB` / `#1E40AF` | `#172554` / `#3B82F6` / `#BFDBFE` |
| **Database / Storage** (`db`) | Relational DBs, outbox tables, caches | `#CFFAFE` / `#0891B2` / `#155E75` | `#083344` / `#06B6D4` / `#A5F3FC` |
| **Worker / Processing** (`worker`) | Background jobs, queue consumers, handlers | `#DCFCE7` / `#16A34A` / `#166534` | `#052E16` / `#22C55E` / `#BBF7D0` |
| **Provider / Integration** (`provider`) | 3rd party APIs, payment gateways, webhooks | `#F3E8FF` / `#9333EA` / `#6B21A8` | `#3B0764` / `#A855F7` / `#E9D5FF` |
| **Client / Realtime** (`client`) | Web/mobile clients, WebSocket relays, consoles | `#FEF3C7` / `#D97706` / `#92400E` | `#451A03` / `#F59E0B` / `#FDE68A` |
| **Error / Failure** (`error`) | Rejections, validation failures, dead letters | `#FEE2E2` / `#DC2626` / `#991B1B` | `#450A0A` / `#EF4444` / `#FECACA` |
| **Warning / Unknown** (`warning`) | Indeterminate results, retries, timeouts | `#FFEDD5` / `#EA580C` / `#9A3412` | `#431407` / `#F97316` / `#FED7AA` |
| **Neutral / Infrastructure** (`neutral`) | Reverse proxies, routers, dormant/stale states | `#F1F5F9` / `#94A3B8` / `#475569` | `#1E293B` / `#64748B` / `#CBD5E1` |

### Light / Transparent `classDef` Snippet

```mermaid
classDef api fill:#DBEAFE,stroke:#2563EB,color:#1E40AF,stroke-width:1.5px
classDef db fill:#CFFAFE,stroke:#0891B2,color:#155E75,stroke-width:1.5px
classDef worker fill:#DCFCE7,stroke:#16A34A,color:#166534,stroke-width:1.5px
classDef provider fill:#F3E8FF,stroke:#9333EA,color:#6B21A8,stroke-width:1.5px
classDef client fill:#FEF3C7,stroke:#D97706,color:#92400E,stroke-width:1.5px
classDef error fill:#FEE2E2,stroke:#DC2626,color:#991B1B,stroke-width:1.5px
classDef warning fill:#FFEDD5,stroke:#EA580C,color:#9A3412,stroke-width:1.5px
classDef neutral fill:#F1F5F9,stroke:#94A3B8,color:#475569,stroke-width:1.5px
```

### Dark `classDef` Snippet

```mermaid
classDef api fill:#172554,stroke:#3B82F6,color:#BFDBFE,stroke-width:1.5px
classDef db fill:#083344,stroke:#06B6D4,color:#A5F3FC,stroke-width:1.5px
classDef worker fill:#052E16,stroke:#22C55E,color:#BBF7D0,stroke-width:1.5px
classDef provider fill:#3B0764,stroke:#A855F7,color:#E9D5FF,stroke-width:1.5px
classDef client fill:#451A03,stroke:#F59E0B,color:#FDE68A,stroke-width:1.5px
classDef error fill:#450A0A,stroke:#EF4444,color:#FECACA,stroke-width:1.5px
classDef warning fill:#431407,stroke:#F97316,color:#FED7AA,stroke-width:1.5px
classDef neutral fill:#1E293B,stroke:#64748B,color:#CBD5E1,stroke-width:1.5px
```

## 3. Theme Modes (`light`, `dark`, `transparent`)

The rendering script supports `--mode <light|dark|transparent>`:

| Mode | Canvas Background | Theme Config | Typical Output Use Case |
| --- | --- | --- | --- |
| `light` (default) | `#FFFFFF` | `mermaid-config.json` | White documents, PRDs, printable technical specs, Confluence |
| `dark` | `#0F172A` | `mermaid-config.dark.json` | Dark-mode IDEs, terminal docs, dark slides/keynotes, GitHub Dark |
| `transparent` | `transparent` | `mermaid-config.json` | Cross-theme embedding (READMEs adapting to Light/Dark), slide decks |

## 4. Agent Autonomous Decision Heuristics

When creating or rendering diagrams without an explicit mode instruction from the user, follow this decision tree:

```text
User explicit request?
├── Yes -> Use requested mode ("dark", "light", or "transparent")
└── No -> Inspect target artifact & context:
    ├── Destination is a README.md or general Markdown doc
    │   └── Choose "transparent" (adapts natively to both GitHub Light and Dark modes)
    ├── Destination is Keynote / Google Slides / Pitch Deck
    │   ├── Dark slide deck mentioned -> Choose "dark"
    │   └── Slide background unknown -> Choose "transparent" (prevents solid rectangle box)
    ├── Destination is a PRD, Architecture Spec, or printable PDF
    │   └── Choose "light" (#FFFFFF provides highest print & PDF readability)
    └── Destination is a DevOps / Terminal / Observability dashboard
        └── Choose "dark" (#0F172A matches terminal and Grafana/Datadog UI)
```

## 5. Layout, Grouping & Connection Rules

- **Direction:**
  - Use top-to-bottom (`flowchart TD`) for deep transaction steps, multistage pipelines, or complex decision logic.
  - Use left-to-right (`flowchart LR`) for simple request-response sequences, architecture overviews, or service topology.
- **Node Shapes:**
  - Rectangles `["..."]` for services, processing steps, and components.
  - Cylinders `[("...")]` for databases, tables, and persistent storage.
  - Diamonds `{"...?"}` for decisions and conditional branches.
- **Connection Semantics ("Nối như nào"):**
  - Solid arrows (`-->`) for synchronous / in-transaction calls.
  - Dashed arrows (`-.->`) for asynchronous events, message queue notifications, evidence hints, or background worker claims.
  - Thick arrows (`==>`) for high-volume streaming or heavy data pipelines.
  - Invisible links (`~~~`) for rank alignment and vertical spacing control without rendering a visible line.
  - Always quote edge labels with special characters: `-->|"POST /order (201)"|`.
  - In `architecture-beta`, pin compass anchors: `service1:R -- L:service2`.
- **Grouping Semantics ("Quy tắc Grouping"):**
  - **Transaction Boundaries:** Enclose database operations committing together inside `subgraph TX["Transaction 01 · Name"]`.
  - **Subnetwork / VPC Tiers:** Group services by network zone (DMZ, Private Subnet, Cloud).
  - **Internal Direction:** Use `direction TB` or `direction LR` as the first statement inside a subgraph to control local layout without altering global direction.
  - **Architecture Groups:** In `architecture-beta`, use `group id(icon)[Label]` and nest with `group child(icon)[Label] in parent`.
- For the complete connection cheat sheet and multi-diagram authoring syntax, see [references/diagram-authoring-guide.md](diagram-authoring-guide.md).

## 6. Quality Gate for Agents

1. **Explicit Transaction Boundaries:** If a system uses transactions (e.g. Outbox pattern), demarcate them with `subgraph`.
2. **Concise Labels:** Keep node text brief; use `<br/>` for secondary metadata rather than long run-on sentences.
3. **Parse Safety:** Always wrap node labels in double quotes (`["Label"]`) to prevent parser breaks on colons or parentheses.
4. **Visual Inspection:** Render to SVG and high-resolution PNG, and visually verify that text is legible and unclipped before completing tasks.
