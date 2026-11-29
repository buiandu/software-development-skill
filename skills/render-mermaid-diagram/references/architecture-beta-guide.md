# Architecture-Beta Authoring Guide & Grid Mental Model

## 1. Foundational Syntax

- **Declaration Order**: Always declare elements in strict order: `group` → `service` → `junction` → `edge`.
- **Identifiers & Labels**: IDs must use `snake_case` or `camelCase` (ASCII characters, no spaces, no accents). Human-readable labels belong inside brackets `[...]`.
- **Edge Pattern**: `A:<source_cardinal> -- <target_cardinal>:B`, where cardinal anchors are `T` (Top), `B` (Bottom), `L` (Left), and `R` (Right).
- **Arrow Styles**: `--` undirected link, `-->` directed arrow toward target, `<--` directed arrow toward source, `<-->` bidirectional link.
- **Nested Groups**: `group <child_id>(<icon>)[<Label>] in <parent_id>`. Limit nesting to at most 2 levels.

## 2. Icon Ecosystem

- **Default Built-ins (No flags needed)**: `cloud`, `database`, `disk`, `internet`, and `server`.
- **External Iconify Packs (`logos:...`, `mdi:...`, `lucide:...`)**: Register the icon pack prior to rendering:

```js
mermaid.registerIconPacks([
  { name: 'logos', loader: () => import('@iconify-json/logos').then((m) => m.icons) }
]);
```

- When using the CLI wrapper `render-mermaid.mjs`:
  `--icon-pack-urls "logos#https://cdn.jsdelivr.net/npm/@iconify-json/logos@1/icons.json"`
- Search for valid icon names on [icones.js.org](https://icones.js.org); invalid names will render as a fallback `?`.
- Stick to a single unified icon pack per diagram for visual coherence.

## 3. Grid Mental Model (The Most Critical Rule)

The layout engine of `architecture-beta` is a strict **coordinate grid**, not a dynamic auto-layout engine. The cardinal port pairing you write *determines the physical node position*:

| Port Pairing | Placement Result |
| --- | --- |
| `A:R -- L:B` | B is placed to the **Right** of A |
| `A:B -- T:B` | B is placed **Below** A |
| `A:T -- B:B` | B is placed **Above** A |

Key Corollaries:

1. **Establish a Primary Flow Axis**: Typically Left → Right for synchronous request/response pipelines, and Top → Bottom for asynchronous queues, consumers, and background events.
2. **Never Create Contradictory Positioning**: If A is to the left of B, and B is to the left of C, forcing C to the left of A will break the layout.
3. **Map the Grid First**: Sketch columns (tiers) and rows (services per tier) before authoring edge statements.
4. **Avoid Skewed Port Pairs**: Pairs like `R:T` or `B:L` are technically valid but introduce diagonal wire bends and line crossings.
5. **Forced Coordinate Alignment (`align row` and `align col`)**:
   - `align row <id1> <id2> ...`: Forces the specified nodes to share the exact same horizontal baseline (identical Y coordinate).
   - `align col <id1> <id2> ...`: Forces the specified nodes into the exact same vertical column (identical X coordinate).

## 4. Port and Junction Rules

1. **One Line Per Service Port**: Each cardinal anchor (`T`, `B`, `L`, `R`) of a service should receive at most 1 connection. For branching, route through a junction.
2. **Fan-Out (1 → Many)**: Route from source to junction (`src:R -- L:j`), then radiate outward from remaining junction ports (`j:T`, `j:R`, `j:B`).
3. **Fan-In (Many → 1)**: Route multiple upstream services into distinct junction ports, then connect the junction's output to the target service.
4. **Junction Capacity**: Junctions have 4 ports. For more than 3 outgoing connections, chain two junctions together.
5. **Junction Placement**: Declare junctions inside the group of the services they serve, or at the root scope if bridging across multiple groups.

## 5. Grouping Rules

1. **Semantic Boundaries Only**: Groups represent physical or logical boundaries (VPCs, clusters, security zones, external partner networks), never pure decoration.
2. **Orphan Services**: Services without a group belong at the root scope or within their closest logical parent tier.
3. **The `{group}` Boundary Modifier**: Appending `{group}` to a service ID (e.g. `core{group}`) forces the link to terminate at the **group boundary border** instead of the inner service icon. Only use this when modeling cross-group perimeter links; omit `{group}` when connecting directly to the service.
4. **Direct Cross-Group Links**: Direct service-to-service links across distinct groups are fully valid without extra modifiers.

## 6. Naming and Presentation Conventions

- One edge statement per line, organized into thematic phases with descriptive `%%` section comments.
- Organize edge declarations along the data flow: Client → Ingress/Gateway → Microservices → Persistence → External.
- Use undirected links `--` when entering a junction and directed arrows `-->` when terminating at the destination service.
- Keep diagrams bounded to **≤ 12 nodes**. For complex platforms, decompose into Context, Container, and Component diagrams.

## 7. Canonical Starter Template

```mermaid
architecture-beta
    %% 1. Groups
    group client(internet)[Client Tier]
    group vpc(cloud)[Virtual Private Cloud]
    group app(server)[Application Tier] in vpc
    group data(database)[Data Tier] in vpc

    %% 2. Services
    service web(internet)[Web App] in client
    service gateway(server)[API Gateway] in vpc
    service core(server)[Core API] in app
    service worker(server)[Worker] in app
    service db(database)[PostgreSQL] in data
    service mq(disk)[Queue] in data

    %% 3. Synchronous Flow: Left -> Right
    web:R --> L:gateway
    gateway:R --> L:core
    core:R --> L:db

    %% 4. Asynchronous Flow: Top -> Bottom
    core:B --> T:worker
    worker:R --> L:mq
```

Grid mapping: Column 1 is `web`, Column 2 is `gateway`, Column 3 is `core` (top) and `worker` (bottom), Column 4 is `db` (top) and `mq` (bottom).

## 8. Pre-Render Checklist

- [ ] Icon packs registered or using default built-ins
- [ ] Each cardinal port (`T`, `B`, `L`, `R`) has at most 1 connection
- [ ] No contradictory coordinate relationships in the grid
- [ ] `{group}` is only used when deliberately linking to group borders
- [ ] Every service has at least one edge (no orphaned nodes)
- [ ] Diagram scale is bounded to ≤ ~12 nodes

## 9. Real-World Layout Traps & Solutions

1. **Group Bounding Box Overlap**:
   - **Root Cause**: Nodes belonging to the same group are placed across non-adjacent columns, forcing the group's bounding box to expand and envelop neighboring groups.
   - **Solution**: Assign each tier/group to its own dedicated vertical column or contiguous rectangular cluster.
2. **Contradictory Position Constraints**:
   - **Root Cause**: A single node is constrained both horizontally (`A:R --> L:X`) and vertically (`B:T --> B:X`) by services in differing rows.
   - **Solution**: Align same-tier services horizontally, and branch shared resources through intermediate junctions.
3. **External Services Enclosed Within Internal VPCs**:
   - **Root Cause**: Linking an external service directly upward into a VPC gateway at an overlapping vertical coordinate pulls the external node into the VPC bounding box.
   - **Solution**: Move external services to a separate bottom row and route through a dedicated ingress junction.
4. **Vertical Edges Crossing Node Labels**:
   - **Mermaid Limitation**: Lines exiting bottom ports (`B`) or entering top ports (`T`) can intersect multi-line label text.
   - **Solution**: Use concise node labels (e.g. `[Order Svc]` instead of `[Order Processing Service]`), prioritize horizontal links (`L`/`R`), and minimize vertical cross-tier links.
