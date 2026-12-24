# JIHANKI — Relationship-led Memory Weave design

**Date:** 10 December 2026  
**Status:** Draft for owner approval — no runtime changes authorised yet  
**Branch:** game-design only  
**Milestones:** M14 contextual affordances; M15 state/ownership; M16 integrated archive-first slice  
**Implementation surface:** Existing index.html cabinet, CRT host, Atlas and machine-owned artifact window

## 1. Intent

Redesign the existing Memory Weave interaction so that visitors discover and follow the Uno-Misaki material through its actual archive relationships, rather than treating five records as a list of required objectives.

The two existing evidence-qualified connections remain unchanged:

1. **uno-misaki-two-views** — documentary relationship between **photo-251** and **photo-206**: two dated captures of the same named tunnel, without claiming a continuous passage or exact route.
2. **uno-misaki-field-to-work** — interpretive relationship among **daily-2026-07-25**, **sound-12** and **tunnel**: a dated field visit, a recording identified with that visit, and an audiovisual work. The existing caveat that the bicycle bell is not proven audible in the finished work remains visible.

The design changes how a visitor encounters and works with those relationships. It does not weaken what evidence is required before either relationship can be deliberately preserved.

## 2. Goals

- Once inside the existing Memory Weave trace, let the visitor start with any of its five canonical records, in any order. Keep every source independently reachable through ordinary PHOTO, search, Atlas and chronology.
- Make the selected record—not a global five-item task list—the visitor's current point of attention.
- Surface only source-backed relationships relevant to that record, using the existing typed relationship API and existing contextual Atlas routes.
- Let the visitor explore the two authored connections independently and in either order.
- Keep an explicit, deliberate act of preserving each connection; do not auto-confirm a relationship just because its endpoints were opened.
- Keep the resulting two Notebook discoveries source-linked, correctly truth-layered, idempotent and revisitable.
- Communicate what a connection establishes and what it does not establish.
- Retain exact return context through archive viewing, Atlas, CRT panels, HOME, reload and contextual re-entry.
- Keep the archive usable as an archive. No game completion is required to read any source.

## 3. Non-goals and anti-goals

- No third connection, new archive record, event, place assignment, source cluster, room, quest or collectible.
- No new relationship graph, source catalogue, visitor-history store, comparison engine or save namespace.
- No requirement to inspect all five records as a single milestone or in a prescribed order.
- No global progress percentage, five-step checklist, “missing sources” counter or reward for opening records.
- No automatic confirmation based only on co-location, shared place membership, browsing order or repeated visits.
- No stronger documentary claim than the current authored relationship and its evidence support.
- No changes to Three Marks, physical cabinet geometry, archive selectors, round-control mapping, COIN, HOME, MEMORY / PICK UP, shared audio or mute ownership.
- No removal of the Memory Weave CRT context or creation of a separate game page/modal.

## 4. Approaches considered

### A. Contextual relationship-led exploration — selected

Start from any canonical source record. Use the existing record profile/Atlas affordance to follow its typed relationships and preserve the exact source return. The Memory Weave CRT becomes a restrained index of the two existing authored connections, not a five-record work queue. Each connection is considered independently. Its source endpoints remain visible as evidence, and its preserve action becomes available only after that connection's own endpoint records have been opened.

**Trade-off:** a small amount of contextual guidance remains necessary to explain why a connection can or cannot yet be preserved. In return, there is no new selection state or migration.

### B. Visitor-built comparison tray

Let visitors select two or three records into a temporary comparison tray, then check whether that set matches one of the two authored connections.

**Trade-off:** offers more manual agency but adds selection state, removal/undo behavior, partial-set persistence questions and new interface complexity. It risks turning the same evidence requirements into a different form of checklist.

### C. Pure Atlas browsing with no in-game preservation action

Remove the explicit connection action and rely entirely on existing Atlas relationships.

**Trade-off:** simplest interaction, but loses the deliberate act that creates the two source-qualified Notebook discoveries and makes the current preservation behavior disappear rather than redesigning it.

**Decision:** use A. It preserves the strongest current behavior while removing the global sequence and task-list framing.

## 5. Proposed visitor experience

### 5.1 Entry and orientation

- The five records remain reachable through their normal archive routes and their existing canonical IDs.
- Once inside Memory Weave, any of the five may be the first source encounter. The visitor is never told to start at the portal photograph or to read all five before exploring.
- A record opened before game mode is entered remains freely readable, but is not silently credited as reviewed by the game engine. During an active trace, the existing memory-opened host bridge calls the engine's public viewArchiveRecord() API for the canonical source.
- The Memory Weave CRT introduces the two existing relationships as things that can be examined, with a short statement that the archive remains unchanged.
- Remove wording such as “Open each of the five archive records” and any aggregate READ x/5 or equivalent progress framing.

### 5.2 Follow from the current record

- The current source record remains the focus.
- Existing finite contextual affordances expose the record's typed relationships and relevant Atlas perspective. Generic related-record edges remain explicitly generic; place co-membership is not presented as a record relationship.
- Follow/Back behavior returns to the exact source record and previous Atlas lens/selection.
- The visitor may leave the Memory Weave context and continue through normal archive navigation without losing the current game or Notebook state.

### 5.3 Two independent relationship encounters

Each relationship is presented as a compact comparison proposition, with its endpoints and authored limitation:

**Two views of one passage**

- Sources: photo-251, photo-206.
- Claim: the same named tunnel was photographed on two dates.
- Limitation: this does not prove a continuous passage, capture order or a route through the tunnel.

**A visit becomes a work**

- Sources: daily-2026-07-25, sound-12, tunnel.
- Claim: the diary, field recording and audiovisual work have the authored field-to-work relationship.
- Limitation: the finished work is not proven to contain an audible bicycle-bell passage.

A visitor can work on either relationship first. The second relationship does not wait for the first to be completed.

### 5.4 Evidence gate and preservation

- Keep the engine's current per-connection rule: every endpoint in that one connection must have been opened before connectArchiveRecords(connectionId) can preserve it.
- Do not require unrelated endpoints. The two-photo connection must not depend on the diary, sound or work; the three-source connection must not depend on either tunnel photograph.
- Replace the current global “SOURCE RECORDS TO REVIEW” / five-source progress framing with connection-specific, plain-language availability. Do not enumerate missing items as a global to-do list.
- A visitor explicitly chooses to preserve a ready connection. Reading endpoints alone must not create a confirmed relationship or Notebook discovery.
- Successful preservation remains idempotent and creates exactly one Notebook entry with the existing source IDs, truth layer, caveats and authored discovery text.
- An already-preserved relationship remains available to revisit; repeating the action does not create another note.

### 5.5 Return and continuity

- Archive record close returns to the exact originating CRT scene/action or archive list item.
- Atlas close and Back to Atlas preserve their existing, distinct semantics.
- HOME exits to ordinary JIHANKI home without resetting the game save.
- Re-entry through PHOTO / FOLLOW RETURN TRACE restores the existing relationship and Notebook state.
- Save import/export, storage-unavailable messaging, Escape hierarchy, focus restoration and shared audio ownership remain unchanged.

## 6. Runtime and state ownership

| Concern                                           | Existing owner to retain                                                     |
| ------------------------------------------------- | ---------------------------------------------------------------------------- |
| Canonical records and authored relationship edges | Archive catalogue and JIHANKI_RELATIONSHIPS                                  |
| Contextual record actions and Atlas return        | data/experience/profiles.js, js/experience-runtime.js, machine Atlas adapter |
| Per-connection endpoint review and confirmation   | Classic JIHANKI_GAME_ENGINE / connectArchiveRecords()                        |
| Confirmed IDs and Notebook discoveries            | Existing version-1 game save and game engine                                 |
| CRT scene and action presentation                 | js/game/cabinet-host.mjs                                                     |
| Expanded reading/dialog/focus lifecycle           | Machine-owned #artifact via public machine API                               |
| Audio/mute                                        | JIHANKI_AUDIO only                                                           |

No new persistent state is expected. The five existing viewedArchiveRecordIds, two confirmedArchiveConnectionIds and two source-linked Notebook notes remain the data contract. Do not reinterpret “viewed” as “understood”.

## 7. Acceptance criteria

### Behavioral

- A visitor inside the trace can start with any one of the five canonical records; pre-entry archive browsing remains available but does not silently satisfy the in-game review gate.
- Both relationships can be explored independently and in either order.
- The two-photo relationship requires exactly its two endpoints; the field-to-work relationship requires exactly its three endpoints.
- An attempt to preserve either relationship before its own endpoints have been opened is rejected without changing state or Notebook.
- Opening all endpoints does not auto-confirm either relationship.
- Preserving a ready relationship creates one correctly sourced Notebook entry; repeating it is idempotent.
- Unknown connection IDs, fabricated endpoint IDs and invalid imported provenance continue to fail closed.
- No shared-place membership is promoted into a new relationship.

### Experience and accessibility

- The CRT no longer describes five records as a required sequence and presents no aggregate source-completion counter.
- Visitors can identify what a relationship claims, which sources support it and what remains unproven.
- The two relationship encounters are distinguishable without relying on colour, sound or motion.
- All actions have readable labels, keyboard/touch access, visible focus and a clear return.
- Required exploration and preservation remain possible with global audio muted and reduced motion enabled.
- The existing archive remains usable without entering Memory Weave.

### Regression and human evidence

- Preserve current engine tests for both connections, both valid orders, endpoint gates, save import, idempotency and Notebook provenance; add focused tests for independent connection scope and the absence of aggregate checklist state.
- Preserve desktop/mobile browser coverage for source return, Atlas return, Notebook persistence, HOME/re-entry, Escape/focus, reduced motion and mute.
- Re-run the exact-head archive and QA workflows.
- M16 human acceptance remains separate: an unfamiliar visitor must be able to choose a starting source, follow a meaningful relationship, explain the claim/limitation and return without step-by-step coaching. Automated browsing is not a substitute.

## 8. Implementation boundaries

- First inspect the current World schema, host action resolver, engine connection API, experience profiles, Atlas return contract and exact tests at the implementation HEAD.
- Use test-first changes. No runtime code before a failing test demonstrates the intended behavior.
- Prefer the smallest change to existing world/host presentation and contextual affordance dispatch. Do not introduce a generic comparison tray or a new state owner.
- Keep changes within the existing cabinet and branch game-design.
- Update the runtime map, M14/M16 acceptance notes and feature/agent tracking only where the implemented behavior actually changes.
- The existing host credits source views to the game engine only while game mode is active. Preserve that boundary unless an explicit later design decision approves a cross-mode encounter-state bridge; do not silently count pre-entry archive browsing or add a new persistent state model.

## 9. Calls made for this draft

- Preserve both existing authored connections and their exact documentary/interpretive distinction.
- Keep explicit visitor confirmation; do not auto-preserve on record view.
- Treat each connection as an independent evidence unit.
- Retain the existing Memory Weave CRT as a contextual index, but remove the five-record checklist and fixed sequence language.
- Do not redesign Three Marks as part of this slice.

**Approval requested:** approve this design as the implementation contract, or identify the one part that should change before an execution plan is written.
