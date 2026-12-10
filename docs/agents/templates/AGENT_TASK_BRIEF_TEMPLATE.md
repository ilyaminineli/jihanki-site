# JIHANKI — Agent Task Brief

## Assignment

- **Task ID:**
- **Milestone ID (M11–M17):**
  - M11 — Evidence and event reconciliation
  - M12 — Event, day, place and route model
  - M13 — Modular archive catalogue and authoring foundation
  - M14 — Entity affordances and shared interaction runtime
  - M15 — Deterministic machine and environmental systems
  - M16 — Integrated archive-first immersive-sim slice
  - M17 — Human acceptance, stewardship and careful expansion
- **Agent role:**
- **Accountable lead:**
- **Priority:**
- **Status:** proposed / assigned / in progress / review / accepted

## Owner-correction review

- **Correction briefs index reviewed:** docs/implementation/owner-correction-briefs/README.md
- **Related owner-correction brief IDs:**
- **Related correction item IDs:**
- **Unresolved items this task will address:**
- **Conflicts with older docs/design/contracts found:**
- **How the correction will be implemented and verified:**

Before writing this brief, inspect every owner-correction brief relevant to the feature, files, UI, user flow or acceptance criteria. These are actionable owner decisions; a relevant brief supersedes older conflicting docs and handoffs. Do not duplicate its issue list. Record the exact brief/item IDs and make task acceptance criteria address the selected corrections. If none applies, state that the folder was reviewed and no relevant brief was found.

## Goal

Describe one independently deliverable outcome and name its milestone gate. State why it matters to the archive-first living world. Do not describe a second application or assume all archive records need a game mechanic.

## Authoritative inputs

- Main milestone and gate:
- Architecture / execution plan section:
- Bible / machine-world / gameplay-direction sections:
- Owner-correction brief IDs:
- Repository files:
- Archive record IDs / media IDs / document IDs:
- Event/day/place/route IDs, if relevant:
- External research sources (include URL, publisher and access date):
- Owner confirmations already received:

## Scope

### Allowed paths

-

### Forbidden paths

-

### Expected deliverables

-

## Evidence, event and location integrity

- **Canonical source records and stable IDs:**
- **Evidence basis for each proposed factual change:**
- **Truth layer:** documentary / recollection-testimony / supported inference / uncertain / interpretive / fictional / visitor-authored
- **Date type:** capture / event occurrence / day chapter / inscription or depicted date / document creation / import
- **Date precision and source:**
- **Location precision:** exact point / venue / district / city / region / unknown
- **GPS filename, coordinates, altitude and accuracy (when relevant):**
- **Possible timestamp/GPS conflicts:**
- **Owner confirmation required:** yes / no
- **Exact question(s) awaiting owner confirmation:**
- **Unresolved fields that must remain unknown:**

Do not write a candidate date, location, person, event identity, route or relationship into canonical data until it is supported by direct evidence or the owner has confirmed it with the attribution recorded. A response of "I don't remember" is valid and must not be replaced with a guess.

## Machine-host integration

- Existing cabinet surface/control that hosts this work:
- How it appears inside the existing CRT/cabinet application:
- Confirmation that it does not create a separate page, app shell, iframe or external game destination:
- Relevant clauses in docs/project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md:

## Contract and dependencies

- Public API or data contract:
- Required inputs:
- Expected outputs:
- Integration owner:
- Dependencies and their status:
- Generated files/indexes/manifests affected:

## Artistic and archival constraints

- Relationship to the vending-machine world:
- Provenance / rights / consent:
- Documentary content remains read-only from game systems:
- Visitor-local state / persistence / privacy:
- Mobile and accessibility requirements:
- Audio/mute/reduced-motion alternatives:
- Return, cancellation, failure and recovery behavior:

## Acceptance criteria

- [ ] Observable outcome is implemented or documented as specified.
- [ ] No unapproved archive or media mutation.
- [ ] Stable IDs and source paths are preserved unless an approved migration explicitly requires a change.
- [ ] Canonical source content is not duplicated into game/experience data.
- [ ] Any proposed affordance references canonical entity/relationship IDs and a finite approved handler.
- [ ] No executable content, arbitrary script or runtime LLM prompt is embedded in data.
- [ ] Date precision, provenance, uncertainty and truth-layer boundaries are preserved.
- [ ] Event, day and place references follow the approved M12 contract where applicable.
- [ ] Mobile, keyboard and assistive-technology behavior is addressed.
- [ ] Mute and reduced-motion paths are addressed where relevant.
- [ ] Failure, back, return and recovery paths are defined.
- [ ] Relevant tests and evidence are supplied with exact results.
- [ ] No forbidden path was modified.
- [ ] Gameplay remains inside the original JIHANKI cabinet application.

## Verification

- Commands run:
- Exact results:
- Automated tests:
- Browser/device/viewport:
- Manual test steps:
- Human/owner test evidence:
- Screenshots / recordings:
- What was not tested:

## Tracking and integration

- **Feature IDs:**
- **Board row:** docs/agents/WORK_BOARD.md
- **Registry entries:** docs/agents/FEATURE_REGISTRY.md
- **Persistent role handoff:** docs/agents/handoffs/<role>.md
- **Visitor access path / visibility states:**
- **DOM IDs, runtime APIs and data IDs:**
- **Base branch:** game-design
- **Base branch HEAD SHA:**
- **Resulting commit SHA(s):**
- **Changed paths:**
- **Tests actually run and evidence:**
- **Unverified behavior / blockers / next owner:**

A task is not complete until its role handoff records the actual changed paths and evidence. The Integration Coordinator alone updates the shared Work Board and Feature Registry.

## Handoff

- Base branch and SHA:
- Resulting commit SHA(s):
- Changed paths:
- Assumptions:
- Known limitations:
- Unresolved questions:
- Next owner and exact action:

## Correction closeout

- **Correction item status after this task:** OPEN / IN_PROGRESS / BLOCKED / SOLVED / DEFERRED
- **Implementation commit SHA:**
- **Automated tests and exact results:**
- **Browser/device/viewport evidence (required for UI corrections):**
- **Updated original brief ledger:** yes / no / not applicable

SOLVED requires implementation and acceptance evidence, not merely a documentation edit or code commit. DEFERRED is not SOLVED.

## Branch lock

All writes use the shared game-design branch only. Do not create or use agent-specific, feature, integration, temporary or PR branches. Do not write to main. If the environment cannot guarantee the target branch, stop before editing and report the blocker.
