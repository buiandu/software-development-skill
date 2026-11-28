# PRD: <Epic Name>

## Epic Overview

- **Epic Name:** <Clear, outcome-oriented name>
- **Target Persona:** <Role, context, frequency of use>
- **Core Objective:** <Current state> -> <Desired state>. <Why now>
- **Success Metrics:** <Baseline or target>, <timeframe>, <measurement source>. If unknown: TBD (owner: <role>).
- **Out of Scope:** <1-3 items excluded from this epic>. Rationale: <reason for exclusion>; impact: <affected personas>.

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
    - *Error example:* <Input error or system fault and expected behavior>
    - *Permission example:* <Blocked unauthorized role and message>
    - *Limit example:* <Boundary threshold and behavior at/beyond limit>
  - **C02 - <Capability Name>:** <Observable user behavior>
    - *Real-world example:* <Specific scenario>
    - *Edge case:* <Unusual condition and expected behavior>
    - *Error example:* <Input error or system fault and expected behavior>
    - *Permission example:* <Blocked unauthorized role and message>
    - *Limit example:* <Boundary threshold and behavior at/beyond limit>
- **Business Rules:**
  - <Condition, precedence, limit, permission, failure behavior>
  - **Audit Rules:** <Events logged, visibility, retention period>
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
    - [ ] **Limit:** <Count, time, or frequency threshold> -> <Behavior at and beyond limit>
    - [ ] **Recovery:** <Outage or interruption> -> <System recovery and final state>

## UI/UX

- **Placement:** <Screen or area>
- **Core Interactions:** <Primary user actions>
- **States:** Loading / Empty / Error / Success / Disabled / Permission denied
- **Responsive & Copy:** <Small screen behavior; key messages, labels, errors>
- **Accessibility & Keyboard:** <WCAG level, focus order, keyboard shortcuts>
- **i18n / Localization:** <Supported languages, number/date formatting, string length tolerance>
- **Design References:** <Figma link or asset names>

## Data & Integration

- **Inputs:** <Required data for feature operation>
- **Third-party Integrations (APIs):** <External services called>
- **Data Mapping:**

  | Field | Source | Validation | Notes |
  | ----- | ------ | ---------- | ----- |
  | <field> | <source> | <rule> | <note> |

- **Integration Contracts:** <Direction, payload, triggering event>
- **Failure Behavior:** <Timeout, retry, fallback, user notice>
- **Retention & Privacy:** <Retention period, PII handling, access controls>
- **Volume & Latency:** <Expected volume, p95/p99 targets, rate limits>
- **Observability:** <Logs, metrics, alerts, dashboard links>

## Risks & Mitigations

| Risk | Likelihood | Impact | Mitigation |
| ---- | ---------- | ------ | ---------- |
| <risk> | <low/medium/high> | <low/medium/high> | <mitigation> |

## Rollout & Rollback

- **Rollout Strategy:** <Feature flag, percentage rollout, or canary group>
- **Rollback Trigger:** <Error rate threshold or signal triggering revert>
- **Monitoring Owner:** <role>

## Analytics Events

| Event | Trigger | Properties | Purpose |
| ----- | ------- | ---------- | ------- |
| <event> | <trigger> | <properties> | <purpose> |

## Non-functional Requirements

- **Performance:** <Measurable target or TBD (owner: <role>)>
- **Security:** <Target or control requirement>
- **Privacy:** <PII handling, consent, retention>
- **Accessibility:** <WCAG level or specific criteria>
- **Availability:** <SLA or fault tolerance target>

## Traceability Matrix

| Capability | Success Metric | DoD Item | Test Criterion |
| ---------- | -------------- | -------- | -------------- |
| C01 | <metric> | <DoD item> | <test criterion> |

## Sign-off

| Role | Name | Date | Status |
| ---- | ---- | ---- | ------ |
| Product | <name> | <date> | <pending/approved> |
| Design | <name> | <date> | <pending/approved> |
| Engineering | <name> | <date> | <pending/approved> |
| QA | <name> | <date> | <pending/approved> |

## Handoff

- Task breakdown: use skill `kanban-task-breakdown`.
