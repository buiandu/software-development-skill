# PRD: <Epic Name>

## Epic Overview

- **Epic Name:** <Clear, outcome-oriented name>
- **Target Persona:** <Role, context, frequency of use>
- **Core Objective:** <Current state> -> <Desired state>. <Why now>
- **Success Metrics:** <Baseline or target>, <timeframe>, <measurement source>. If unknown: TBD (owner: <role>).
- **Out of Scope:** <1-3 items excluded from this epic>. Rationale: <reason for exclusion>.

## Assumptions & Dependencies

- <Assumption being validated>; depends on <system, team, or data source>.

## Open Questions

- <Question> — Owner: <role>. Blocking: <Yes/No>.

## Features

### F01 - <Feature Name>

- **Objective:** <Specific feature goal>
- **Problem Statement:** <Who is affected, pain point, cost of inaction>
- **Priority & Dependencies:** <Must-have / Should-have / Could-have>; depends on <feature, system, or decision>.
- **Key Capabilities:**
  - **C01 - <Capability Name>:** <Observable user behavior>
    - *Real-world example:* <Specific scenario>
    - *Edge case:* <Unusual condition and expected behavior>
  - **C02 - <Capability Name>:** <Observable user behavior>
    - *Real-world example:* <Specific scenario>
    - *Edge case:* <Unusual condition and expected behavior>
- **Business Rules:**
  - <Condition, precedence, limit, permission, failure behavior>
- **Feature Out of Scope:**
  - <Behavior or entity excluded from this feature>
- **Outcomes & Acceptance:**
  - **Definition of Done:**
    - [ ] <Observable deliverable or behavior>
  - **Test / Measurable Criteria:**
    - [ ] **Happy path:** <Valid input> -> <Observable result>
    - [ ] **Edge case:** <Boundary condition> -> <Observable result>
    - [ ] **Error:** <Invalid input or system error> -> <Error message and expected state>
    - [ ] **Permission:** <Unauthorized role> -> <Blocked action and notification>

## UI/UX

- **Placement:** <Screen or area>
- **Core Interactions:** <Primary user actions>
- **States:** Loading / Empty / Error / Success / Disabled / Permission denied
- **Responsive & Copy:** <Small screen behavior; key messages, labels, errors>

## Data & Integration

- **Inputs:** <Required data for feature operation>
- **Third-party Integrations (APIs):** <External services called>
- **Data Mapping:**

  | Field | Source | Validation | Notes |
  | ----- | ------ | ---------- | ----- |
  | <field> | <source> | <rule> | <note> |

- **Integration Contracts:** <Direction, payload, triggering event>
- **Failure Behavior:** <Timeout, retry, fallback, user notice>

## Handoff

- Task breakdown: use skill `kanban-task-breakdown`.
