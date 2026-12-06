# JIHANKI — Stabilization, Gameplay Improvement and World Expansion Design

**Date:** 4 December 2026  
**Status:** Owner-approved milestone sequence; detailed design submitted for review  
**Repository:** `ilyaminineli/jihanki-site`  
**Locked working branch:** `game-design` only  
**Inspected branch HEAD:** `dbda27e17ffa9b4e93da07cfd3afe682f79c13a9`  
**Canonical player-facing host:** `index.html`  
**Primary target:** Mobile browser, with desktop parity

## 1. Intent

Continue the development of JIHANKI through three ordered milestones:

1. **A — Stabilize and validate the existing game.**
2. **B — Improve the existing gameplay experience.**
3. **C — Expand the world with new mechanics.**

The project owner approved this A → B → C sequence. The milestones are approved as the development direction, but each stage remains gated by the evidence and acceptance criteria below. Approval of milestone C is not blanket approval for any specific new room, quest, narrative claim, archive relationship or mechanic; each proposed mechanic still needs its own owner-reviewed design.

The reason for the sequence is to protect and understand the work already completed before changing it. JIHANKI already has three connected CRT scenes, the Three Marks mechanism, Memory Weave, evidence-gated source relationships, game-local persistence, a Field Notebook, and integration with the original cabinet. The next step is not to assume that more content makes the experience better. It is to establish a trustworthy technical baseline, observe how unfamiliar visitors actually use the existing experience, and let those observations determine what should change.

## 2. Product and architectural invariants

The following are binding constraints, not optional implementation preferences.

- JIHANKI itself is the game. The existing `index.html` cabinet application remains the sole player-facing host.
- The original cabinet remains the persistent frame. The CRT, existing machine-owned artifact window, physical selectors, COIN, HOME, MEMORY / PICK UP, receipts, maintenance and shared audio remain parts of the same application.
- `game.html` remains a redirect-only compatibility endpoint. Do not restore a standalone game page, second application shell, iframe, independent game homepage or full-page game destination.
- Do not introduce Phaser, Three.js, React Three Fiber or another competing runtime as part of this work. Preserve the current vanilla JavaScript/module architecture unless a verified architectural blocker is found and separately reviewed by the owner.
- Keep simulation/state, rendering/host integration, archive data and visitor-local state responsibilities explicit. Canonical archive records remain in their existing archive files; game discoveries and fictional objects remain game-local.
- Preserve stable archive IDs, source provenance, relationship truth layers and caveats. Do not invent chronology, capture order, route details, documentary evidence or audio presence.
- Keep game inventory separate from archive Collection, stock, credit, receipts and machine transactions.
- Use the existing machine-owned artifact dialog and shared audio owner. Do not create a second modal, reader, player or mute preference.
- Preserve mobile-first interaction, desktop parity, readable CRT content, physical control geometry and accessible native control names.
- Do not add XP, levels, leaderboards, streaks, arbitrary timers, forced scarcity, compulsory collection or a compulsory main plot.

Relevant controlling documents:

- `docs/project/JIHANKI_ART_GAME_DESIGN_BIBLE.md`
- `docs/project/ART_GAME_DIRECTION.md`
- `docs/project/MACHINE_WORLD_MODEL.md`
- `docs/project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md`
- `docs/project/DEVELOPMENT_MILESTONES.md`
- `docs/design/JIHANKI_GAMEPLAY_DIRECTION.md`
- `docs/implementation/owner-correction-briefs/README.md` and every relevant owner-correction brief

A relevant owner-correction brief supersedes conflicting older wording. In particular, JH-UI-001 remains binding: C1–C4 are IN_PROGRESS and C5 is BLOCKED at the inspected documentation snapshot. Do not mark any correction SOLVED from a source change, documentation edit or automated test alone. Preserve the owner’s JH-OWN-001 Field Impression scope decision as unresolved until the owner explicitly decides include or defer.

## 3. Current verified baseline and known discrepancy

At the inspected branch HEAD `dbda27e17ffa9b4e93da07cfd3afe682f79c13a9`:

- The game world data contains three scenes: Cabinet Forecourt, Return Channel / machine-interior, and Memory Weave.
- Three Marks is an authored fictional mechanism. The relay controls power/vibration; the cycle selector controls rhythm. Its written/visual clue remains authoritative and the result is reversible.
- Memory Weave contains five canonical source endpoints: `photo-251`, `photo-206`, `daily-2026-07-25`, `sound-12` and `tunnel`. The game-wide source register also includes the Forecourt entry record `photo-02`, which explains the global 6 / 6 counter.
- Two evidence-gated connections are implemented: `uno-misaki-two-views` (documentary) and `uno-misaki-field-to-work` (interpretive). Preserve their distinct caveats.
- Source-linked Field Notebook entries now expose canonical source-record reopen actions from recent entries and full history. Opening a source returns the visitor to the relevant Notebook context.
- The Work Board and Feature Registry still identify `4ac0f233d6b94db4a3ce2c048771a5ed903ed4c6` as their tested candidate. The current branch HEAD has moved 28 commits beyond that candidate, so those central records must be reconciled.

Latest exact-head automation:

- QA baseline run [47207873266](https://github.com/ilyaminineli/jihanki-site/actions/runs/47207873266) on `dbda27e1`: **134/134 tests passed**, with zero failures, skips or TODOs.
- Archive/Browser run [47207873234](https://github.com/ilyaminineli/jihanki-site/actions/runs/47207873234) on the same SHA: desktop/mobile Chromium passed at two viewports with zero reported page errors and warnings.
- The archive/reference job failed at `node scripts/build-service-worker-shell.mjs --check`. The media manifest validation still passed and reports 341 assets.

**Root cause identified for the offline-shell failure:** the generated `sw-shell.js` contains a trailing comma in its JavaScript array. The generator’s validation script extracts that array and passes it to strict `JSON.parse`, which rejects the trailing comma. The resulting “missing” precache list is therefore a parser/format mismatch, not evidence that all listed assets disappeared. The generated shell before the formatting change parsed successfully. Fix the generation/formatting contract at its source and add a regression check; do not merely hide the validator error or treat a successful browser test as offline-shell acceptance.

The latest automated results do not establish physical-device ergonomics, real screen-reader behaviour, audible playback, unfamiliar-player comprehension or owner acceptance.

## 4. Approaches considered

| Approach                                                            | Benefit                                                                                    | Cost / risk                                                                                                      | Decision                                                                                                 |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| Stabilize first, then improve, then expand                          | Protects the current work; makes changes evidence-led; keeps scope and regressions visible | Takes longer before new content appears                                                                          | **Approved sequence: A → B → C**                                                                         |
| Improve current mechanics and expand the world at the same time     | Produces visible new content sooner                                                        | Makes it difficult to distinguish usability problems from new-content effects; increases integration and QA risk | Rejected for this cycle                                                                                  |
| Replace the current runtime or rebuild the game as a new engine/app | Could simplify a hypothetical future engine-heavy project                                  | Conflicts with the existing cabinet-host contract and risks duplicating the archive/machine experience           | Rejected unless a concrete architecture blocker is demonstrated and the owner approves a separate design |

## 5. Milestone A — Stabilize and validate the existing game

### Purpose

Establish a reproducible exact-head baseline, remove known validation blockers, and reconcile the project’s implementation records before changing gameplay.

### Work scope

**A1. Repair the offline-shell generation contract**

- Add a focused regression test for the actual failure: a valid generated JavaScript shell array with formatting/trailing-comma differences must not make validation report every dependency as missing.
- Make the generator output and its validator agree on one canonical representation. Preserve deterministic URL ordering and content-based version fingerprinting.
- Ensure formatting cannot silently invalidate generated output. The final solution must survive a clean `--write` followed by `--check` and a repeat `--check`.
- Keep the existing runtime cache limits and service-worker behaviour intact.

**A2. Re-run exact-head validation**

- Run the full Node regression suite.
- Run game/world validation and focused game-core tests.
- Run offline-shell generation/check, interface hierarchy/geometry, archive/reference/relationship/local-asset validation, sitemap/SEO validation and media-manifest validation.
- Run desktop/mobile Chromium QA and retain the artifact links/screenshots.
- Confirm all workflows refer to the exact same candidate SHA. A run on a parent commit is not evidence for the current candidate.

**A3. Reconcile implementation status**

- Refresh `docs/agents/WORK_BOARD.md`, `docs/agents/FEATURE_REGISTRY.md`, `docs/implementation/INTEGRATION_AUDIT.md` and `docs/implementation/INTEGRATION_RECONCILIATION_REPORT.md` against the exact tested HEAD.
- Correct stale run IDs, test counts, commit references, branch comparisons and statuses. Preserve stable task and feature IDs.
- Identify specialist handoffs that are stale and assign them as refresh-needed rather than silently rewriting specialist-owned records.
- Update the moderator playtest protocol to match current Notebook source-reopen behaviour. Its older note that entries do not expose source reopen actions is superseded by the current implementation.
- Reconcile relevant QA and Web/Game Designer handoffs with the exact-head browser flow. Keep historical records clearly historical.
- Preserve all owner-correction states and owner decisions. Do not change JH-UI-001 C1–C4 from IN_PROGRESS or C5 from BLOCKED without the required acceptance evidence. Do not resolve JH-OWN-001 on the owner’s behalf.

**A4. Runtime and ownership inventory**

- Verify the actual script/module graph loaded by `index.html`; distinguish active runtime paths from historical, compatibility or test-only modules.
- Record the single owner for engine state, cabinet host presentation, machine dialog lifecycle, archive viewing, persistence, audio and service-worker shell.
- Do not refactor or remove modules merely because they appear unused in a partial search. Any proposed consolidation must be supported by the complete runtime/import graph, tests and a separate bounded change.
- Confirm `game.html` remains redirect-only and no second player-facing shell is reachable.

### Acceptance

- The offline-shell generator is deterministic and both `--write` and `--check` pass on a clean exact candidate.
- The complete archive/reference workflow passes, including service-worker shell, interface, archive/relationship/local-asset and media-manifest checks.
- The QA baseline and desktop/mobile Chromium job pass on the same exact candidate SHA.
- Generated shell version and dependencies match current source inputs.
- Work Board, Feature Registry and coordinator reports reference the verified HEAD and current CI evidence; stale statements are corrected or clearly marked historical.
- The playtest protocol describes the current source-linked Notebook actions and their return behaviour without exposing moderator-only answers to participants.
- No new gameplay content, new game engine, separate shell, unapproved owner-correction closure, merge or deployment is introduced in this milestone.

### Gate A → B

The technical baseline is exact-head verified, central tracking records are reconciled, and the existing uncoached evaluation protocol is current. Human acceptance gaps remain explicitly open; passing CI is not treated as a substitute for them.

## 6. Milestone B — Improve the existing gameplay experience

### Purpose

Improve the three existing scenes and their connections only where observation demonstrates a real visitor problem or opportunity.

### Work scope

**B1. Conduct the existing uncoached evaluation**

- Use `docs/design/INVESTIGATION_COMPREHENSION_PLAYTEST.md` together with `docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md`.
- Begin in ordinary JIHANKI home in a clean/disposable game-save context. Do not launch the compatibility `game.html` endpoint or show the moderator reference to participants.
- Do not name or direct participants to Three Marks, Return Channel, THREADS, Memory Weave, source endpoints, connections, or Notebook controls before the unprompted observation is complete.
- Observe the route to the game, the Forecourt/Return Channel transition, Carbon Slip purpose, distinct relay and cycle-selector roles, reversible feedback, natural THREADS discovery, source opening/return, both connection interpretations and caveats, global 6 / 6 source counter, Notebook discovery and source reopening, HOME/BACK TO TRACE return semantics.
- Capture participant wording, actual actions, confidence, actual time, device/browser/input method, where they pause or abandon, and what they believe is documentary, interpretive, fictional or personally authored.
- Ask permission before recording. Keep the moderator protocol and expected answers out of participant view.
- Separate unprompted discovery evidence from any later prompted diagnostic walkthrough. Do not count a guided path as natural discoverability.
- Do not implement fixes during observation.

**B2. Turn observations into a bounded improvement proposal**

- Group findings into discoverability, comprehension, feedback/state, navigation/return, content/provenance, accessibility/device and audio categories.
- Distinguish a real defect from a deliberate ambiguity or an optional path the participant simply did not choose.
- Rank problems by observed impact and frequency; include direct evidence and reproduction steps.
- Propose the smallest changes that address the evidence. Prefer clarifying the existing interaction, state feedback or content over adding a new system.
- Keep documentary source facts unchanged. Revise only authored interpretation or UI copy when source evidence and the project’s editorial rules support it.
- Obtain owner review of the proposed improvement scope before implementing substantive new behaviour.

**B3. Implement and validate the approved improvements**

- Use test-first implementation for each behaviour change.
- Keep changes bounded to the files and subsystem owners responsible for the observed issue.
- Preserve save compatibility, archive/game data separation, source provenance, machine dialog ownership, audio ownership, mobile/desktop behaviour and accessibility.
- Re-run relevant regression tests and full exact-head CI/browser validation.
- Repeat the relevant uncoached observation after a significant interaction redesign; do not declare success solely because the new test passes.

### Acceptance

- Findings are traceable to observed participant actions or reproducible technical/accessibility evidence.
- Proposed changes address specific observed friction without coaching the design toward a conventional quest/RPG structure.
- Three Marks retains the distinct causal roles of relay and cycle controls, readable evidence, reversible outcomes and fiction/documentary separation.
- Memory Weave retains its five source endpoints, two differently typed connections and explicit limits; global source counting is not confused with scene endpoint counting.
- Notebook discoveries retain source provenance and visitors can reopen the relevant canonical records and return to their prior context.
- All accepted changes pass relevant regression tests and exact-head desktop/mobile browser validation.
- Owner/manual acceptance gaps are recorded truthfully. No new room or investigation is smuggled into this milestone.

### Gate B → C

The current three-scene experience has been evaluated and its approved improvements have passed relevant technical and human review. The owner has reviewed the remaining experience gaps and explicitly agrees that a new mechanic would add value beyond further refinement of the existing slice.

## 7. Milestone C — Expand the world with new mechanics

### Purpose

Add depth to the machine-world only when a new mechanic is justified by the archive, the machine’s existing systems and lessons from the validated current experience.

### Work scope

- Start with a concrete artistic reason: what can the visitor notice, understand, preserve, revisit or do that the current three-scene slice cannot provide?
- Identify the canonical source records, place/event cluster or machine function that supports the mechanic. Validate record provenance and typed relationships before designing progression around them.
- Use `docs/design/templates/ART_GAME_MECHANIC_DESIGN_TEMPLATE.md` for each proposal.
- Specify visitor action, host surface, state response, triggers/conditions, persistence, evidence dependencies, mobile interaction, accessibility, risks and acceptance test.
- Preserve JIHANKI as the sole player-facing host. New spaces are CRT/content states within the current cabinet, not separate pages or application shells.
- Reuse existing archive viewer, relationship APIs, map, chronology, Notebook, Pocket/Collection boundaries, machine dialog, audio and save owners where appropriate.
- Add a new engine condition, data model or subsystem only when an explicit need is demonstrated and the current interfaces cannot support the mechanic cleanly.
- Keep a quiet, non-compulsory path through the archive. Do not make every record a quest, every room a puzzle or every visitor interaction a progression condition.
- Ensure every mechanic has a clear return route, safe interruption, save/re-entry behaviour, source/truth-layer treatment and non-audio/accessibility path.
- Treat room names and candidate clusters in existing roadmap documents as proposals unless the evidence and owner review have approved them. In particular, do not assume a candidate archive cluster is factually connected solely because it shares a location.
- Obtain owner approval of each mechanic’s design before implementation. The approval of milestone C authorizes evaluating and proposing expansion; it does not authorize unspecified new content.

### Acceptance

- Every new mechanic has an approved design brief and a verifiable artistic/archive/machine purpose.
- New interactions feel like parts of one machine-world and use existing JIHANKI controls and surfaces.
- Source claims remain accurate and documentary, recollected, interpretive and fictional material remain distinguishable.
- New state and save migrations are tested; no archive records, collection or receipts are mutated by game-only actions.
- Keyboard, touch, screen-reader-relevant semantics, reduced motion, muted play, interruption, HOME and return behaviour are covered.
- Exact-head automated, archive and desktop/mobile browser evidence is recorded. Manual/device/audio acceptance is reported separately.
- No new mechanic is accepted solely because it is implemented or visually complete.

## 8. Shared execution and verification rules

- **Branch:** all changes in this sequence remain on `game-design`. Do not write to `main`, create a replacement feature branch, merge, open a release PR or deploy without separate owner direction.
- **Change control:** read the owner-correction index and relevant full briefs before each affected task. Name correction IDs in task records and handoffs.
- **Test-first:** add or update a focused failing regression test before changing code for a defect or behaviour.
- **Exact-head evidence:** record the exact commit SHA for each passing run; distinguish parent-commit, current-head and historical evidence.
- **No overclaiming:** CI/Chromium emulation does not prove physical-device comfort, real assistive-technology behaviour, audible output or unfamiliar-player comprehension.
- **Data safety:** use disposable game-save/browser contexts for playtests. Never clear all site data as a shortcut; preserve participants’ unrelated archive preferences, Collection, receipts and credits.
- **Documentation ownership:** specialist authors refresh their own handoffs; the Integration Coordinator maintains the canonical Work Board, Feature Registry and reconciliation reports. Do not create parallel trackers.
- **Release boundary:** completion of A, B or C does not automatically approve merge, release or deployment. Those remain separate owner decisions.

## 9. Decisions and implementation freedom

The project owner has approved the sequence A → B → C. This design also fixes the following defaults:

- No engine replacement or major architecture migration.
- No new player-facing shell.
- No expansion before the current three-scene experience is evaluated.
- No change to JH-UI-001 item states or JH-OWN-001 without required owner evidence/decision.
- The builder may choose the smallest safe implementation for the offline-shell generator/parser mismatch, provided the regression, determinism and exact-head acceptance requirements are met.
- The builder may choose the order of independent A3 documentation refreshes after the technical candidate is fixed, but may not let those documents cite different unverified SHAs as the current baseline.
- Participant recruitment, recording consent and actual device availability remain owner-coordinated; the builder must not claim a human session has happened unless an actual session and evidence are supplied.

## 10. Out of scope

- New standalone game pages or alternative engine shells.
- Rebuilding the archive or duplicating canonical archive records in game data.
- New archive clusters, rooms, quests, collectibles or narrative lore during A or B unless a narrowly scoped correction is approved as part of the B findings.
- Generic horror, random anomaly spam or atmospheric effects that obscure control clarity.
- XP, levels, leaderboards, streaks, artificial timers, forced scarcity or compulsory main-quest progression.
- Rewriting owner correction ledgers to make progress appear complete.
- Merging, publishing or deploying this branch.

## 11. Completion definition

The approved roadmap is complete when:

1. A has a reproducible, passing exact-head technical baseline and reconciled status records;
2. B has evidence-led, owner-approved improvements and repeat validation;
3. C has only owner-approved, source-grounded mechanics that pass the defined integration and accessibility criteria; and
4. all remaining manual acceptance and release decisions are clearly listed rather than implied complete.

A milestone may be reported complete while a different owner-controlled acceptance or release gate remains open, provided those limits are explicit.
