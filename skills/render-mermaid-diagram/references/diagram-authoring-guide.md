# Mermaid Diagram Authoring & Syntax Guide

Practical, production-grade guide for selecting diagram types, authoring connection styles, structuring grouping boundaries, and avoiding parser traps in Mermaid.js.

---

## 1. Selecting the Diagram Type

| System Aspect to Model | Diagram Type | Starter Header | When to Use |
| --- | --- | --- | --- |
| System flows, algorithms, decision trees, async pipelines | Flowchart | `flowchart TD` or `flowchart LR` | Step-by-step logic, transaction boundaries, data pipelines |
| Cloud infrastructure, VPCs, network tiers, Kubernetes clusters | Architecture | `architecture-beta` | High-level cloud topology, service groups, and infrastructure |
| Service-to-service calls, API protocols, temporal sequences | Sequence | `sequenceDiagram` | Chronological request/response, auth handshakes, race conditions |
| Lifecycle states, state machines, entity transitions | State | `stateDiagram-v2` | Order states (pending, paid, cancelled), worker job lifecycles |
| Database schemas, relational models, domain entities | Entity Relationship | `erDiagram` | SQL tables, primary/foreign keys, cardinality rules |
| Domain class models, OOP architectures, design patterns | Class | `classDiagram` | Inheritance, composition, visibility modifiers (`+`, `-`) |
| Git branch lifecycles, release workflows | Git Graph | `gitGraph` | Branching strategies (GitFlow, Trunk-Based Development) |

---

## 2. Connection Types & Arrow Styles ("Nối như nào các kiểu")

### Flowchart Connection Matrix

Flowcharts support various arrowheads, line weights, and link decorations to convey distinct communication semantics:

| Syntax | Visual Style | Semantic Meaning | Recommended Usage |
| --- | --- | --- | --- |
| `A --> B` | Solid directed arrow | Synchronous call / primary execution | Direct API calls, consecutive steps |
| `A -.-> B` | Dashed / dotted arrow | Asynchronous event / notification / hint | Message queue publish, WebSocket signal, cache hint |
| `A ==> B` | Thick directed arrow | High-volume stream / primary data path | Video/data streaming, batch payload transfer |
| `A --- B` | Solid open line | Undirected link / structural relation | Physical peering, co-located services |
| `A -.- B` | Dashed open line | Weak association / logical relation | Shared context, optional relationship |
| `A === B` | Thick open line | Strong binding / tightly coupled | Shared memory, locked connection |
| `A <--> B` | Bidirectional solid arrow | Two-way communication | Full-duplex WebSocket, mutual TLS handshake |
| `A o--o B` | Circle heads on both sides | Aggregation / mutual association | Complex topological links |
| `A --x B` | Cross / X head | Blocked / rejected / failed path | Forbidden connection, firewall drop |
| `A ~~~ B` | **Invisible link** | **Layout positioning constraint** | Force node `B` below `A` without visible line |

#### Edge Length & Rank Separation

You can extend edge lengths to push downstream nodes further apart or align ranks:

```mermaid
flowchart TD
    A -->|Length 1 (default)| B
    A --->|Length 2| C
    A ---->|Length 3| D
    A -..->|Dashed length 2| E
    A ===>|Thick length 2| F
```

#### Multi-Node Linking (Fan-out & Fan-in)

```mermaid
flowchart LR
    %% Fan-out from A to B and C, then Fan-in to D:
    A --> B & C --> D

    %% Cross-connection:
    X & Y --> W & Z
```

#### Safe Quoting on Edge Labels

Always wrap edge labels in double quotes if they contain colons, parentheses, commas, or status codes:

```mermaid
flowchart LR
    GW["API Gateway"] -->|"POST /orders (201 Created)"| Svc["Order Service"]
    GW -->|"Status: 401 Unauthorized"| Err["Client Error"]
```

---

### Architecture-Beta Connection Syntax & Grid Mental Model

> [!IMPORTANT]
> **Grid Layout, Not Auto-Layout**: The layout of `architecture-beta` is driven by a strict grid. The cardinal port pairing you write *determines node position*:
>
> | Port Pairing | Spatial Placement Result |
> | --- | --- |
> | `A:R -- L:B` | B is placed to the **Right** of A |
> | `A:B -- T:B` | B is placed **Below** A |
> | `A:T -- B:B` | B is placed **Above** A |
>
> - **Primary Flow**: Choose one primary axis (e.g. Left → Right for requests, Top → Bottom for async/queues).
> - **No Circular Positioning**: Never create contradictory positions (e.g. A left of B, B left of C, and C left of A).
> - **Arrow Styles**: `--` (undirected), `-->` (arrow to target), `<--` (arrow to source), `<-->` (bidirectional).
> - **Port Capacity**: Allocate only **1 line per service port** (`T`, `B`, `L`, `R`). Use `junction` nodes when branching.

```mermaid
architecture-beta
    %% 1. Group & service declaration
    group vpc(cloud)[Virtual Private Cloud]
    service a(server)[Service A] in vpc
    service b(server)[Service B] in vpc
    service c(database)[Database] in vpc
    junction junc in vpc

    %% 2. Fan-out via junction: A to B and C
    a:R --> L:junc
    junc:T --> L:b
    junc:B --> L:c
```

- **Fan-out (1 → Many)**: Route `src:R -- L:j`, then fan out from `j:T`, `j:R`, `j:B`.
- **Fan-in (Many → 1)**: Route multiple upstream services into one junction, then link junction to target.
- For complete deep-dive rules, see [architecture-beta-guide.md](architecture-beta-guide.md).

---

### Sequence Diagram Arrow Styles

| Syntax | Arrowhead | Line Style | Meaning |
| --- | --- | --- | --- |
| `A->>B: Call` | Solid arrowhead | Solid line | Synchronous message / function call |
| `A-->>B: Return` | Solid arrowhead | Dashed line | Synchronous response / return value |
| `A-)B: Event` | Open arrowhead | Solid line | Asynchronous message (fire-and-forget) |
| `A--))B: Ack` | Open arrowhead | Dashed line | Asynchronous callback or ack |
| `A-xB: Timeout` | Cross head `x` | Solid line | Lost or failed message |
| `A--xB: Drop` | Cross head `x` | Dashed line | Dropped response |

#### Lifeline Activation Bars (`+` and `-`)

```mermaid
sequenceDiagram
    autonumber
    Client->>+Gateway: POST /auth/login
    Gateway->>+AuthSvc: Verify credentials
    AuthSvc-->>-Gateway: 200 OK (Token)
    Gateway-->>-Client: Set-Cookie: auth_token
```

---

### Entity Relationship (Crow's Foot) Connectors

| Left Token | Right Token | Meaning | Syntax Example |
| --- | --- | --- | --- |
| `\|\|` | `o{` | Exactly one to Zero or More | `CUSTOMER \|\|--o{ ORDER : "places"` |
| `\|\|` | `\|{` | Exactly one to One or More | `ORDER \|\|--\|{ ORDER_ITEM : "contains"` |
| `\|\|` | `\|\|` | Exactly one to Exactly One | `USER \|\|--\|\| PROFILE : "has"` |
| `}o` | `o{` | Zero or More to Zero or More | `STUDENT }o--o{ COURSE : "enrolls"` |
| `\|o` | `o{` | Zero or One to Zero or More | `CATEGORY \|o--o{ PRODUCT : "classifies"` |

---

### Class Diagram Relationship Connectors

| Syntax | Relation Type | Description |
| --- | --- | --- |
| `<\|--` | Inheritance | Child `extends` Parent class |
| `*--` | Composition | Whole owns Part; Part cannot exist independently |
| `o--` | Aggregation | Whole has Part; Part can exist independently |
| `-->` | Directed Association | Class A knows about Class B |
| `..>` | Dependency | Class A temporarily uses Class B (e.g. parameter) |
| `<\|..` | Realization | Class `implements` Interface |

---

## 3. Grouping Rules & Boundary Semantics ("Quy tắc Grouping")

Grouping establishes clear architectural boundaries, transaction scopes, and domain contexts.

### Flowchart Subgraphs

#### 1. Transaction Boundaries (e.g. Outbox Pattern)

Demarcate database transactions clearly so readers instantly see what commits atomically:

```mermaid
flowchart TD
    API["API Gateway"]

    subgraph TX1["Transaction 01 · Accept & Journal"]
        direction TB
        MSG["Create Message Record"]
        OUT["Create Outbox Task · queued"]
        MSG --> OUT
    end

    DB[("PostgreSQL")]
    API --> MSG
    OUT -->|Commit atomically| DB
```

#### 2. Internal Direction Overrides

A diagram can flow `flowchart LR` globally, while individual subgraphs arrange nodes vertically with `direction TB`:

```mermaid
flowchart LR
    Client["Client"] --> Cluster

    subgraph Cluster["Backend Cluster"]
        direction TB
        Svc1["Auth Service"]
        Svc2["Billing Service"]
        Svc1 --> Svc2
    end
```

#### 3. Nested Subgraphs (VPC and Private Subnets)

```mermaid
flowchart TB
    subgraph Cloud["Cloud Infrastructure"]
        subgraph VPC["Virtual Private Cloud (10.0.0.0/16)"]
            subgraph DMZ["Public Subnet"]
                ALB["Application Load Balancer"]
            end
            subgraph Private["Private Subnet"]
                direction LR
                App["App Pods"]
                DB[("Primary DB")]
                App --> DB
            end
            ALB --> App
        end
    end
```

---

### Architecture-Beta Groups

`architecture-beta` uses an explicit hierarchy of `group` and `service` declarations:

- **Declaration Order**: Always declare in order: `group` → `service` → `junction` → `edge`.
- **Nesting**: `group <child_id>(<icon>)[<Label>] in <parent_id>`. Limit nesting to at most 2 levels.
- **Placing Services**: `service <id>(<icon>)[<Label>] in <group_id>`.
- **Cross-Group Connections**: Standard service-to-service links across different groups are completely valid without extra keywords.
- **`{group}` Modifier**: Append `{group}` to a service ID (e.g. `core{group}`) *only* if you want the link line to terminate on the **group boundary border** rather than the inner service icon. Do NOT use it if you want to connect directly to the service.
- **Maximum Scale**: Aim for **≤ 12 nodes per diagram**. For larger systems, split into distinct Context, Container, or Component diagrams.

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

    %% 3. Main synchronous flow (Left -> Right)
    web:R --> L:gateway
    gateway:R --> L:core
    core:R --> L:db

    %% 4. Async queue flow (Top -> Bottom)
    core:B --> T:worker
    worker:R --> L:mq
```

---

### Sequence Diagram Boxes & Control Blocks

Use `box` to visually enclose participants into tiers, and control blocks for execution logic:

```mermaid
sequenceDiagram
    autonumber
    box LightBlue Web Tier
        actor User as User Client
        participant UI as Frontend App
    end
    box LightYellow Backend Core
        participant GW as API Gateway
        participant Svc as Order Service
    end

    User->>+UI: Click "Checkout"
    UI->>+GW: POST /orders
    GW->>+Svc: Create order

    alt Valid Order & Stock Available
        Svc-->>GW: 201 Created
        GW-->>UI: Order Confirmation
        UI-->>User: Display Success Screen
    else Out of Stock
        Svc-->>GW: 409 Conflict
        GW-->>UI: Out of Stock Error
        UI-->>User: Show Notification
    end

    deactivate Svc
    deactivate GW
    deactivate UI
```

---

### State Diagram Composite States

Enclose sub-states inside a macro state to maintain clarity:

```mermaid
stateDiagram-v2
    [*] --> Draft

    state "Processing Fulfillment" as Fulfillment {
        [*] --> Packing
        Packing --> Shipping: Package Ready
        Shipping --> Delivered: Carrier Confirmed
        Delivered --> [*]
    }

    Draft --> Fulfillment: Payment Received
    Fulfillment --> Completed
    Fulfillment --> Refunded: Cancel Request
    Completed --> [*]
```

---

## 4. Syntax Traps That Break `mmdc`

| Trap | Broken Example | Safe Form |
| --- | --- | --- |
| Unquoted parentheses `()` inside `[]` | `A[User Service (Auth)]` | `A["User Service (Auth)"]` |
| Unquoted brackets or colons | `B[Step 1: Parse [JSON]]` | `B["Step 1: Parse [JSON]"]` |
| Unicode / accented node IDs | `ĐăngNhập --> TrangChủ` | `Login["Đăng nhập"] --> Home["Trang chủ"]` |
| Reserved word as node ID (`end`, `subgraph`, `style`, `graph`) | `end[Finish]` | `finishNode["Finish"]` |
| Unescaped quotes inside label | `A["Say "Hello""]` | `A["Say #quot;Hello#quot;"]` |
| Using literal `\n` in flowchart labels | `A["Line 1\nLine 2"]` | `A["Line 1<br/>Line 2"]` |

**Rule of thumb:** Always use ASCII alphanumeric IDs (`authSvc`, `step1`) and wrap all display text in double quotes (`["..."]`, `{"..."}`, `("...")`).

---

## 5. Worked Examples for Major Diagram Types

### Example 1: Architecture-Beta (Cloud Infrastructure)

```mermaid
architecture-beta
    group vpc(cloud)[Virtual Private Cloud]
    group k8s(server)[Kubernetes Cluster] in vpc

    service client(internet)[External Client]
    junction router in vpc

    service ingress(server)[Ingress NGINX] in k8s
    service api(server)[API Gateway] in k8s
    service worker(server)[Background Worker] in k8s
    service db(database)[PostgreSQL DB] in vpc
    service cache(disk)[Redis Cache] in vpc

    client:R -- L:router
    router:T -- L:ingress
    ingress:R -- L:api
    api:B -- T:worker
    api:R -- L:cache
    worker:R -- L:db
```

### Example 2: Entity Relationship Diagram (Clean Schema Modeling)

```mermaid
erDiagram
    USER ||--o{ ORDER : "places"
    USER {
        uuid id PK
        string email UK
        string password_hash
        timestamp created_at
    }

    ORDER ||--|{ ORDER_ITEM : "contains"
    ORDER {
        uuid id PK
        uuid user_id FK
        string status
        decimal total_amount
    }

    PRODUCT ||--o{ ORDER_ITEM : "ordered in"
    PRODUCT {
        uuid id PK
        string name
        decimal price
        int stock_qty
    }

    ORDER_ITEM {
        uuid order_id FK
        uuid product_id FK
        int quantity
        decimal unit_price
    }
```

### Example 3: Class Diagram (Domain Model with Visibility)

```mermaid
classDiagram
    class User {
        -UUID id
        +String email
        #String passwordHash
        +login(String password) Boolean
        +changeEmail(String newEmail) Void
    }

    class Order {
        -UUID id
        -OrderStatus status
        -List~OrderItem~ items
        +addItem(Product product, int qty) Void
        +calculateTotal() Decimal
    }

    class OrderItem {
        -UUID productId
        -int quantity
        -Decimal price
    }

    Order *-- OrderItem : composition
    User "1" --> "*" Order : places
```

---

## 5. Icons and Visual Enhancements

Mermaid v11+ features deep integration with the **Iconify** ecosystem alongside native Font Awesome and Unicode emojis.

### 5.1 Iconify Ecosystem (`logos:*`, `mdi:*`, `lucide:*`, etc.)

Mermaid uses `@iconify/utils` under the hood. Iconify offers over 200,000 vector icons across hundreds of popular icon sets.

#### In `architecture-beta`

- **Built-in shapes (no flags needed)**: `server`, `database`, `disk`, `cloud`, `internet`.
- **External Iconify packs** (e.g. `logos:aws-lambda`, `logos:docker`, `logos:postgresql`, `logos:redis`):

```mermaid
architecture-beta
    group vpc(logos:aws)[AWS Cloud VPC]
    service api(logos:aws-lambda)[Lambda API] in vpc
    service db(logos:aws-aurora)[Aurora DB] in vpc
    service cache(logos:redis)[Redis Cache] in vpc
    service storage(logos:aws-s3)[S3 Bucket] in vpc

    api:R -- L:cache
    api:B -- T:db
    api:R -- L:storage
```

#### In `flowchart` (Node Shape Property)

In flowcharts, assign an icon node using the `@{ shape: icon, icon: "prefix:icon-name" }` syntax:

```mermaid
flowchart LR
    client[Client] --> proxy@{ shape: icon, icon: "logos:nginx" }
    proxy --> app@{ shape: icon, icon: "logos:docker" }
    app --> db@{ shape: icon, icon: "logos:postgresql" }
```

#### Rendering Diagrams with Iconify

Because Iconify icon packs are vast, Mermaid loads them on demand. Use `render-mermaid.mjs` with `--icon-pack-urls` or `--icon-packs`:

```bash
# 1. On-the-fly via CDN (recommended, no extra npm installs needed):
node skills/render-mermaid-diagram/scripts/render-mermaid.mjs arch.mmd \
  --icon-pack-urls "logos#https://cdn.jsdelivr.net/npm/@iconify-json/logos@1/icons.json"

# 2. Local npm package:
npm install -D @iconify-json/logos
node skills/render-mermaid-diagram/scripts/render-mermaid.mjs arch.mmd \
  --icon-packs @iconify-json/logos
```

> [!NOTE]
> **GitHub Preview vs. Pre-rendered Images**: Default GitHub Markdown previews run Mermaid in a restricted sandbox without external network access or custom JS pack registration. To ensure icons render perfectly on GitHub, GitLab, and documentation portals, **pre-render** your diagrams to `.svg` or `.png` using `render-mermaid.mjs` and embed the resulting image file.

---

### 5.2 Font Awesome Icons (`fa:fa-*`)

Mermaid flowcharts natively embed Font Awesome Free icons directly inside node labels without additional configuration:

```mermaid
flowchart LR
    user["fa:fa-user Customer"] --> gateway["fa:fa-shield-halved API Gateway"]
    gateway --> db[("fa:fa-database Postgres")]
```

---

### 5.3 Unicode Emojis (Universal & Zero-Dependency)

Unicode emojis work out of the box in **all** Mermaid diagram types (Flowchart, Architecture, Sequence, State, GitGraph, Class, ER):

| Diagram Type | Example |
| --- | --- |
| **Flowchart** | `user["👤 User"] --> app["⚙️ App Service"] --> db[("🗄️ Database")]` |
| **Architecture** | `service app(server)[⚙️ API Node]` |
| **Sequence** | `Client->>Server: 🔐 Auth Request` |
| **State** | `[*] --> 🟡 Pending --> 🟢 Active --> 🔴 Suspended` |
