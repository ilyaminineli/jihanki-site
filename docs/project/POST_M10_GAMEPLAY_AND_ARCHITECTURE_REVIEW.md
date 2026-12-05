# JIHANKI — Post-M10 Gameplay and Architecture Review

**Status:** Deferred working proposal; captured 5 December 2026  
**Reviewed branch:** game-design  
**Audit baseline:** 23dad9d447ec24b2afedeec349b54134244d2e74  
**Scope:** Existing integrated JIHANKI art-game, gameplay runtime, cabinet controls, authoring data, front-end module ownership and future mechanics  
**Implementation status:** No runtime, gameplay, UI or archive changes are authorised by this document. M11–M16 are proposals for a later review.

**Strategic supersession — 5 December 2026:** This document remains the source-level technical audit for the dual-runtime risk, schema duplication, control mapping and stateful coordinators. Its proposed M11–M16 sequence is superseded by the Living Archive direction and M11–M17 roadmap in [Development Milestones](./DEVELOPMENT_MILESTONES.md), [the new design specification](../superpowers/specs/2026-12-05-jihanki-living-archive-design.md) and [the new implementation plan](../superpowers/plans/2026-12-05-jihanki-living-archive-plan.md). The dual-runtime consolidation finding is retained and carried into M11. Do not treat the previous milestone order as current.

> This document consolidates the follow-up review suggestions. It supplements, and does not silently replace, the owner-approved gameplay direction, machine integration contract, machine-world model or existing front-end ownership map. Any conflict must be resolved against the latest explicit owner decision before implementation.

## 1. Executive recommendation

The next phase should make the existing game coherent and easier to extend before it adds more rooms, quests, lore, collectible types or archive investigations.

The archive has now been separated into addressable documents, indexes and editorial sidecars. The game needs the same clarity of ownership: one authoritative runtime, one condition/action contract, one save/migration path, a stable physical control grammar and explicit boundaries between the game host and the existing machine.

The strongest recommendation is to start with **M11 — Unified Gameplay Runtime**. Do not begin a gameplay expansion while the cabinet, validation scripts and test suite rely on different implementations of gameplay rules.

The intended identity remains JIHANKI as a memory instrument: the archive is the material, the cabinet is the instrument, and the visitor discovers relationships by observing, inspecting, comparing, listening, operating, preserving and revisiting.

## 2. Verified findings at the audit baseline

These are source-level findings from the reviewed branch head. They are not a claim that every point has been observed in a live physical-device playtest.

### 2.1 Two game-runtime paths coexist

The canonical index.html loads the classic-script path:

- js/game-conditions.js
- js/game-state.js
- js/game-save.js
- js/game-engine.js
- js/game/cabinet-host.mjs

The cabinet host creates the engine through window.JIHANKI_GAME_ENGINE.create(...).

A separate ES-module path also exists:

- js/game/core.mjs
- js/game/save.mjs
- js/game/app.mjs
- js/game/entry.mjs

The ES-module core is imported by scripts/validate-game.mjs. The test helper tests/helpers/fake-game-browser.mjs boots js/game/app.mjs, and tests/game-integration.test.mjs tests that standalone app flow. That is not the same application entry point as the live cabinet. The cabinet host is tested separately.

The two implementations do not expose identical contracts. Examples:

- The classic condition module supports hotspot-inspected, object-used and action-performed in addition to several shared types; the ES-module condition vocabulary is smaller.
- The classic state path uses fields such as inspectedHotspotIds and questProgress; the ES-module core uses names such as inspectedSpotIds and questStates.
- The save modules use different storage-key namespaces and separate persistence implementations.

**Risk:** validation and integration coverage can exercise a ruleset that is not exactly the ruleset visitors are playing. Similar-looking code can pass independently while behaviour drifts.

**Direction:** converge on one authoritative module-based domain runtime. This is a migration, not a rewrite: first document the public API and current save formats, then port the live cabinet host, adapt tests to the real entry point, migrate or preserve existing saves, and only then retire the old engine and standalone app.

The ESM work is a useful starting point, but it should not automatically be declared authoritative until it covers all behaviour required by the production engine and tests.

### 2.2 The documented control grammar and scene mapping diverge

docs/design/JIHANKI_GAMEPLAY_DIRECTION.md describes the preferred stable physical grammar:

| Position | Stable meaning |
| -------: | -------------- |
|        1 | INSPECT        |
|        2 | TRACE          |
|        3 | LISTEN         |
|        4 | OPERATE        |
|        5 | COMPARE        |
|        6 | STATUS         |
|        7 | POCKET         |
|        8 | NOTEBOOK       |

The current GAME_ACTIONS_BY_SCENE table in js/game/cabinet-host.mjs maps different actions to positions in each scene. The first position is FACE, RELAY or PORTAL depending on the scene; Memory Weave uses several positions for endpoint-specific archive actions and a return action, displacing the stable Pocket/Notebook positions.

The written direction explicitly prefers stable verbs and contextual targets. The runtime mapping currently asks visitors to relearn button meanings when the scene changes.

**Direction:** preserve the existing physical positions and eight archive selectors. Stabilise the eight round game-action meanings. Scene context should select the current target, update the label/hint and determine availability, but should not silently change the fundamental verb. Do not force every scene to use all eight controls; unavailable actions may be disabled or explained.

For example, TRACE can open a source photograph in one scene and follow a recording relationship in another while remaining TRACE. Button 4 remains OPERATE; scene entry can be an in-CRT transition if it does not fit the physical verb.

### 2.3 Game schema and validation contracts are duplicated

The branch contains both:

- data/game/schemas.json, which describes the current spots/world data shape;
- separate schema files under schemas/, including an older schemas/game-world.schema.json that still describes the earlier hotspots vocabulary and includes the removed wait action.

The current validator also contains scenario-specific assertions for Three Marks (specific quest ID and required conditions). These checks protect important gameplay decisions, but they belong in scenario contract tests rather than in the generic structural validator.

**Direction:** establish one canonical set of versioned schema definitions for world, scene, object, condition, action, effect and investigation data. Keep generic validation focused on valid structure and references. Put Three Marks and Memory Weave expectations in scenario tests.

### 2.4 Stateful coordinators remain large

Approximate source sizes at the audit baseline:

| File                     |    Approximate size | Main responsibilities                                                                                                                         |
| ------------------------ | ------------------: | --------------------------------------------------------------------------------------------------------------------------------------------- |
| js/machine.js            | 96 KB / 2,725 lines | Machine transitions, transactions, archive rendering/navigation, artifact window, map return, museum, collection and maintenance coordination |
| js/game/cabinet-host.mjs | 62 KB / 1,777 lines | Game host, input/action mapping, CRT rendering, Pocket, Notebook, dialogs, archive handoff, save tools and machine integration                |

A large file is not automatically a defect. The problem is when multiple responsibilities share mutable state without a clear owner, or when a behaviour is implemented in more than one place.

The existing docs/implementation/FRONTEND_OWNERSHIP_MAP.md already defines a sensible staged approach for js/machine.js. Continue that plan rather than splitting files by size or function name.

### 2.5 Current automated checks are useful but not equivalent to player acceptance

At the audit baseline, the QA workflow and archive/browser workflow both completed successfully. The archive/browser workflow includes desktop and mobile Chromium checks. These runs establish automated checks on that commit.

They do not establish unfamiliar-player comprehension, physical cabinet ergonomics, actual screen-reader acceptance or real audible playback behaviour. The existing gameplay documents correctly identify those as separate acceptance gates.

The standalone-app integration test is still valuable evidence for the ESM app path, but it should not be treated as proof that the canonical cabinet's full player journey has passed end-to-end testing.

## 3. Architecture direction

### 3.1 Target separation of responsibilities

Keep one player-facing application: the existing JIHANKI cabinet in index.html. Modularity is an implementation boundary, not a reason to create another shell or navigation system.

Target responsibilities:

| Component              | Responsibility                                                                                     | Must not own                                                   |
| ---------------------- | -------------------------------------------------------------------------------------------------- | -------------------------------------------------------------- |
| Canonical game data    | Scenes, objects, investigations, typed archive references, authored text and mechanism definitions | Runtime DOM or visitor save                                    |
| Game domain runtime    | State transitions, condition evaluation, actions, effects, progression and event emission          | Cabinet geometry, archive transaction state or DOM             |
| Persistence            | Versioned game save, backup, import, recovery and migration                                        | Collection, credits, receipts or canonical archive mutation    |
| Cabinet host           | Connect game state and actions to the original cabinet controls and machine APIs                   | A second copy of game rules or machine transaction arbitration |
| CRT renderer           | Concise scene state, orientation, mechanism display and immediate feedback                         | Long-form archive reading or persistence                       |
| Machine panels         | Expanded evidence, object details, Notebook history and save tools in the existing artifact window | A second modal/window lifecycle                                |
| Archive bridge         | Open canonical archive records and restore the saved trace context                                 | Duplicated archive source text or media                        |
| Shared machine systems | Existing audio, transactions, Collection, map, chronology, maintenance and artifact lifecycle      | Parallel game-only replacements                                |

A high-level flow:

**Canonical game data → domain runtime → (persistence + cabinet host) → CRT renderer / existing machine panels**

The runtime owns game state. The machine owns physical controls and machine interactions. The archive owns canonical source records. The visitor's game save owns only visitor-local game progress and interpretation.

### 3.2 Suggested cabinet-host modules

Split js/game/cabinet-host.mjs incrementally into focused modules:

| Suggested module                | Responsibility                                          |
| ------------------------------- | ------------------------------------------------------- |
| js/game/game-controls.mjs       | Stable eight-button grammar and scene target binding    |
| js/game/game-renderer.mjs       | CRT scene, hotspot and concise state rendering          |
| js/game/game-panels.mjs         | Status, Pocket and Notebook presentation                |
| js/game/game-archive-bridge.mjs | Canonical record open, trace context and return handoff |
| js/game/game-save-ui.mjs        | Save export/import/recovery/reset presentation          |
| js/game/cabinet-host.mjs        | Thin lifecycle coordinator                              |

Names and exact interfaces are proposals for the later design/implementation plan. Preserve a single state owner; do not extract a function while copying its mutable state into another module.

### 3.3 Continue staged machine.js extraction

Follow docs/implementation/FRONTEND_OWNERSHIP_MAP.md:

1. Extract the shared artifact-window lifecycle: open/close, focus return, Escape/Tab behaviour, accessible naming, wide mode and audio suppression/restoration.
2. Extract archive presentation and navigation: search, categories, record rendering, relation presentation, map/chronology entry and museum presentation.
3. Extract transaction and dispensing coordination: credits, COIN, purchase confirmation, pickup and receipts behind an explicit API.
4. Extract maintenance orchestration and mode restoration.
5. Retain a thin machine.js bootstrap/facade while public callers migrate; remove old implementations only after all callers have moved.

Each extraction should be a small independent commit with behavioural tests before and after. Preserve event ordering, active focus, map return context, transaction arbitration, audio state and the existing public machine API until migration is complete.

### 3.4 Consolidate schema and scenario validation

The later canonical schema should define:

- world and scene structures;
- objects and allowed uses;
- stable action identifiers and supported action types;
- condition expressions and their valid references;
- state effects/rewards;
- archive relationship references and truth layers;
- save state version and migrations.

Separate tests should assert scenario contracts:

- Three Marks still requires meaningful object use, relay inspection/state, written/visual signal clue and the authored cycle comparison.
- Memory Weave still requires opening the canonical endpoints, confirms only the authored qualified connections, keeps caveats and source IDs, and preserves discoveries on save/reload.

Generic validation should not need to know the name or exact puzzle solution of every future investigation.

## 4. Making the mechanics more flexible

### 4.1 Small declarative condition language

The current condition arrays are conjunctive. They are sufficient for the present small investigations but become restrictive when an authored experience needs mandatory evidence plus optional support, alternative routes or negative conditions.

A future validated condition tree could support:

- all: every child condition must pass;
- any: at least one child condition must pass;
- not: a child condition must not pass.

Illustrative proposal only:

    {
      "all": [
        {
          "type": "object-used",
          "objectId": "carbon-slip",
          "targetId": "slip-slot"
        },
        {
          "any": [
            { "type": "flag-set", "flag": "relay-active" },
            { "type": "flag-set", "flag": "manual-contact" }
          ]
        },
        {
          "not": {
            "type": "flag-set",
            "flag": "mechanism-disabled"
          }
        }
      ]
    }

Keep the existing array representation equivalent to all during migration, or provide a tested conversion. Add no arbitrary JavaScript expressions, dynamic code or general scripting engine. All condition types and referenced IDs must be whitelisted and validated before an authored world is loaded.

### 4.2 Named mechanism state instead of scattered booleans

For a puzzle with several linked controls, prefer a named mechanism model over unrelated flags that happen to be read together.

Illustrative proposal:

    {
      "mechanisms": {
        "return-channel": {
          "relay": "active",
          "cycle": "three-rest",
          "paper": "seated",
          "pattern": "read"
        }
      }
    }

The runtime should validate allowed states and own transitions. Readiness should be derived from the current mechanism configuration, not maintained as a second boolean that can become stale. Wrong states should explain what the visitor can observe and remain reversible.

Use this only where the mechanism has genuinely related state. A one-action interaction does not need a mechanism framework.

### 4.3 Explicit actions and effects

Keep the action vocabulary small and authored: inspect, trace/open archive record, listen, operate, collect, use, compare/connect and enter/return. Define each action's prerequisites, resulting state change, visitor-facing response, optional event and Notebook effect.

A new mechanic should be data-authored where possible, but a dedicated engine feature is justified when it represents a genuinely new reusable capability—not merely to remove a few lines from one puzzle.

## 5. Gameplay and visitor-experience improvements

The current CRT and existing machine window should remain complementary.

**CRT:** current place/scene, record identity, concise orientation, essential visual or mechanism state, immediate response and a small set of meaningful actions. It answers: “Where am I, what changed, and what can I do here?”

**Existing machine window:** complete source record, expanded object inspection, evidence comparison, Notebook history and save tools. It answers: “What is this material, how is it connected, and what can I examine more closely?”

Recommended interaction improvements:

- Replace visitor-facing progress counters such as “4 of 5 traces noticed” with state explanations such as “The paper is aligned. The relay is still at rest.” Keep counters available for diagnostics where useful.
- Make wrong states informative, deterministic, reversible and non-punitive.
- Preserve context when moving between a record, map, chronology, trace and HOME; distinguish the physical HOME lifecycle from the contextual BACK TO TRACE operation.
- Keep Pocket items purposeful: each object should have a real action, interpretive role or authored machine-memory function.
- Do not make all archive encounters into quests. A photograph, recording or place can be a complete and worthwhile encounter without inventory, progress counter or reward.
- Keep the CRT uncluttered; do not stack long explanation, quest list, inventory and competing controls into the immediate screen.
- Retain stable physical control meanings; do not require a tutorial dump or microtext on the cabinet buttons.
- Preserve keyboard, pointer and touch access, focus visibility, readable type, reduced-motion support and sound-independent clues.

## 6. Future mechanic candidates

These are candidates for later prototyping, not committed features. A simple archive link is preferable whenever a mechanic does not add a distinct interpretive or experiential value.

### A. Evidence comparison workspace

Let visitors compare two or three canonical records in the existing machine window. Potential comparison dimensions include image viewpoints, dates/date precision, named locations, diary passages, recording descriptions, source relationships and later creative works.

The discovery should explain what the records establish together that neither establishes alone, plus what remains unknown. Do not imply exact capture order or a route unless the sources establish it.

### B. Return and recurrence

Let the visitor revisit a real place through Memory Map, Chronology or a connected source and encounter material from another documented visit. The machine may show what recurs, what changes and what is missing.

Keep three things distinct: documented chronology, visitor-local viewing history and an interpretive sense of recurrence. Never invent a real-world path or precise time to make the system feel connected.

### C. Sound relationships

Connect field recordings to the diary or event that documents them, then to a later composition, video or audiovisual work that reuses or responds to the material.

Reuse Sound Lab, Archive Listening and the shared audio engine. Do not introduce a parallel player, mute preference or mixer. Sound may enrich a clue but must not be required to understand or complete it.

### D. Machine memory and maintenance

The machine may respond subtly to meaningful browser-local events: revisiting a record, confirming a qualified connection, preserving an unresolved hypothesis or returning to a previously explored place.

Potential outputs include a diagnostic line, a receipt-like trace, a changed service observation or a quiet status message. Every signal must be tied to an actual deterministic condition, have a reset/recovery rule, avoid intrusive repetition, and never imply server memory, account identity, surveillance or a psychological profile.

### E. Personal hypotheses

Let visitors preserve a tentative association between canonical records as their own interpretation. Label it as visitor-authored/interpretive, preserve its source IDs and date, and allow it to remain unresolved or be revised later.

A personal hypothesis must not automatically become a canonical archive relationship or documentary claim. Any editorial addition to the canonical graph remains a separate editorial action.

## 7. Proposed milestone tranche

The following milestones are proposed additions after M10. The milestone roadmap contains the short descriptions and acceptance gates. All statuses remain **proposed / not started** until separately reviewed.

| Milestone                           | Priority | Outcome                                                                                |
| ----------------------------------- | -------- | -------------------------------------------------------------------------------------- |
| M11 — Unified Gameplay Runtime      | P0       | One authoritative engine, state contract, condition vocabulary and save/migration path |
| M12 — Stable Control Grammar        | P0       | Stable eight-button meanings and contextual targets                                    |
| M13 — Declarative Mechanics         | P1       | Reusable validated conditions, mechanism state, actions and effects                    |
| M14 — Cabinet Host Modularisation   | P1       | Focused host modules and staged machine coordinator extraction                         |
| M15 — Archive Investigation Toolkit | P2       | Reusable authored investigations using canonical record and relationship IDs           |
| M16 — Player Experience Acceptance  | P2       | Uncoached visitor tests, physical-device usability and complete acceptance evidence    |

### Recommended order

1. M11: settle the authoritative domain runtime, state and save contract.
2. M12: stabilise the physical control grammar without altering cabinet geometry or archive selectors.
3. M13: prove the reusable condition/effect model by re-authoring the existing Three Marks mechanic.
4. M14: extract cabinet host and machine coordinator responsibilities incrementally.
5. M15: add a small evidence-comparison or recurrence prototype using actual verified archive relationships.
6. M16: assess the existing and new flows with unfamiliar visitors and target devices.

Do not begin M15 content expansion while the runtime and control semantics remain inconsistent. Do not treat the milestone list as a mandate to implement every proposed mechanic.

## 8. Acceptance and regression gates

Every later implementation task should preserve:

- the single canonical player-facing JIHANKI cabinet; no new game shell, page, iframe or parallel navigation;
- the eight archive selectors and their existing handlers;
- the eight separate round game-action controls, with stable position meanings;
- COIN as archive credit, not generic game currency;
- HOME and BACK TO TRACE as distinct lifecycle operations;
- MEMORY / PICK UP and its existing transaction/maintenance arbitration;
- canonical archive record IDs and source media; no duplicated or mutated documentary source records;
- distinct ownership for archive Collection, transaction receipts, game Pocket, Notebook and visitor-local game save;
- documentary, recollection, interpretive, fictional and visitor-authored material kept clearly distinguishable;
- backward-compatible save migration, recovery and protection against silently discarding newer saves;
- one shared audio owner, optional sound clues and written/visual alternatives;
- accessible names, focus return, keyboard operation, mobile hit targets, readable text, contrast and reduced motion;
- generated service-worker shell integrity and preservation of local saves during cache cleanup.

Automated regression, browser screenshots, assistive-technology checks, physical-device checks and unfamiliar-player comprehension must be reported separately and tied to the same exact candidate commit where applicable.

## 9. Deferred-work boundary

This document records proposals only. It does not authorise implementation, deletion of legacy files, save-format changes, control redesign, new investigations or archive edits.

Before starting any milestone:

1. Re-read the live game-design branch and relevant owner-correction briefs.
2. Verify that the finding still exists at the current branch head.
3. Write a separate approved design/specification for any material behaviour change.
4. Produce an implementation plan with exact files, interfaces, save migration and tests.
5. Work only on game-design or an explicitly approved successor branch.
6. Verify the exact resulting commit and update milestone status only with evidence.

**Immediate next task when work resumes:** review and design M11 — Unified Gameplay Runtime. Until then, leave this backlog deferred and continue using the current application without attempting the proposed refactors.

## 10. Source documents

- [Development Milestones](./DEVELOPMENT_MILESTONES.md)
- [Gameplay Direction and Binding Decisions](../design/JIHANKI_GAMEPLAY_DIRECTION.md)
- [Archive-Driven Gameplay Vision](../ARCHIVE_DRIVEN_GAMEPLAY_VISION.md)
- [Archive-Driven Gameplay Execution Plan](../ARCHIVE_DRIVEN_GAMEPLAY_EXECUTION_PLAN.md)
- [Machine-World Model](./MACHINE_WORLD_MODEL.md)
- [Machine-Hosted Gameplay Integration Contract](./JIHANKI_MACHINE_INTEGRATION_CONTRACT.md)
- [Front-End Ownership and Refactoring Map](../implementation/FRONTEND_OWNERSHIP_MAP.md)
- [Game Design Review](../design/JIHANKI_GAME_DESIGN_REVIEW.md)

---

_End of deferred review. No implementation is implied by this document._
