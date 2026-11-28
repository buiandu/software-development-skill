# Mermaid Diagram Authoring Guide

Practical patterns for turning user descriptions into clean, parse-safe Mermaid diagrams before rendering to SVG/PNG.

## Selecting the Diagram Type

| Need | Diagram Type | Starter Header |
| --- | --- | --- |
| Process, decision tree, system flow | Flowchart | `flowchart TD` or `flowchart LR` |
| API / service call order over time | Sequence | `sequenceDiagram` |
| Database tables & relationships | Entity Relationship | `erDiagram` |
| Domain models & inheritance | Class | `classDiagram` |
| Lifecycle transitions | State | `stateDiagram-v2` |
| High-level system context / containers | C4 / Architecture | `C4Context` or `flowchart TB` with `subgraph` |

## Layout & Readability Rules

1. **Choose direction intentionally:**
   - Use `flowchart LR` for horizontal pipelines, request/response flows, and wide slides (`16:9`).
   - Use `flowchart TD` for deep decision trees, tall workflows, or narrow mobile/doc columns.
2. **Group related nodes with `subgraph`:** Keep 5–12 nodes per view; split mega-diagrams (>20 nodes) into focused sub-diagrams so PNG text stays legible.
3. **Use `<br/>` for multi-line labels** instead of literal `\n` when `htmlLabels: true` is active.

## Syntax Traps That Break `mmdc`

| Trap | Broken Example | Safe Form |
| --- | --- | --- |
| Unquoted parentheses `()` inside `[]` | `A[User Service (Auth)]` | `A["User Service (Auth)"]` |
| Unquoted brackets or colons | `B[Step 1: Parse [JSON]]` | `B["Step 1: Parse [JSON]"]` |
| Vietnamese/Unicode node IDs | `ĐăngNhập --> TrangChủ` | `Login["Đăng nhập"] --> Home["Trang chủ"]` |
| Reserved word as node ID (`end`, `subgraph`, `style`) | `end[Finish]` | `finishNode["Finish"]` |
| Unescaped quotes inside label | `A["Say "Hi""]` | `A["Say #quot;Hi#quot;"]` |

**Rule of thumb:** Use ASCII alphanumeric IDs (`authSvc`, `step1`) and always wrap display text in double quotes (`["..."]`, `{"..."}`, `("...")`).

## Minimal Examples

### Flowchart (Standard English, safe quoting)

```mermaid
flowchart LR
    Client["Web Client"] -->|"HTTPS"| GW["API Gateway"]
    GW --> Check{"Valid Token?"}
    Check -- "Yes" --> App["Order Service"]
    Check -- "No" --> Err["401 Unauthorized"]
    App --> DB[("PostgreSQL")]
```

> **Multilingual Note:** For non-English labels (e.g. Vietnamese), keep ASCII node IDs and wrap labels in quotes: `Client["Trình duyệt"] --> Check{"Token hợp lệ?"}`.

### Sequence Diagram

```mermaid
sequenceDiagram
    autonumber
    actor User as User Client
    participant API as API Gateway
    participant Pay as Payment Service
    User->>+API: POST /checkout
    API->>+Pay: Create payment intent
    Pay-->>-API: client_secret
    API-->>-User: 200 OK
```
