# JIHANKI — Gameplay Direction and Binding Decisions

**Status:** Owner-approved direction for the next design iteration  
**Source:** Owner-supplied `JIHANKI_GAME_DESIGN_REVIEW(1).md`, 2 December 2026, reconciled with the existing branch implementation  
**Scope:** Player-facing art-game direction, current vertical slice, cabinet interaction grammar and acceptance gates

> **Milestone authority update (7 December 2026):** The owner-approved gameplay constraints and existing-slice evaluation guidance in this document remain binding where compatible. Its historical implementation order does not replace the current [M11–M17 Main Development Milestones](../project/DEVELOPMENT_MILESTONES.md) or the [7 December Execution Plan](../superpowers/plans/2026-12-07-jihanki-archive-authoring-and-modularisation-plan.md). Preserve current owner-correction briefs and the one-cabinet integration contract.

## 1. Decision

Do not expand the game with more rooms, quests, lore, collectible categories or interface systems yet. The current playable slice now includes Cabinet Yard, Return Channel and Memory Weave. Three Marks has been revised into a causal fictional mechanism, and the Uno-Misaki archive relationship thread is implemented. The immediate task is to evaluate these existing loops together, not to restart them or design a third investigation.

The current baseline includes source inspection, typed archive connections, endpoint prerequisites, source-linked Notebook discoveries, a separate fictional mechanism, persistent game state and the existing cabinet host. The remaining uncertainty is experiential: whether a new visitor discovers the relevant actions, understands each relationship and its limits, and finds the machine's responses meaningful without coaching.

The intended identity is **JIHANKI as a memory instrument**. The archive is the material, the cabinet is the instrument, the player operates it, and the machine reveals relationships between fragments through changed states, traces, receipts and returns.

The guiding loop is:

**Select → Observe → Connect → Operate → Compare → Preserve → Revisit.**

Or, in the more experiential phrasing:

**Select a memory → encounter its material → notice a relationship → operate the machine → observe a change → preserve a trace → return with new context.**

The 5–10 minute duration is a playtest target, not a guaranteed runtime, mandatory length or reason to force pacing.

## 2. Binding constraints

These constraints remain unchanged:

- The existing `index.html` JIHANKI cabinet is the only player-facing application. No separate game page, replacement shell, iframe or full-screen game.
- The eight tall selectors retain their current archive meanings: VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERF. They remain archive navigation, not a quest keypad.
- The additional eight round controls remain a distinct game-action bank.
- COIN remains an archive credit / transaction control, never game currency.
- HOME exits to ordinary JIHANKI home while preserving game progress.
- BACK TO TRACE returns to the current in-machine investigation after temporary archive browsing.
- MEMORY / PICK UP remains the physical transfer point and retains arbitration with archive dispensing and maintenance.
- The CRT is the immediate scene/state display. The existing `#artifact` machine window is the expanded reading and inspection surface. Do not create a second modal.
- Game inventory, game notebook, archive Collection, canonical Notes, transaction receipts and canonical archive records remain distinct data domains.
- Documentary material, testimony/recollection, interpretation and fiction must remain visibly distinguishable. Fiction may connect source material but must not rewrite its facts.

The right-hand game interpretations of archive selectors are thematic possibilities only. They do not authorize changing category labels, handlers or archive semantics.

## 3. The three layers

1. **Archive layer — what is documented.** Photographs, audio, video, music, documents, events, dates, places, people, creators and sources. This is the canonical source layer and retains provenance.
2. **Machine layer — what the cabinet does.** Selectors, CRT, pickup, receipts, Collection, maintenance, machine messages and operational state. This supplies the interaction language.
3. **Interpretive layer — what the visitor notices.** Recurrences, echoes, comparisons, gaps, paths, associations and personal notes. It may remain ambiguous, but it cannot silently change archive facts.

Fiction is a thin connective membrane between real materials, not a competing mythology or second world with an unrelated lore economy.

## 4. Control grammar: preferred direction

Keep the physical positions of the eight round buttons fixed. Prefer one stable verb per position; change the target for the active scene, not the basic meaning of the control.

| Button | Stable verb | Cabinet Yard example                 | Return Channel example                    |
| -----: | ----------- | ------------------------------------ | ----------------------------------------- |
|      1 | INSPECT     | Inspect cabinet face                 | Inspect relay plate                       |
|      2 | TRACE       | Open linked photograph               | Follow a pipe signal or linked record     |
|      3 | LISTEN      | Listen to yard signal                | Listen at return pipe                     |
|      4 | OPERATE     | Operate service seam / enter channel | Operate cooling relay                     |
|      5 | COMPARE     | Compare scene and source photograph  | Compare slip, marks and pulse pattern     |
|      6 | STATUS      | Read machine / investigation state   | Read mechanism state and known conditions |
|      7 | POCKET      | Open game objects                    | Open game objects                         |
|      8 | NOTEBOOK    | Review findings                      | Review findings                           |

This is the preferred grammar, not an instruction to force every scene to expose eight actions. An unavailable action should be visibly unavailable or explain why it has no target. It must not silently become a different verb. Test this mapping on the real cabinet before freezing it; if ENTER and OPERATE cannot be distinguished at the physical panel, keep button 4 as OPERATE and make scene entry an in-CRT transition.

Use concise in-CRT context such as `INSPECT / RELAY PLATE` on focus and activation. Keep complete native accessible names and titles. Keep SVG pictograms decorative. Do not add tiny printed microtext to the physical buttons or change the eight archive selectors.

## 5. Rework Three Marks — P0

Keep the existing Cabinet Yard / Return Channel motif. Do not replace it with a different quest. Make the paper slip, relay marks, slot and pipe signal part of one understandable mechanism.

### Required experience

1. Enter contextually from PHOTO → canonical `photo-02` → FOLLOW RETURN TRACE. Keep the documentary photograph accessible and label the internal scene as fictional.
2. Inspect the Yard and retrieve the Carbon Slip through the physical MEMORY / PICK UP control. Show that the pickup aperture changes and that the slip has a meaningful purpose.
3. In Return Channel, inspect the relay plate. Make the three marks legible as evidence rather than decorative text.
4. Listen at the pipe. Present the signal as an accessible written/visual pattern; actual playback may enrich the encounter but must remain optional.
5. Seat the Carbon Slip in the slot. The machine should acknowledge the alignment between the slip's cuts and the marks.
6. Operate the cooling relay. Show the relay's actual state change in the CRT diagram and in text.
7. Compare the slip, relay and signal state. The result must depend on meaningful object-use and mechanism operations, not merely three recorded visits.
8. Give a wrong or incomplete state informative, reversible feedback. The player can change the relay state, revisit evidence and try again without a soft lock.
9. On a correct comparison, preserve one understandable trace in the existing Field Notebook / game state and make the changed machine state revisitable.

### Mechanic rules

- Define the exact relationship between slip alignment, relay state and pipe pattern before implementation. Do not assume which relay state is correct until the written/visual signal mapping is authored and tested.
- The existing engine already has object-use, action-performed, flag-set, hotspot-inspected and listen-selected capabilities. The deprecated spot-inspected and sound-heard names remain compatibility aliases only. Reuse the existing capabilities unless a concrete missing capability is demonstrated.
- Condition arrays are conjunctive. Test the complete progression and every transition, not only a successful final click.
- The `listen-selected` event means the visitor selected the Listen interaction; it must not be described as proof of audible playback.
- Written and visual feedback are authoritative for solving. No clue may depend on hearing, colour alone, an arbitrary timer, pixel-perfect positioning or forced waiting.
- Waiting remains an optional pause, never a hidden progress gate or repeated no-op requirement.
- Preserve old browser saves. If the state schema must change, provide an explicit, tested migration; never silently clear or overwrite a player's progress.

## 6. Make the CRT and machine window complementary

**CRT:** current scene/record identity, one sentence of orientation, concise diagram or key visual, immediate state feedback and a small number of direct actions. It answers: “Where am I, what changed, and what can I do now?”

**Existing machine window:** complete object inspection, longer archive text, evidence comparison, full notebook and save/recovery tools. It answers: “What is this material, how is it connected, and what should I examine closely?”

Do not put long blocks of reading above the important action in the CRT. Do not create a second modal, nested modal, game-only page or competing toolbar.

Pocket objects should be individually examinable. The detail view should identify the selected object, truth layer, description, close inspection text, known machine use and any actual linked archive sources. It must not present unrelated objects as though they were one selection, and it must retain separation from archive Collection and receipts.

## 7. Archive-led follow-up

The Uno-Misaki Memory Weave thread is now the implemented archive-led follow-up. It uses five canonical endpoints and two curated connections:

- uno-misaki-two-views — photo-251 + photo-206; documentary same-named tunnel / same visit, without claiming capture order or exact route.
- uno-misaki-field-to-work — daily-2026-07-25 + sound-12 + tunnel; interpretive visit/recording/work relationship, without claiming that the bicycle bell is audible in the finished video.

The active engine gates each connection on all required records being viewed, then writes a source-linked game Field Notebook entry. This is the current implementation, not a proposal. The Ueno Castle cluster remains a possible future candidate only; do not implement it until its source records and typed provenance have been rechecked and the current Memory Weave experience has been playtested.

The archive should cause the next action to exist. If a mechanic could be moved unchanged into an unrelated fantasy game, it is probably not distinctive enough for JIHANKI.

## 8. Visitor path, signals and preservation

Use actual browser-local encounter history to make prior visits and returns meaningful. Receipts may act as path fragments when they link to the record and context that produced them. A small machine signal may change after a meaningful repeated encounter.

Only present statements supported by actual local state, such as a previously opened record or an available return path. State the browser-local scope. Do not imply server memory, account identity, surveillance or a psychological profile. Signals must be deterministic, grounded, reversible and resettable.

## 9. Explicit non-goals for the next iteration

Do not build:

- a large 3D walkable machine interior or more empty atmospheric rooms;
- a compulsory main quest or linear RPG campaign;
- XP, levels, skill trees, leaderboards, streaks or completion percentages;
- randomised clues, arbitrary timers, limited-use coins or forced waiting;
- a fantasy mythology detached from the Japan archive;
- inventory objects without an actual use or interpretive purpose;
- another audio player or mute preference outside `JIHANKI_AUDIO`;
- a new shell, standalone game page, second modal or oversized competing overlay.

The next work should make the existing small world consequential before making it larger.

## 10. Current implementation status — 3 December 2026

The following code slices are now present on `game-design`:

- Pocket details open one selected object at a time and expose its truth layer, close inspection text, known use targets and linked source records.
- The existing machine dialog receives its accessible name from its visible heading; Pocket truth-layer contrast has been raised.
- Relationship definitions are separated into record, place and trail data files while the existing public relationship API is retained.
- The offline shell manifest is generated from local entry-point dependencies, checked in CI and fingerprinted by dependency content. Runtime cache entries have explicit asset limits, count/byte budgets and release-scoped namespaces.
- The responsive artboard scaler has been extracted from `machine.js`; game dialog content has a distinct stylesheet owner.
- Three Marks now requires pickup, relay inspection, reading the pipe pattern, seating the slip and the cooling relay being active at comparison time. The live engine rechecks that relay state, and the CRT shows a text-first mechanism readout plus missing-step guidance.

- The active world contains three scenes: cabinet-yard, machine-interior / Return Channel, and memory-weave.
- The Memory Weave scene includes all five Uno-Misaki source records and the two curated connections above.
- The engine implements connectArchiveRecords with endpoint-view prerequisites, idempotent confirmation, confirmedArchiveConnectionIds, and source-linked connection-discovery Notebook entries. Older version-1 saves receive an empty connection list when the field is absent.
- tests/game-archive-connections.test.mjs covers endpoint gating, persistence/export-import, idempotency, source provenance, truth layers, caveats, and old-save compatibility.
- Exact-head QA run 47025417854 and Archive/Browser run 47025417915 passed on 3bf9d7203d68b009e094d5cab5f69e799808533d, including desktop/mobile Chromium and archive/reference integrity.

**Verification boundary:** automated checks are green, but they do not replace an uncoached playtest, physical-device ergonomics, actual screen-reader testing, or audible-output checks. Do not mark those acceptance gates passed without their own evidence.

## 11. Acceptance and risks

### Unfamiliar-player test

Run an unprompted 5–10 minute target session, not a forced duration. Ask what the player thinks the machine is doing, what made them curious, what changed after an operation, why one record led to another, whether they could revisit something, whether the mystery felt productive or merely unclear, and what they understood as documentary, fictional or their own interpretation.

Quest completion alone is not success. The visitor should feel that they discovered a relationship and can continue exploring independently.

### Gameplay acceptance

- A new visitor can enter without a tutorial dump.
- The three marks can be understood from the evidence presented.
- Seating the slip and operating the relay visibly affect machine state.
- Correct and incorrect states produce different, deterministic, reversible feedback.
- The investigation remains solvable with sound muted and accessibility settings enabled.
- Stop, exit, return and reload preserve valid progress.
- Archive credits, stock, collection, receipts and canonical notes remain unaffected by game operations.

### Risk register

| Risk                                              | Mitigation / gate                                                                               |
| ------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| Mechanism becomes another checklist               | Assert causal state transitions and test wrong, correct, repeated, reversed and reload paths    |
| Stable button grammar makes a scene feel forced   | Expose only meaningful actions; test on the actual cabinet and retain complete accessible names |
| CRT becomes cramped                               | Keep short orientation/feedback in CRT; move long-form inspection into the existing window      |
| Fiction is mistaken for documentation             | Preserve truth-layer labels and source provenance at every transition                           |
| Sound becomes an inaccessible gate                | Written/visual clue remains authoritative; use shared audio only as optional enrichment         |
| Save migration loses work                         | Versioned migration plus backup/restore tests; never reset user state silently                  |
| Archive relationship is inferred without evidence | Verify source records and label interpretive associations explicitly                            |
| Architecture expands faster than gameplay         | Freeze new systems until the first slice passes unfamiliar-player testing                       |

## 12. Implementation order

1. Run an uncoached, non-spoiler evaluation of Three Marks and Memory Weave using the current owner playtest guide; do not coach or narrate solutions.
2. Record whether players discover the THREADS entry, inspect each source, understand the two relationship types, and explain the truth-layer/caveat correctly.
3. Verify the full source-to-connection-to-Notebook-to-revisit flow, including reload, HOME, BACK TO TRACE, and archive viewer return.
4. Fix only the evidenced problems in the existing CRT and machine-owned artifact window; preserve the original cabinet's restrained, minimal treatment.
5. Recheck the physical round-button grammar and accessibility on intended devices; automated Chromium success is not physical acceptance.
6. Revisit Pocket/Notebook consequences only where playtest evidence shows a discovery is not meaningful or retrievable.
7. Reassess further archive threads or sound-led mechanics only after these gates pass; then complete owner-correction, responsive, audio, save and archive-integrity verification.

**Final design test:** could this interaction only exist in JIHANKI because it emerges from this archive, this cabinet and its specific ways of storing and returning memory?

## Strategic direction update — Living Archive Machine (5 December 2026)

This document remains the binding reference for the **current** cabinet and control implementation. Its present control mapping, archive selector ownership, HOME/BACK TO TRACE lifecycle, COIN and pickup constraints must not be silently changed by a strategy document.

The longer-term visitor experience is now framed by the [Living Archive Research](../design/research/2026-12-05-JIHANKI-LIVING-ARCHIVE-REINVENTION-RESEARCH.md) and [Living Archive System Specification](../superpowers/specs/2026-12-05-jihanki-living-archive-design.md). The objective is to make actions emerge from shared archive entities and machine systems, rather than asking visitors to enter a separate game mode and learn unrelated mini-game controls.

This is a strategic transition, not permission to immediately remap the eight round controls, alter cabinet geometry, remove Three Marks, rewrite Memory Weave or change the archive selectors. M11 establishes the live UX/runtime baseline; M15 prototypes a new integrated interaction; M17 gathers human acceptance. Until those gates, the existing UI/control contract and relevant owner-correction briefs remain binding.

Future entity-affordance profiles are proposals only. They must reference canonical archive IDs, call a finite approved handler and preserve the source truth, existing machine subsystem ownership and visitor return context.

## M11.5 control-comprehension gate — 6 December 2026

The earlier preferred-direction table remains an owner-approved design reference, not a claim that every proposed label was implemented unchanged. The production action registry, source-verified on 19 December 2026, uses the fixed verbs **INSPECT, FOLLOW, LISTEN, COMPARE, LOCATE, PRESERVE, CONTEXT and RETURN** through one shared resolver. This is an implementation fact, not a decision that resolves the difference between the two grammars; first-time visitor comprehension, physical-device acceptance and the owner's final grammar decision remain open. Do not remap the labels before the M11.5 control study and explicit owner review.

Before further renaming or remapping, conduct the [M11 Physical-Control Comprehension Study](research/2026-12-06-JIHANKI-M11-PHYSICAL-CONTROL-COMPREHENSION.md). The study must observe a natural first visit before revealing the moderator's action map, then test control-neutral tasks across all three scenes. Preserve the separation between the round action bank, the eight archive selectors and machine-owned COIN, HOME and MEMORY / PICK UP.

**Current status:** protocol prepared; no participants tested. Automated CI is not human acceptance. JH-UI-001 C1–C4 remain IN_PROGRESS and C5 remains BLOCKED.

## Relationship-led pair discovery — proposal under validation (18 December 2026)

**Status:** Proposed strategic pivot; not owner-approved and not implemented. This section supplements, and does not supersede, existing binding gameplay and cabinet decisions.

The working concept, **The Machine Answers in Pairs**, would let the machine offer two canonical records with their authored relationship label and an editorially authored limitation. A visitor inspects the source material and may preserve the association as personal interest or send it back. That choice does not validate or mutate archive truth.

The effective-graph recount records 385 edge rows, 381 unique directed source/target pairs, 306 unique unordered record pairs and 234 exact-label connected components. It also finds four redundant duplicate rows across three directed pairs, 75 reciprocal pairs (47 with differing labels), and 195 rows sharing a label. The graph has no stable edge IDs, truth layers, limitations or evidence-basis fields. The [M11.6 graph recount](research/2026-12-18-JIHANKI-M11.6-GRAPH-RECOUNT-AND-CANDIDATE-001.md) defines the counting method and records a candidate pair that is not yet approved for participant display. Repeated stars/cliques and reciprocal labels make a naive swipe deck misleading.

**Current assessment:** strong candidate for a secondary archive-led action; not supported as the primary repeatable interaction. No mechanism, UI surface, control remapping, save field, archive edit or Feature Registry entry is authorised. M16 acceptance and M17 frozen experience scope remain binding.

Two owner decisions remain unresolved: which of the two eight-verb action sets is authoritative, and whether COMPARE/RETURN can carry keep/send-back semantics without overloading their current meanings. The pair concept remains conditional on the existing M11 uncoached round, the separately coded optional concept probe, and an explicit owner decision.
