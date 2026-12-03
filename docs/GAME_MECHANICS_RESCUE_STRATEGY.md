# JIHANKI — Ruthless Game Mechanics Audit & Rescue Strategy

**Repository:** ilyaminineli/jihanki-site  
**Reviewed branch:** game-design  
**Audited source snapshot:** 1551c612be32327cabba9b2bd7f425d32442f9a6 (2 December 2026)  
**Review basis:** Active source, authored world data, test structure, current design contracts, QA and GitHub Actions evidence available at the audited snapshot.  
**Scope:** Design audit and proposed rescue strategy only. No gameplay code or existing design decision was changed by this document.

> **Executive verdict:** JIHANKI has a distinctive and defensible artistic premise, and the current cabinet integration is real. The implemented playable slice is still too small and mechanically shallow to support the ambition of a sustained art game. It currently behaves more like a carefully presented, deterministic interactive investigation prototype than a compelling game with a durable reason to keep playing. The project is salvageable. The correct move is a structural redesign of the existing vertical slice, not a larger feature set.

---

## Post-audit implementation update — 3 December 2026

This document is a historical design audit of source snapshot 1551c612be32327cabba9b2bd7f425d32442f9a6 (2 December 2026). Its statements that the game contained only two fictional scenes, used photo-02 as its sole archive anchor, and lacked a playable archive-led relationship thread describe that audited snapshot; they are not current branch status.

Since that audit, the live branch has added Memory Weave inside the existing CRT, with five canonical Uno-Misaki records, two authored and truth-layered connections, endpoint-view gating, idempotent confirmation, and source-linked game Field Notebook persistence. Three Marks has also been revised into a causal fictional mechanism. Exact-head CI/browser evidence is recorded in docs/ARCHIVE_DRIVEN_GAMEPLAY_EXECUTION_PLAN.md.

The audit's structural caution remains relevant: a working source graph is not proof of compelling play. The current problem is now whether a first-time visitor discovers and understands the existing mechanism and archive thread, interprets the truth layers correctly, and wants to revisit the resulting Notebook discovery. The recommended next step is uncoached player evaluation and targeted correction, not immediate expansion into another trace or more scenes.

## 1. Executive verdict

### The blunt assessment

The strongest idea is not “a vending machine with a game inside it.” It is the more specific proposition already expressed by the project: **the archive is the world, the cabinet is the instrument, and the player discovers relationships by operating a machine that stores, returns, and connects memory.**

That proposition is coherent, recognisable, and unusually well matched to the existing archive. The original JIHANKI cabinet is also genuinely integrated as the player-facing environment. The implementation does not need a separate game shell, replacement application, or conventional RPG structure.

The weakness is the gap between that identity and the amount of meaningful play currently supported by the authored slice. The current world contains two fictional scenes, two fictional game objects and one optional investigation. Most interactions record that an action happened, display a short response, or set a Boolean flag. The Five Marks update has made the central investigation more mechanically complete than its earlier three-interaction version, but its five requirements are still mostly a checklist of recorded states. The player is not yet making a sufficiently rich inference about a machine whose behaviour can be understood, tested, and changed.

The machine can acknowledge actions. That is not the same as making actions interesting.

### Overall verdict table

| Dimension                                 | Verdict                                    |                   Severity | Confidence |
| ----------------------------------------- | ------------------------------------------ | -------------------------: | ---------: |
| Distinctive identity and artistic premise | Healthy                                    |                          — |       High |
| Existing-cabinet integration              | Healthy at source level                    | Medium verification caveat |       High |
| Active engine and state model             | Functional foundation                      |                     Medium |       High |
| Core loop                                 | Underdeveloped / weak                      |                       High |       High |
| Three Marks investigation                 | Salvageable, not yet a satisfying puzzle   |                       High |       High |
| Exploration and discovery                 | Underdeveloped                             |                       High |       High |
| Inventory and collection                  | Weak as gameplay; useful as context        |                     Medium |       High |
| Waiting interactions                      | Redundant no-op                            |                     Medium |       High |
| Control grammar                           | Inconsistent across scenes                 |                     Medium |       High |
| Feedback and status display               | Improved, but still mostly procedural      |                     Medium |       High |
| Archive-to-game relationship              | Too thin for the stated identity           |                       High |       High |
| Persistence and domain separation         | Healthy architecture, browser-local limits |                          — |       High |
| Long-term replayability                   | Not demonstrated                           |                       High |       High |
| Release/validation readiness              | Not ready                                  |                       High |       High |

### Is it currently worth playing as a game?

**Not yet as a sustained game.** It may be worth exploring as a short interactive art/archive experience, and the cabinet itself has value beyond the game slice. But if the intended promise is a compelling art game that sustains curiosity beyond the first few interactions, the current two-scene slice does not yet demonstrate that promise.

This is not a verdict that the concept is bad. It is a verdict that the concept is currently stronger than the play it produces.

---

## 2. Audit method and evidence boundary

The review follows the supplied ruthless-design brief: source code and authored data take precedence over descriptions of intended functionality. Existing design documents are used to understand the approved direction, not as proof that a feature works.

The audited tree is identified by commit 1551c612be32327cabba9b2bd7f425d32442f9a6. The Work Board and integration reconciliation documents describe the immediately preceding source audit at bb21e5158e33f28f83572d6c128c5c1b3d3e3379, followed by documentation-only commits. The latest Actions run 1629 checked out the 1551c612 snapshot. No local checkout or independent local Node test run is claimed in this report.

### Evidence labels

- **Verified in source:** the implementation or authored data is present and its behavior can be traced to code.
- **Automated evidence:** a test or workflow exercised the stated behavior at a named commit. This does not prove player enjoyment.
- **Documented but not independently verified:** a project record describes the behavior, but the available evidence does not establish it on the current snapshot.
- **Unverified:** physical-device, assistive-technology, audio, or unfamiliar-player testing has not been evidenced.

A passing source-contract test is not proof of compelling gameplay. A browser flow that completes successfully is not proof that a first-time player understands or enjoys it.

---

## 3. Actual implementation overview

### 3.1 What is actually running

The canonical player-facing application is index.html. Its physical cabinet, CRT, archive selectors, COIN, HOME, MEMORY / PICK UP, and artifact window remain present. The game host is mounted into the existing CRT content. game.html is treated by the repository as a historical prototype, not as the approved play destination.

The active integration path is:

1. index.html loads the existing machine/archive scripts and the game engine.
2. js/game-engine.js exposes JIHANKI_GAME_ENGINE.create().
3. js/game/cabinet-host.mjs creates and connects the engine to the cabinet.
4. data/game/world.json supplies the current scenes, hotspots, objects and quest.
5. js/game-state.js, js/game-conditions.js and js/game-save.js define state, condition evaluation and persistence.
6. js/machine.js remains the owner of machine-level transitions, transactions, shared artifact-window lifecycle and public game-dialog operations.

This is the right architectural direction for this project. It allows the game to be modular internally while keeping the established cabinet as the actual player-facing world.

**Relevant evidence:** index.html; js/game/cabinet-host.mjs; js/game-engine.js (create, makeSnapshot, commit); js/game-state.js (createInitialState); js/game-conditions.js (evaluateCondition / evaluateConditions); js/game-save.js (load / save / migrate); js/machine.js (openGameDialog / closeGameDialog / exitGameMode).

### 3.2 Implemented, partial, and conceptual

| Feature                                                 | Current status                                | Evidence / limitation                                                                                                                              |
| ------------------------------------------------------- | --------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| Canonical game entry inside JIHANKI                     | Implemented in source                         | index.html loads the engine and cabinet host; README and the Machine Integration Contract make this the only approved player-facing application.   |
| PHOTO → photo-02 → FOLLOW RETURN TRACE                  | Implemented in source                         | The record viewer and host provide contextual entry into the Forecourt without changing browser page. Browser automation has exercised this route. |
| Cabinet Forecourt and Return Channel                    | Implemented in source                         | Two scene definitions in data/game/world.json render into the CRT.                                                                                 |
| Scene hotspots and transitions                          | Implemented in source                         | Engine validates current scene exits and executes inspect, enter and other actions.                                                                |
| Carbon Slip pickup and Pocket                           | Implemented in source                         | Game object enters game-local inventory through the machine's MEMORY / PICK UP arbitration.                                                        |
| Object inspection                                       | Implemented in source                         | Pocket details resolve one selected object and use the existing machine-owned artifact window.                                                     |
| Three Marks five-condition gate                         | Implemented in current world/engine source    | World data defines five completion conditions; compare re-evaluates conditions at activation time.                                                 |
| Text-first mechanism readout and missing-step guidance  | Implemented in source                         | cabinet-host.mjs derives displayed slip, plate, pipe and relay states.                                                                             |
| Game save, backup, recovery, import/export/reset        | Implemented in source                         | Game-specific save API and keys are separate from archive collection and transaction data.                                                         |
| Field Impression                                        | Implemented in source; scope decision pending | recordImpression() and host form persist an interpretive entry to the game-local notebook. JH-OWN-001 remains blocked in the Work Board.           |
| Archive relationship graph                              | Exists elsewhere in the application           | Relationship data/API is present, but the current game-world slice barely uses it as a source of playable decisions.                               |
| Long-term machine memory / visitor path                 | Partially represented                         | Local event and visit state exist; a sustained, consequential return loop is not demonstrated by the current two-scene content.                    |
| Multiple investigations / sustained progression         | Not implemented in the current authored slice | Current world contains one optional quest. Future traces remain proposals.                                                                         |
| Meaningful replay variation                             | Not demonstrated                              | No distinct paths, alternate outcomes or content variation are authored in the current slice.                                                      |
| Actual audible clue playback as proof of “heard”        | Not what the condition records                | sound-heard records selection of LISTEN; it does not establish that the user heard actual playback. The written/visual clue is authoritative.      |
| Physical-device comfort and unfamiliar-player enjoyment | Unverified                                    | Browser automation is not a substitute for handset, cabinet, screen-reader, audio or first-time-player evidence.                                   |

### 3.3 The two-engine-generation problem

The repository contains both the active canonical engine and older ES-module code under js/game/ (including core.mjs and app.mjs). The player-facing index loads js/game-engine.js and js/game/cabinet-host.mjs. The old ES-module core and app are still relevant to some older tests and historical implementation paths, but they are not the canonical path loaded by index.html.

This creates a maintenance and test-contract risk: a test can pass against an old model while the live host has changed, or fail because it still expects an obsolete contract. The project should clearly label the production runtime and the legacy/test harness, then make tests target the public engine and canonical host. Do not delete the older modules without a usage and history audit.

---

## 4. Current gameplay loop

### 4.1 What a player currently does

The practical visitor route is:

1. Arrive at the normal JIHANKI cabinet.
2. Select PHOTO and open canonical record photo-02.
3. Follow the return trace to the CRT Forecourt.
4. Inspect the cabinet face, open the linked photograph, listen to the forecourt hum, retrieve the Carbon Slip through MEMORY / PICK UP, or enter the Return Channel.
5. In the Return Channel, inspect the relay plate, listen at the pipe, use the slip in the slot, operate the cooling relay, compare the marks, or wait.
6. Open Pocket / Notebook / Status as needed.
7. Complete the optional Three Marks condition set and receive a fictional Return-Channel Rubbing / notebook discovery.
8. Return to the Forecourt, leave via HOME, or browse the archive and use BACK TO TRACE to return to the saved game scene.

The loop is coherent as a route through the machine. The weakness is what the player learns and decides during that route.

### 4.2 Current action economy

| Action                     | Current consequence                                               | Design assessment                                                                     |
| -------------------------- | ----------------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Inspect cabinet face       | Records an inspected hotspot and displays authored response       | Useful as orientation, but the current response is one-time descriptive text.         |
| Open photo-02              | Opens a canonical archive record                                  | Strongest archive connection in the current slice.                                    |
| Retrieve Carbon Slip       | Adds a fictional object to game-local inventory                   | A tangible step, but its purpose is mostly deferred to one later use.                 |
| Listen at forecourt        | Records the selected interaction and shows a short response       | Atmosphere, not yet a meaningful decision.                                            |
| Enter Return Channel       | Changes scene                                                     | Useful spatial progression, but only two linked scenes exist.                         |
| Inspect relay plate        | Records that the hotspot was inspected                            | Necessary evidence flag, but does not by itself reveal a choice or alter the machine. |
| Listen at return pipe      | Records a sound-heard event and gives written pulse text          | Accessible clue acknowledgement, not proof of audible playback.                       |
| Use Carbon Slip            | Records object/target use and sets carbon-slip-seated             | A real required action in the latest world data; currently a single Boolean result.   |
| Operate cooling relay      | Toggles cooling-relay-on                                          | The clearest state-changing action, but it is binary.                                 |
| Compare marks              | Checks conjunctive quest conditions and records completion/reward | A gate on collected conditions; not yet a rich comparison process.                    |
| Wait                       | Records the wait action; authored response says nothing changes   | No-op. Not meaningful gameplay.                                                       |
| Pocket / Notebook / Status | Exposes state, object, notes and save tools                       | Useful supporting interface, but not a substitute for gameplay decisions.             |

### 4.3 Core-loop diagnosis

The player can understand the operational instructions: retrieve, inspect, listen, seat, operate, compare. But this ordering risks becoming an interaction checklist rather than a puzzle.

The five conditions are:

1. Carbon Slip collected.
2. Relay plate inspected.
3. Pipe LISTEN interaction recorded.
4. Carbon Slip seated.
5. Cooling relay active at comparison time.

The engine's comparison re-checks the conditions when the player activates COMPARE, including the live relay flag. This is an improvement over the earlier three-condition implementation, where the slip seating and relay operation were not required.

However, the current condition model still says, in effect: “Did the player perform these actions, and is this Boolean flag true?” It does not yet prove that the player understood a relationship between multiple possible signal patterns, relay configurations, and the slip's alignment. A valid state is authored as a checklist conjunction. The relay is an on/off toggle; the successful state is simply active. The player does not appear to test distinct hypotheses or compare competing explanations.

**Root cause:** the design currently treats causal puzzle design as adding required event flags. The missing layer is not more state variables for their own sake; it is a clearly authored relationship that the player can infer, manipulate and verify.

---

## 5. Critical mechanics audit

### 5.1 Three Marks — the central investigation

**Verdict:** Salvageable, underdeveloped.  
**Severity:** High.  
**Confidence:** High for code/data behavior; medium for projected player response until playtested.

**Current implementation:** data/game/world.json defines the Carbon Slip, relay marks, return pipe, cooling switch and COMPARE hotspot. The quest uses five completion conditions. js/game-engine.js performAction() checks quest readiness and evaluates the full condition set again immediately before completion. cabinet-host.mjs renders four mechanism-state rows and lists missing actions.

**Likely intention:** turn the physical machine's marks, slip, pipe signal and relay into a small, tactile investigation that can only exist in JIHANKI.

**What works:** the pieces belong to one coherent mechanism; the slip is a physical object in the fictional world; the player must now use it; relay state is rechecked at comparison; written feedback prevents sound from being a mandatory gate; a completed investigation leaves a trace.

**What still fails:** the required conditions are primarily action acknowledgements. The pipe clue is a written “three pulses / pause” sequence; the relay is binary; the slip is seated by a use action; COMPARE checks a conjunction. The player does not yet have to determine among meaningful alternative configurations, explain why the chosen state is correct, or learn something that changes the world beyond “quest complete.” The current data does not describe an explicit multi-position mapping from marks to relay states. Do not invent such a mapping during implementation: author and validate the signal logic first.

**Likely player experience:** a first-time player may initially enjoy the odd service diagram and the tactile sequence. Once they discover that the goal is to complete five listed states, they may stop interpreting the machine and start filling in the missing checklist. When the relay becomes a single on/off requirement, the “solution” risks being obvious rather than deduced.

**Decision:** retain the motif and interaction components. Redesign the actual inference. The player should compare evidence, operate a mechanism with a comprehensible state, observe an outcome, and be able to distinguish a wrong or incomplete hypothesis from a correct one. Keep wrong states safe and reversible. The solution must be deterministic and readable with sound muted.

### 5.2 Inspection and listening

**Verdict:** Weak but useful support mechanics.  
**Severity:** Medium.  
**Confidence:** High.

Inspect and listen currently record that a hotspot was used. They can add evidence and notebook notes, but repeated interaction largely repeats a description or leaves the state unchanged. LISTEN is an interaction event, not a guarantee of actual audible playback.

These verbs can serve the intended experience when they reveal different evidence or make a comparison possible. They become filler when the player clicks every hotspot because the interface presents them, without a meaningful difference in what is learned.

**Decision:** preserve inspect/listen as interaction verbs, but require each important hotspot to do at least one of three things: reveal evidence, change the player's interpretation, or affect a later operation. Remove or demote decorative hotspots that do none of these.

### 5.3 Waiting

**Verdict:** Redundant; remove as a progression mechanic.  
**Severity:** Medium.  
**Confidence:** High.

Both scene definitions contain wait hotspots. Their authored responses explicitly state that nothing changes. In the active engine's default action path, wait is recorded as a performed action; no time system, world simulation, state change, or timed consequence is evident from the current slice.

This is not meaningful pacing. It is a clickable no-op that occupies a physical control position and contributes to the impression that the scene is interactive without adding a decision.

**Decision:** remove WAIT from the playable control set or convert it into a clearly non-progression pause/observation affordance only if actual player testing supports it. Do not add an arbitrary timer, forced waiting or a “wait until something happens” system to justify the verb.

### 5.4 Inventory and object use

**Verdict:** Salvageable but underdeveloped.  
**Severity:** Medium.  
**Confidence:** High.

The Carbon Slip has a clear use target and is required for the investigation. The reward object, Return-Channel Rubbing, is added to the game-local inventory/notebook after completion. This is better than a generic collectible with no purpose.

The limitation is that the current slice has only two fictional objects and a single designed use relationship. Inventory is currently more a record of progress than a source of experimentation. The reward is primarily a completion token; no second use or new interpretive route is authored.

**Decision:** keep the game Pocket because it supports physical object continuity and close inspection. Do not add collectible volume. Every object must have a clear use, evidence role, interpretive role, or source relationship. If an object only increments an inventory count, it does not justify existing.

### 5.5 Exploration and scene transitions

**Verdict:** Underdeveloped.  
**Severity:** High.  
**Confidence:** High.

Two scenes provide a small surface/interior contrast and a return route. The current navigation is legible enough to test, but it does not yet create exploration in the richer sense of discovering a place, finding alternate routes, or changing the understanding of an existing place. It is essentially one threshold into one service view and back.

The strongest opportunity is to make the archive itself generate the next investigation. A new scene should emerge because the player followed a verified record relationship, chronology, sound, place or memory trace — not because the design needs another room.

**Decision:** keep the two-scene slice until it is mechanically satisfying. Expand only through one source-grounded trace that adds an actual new inference and reuses the existing archive relationship, chronology, map and record systems.

### 5.6 Archive relationships and provenance

**Verdict:** Major identity opportunity, currently underused.  
**Severity:** High.  
**Confidence:** High for current world data; medium on the full archive's future suitability.

The README and owner-approved Gameplay Direction describe the archive as the source material and world. The current game world names photo-02 as its sole archive record anchor. The Carbon Slip and Return-Channel Rubbing have empty sourceRecordIds arrays. The project has separate typed record/place/trail relationships, but the current game slice does not yet make those relationships the engine of discovery.

This is the largest missed opportunity. If the puzzle could be moved unchanged into an unrelated abandoned laboratory game by changing a few labels, it is not yet sufficiently JIHANKI-specific.

**Decision:** do not invent connections. Choose one existing, verified relationship cluster; retain provenance and truth layers; turn a comparison between actual archive fragments into the reason for a new machine interaction. Documentary, recollection, interpretation and fiction must remain distinguishable.

### 5.7 Control grammar and physical action bank

**Verdict:** Functional but inconsistent; requires redesign and physical validation.  
**Severity:** Medium.  
**Confidence:** High for source mapping; medium for ergonomic impact.

The eight round controls are a separate bank from the original eight archive selectors. The active host assigns different scene-specific meanings. For example, button 4 is SEAM / enter in Forecourt but COOLING / operate in Return Channel; button 5 is WAIT in Forecourt but COMPARE in Return Channel. Accessible names and titles are updated, which is better than silent unlabeled behavior, but the physical position does not maintain a stable verb.

This creates a memory burden: a player learns the cabinet, changes scene, then has to relearn what a button means. The existing Gameplay Direction proposes stable verbs per physical position, with scene-specific targets, while allowing actions to be unavailable when they have no meaningful target. That is a better testable direction, not yet a settled physical design.

The recorded browser-emulated round controls measure approximately 36.38 × 34.92 CSS pixels on desktop and 27.07 × 25.99 on mobile. The mobile target is a serious touch-comfort concern; physical-device acceptance remains open. Do not infer that Chromium tap activation proves comfortable real-world use.

**Decision:** prototype the stable action grammar on the actual cabinet layout. Do not force eight actions into every scene. Keep the original tall archive selectors unchanged. Make the active action's purpose visible in the CRT and preserve complete accessible names.

### 5.8 Feedback, clarity and truth layers

**Verdict:** Improved foundation; player comprehension unverified.  
**Severity:** Medium.  
**Confidence:** High for source; low-to-medium for usability.

The CRT now shows scene identity, fictional truth label, orientation disclosure, hotspots, a four-part mechanism state, quest summary and a live status announcement. Pocket details, Notebook history and Save Tools use the existing artifact window. The host escapes dynamic text and delegates the shared dialog lifecycle to js/machine.js.

These are sound interface decisions. They make state more legible and keep extended reading out of the compact CRT. But the design still risks explaining a checklist rather than helping a player infer the machine's behavior. Good status text cannot make an uninteresting decision interesting.

**Decision:** retain the two-surface CRT/artifact hierarchy. Improve the content of feedback so that it explains observed cause and consequence, not only the next missing step. Validate with an unfamiliar player without handing them this document.

### 5.9 Notebook and Field Impression

**Verdict:** Useful identity support; scope unresolved.  
**Severity:** Medium.  
**Confidence:** High for implementation, high for unresolved decision.

The active engine can add authored notebook discoveries and visitor-authored Field Impressions. The latter are labelled interpretive and stored in game-local save state, not canonical Notes. This distinction protects archive integrity.

The Work Board marks JH-OWN-001 as blocked pending an explicit owner decision on whether Field Impression belongs in the frozen slice. The feature must not be expanded or treated as approved scope until that decision is made. Even if retained, writing a note should deepen a discovery, not become a required journaling chore.

**Decision:** preserve the data-domain separation. Obtain the owner decision. Do not add prompts, note quotas, journal scoring or mandatory personal writing.

### 5.10 Persistence, machine integration and architecture

**Verdict:** Healthy technical foundation, with validation work outstanding.  
**Severity:** Medium release risk; not a core design defect.  
**Confidence:** High.

Game save state has its own namespace, versioning, migration, backup/recovery, import/export and reset logic. Archive Collection, transaction receipts, credits and stock remain machine/archive-owned. HOME exits game mode without being a game currency or progression mechanic; BACK TO TRACE restores the in-machine investigation. The public machine-owned openGameDialog/closeGameDialog adapter reuses the existing artifact window and carries focus/audio lifecycle responsibilities.

Keep these boundaries. They are part of the project's identity and integrity.

The existence of both js/game-engine.js and older js/game/core.mjs / app.mjs paths needs clearer test ownership. The live page loads the former with cabinet-host.mjs. Tests and handoffs must not confuse old harness expectations with active runtime behavior.

**Decision:** do not rewrite machine.js or replace the engine to solve a gameplay problem. Keep the current public interfaces and use focused changes to world data, engine conditions and cabinet rendering. Complete the ownership and validation tasks already identified before further refactoring.

---

## 6. Severity-ranked problem register

| ID    | Problem                                                                                                           | Severity | Category                 | Why it matters                                                                              | Confidence |
| ----- | ----------------------------------------------------------------------------------------------------------------- | -------: | ------------------------ | ------------------------------------------------------------------------------------------- | ---------- |
| GM-01 | The loop is a short chain of hotspot acknowledgements and one optional investigation, not yet a durable game loop |     High | Design                   | The player has little reason to keep returning after the one investigation is completed     | High       |
| GM-02 | Five-condition puzzle is still mostly a checklist of Boolean/event conditions                                     |     High | Design                   | The player can follow instructions without meaningfully inferring a machine relationship    | High       |
| GM-03 | Archive relationships barely drive the current playable slice                                                     |     High | Design/content           | The central “archive as world” identity is not yet the cause of most gameplay decisions     | High       |
| GM-04 | Only two scenes, two fictional objects and one optional quest are authored                                        |     High | Scope/content            | This is a vertical-slice prototype, not enough depth for a sustained experience             | High       |
| GM-05 | Wait actions are explicit no-ops                                                                                  |   Medium | Design                   | They consume interaction attention without producing a choice, information or change        | High       |
| GM-06 | Round-button physical positions change primary meanings across scenes                                             |   Medium | UX/design                | The player must relearn the control bank and may not build a stable operating grammar       | High       |
| GM-07 | Mobile round-control target is approximately 27 × 26 CSS px in prior browser evidence                             |   Medium | Accessibility/ergonomics | Touch comfort is not established and the target is compact                                  | Medium     |
| GM-08 | Existing CI has stale test contracts and a generated offline-shell check failure                                  |     High | Technical validation     | The branch's release signal is red and later integrity checks are skipped                   | High       |
| GM-09 | Field Impression implementation exists but the owner scope decision remains blocked                               |   Medium | Product/scope            | Further work risks implementing an unapproved feature                                       | High       |
| GM-10 | Actual audio, screen-reader, physical-device and unfamiliar-player acceptance are unverified                      |     High | Validation               | Source and emulation do not prove the intended experience outside the developer environment | High       |
| GM-11 | Active runtime and older ES-module/test paths coexist                                                             |   Medium | Maintenance/testing      | Tests may certify or reject the wrong implementation contract                               | High       |

There is no source basis to label the entire game engine “broken.” The engine has a real state model, deterministic transitions, condition evaluation and save handling. The problem is that the authored content and decision structure do not yet exploit that capability.

---

## 7. What to preserve, redesign, merge or remove

| Decision                | Element                                                                                                        | Rationale                                                                                                                                     |
| ----------------------- | -------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| Preserve                | Original cabinet as the player-facing world                                                                    | It is the project's most distinctive interaction identity.                                                                                    |
| Preserve                | Canonical archive selector bank and archive behavior                                                           | The archive is the source material, not a menu to replace.                                                                                    |
| Preserve                | CRT for immediate scene/state and existing artifact window for extended reading                                | Clear division of compact interaction and detailed inspection.                                                                                |
| Preserve                | Game-local save/inventory/notebook separation from archive data and receipts                                   | Prevents fictional game actions from corrupting documentary archive data.                                                                     |
| Preserve                | Truth layers and provenance boundaries                                                                         | Essential to an archive built from documentary and interpretive material.                                                                     |
| Preserve, then deepen   | Three Marks motif                                                                                              | It is the strongest current playable mechanism, but must become a real inference rather than a checklist.                                     |
| Redesign                | Relay state and comparison logic                                                                               | Binary “on” as the successful answer is too shallow unless the signal mapping itself becomes meaningful.                                      |
| Redesign                | Round-button grammar                                                                                           | Stable verbs per physical position should be prototyped and physically tested.                                                                |
| Redesign                | Archive-to-game link                                                                                           | Actual source records and verified relationships must cause the next meaningful action.                                                       |
| Redesign                | Object reward                                                                                                  | Return-Channel Rubbing should preserve a discovery with source/context, not merely increase inventory.                                        |
| Simplify                | Quest/status presentation                                                                                      | Display known/connected/tested/preserved evidence where useful; avoid treating percentage completion as the experience.                       |
| Merge conceptually      | Inspection, clue reading and comparison                                                                        | Treat them as evidence operations in one investigation, not disconnected interaction types. Keep the actual UI verbs where they remain clear. |
| Remove as gameplay      | WAIT hotspots that explicitly do nothing                                                                       | Remove the no-op rather than invent a timing system.                                                                                          |
| Do not add              | XP, levels, currencies, crafting, achievement lists, random clue systems, compulsory timers, large room counts | They do not solve the core design problem and would dilute the archive/machine identity.                                                      |
| Defer                   | Additional rooms, lore, collectible categories, extra UI systems                                               | Expand only after the first slice passes unfamiliar-player acceptance.                                                                        |
| Owner decision required | Field Impression scope                                                                                         | JH-OWN-001 is blocked; agents must not infer approval.                                                                                        |

---

## 8. Three redesign directions

### Option A — Conservative rescue

Keep the two scenes, two objects, single optional investigation and current architecture. Correct the five-condition puzzle, improve feedback, remove no-op waiting, stabilise button meanings and add focused tests.

**Advantages:** lowest risk and fastest route to a cleaner playable slice; preserves current data and engine.

**Disadvantages:** even when polished, one small puzzle may still feel like a demo. It does not fully demonstrate archive-led discovery or a reason to revisit.

**Assessment:** useful as a stabilization pass, but insufficient as the full rescue direction.

### Option B — Structural redesign

Keep the cabinet, CRT, archive, scene motif, save architecture and central Three Marks investigation. Rebuild the interaction as an evidence-driven mechanism puzzle with a real causal relationship between slip, marks, signal and relay. Then add one short archive-led trace through existing verified relationships, making each discovery change how the player can read or operate the machine.

**Advantages:** directly serves the project's strongest identity; uses current architecture; creates meaningful player reasoning without RPG scaffolding; manageable scope.

**Disadvantages:** requires careful authored evidence, interaction-state definition and first-time-player iteration. A weakly authored signal mapping would simply produce another checklist.

**Assessment:** strongest option.

### Option C — Radical redesign

Retain the cabinet and archive identity but replace the current quest/scene progression with a broader non-linear memory-instrument model. The player would navigate archive relationships, compare recurring details across media, operate the machine's internal systems and leave revisitable traces. Most of the current quest and object content would become disposable.

**Advantages:** potentially most faithful to the archive-as-world concept; may eventually create a more distinctive non-linear art game.

**Disadvantages:** high content-authoring cost; risks creating an abstract browsing experience with no clear player action; may destabilise the current integrated machine behavior before the smaller slice is proven.

**Assessment:** too early. Keep as a future direction only if the structural redesign fails to create a compelling loop.

### Recommendation

<escape>**Choose Option B — Structural redesign.**</escape>

Use Option A as Phase 0 stabilization. Do not pursue Option C yet. JIHANKI does not need a new identity; it needs the current identity to become playable in a way the player can understand and influence.

---

## 9. Proposed stronger core gameplay loop

The approved high-level direction — Select → Observe → Connect → Operate → Compare → Preserve → Revisit — is sound. The following defines what those verbs must mean in actual player behavior.

### 9.1 The loop

1. **Select a memory.** The player uses an existing archive selector or follows a documented relationship to open a real archive record in the cabinet.
2. **Observe the material.** They inspect the photograph, recording, document or object. The game distinguishes documentary evidence from recollection, interpretation and fiction.
3. **Connect two pieces of evidence.** The player notices a verifiable recurrence, contradiction, omission, sound pattern, spatial relationship or temporal connection. The game should not announce an inference before the material supports it.
4. **Operate the machine.** The player uses a physical control or object on an actual machine target. The operation changes a visible state; it is not merely an event flag.
5. **Compare the result.** The player compares the new state with their evidence or hypothesis. A wrong state explains what does not align; a correct state confirms the relationship without claiming more than the source warrants.
6. **Preserve a trace.** The cabinet records a concise discovery with its truth layer and source references. The reward is a new connection or interpretable state, not currency or XP.
7. **Revisit with context.** Returning to the record, room or machine shows a meaningful prior change or offers a new evidence path grounded in the player's actual browser-local history.

### 9.2 What changes after the player acts

A successful interaction should change at least one of these:

- the machine's operational state;
- what evidence can be compared;
- the interpretation of an existing archive record;
- a connection between two or more verified records;
- what can be revisited or inspected;
- the content of a preserved trace.

If an interaction changes none of these and only displays a different sentence, it is presentation, not a core mechanic.

### 9.3 Primary verbs

| Verb     | Required behavior                                                 | Do not use it for                                             |
| -------- | ----------------------------------------------------------------- | ------------------------------------------------------------- |
| Select   | Choose an archive record or active machine context                | Opening unrelated menu systems                                |
| Inspect  | Reveal evidence or a new property                                 | Repeating descriptive text with no new information            |
| Trace    | Follow a verified relationship between records/places/times       | Arbitrary teleporting to invented lore                        |
| Listen   | Present a sound clue in accessible form and optionally play audio | Claiming playback was heard just because a button was clicked |
| Operate  | Change a tangible, observable machine state                       | Setting a hidden flag with no visible consequence             |
| Compare  | Test a relationship or hypothesis against current evidence        | A final button that checks a shopping list of actions         |
| Preserve | Save a discovery/trace with honest provenance                     | XP, generic collectibles or forced journaling                 |
| Revisit  | Reveal a meaningful prior state or context                        | Repeating the same scene without a changed interpretation     |

### 9.4 Variation over time

Variation should come from different archive evidence and the player's interpretation, not randomness for its own sake. A small number of authored traces can support different observations and return contexts. Do not create procedural clue generation until authored traces demonstrate why it is needed.

---

## 10. Detailed redesign specifications

### 10.1 Three Marks causal puzzle

**Current problem:** five recorded conditions gate completion, but the player is not yet required to infer a rich relationship among the signal, slip, marks and relay.

**Proposed behavior:**

- Make the three marks visually legible as distinct evidence, not decoration.
- Make the pipe's pulse/pause clue available in text and visual form; playback remains optional.
- Define a documented mapping from evidence to relay state before authoring the solution. Do not assume the correct relay position solely because current data says “cooling relay on.”
- Give the relay an observable state change that matters to the comparison.
- Make seating the slip visibly align or fail to align with the marks.
- Make COMPARE evaluate the player's current configuration against the authored rule, not merely check whether the five interactions happened.
- On incomplete state, state which evidence or operation is missing.
- On a complete but wrong configuration, explain what does not align and allow a reversible retry.
- On a correct state, preserve a short trace in the game-local Notebook and show what changed in the machine.
- Recheck live conditions at activation time and after reload.

**Affected code/data:** data/game/world.json; js/game-engine.js (performAction, useObject, refreshQuests, compare path); js/game-conditions.js; js/game-state.js; js/game/cabinet-host.mjs (threeMarksMechanismState, renderMechanismState, threeMarksGuidance, questSummary); tests/game-engine-core.test.mjs and current canonical host tests.

**Acceptance criteria:**

- The puzzle can be solved from evidence in the CRT/artifact surfaces without reading design documentation.
- At least one incomplete state and one plausible incorrect configuration produce distinct, reversible feedback.
- Changing the relay after the player first reaches readiness prevents a stale comparison from succeeding.
- Correct comparison creates a trace with the right truth layer and source references.
- Muting sound does not remove necessary information.
- Repeated, reversed, saved/reloaded and out-of-order actions are deterministic.
- A first-time tester can explain why the successful configuration is correct, not merely list the buttons they pressed.

### 10.2 Archive-led trace

**Current problem:** only photo-02 is declared as the game-world archive anchor; the fictional game objects have empty sourceRecordIds. The wider archive's relationship system is not yet central to the playable loop.

**Proposed behavior:**

- Select one existing cluster of related archive records.
- Verify source records, dates, locations and relationship types before turning them into evidence.
- Link the trace to those canonical record IDs; do not duplicate source content into invented game records.
- Let the player discover a relation by moving between existing archive material and the machine's CRT.
- Use the existing relationship, map, chronology, record-viewer and listening interfaces as the archive's capabilities.
- Preserve the distinction between documentary content and fictional connective interpretation.

**Affected code/data:** data/archive.js; data/relationships/record-links.js; data/relationships/place-links.js; data/relationships/trails.js; js/relationships.js; data/game/world.json; Pocket details in js/game/cabinet-host.mjs.

**Acceptance criteria:**

- Each factual clue resolves to an existing canonical archive record.
- No invented date, testimony or provenance is presented as documentary.
- A player can follow the trace from the original record and return to the same machine context.
- The trace creates a new inference or machine operation, not just a longer reading list.

### 10.3 Remove inert waiting

**Current problem:** current wait hotspots state that nothing changes and have no progression role.

**Proposed behavior:** remove WAIT from the active game-action mapping and authored hotspots unless an observed pause mechanic is designed and independently shown to contribute. Do not add time simulation just to keep the verb.

**Affected code/data:** data/game/world.json; js/game/cabinet-host.mjs GAME_ACTIONS_BY_SCENE; js/game-engine.js action dispatch; tests that cover action-bank mapping and world schema.

**Acceptance criteria:** no active control appears to promise a gameplay action when it is a no-op; all remaining actions have observable purpose or are clearly presented as non-game pause/reading affordances.

### 10.4 Stable cabinet action grammar

**Current problem:** the same physical button position changes primary action meaning between scenes.

**Proposed behavior:** prototype the existing owner-approved stable-verb proposal: INSPECT, TRACE, LISTEN, OPERATE, COMPARE, STATUS, POCKET, NOTEBOOK. An action may be unavailable in a scene; it should not be silently replaced by a different verb. If the actual cabinet geometry makes a particular verb impractical, keep scene transition in the CRT rather than overloading the physical control.

**Affected code/data:** GAME_ACTIONS_BY_SCENE in js/game/cabinet-host.mjs; labels and accessible names; css/game-action-buttons.css; docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md; tests/game-action-bank-handoff.test.mjs.

**Acceptance criteria:** a player can describe the action meaning of each physical position after learning it once; disabled actions are explained; touch and keyboard access are comfortable on actual devices; original archive selectors are unchanged.

### 10.5 Notebook and preserved traces

**Current problem:** notebook can act as an event log and optional visitor note form, but the role of a preserved discovery in future play remains thin.

**Proposed behavior:** preserve only meaningful, interpretable discoveries. Every authored trace should carry a truth layer and actual source record IDs where applicable. A visitor-authored impression remains interpretive and clearly separate from canonical Notes.

**Affected code/data:** js/game-engine.js addNote/completeQuest/recordImpression; js/game-state.js notebook state validation; js/game-save.js migrations; js/game/cabinet-host.mjs renderNotebook/renderNotebookHistoryDialog; owner decision JH-OWN-001.

**Acceptance criteria:** a notebook entry describes what changed or was connected; its truth layer and sources are correct; it survives save/reload; it does not mutate archive Collection, canonical Notes, receipts or credits; Field Impression scope is explicitly decided before further expansion.

---

## 11. Prioritized implementation roadmap

The phases below are a proposed sequence. They do not authorize implementing the redesign in this audit.

### Phase 0 — Stabilize the design and validation baseline

**Priority:** P0 / release-blocking

| Work                             | Owner area                      | Required outcome                                                                                                                            |
| -------------------------------- | ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Fix the two stale test contracts | QA                              | Tests assert active engine/dialog behavior and current five-condition world, not old object-literal or three-condition harness assumptions. |
| Regenerate offline shell         | Owning implementation role + QA | Run node scripts/build-service-worker-shell.mjs --write, review sw-shell.js, then run --check.                                              |
| Run the full archive workflow    | QA                              | Interface geometry, archive relationships/local assets and media manifest execute rather than being skipped.                                |
| Reconcile role handoffs          | Each specialist                 | Game Designer, QA, Systems, Web and Sound handoffs reflect the same active runtime snapshot.                                                |
| Decide Field Impression scope    | Project owner                   | Resolve JH-OWN-001 as include or defer; no implied approval.                                                                                |
| Keep branch boundaries           | All contributors                | Work only on game-design; do not merge or deploy as part of this strategy.                                                                  |

**Acceptance:** zero failing tests on one exact commit; generated shell check passes; full archive validation finishes; Chromium result and exact SHA are recorded; no stale handoff claims are treated as current.

### Phase 1 — Make the core interaction worth playing

**Priority:** P0

Implement the causal Three Marks redesign and remove no-op waiting. Focus on authored evidence, relay-state behavior, object-use consequence and meaningful comparison. Do not add scenes or quest systems.

**Acceptance:** first-time-player test can explain the mechanism; correct and incorrect states are distinguishable; no sound/timing/color-only requirement; progress survives exit/reload; no archive data is mutated.

### Phase 2 — Make JIHANKI's archive essential to play

**Priority:** P1

Author one short trace through verified archive relationships. Link canonical source IDs. Keep documentary, interpretive and fictional layers distinct. Make returning to an existing record or machine state produce a new context or operation.

**Acceptance:** players can identify why this trace belongs in JIHANKI; every factual assertion is traceable to a source; the connection changes available interpretation or action.

### Phase 3 — Improve the operating experience

**Priority:** P1/P2

Stabilise the button grammar; review hotspot labels, CRT state feedback, artifact-window focus lifecycle, Pocket/Notebook reading comfort, mobile touch targets, screen-reader semantics, keyboard navigation and shared audio behavior.

**Acceptance:** actual desktop and phone testing covers entry, both scenes, every active control, Pocket, Notebook history, Save Tools, HOME, BACK TO TRACE, maintenance/transaction guards, focus return and audio mute. Emulation is not counted as physical-device acceptance.

### Phase 4 — Validate depth before expanding content

**Priority:** P1

Run unfamiliar-player sessions on one exact candidate build. If the core mechanism is not understood or does not prompt curiosity, revise it before producing another trace. Only after the first slice is accepted should one additional archive-led trace be authored.

**Acceptance:** testers can independently enter, operate, infer, compare, preserve and revisit; their interest is based on discovered relationships, not on a developer explaining what the game intends to be.

---

## 12. Playtesting and validation plan

No successful playtest is claimed here. The following are proposed tests.

### Test A — First interaction and orientation

Give a new player the canonical JIHANKI page without this design document.

Observe:

- Do they understand that the physical selectors browse the archive?
- Can they locate PHOTO and open photo-02?
- Do they understand FOLLOW RETURN TRACE as a contextual action?
- Can they tell the archive record from the fictional CRT scene?
- How long until their first intentional game action?
- What do they think the machine is asking them to do?

**Failure signal:** they need verbal guidance to find the game, cannot tell documentary material from fiction, or treat the physical cabinet as decorative UI.

### Test B — Three Marks comprehension

Do not explain the puzzle.

Observe:

- Which evidence does the player inspect?
- Can they explain the relationship between the slip, marks, pipe signal and relay?
- Do they try a hypothesis, or simply follow missing-step prompts?
- Can they distinguish an incomplete state from a complete but incorrect state?
- Does the machine explain the result?
- Can they solve it with sound muted and reduced motion enabled?

**Failure signal:** player only reports “I clicked everything until COMPARE worked,” or cannot explain why the state succeeds.

### Test C — Repetition and return

After completion, ask them to leave via HOME, browse another archive record, return through BACK TO TRACE where appropriate, then reload.

Observe:

- Does preserved progress make sense?
- Is the previous discovery meaningful when revisited?
- Does any machine state or archive connection invite a new action?
- Does the loop still have a reason to continue after the reward is collected?

**Failure signal:** there is no meaningful second visit, or the player sees only the same completed checklist.

### Test D — Controls and accessibility

Test keyboard, touch and screen-reader workflows, including:

- visible focus and focus order through the eight game-action controls;
- stable meaning of physical positions across scenes;
- touch hit areas on actual phones;
- accessible labels for scene-specific actions;
- Pocket object detail, Notebook history and Save Tools dialog names;
- Tab/Escape/backdrop/close/focus restoration;
- shared mute, actual audible output and written/visual clue parity;
- reduced motion, contrast and reading comfort.

**Failure signal:** the player cannot determine the current action, the target is difficult to tap, focus becomes lost, or a clue requires hearing/color/motion alone.

### Suggested session measures

| Measure                          | What to record                                                          |
| -------------------------------- | ----------------------------------------------------------------------- |
| Time to first intentional action | Seconds from page load to the first self-directed action                |
| Unprompted completion            | Whether the player completes the intended mechanism without explanation |
| Causal explanation               | Player's own explanation of why the result is correct                   |
| Meaningful choices               | Any hypothesis or alternative state the player deliberately tests       |
| Confusion points                 | Exact action and UI state where the player becomes unsure               |
| Return motivation                | Whether the player chooses to revisit after completion and why          |
| Recall                           | What evidence or relationship they remember after a short break         |
| Accessibility barriers           | Keyboard, touch, screen-reader, audio, contrast and motion observations |

Do not set numerical engagement targets before baseline sessions. Record observations first, then set thresholds with the owner.

---

## 13. Technical dependencies and ownership

| Area                     | Current source of truth                                                 | Proposed change boundary                                                                                                                    |
| ------------------------ | ----------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------- |
| Canonical host / cabinet | index.html; js/machine.js                                               | Preserve as the only player-facing application.                                                                                             |
| Active engine            | js/game-engine.js                                                       | Focused condition and comparison behavior; do not rewrite wholesale.                                                                        |
| Conditions               | js/game-conditions.js                                                   | Reuse object-used, action-performed, flag-set, spot-inspected and sound-heard conditions where they accurately represent intended behavior. |
| State                    | js/game-state.js                                                        | Add state only when a real player-visible mechanical distinction requires it.                                                               |
| Save / migration         | js/game-save.js                                                         | Explicit schema migration and recovery tests for any new state.                                                                             |
| Game world               | data/game/world.json; data/game/schemas.json                            | Author causal logic, source links, object use, scene content and truth-layer metadata.                                                      |
| CRT and game controls    | js/game/cabinet-host.mjs; css/crt-game.css; css/game-action-buttons.css | Render immediate cause/effect, stable action grammar and mechanism state.                                                                   |
| Archive relationships    | data/relationships/*; js/relationships.js                               | Use existing typed relations rather than building a second graph.                                                                           |
| Shared dialog            | js/machine.js openGameDialog/closeGameDialog                            | Reuse existing artifact window and machine-owned focus/audio lifecycle.                                                                     |
| QA                       | tests/_; scripts/_; .github/workflows/*                                 | Test active runtime contracts and the full public archive workflow.                                                                         |
| Service worker shell     | scripts/build-service-worker-shell.mjs; sw-shell.js; sw.js              | Regenerate deterministically and verify on the same commit.                                                                                 |

### Architecture warning

Do not use a gameplay redesign as an excuse to split machine.js into multiple new files immediately. The ownership map already proposes staged extraction. Keep one authoritative owner for state and dialog lifecycle. Prove the revised interaction first, then extract only when a clear ownership boundary exists and behavioral tests protect it.

---

## 14. Risks and trade-offs

| Risk                                      | Why it matters                                                         | Mitigation                                                                                  |
| ----------------------------------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Turning the puzzle into a checklist again | More flags can create the appearance of depth without player reasoning | Test whether players can explain the causal relationship, not just complete conditions      |
| Over-explaining the mystery               | Guidance can remove discovery                                          | Show current state and evidence; reserve explicit hints for missing/inconsistent conditions |
| Making the archive a lore database        | Would weaken the documentary basis                                     | Use real records and typed relations as material; label interpretation and fiction          |
| Expanding before the loop works           | More scenes multiply content and QA costs                              | Freeze new rooms/quests until Three Marks passes first-time-player validation               |
| Button vocabulary too rigid               | Some scenes may not need every verb                                    | Allow unavailable controls; test physical grammar before freezing it                        |
| Touch target compromise                   | Cabinet geometry constrains control size                               | Test real devices and physical layout; do not treat browser emulation as acceptance         |
| Save migration regression                 | Old progress may be lost                                               | Versioned migration, backup/recovery tests and explicit reset only                          |
| Confusing game and archive data           | Fiction could corrupt factual archive state                            | Keep data-domain separation and source references                                           |
| Audio as hidden dependency                | Some visitors cannot or do not use audio                               | Keep written/visual clues authoritative                                                     |
| More engineering than design              | Modular engine and docs can grow while play remains thin               | Define acceptance by player behavior, not file count or architecture elegance               |

---

## 15. Current QA and release readiness

The latest known branch workflow at the audited snapshot is run 1629 on commit 1551c612be32327cabba9b2bd7f425d32442f9a6.

- The **Desktop and mobile Chromium QA** job passed. This is automated browser evidence, not physical-device acceptance.
- The **Archive and reference integrity** job failed at “Validate generated offline shell.” It reported that the checked-in generated shell was incomplete or stale and advised running node scripts/build-service-worker-shell.mjs --write.
- Interface hierarchy/geometry, archive/relationship/local asset validation, and media-manifest validation were skipped because the shell check failed.
- The exact-head integration records identify two legacy test-contract failures in the preceding source QA: one expected a static dialog-map structure that the active host no longer uses; the other expected the old three-condition quest through a legacy fake-browser harness. These failures do not prove a live runtime defect, but the tests remain a red CI signal and must be corrected against the actual public engine/host.
- Work Board status at the underlying source audit: JH-UI-001 C1–C4 remain IN_PROGRESS; C5 is BLOCKED. Owner device acceptance remains open. Field Impression scope decision JH-OWN-001 remains blocked.
- No actual physical handset/cabinet, screen-reader, independent audible-playback or unfamiliar-player acceptance was evidenced.

**Release verdict: NOT READY.** The most recent branch workflow is red and the downstream archive-integrity steps did not run. A successful Chromium job alone does not make this branch release-ready.

Branch/release boundary: this audit does not merge, deploy, retarget a pull request, or modify main. Existing branch documentation records game-design as diverged from main and the previous PR #18 as closed/draft/unmerged with a different head branch. Any future integration is a separate owner decision.

---

## 16. Unresolved questions and assumptions

1. What exact physical relationship should the pipe pulse/pause pattern express in the Three Marks mechanism? The current world data does not define a multi-position signal mapping. It must be authored, not guessed.
2. Should the cooling relay be a simple on/off operation or should it expose multiple stable positions? The design should choose the smallest state model that makes comparison meaningful.
3. Is Field Impression in the frozen slice? JH-OWN-001 must be explicitly resolved.
4. Which archive relationship cluster is factually supported and suitable for the first follow-up trace? The Ueno Castle / Night Approach / Illuminated Keep cluster is listed as a candidate in the approved Gameplay Direction, not as an approved factual connection until sources are checked.
5. Can the stable eight-button vocabulary be operated comfortably on the actual cabinet geometry, and which verbs should be available in each scene?
6. Does a first-time player understand the archive-to-fiction transition and the purpose of returning?
7. Does the completed Three Marks trace motivate revisiting the machine, or is another kind of consequence required?
8. Which old ES-module/test modules remain necessary? Confirm build/test/history references before retiring them.

Assumption: the intended result remains an experimental, archive-led art game inside the existing JIHANKI application, not a conventional linear campaign. This report does not recommend creating a separate application.

---

## 17. Final rescue feasibility assessment

**Rescue feasibility: high, provided scope is reduced and the first interaction is validated before expansion.**

There is a strong base to preserve:

- a distinctive cabinet interaction model;
- a real archive with existing records, relationships, chronology, media and documents;
- a clear boundary between documentary material, interpretation and fiction;
- a modular game engine with deterministic conditions and game-local save;
- a machine-owned dialog/audio/control layer;
- a small, authored mechanism that can be redesigned without replacing the application.

There is also a clear set of weaknesses to address:

- the current core loop is too short and too procedural;
- its central puzzle needs a real inference rather than a five-action checklist;
- the archive must become a source of meaningful choices, not a backdrop;
- inert waiting should go;
- the button vocabulary and touch ergonomics need practical validation;
- the exact-head QA and offline shell gates must be green before release testing;
- unfamiliar-player testing must determine whether the experience actually creates curiosity.

Do not save the game by making it larger. Save it by making a small number of interactions carry genuine meaning.

**Final decision: JIHANKI is salvageable. The recommended path is a structural redesign of the existing Cabinet Forecourt / Return Channel slice, followed by one provenance-verified archive-led trace. Until players can understand, operate, compare, preserve and want to revisit that loop without developer explanation, the project should be treated as an in-progress interactive art prototype rather than a finished or sustaining game.**
