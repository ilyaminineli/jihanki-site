# Proposed Experience Profile — Authoring Template

**Status:** Design template only. No production schema or runtime reader exists yet.  
**Target milestone:** M14 — Entity affordances and shared interaction runtime  
**Specification:** [Archive-to-Immersive-Sim Architecture](../superpowers/specs/2026-12-07-jihanki-archive-to-immersive-sim-architecture.md)

Use this template to propose optional interactions attached to a canonical entity. Do not create production JSON from this template until M14 defines the versioned schema, finite handler registry, validator and runtime integration. M12 defines the event/day/place/route model; M13 establishes catalogue compatibility and modular authoring.

## Profile identity

- **Profile ID:**
- **Schema version:**
- **Canonical entity type:**
- **Canonical entity ID:**
- **Canonical source path:**
- **Owner / reviewer:**
- **Status:** proposed / reviewed / accepted / deprecated

## Source and truth boundary

- **Truth layer:** documentary / attributed recollection-testimony / supported inference / uncertain / interpretive / fictional / visitor-authored
- **Evidence or relationship IDs:**
- **What the source establishes:**
- **What it does not establish:**
- **Editorial sidecar to consult (if applicable):**
- **Rights / consent / attribution considerations:**

The profile does not override the source record's truth or provenance. If the profile introduces fictional machine framing, state exactly where the fiction begins and ends.

## Affordances

For each proposed action:

| Field                | Description                                                                                 |
| -------------------- | ------------------------------------------------------------------------------------------- |
| Stable affordance ID | Unique within the profile                                                                   |
| Visitor verb         | Plain-language action such as Inspect, Follow, Compare, Listen, Locate, Preserve or Operate |
| Contextual label     | Action + target, understandable without internal game vocabulary                            |
| Target               | Canonical entity, relationship, place or machine component ID                               |
| Handler              | Proposed finite handler ID; do not invent runtime code                                      |
| Availability         | Readable conditions and required references                                                 |
| Result               | Observable response or navigation result                                                    |
| State effect         | Specific state that changes, if any                                                         |
| Persistence          | transient / encounter-local / visitor-local / authored                                      |
| Truth boundary       | What the result may and may not claim                                                       |
| Evidence basis       | Exact source IDs, export filenames, GPS accuracy or owner attribution, where relevant       |
| Time semantics       | Capture / event occurrence / day chapter / inscription / import, with precision and source  |
| Accessibility        | Keyboard/touch route, accessible name and non-audio alternative                             |
| Return path          | How to return to the source or previous context                                             |

## Human value test

- What curiosity does this affordance support?
- What can the visitor do here that a direct link or caption cannot do?
- What source material makes it appropriate?
- Could the same action be served by an existing owner (viewer, map, chronology, audio, Collection, receipts, Maintenance)?
- Is it understandable before activation?
- Does the result make the archive more meaningful without making it harder to navigate?
- What happens when the action is unavailable, repeated, reversed or interrupted?

## Validation requirements

- Every referenced ID resolves.
- The handler is in the approved finite registry.
- Availability and effects use the approved condition/state model.
- The result does not mutate canonical archive data.
- The action has a safe reset/recovery/return path.
- The profile does not duplicate source content or introduce executable code.
- The profile can be previewed in the existing JIHANKI cabinet.

## Review decision

- **Decision:** accept / revise / defer / reject
- **Reason:**
- **Reviewer and date:**
- **Task / milestone ID:**
