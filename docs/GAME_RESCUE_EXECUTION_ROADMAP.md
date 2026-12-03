# JIHANKI — Game Rescue Execution Roadmap

**Repository:** `ilyaminineli/jihanki-site`  
**Locked working branch:** `game-design`  
**Strategic reference:** [GAME_MECHANICS_RESCUE_STRATEGY.md](./GAME_MECHANICS_RESCUE_STRATEGY.md)  
**Canonical player-facing application:** `index.html`  
**Roadmap owner:** Lead Game Rescue Agent (session execution ledger)  
**M2 code candidate with exact-head automation:** `a73e51100bc29dc9e071e24ec30618351299b7f2`  
**Current M3 code candidate with exact-head automated verification:** `20c0a5bcf53236387fad689f7104219be449a1cd`  
**M0/M1 stabilization candidate:** `7702898c3b07a52baab88e02bbc1b4b7e2e01bc6`

> This is the execution ledger, not a replacement for the strategic diagnosis. Statuses in this file describe evidence at the named commit only. A newer commit requires a new exact-head check before any result is carried forward.

---

## A. Project status

### A1. Repository and branch

| Item                     | Baseline evidence                                                                                                                          |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Repository               | `ilyaminineli/jihanki-site`                                                                                                                |
| Required branch          | `game-design` — exists; all rescue changes remain here                                                                                     |
| Evidence-capture HEAD    | `a73e51100bc29dc9e071e24ec30618351299b7f2`                                                                                                 |
| Evidence-capture commit  | `test: prove Three Marks cycle selection is reversible`                                                                                    |
| Evidence-capture time    | 3 December 2026 session; GitHub commit timestamp 2026-12-02T22:02:09Z                                                                      |
| Default branch           | `main`, HEAD `2c008acb2471800258e2e8f1457eee942d4ea558` at comparison                                                                      |
| Branch relationship      | Diverged; `game-design` is 114 commits ahead and 1 behind `main`; merge base `5d64209d25bf7cdb5f9f995f7e462d03627883ba` at this comparison |
| Local working-tree state | Not observable through the connected remote repository interface. No claim of a clean local checkout is made.                              |
| Merge / deployment       | None performed. No merge, reset, force-push or deployment was performed.                                                                   |

The branch comparison is a safety fact, not permission to merge. Keep all rescue changes on `game-design`. Do not reconcile this branch with `main` as part of the rescue. The recorded evidence-capture SHA is the M0/M1 and M2 baseline; the current M3 exact-head candidate is recorded separately below. Unfamiliar-player acceptance remains open.

### A2. Active runtime reconstruction

The production player path is confirmed as:

1. `index.html` keeps the existing JIHANKI cabinet, CRT and physical controls as the single application.
2. The page loads `js/game-conditions.js`, `js/game-state.js`, `js/game-save.js`, and `js/game-engine.js`.
3. `js/game-engine.js` exposes `JIHANKI_GAME_ENGINE.create()`.
4. `js/game/cabinet-host.mjs` loads `data/game/world.json` and renders game scenes into the existing CRT.
5. `js/machine.js` owns machine-mode lifecycle and the public `JIHANKI_MACHINE.openGameDialog()` / `closeGameDialog()` interface.
6. Game persistence is namespaced separately from archive collection, credits and transactions.

`game.html` and the older ES-module implementation in `js/game/core.mjs` / `js/game/app.mjs` are not the canonical production host. Some legacy tests still exercise those older modules. The distinction must be explicit in all test contracts: a test of the legacy harness is not proof of the active machine-hosted runtime.

### A3. Exact-head CI and browser baseline

M0/M1 verification was performed against `7702898c3b07a52baab88e02bbc1b4b7e2e01bc6`. M2's current automated candidate is `a73e51100bc29dc9e071e24ec30618351299b7f2`.

| Workflow                       | Run / job                                               | Result   | Verified detail                                                                                                                                                                                                                                                                  |
| ------------------------------ | ------------------------------------------------------- | -------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| JIHANKI QA baseline tests      | #381 / `46980750542`; job `143820790197`                | **PASS** | Node regression suite: 120 tests, 120 passed, 0 failed                                                                                                                                                                                                                           |
| Validate JIHANKI archive       | #1659 / `46980750485`; integrity job `143820789055`     | **PASS** | Syntax, sitemap, SEO, game validation, core tests, full regression suite, offline shell, interface, archive/reference/local assets and media manifest all completed successfully                                                                                                 |
| Desktop and mobile Chromium QA | job `143820789632` in #1659                             | **PASS** | Automated desktop and mobile browser checks completed; browser/accessibility artifact `jihanki-browser-qa-1659` uploaded                                                                                                                                                         |
| Offline shell                  | Step in #1659                                           | **PASS** | `sw-shell.js` is current; dependency fingerprint `v-377ce34a` passed the repository's `--check` validator                                                                                                                                                                        |
| Archive integrity              | Step in #1659                                           | **PASS** | No raw photo-ID descriptions; no unmapped named geography item without an explicit non-point rationale                                                                                                                                                                           |
| JIHANKI QA baseline tests      | #389 / `46983691955`; job `143831478417`                | **PASS** | 121 tests, 121 passed, 0 failed on `a73e511`                                                                                                                                                                                                                                     |
| Validate JIHANKI archive       | #1668 / `46983691808`; integrity job `143831477920`     | **PASS** | Game/schema, full regressions, shell freshness, interface, archive/reference/local assets and media manifest all passed                                                                                                                                                          |
| Desktop and mobile Chromium QA | job `143831477384` in #1668                             | **PASS** | M2 wrong-state → CYCLE correction → Pocket reward → HOME/reload/re-entry sequence passed at both configured viewports; artifact `jihanki-browser-qa-1668`                                                                                                                        |
| Browser runner summary         | Job `143831477384`                                      | **PASS** | Two viewports; no page errors or warnings; screenshots and accessibility reports uploaded (artifact ID `15658559190`)                                                                                                                                                            |
| Validate JIHANKI archive       | #1675 / run `46990375535`; integrity job `143855448319` | **PASS** | Exact M3 candidate `20c0a5b`: syntax, sitemap, SEO, game validation, 14/14 game-core tests, full regression suite 123/123, generated offline shell, interface, archive/reference/local assets and media manifest all passed                                                      |
| Desktop and mobile Chromium QA | job `143855448558` in #1675                             | **PASS** | Exact M3 candidate `20c0a5b`; both desktop and mobile: every Forecourt and Return Channel physical action mapping activated, disabled COMPARE and Tab-order behavior verified, 2 viewports, no browser errors or warnings; artifact `jihanki-browser-qa-1675` (ID `15662833736`) |
| Offline shell                  | Step in #1675                                           | **PASS** | Generated cache fingerprint `v-863f0037` passed the repository's `--check` validator                                                                                                                                                                                             |

### A3.1 What changed to close the current CI blocker

The previous roadmap baseline at `151ce37836b223aac8378734e6d32015a21b71ae` recorded two stale test contracts and a stale generated offline shell. Those issues were fixed by intervening commits before the present rescue session. At `cb72284ab3e9bfccef46da086688d7cb4d218f3e`, the full regression suite, offline shell, interface and media checks passed, but archive integrity still failed on six raw photo-ID descriptions and two route-level geography names.

The M1 fix on this branch:

- Reworded the six catalogue descriptions to refer to linked companion records without embedding raw `photo-N` IDs in prose.
- Preserved the existing typed `metadata.related` record IDs; no documentary relationship was removed or invented.
- Added explicit `nonPointReason` explanations for broad areas, route contexts and unnamed locations in `js/geography.js`. The bicycle route and unnamed shrine route remain unpinned because their exact positions are not documented.
- Replaced the validator's hard-coded unmapped-name allow-list with a check requiring each unpositioned geography item to supply a non-empty reason.
- Refreshed `sw-shell.js` after the source changes. Its fingerprint is `v-377ce34a`.

The six description edits and the route explanations are integrity/representation corrections, not changes to the archive's underlying provenance. No false coordinates were added.

### A3.2 Remaining verification limitations

The browser pass is automated Chromium emulation, not physical-device acceptance. It does not establish physical cabinet ergonomics, screen-reader acceptance on actual assistive technology, real audio-device behavior or unfamiliar-player comprehension. The local developer working tree is not visible through the connected remote interface; only the remote branch and exact committed source were inspected.

Historical runs #369 / #1643 and the intermediate failed runs #1656–#1658 remain historical evidence. They are not presented as current status.

### A4. Current playable slice — reconciled 3 December 2026

The authored game world contains three in-CRT scenes:

- cabinet-forecourt — entry into the fictional machine-world, documentary anchor photo-02, Carbon Slip pickup, listening and entry to the Return Channel or Memory Weave.
- machine-interior / Return Channel — fictional relay, pipe, slip-seat, cooling/power, CYCLE, COMPARE, Pocket and Notebook interactions. Three Marks uses independent power/vibration and cycle/rhythm controls. STEADY produces a recoverable blurred result; THREE / REST produces three contacts and a release gap. These are fictional machine rules.
- memory-weave — archive-led Uno-Misaki relationship table containing five canonical records: photo-251, photo-206, daily-2026-07-25, sound-12 and tunnel. Players open each source in the canonical archive viewer and can confirm two authored relationships.

The two Memory Weave connections are:
1. uno-misaki-two-views (photo-251 + photo-206), documentary: two views of the same named tunnel / same 25 July visit. No exact capture order or route is claimed.
2. uno-misaki-field-to-work (daily-2026-07-25 + sound-12 + tunnel), interpretive: a visit, bicycle-bell recording and later audiovisual work are connected. It does not claim the bell is audible in the finished video.

The active engine requires every endpoint to be viewed before confirmation. A successful connection is idempotent, persists its ID, and creates a game Field Notebook entry carrying the endpoint IDs and truth layer. Source records, collection, credits, receipts and stock are not mutated. The source and tests are in data/game/world.json, js/game-engine.js, js/game-state.js, js/game/cabinet-host.mjs and tests/game-archive-connections.test.mjs.

Current entry path: normal JIHANKI home → PHOTO → canonical photo-02 → FOLLOW RETURN TRACE → Cabinet Forecourt → THREADS / Memory Weave. The cabinet remains visible and HOME/BACK TO TRACE retain distinct meanings.

Exact snapshot HEAD: 3bf9d7203d68b009e094d5cab5f69e799808533d. QA run 47025417854 and Archive/Browser run 47025417915 completed successfully; the latter includes desktop/mobile Chromium QA and archive/reference validation. This is automated evidence, not player, physical-device or actual assistive-technology acceptance.

### A5. Known outstanding defects, dependencies and constraints

1. **Unfamiliar-player comprehension is unverified.** No uncoached session has yet established whether a first-time player understands the Three Marks causal model, discovers THREADS, interprets the two archive connections correctly, or finds the Notebook result worth revisiting.
2. **Memory Weave quality is not established by source presence.** The implementation and engine contract exist, but the legibility and discoverability of all five sources, readiness feedback, truth-layer labels and Notebook return path need owner/player review.
3. **Physical-device and assistive-technology acceptance remain open.** Current desktop/mobile Chromium automation is green; this does not prove tactile button comfort, touch behaviour on intended devices, real screen-reader operation, or actual audible output.
4. **Notebook consequence is only partly proven.** A source-linked discovery persists and can be revisited, but whether the visitor understands and values it needs playtest evidence. Do not add reward economies to solve a design problem.
5. **JH-OWN-001 remains unresolved.** The optional Field Impression scope stays blocked pending the project owner's decision. It is not a quest prerequisite or documentary archive note.
6. **Local working-tree state is not observable** through the connected remote repository interface. No clean local checkout is claimed.
7. **No branch integration is implied.** All rescue work remains on game-design; do not merge, deploy, rebase or force-push as part of this plan.

### A7. Overall rescue status

**IN PROGRESS — NOT RESCUED / NOT RELEASE-READY.**

At snapshot HEAD 3bf9d7203d68b009e094d5cab5f69e799808533d, the current source and automated checks establish that:

- M0/M1 historical baseline and archive-integrity work are verified at their recorded candidate SHAs.
- M2 Three Marks causal mechanism is implemented and READY FOR UNCOACHED PLAYER VERIFICATION.
- M3 action-grammar correction is implemented and READY FOR OWNER / PHYSICAL-DEVICE ACCEPTANCE.
- M4 archive-led play is implemented through Memory Weave and its two curated Uno-Misaki connections; it is READY FOR PLAYER-EXPERIENCE VERIFICATION, not accepted solely because its tests pass.
- M5 discovery persistence/provenance is implemented in the game Field Notebook; whether it is meaningful and revisitable remains open.
- M6 has current desktop/mobile Chromium coverage, but physical-device and assistive-technology acceptance remains open.
- M7 unfamiliar-player evaluation has not been completed.
- M8 release/rescue assessment is therefore not ready.

The two current exact-head GitHub Actions workflows passed at 3bf9d72. This is not evidence that the game has already been understood or accepted by an unfamiliar player. The next gate is an uncoached session of both Three Marks and Memory Weave, followed by targeted corrections.

## B. Rescue objectives

The rescued experience must satisfy all of the following:

1. Be interesting to explore without relying on a large volume of empty scenes.
2. Ask the player to observe evidence, form hypotheses and make decisions.
3. Give actions visible, understandable and reversible consequences.
4. Make canonical archive records and verified archive relationships materially affect play.
5. Make the vending machine behave as an instrument with readable states and consequences, not a decorative interface.
6. Make discoveries feel earned through interpretation and testing rather than exhaustive hotspot clicking.
7. Give the player reasons to return to earlier evidence and reconsider what it means.
8. Remain accessible, deterministic where appropriate, recoverable and technically reliable.
9. Keep documentary content distinct from interpretation and fictional game rules.
10. Keep the original JIHANKI cabinet as the only player-facing application and preserve the existing ownership boundaries.

Success is measured by the player's ability to explain what they inferred and why an action changed the machine—not by the number of buttons, flags, scenes, files or commits.

---

## C. Milestone register

Statuses: **NOT STARTED / IN PROGRESS / BLOCKED / READY FOR VERIFICATION / VERIFIED / DEFERRED**.

| ID  | Name                                                | Priority | Status                 | Problem                                                                                                                                                                                               | Implementation outcome                                                                                                                                                                                                                                              | Dependencies                                                                                                                  | Acceptance / verification                                                                                                                                                                                                                           | Source ownership                                                                                  | Commit                                     |
| --- | --------------------------------------------------- | -------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- | ------------------------------------------ |
| M0  | Repository reconstruction and baseline              | P0       | VERIFIED               | Historical reports and current branch HEAD were out of sync; local working-tree status remains unavailable remotely.                                                                                  | Exact-head source inventory, branch comparison, active/legacy runtime map, workflow and test inventory, current QA baseline.                                                                                                                                        | None                                                                                                                          | Exact remote HEAD and workflow evidence recorded; local-state limitation disclosed.                                                                                                                                                                 | This roadmap; read-only source inspection                                                         | `7702898c3b07a52baab88e02bbc1b4b7e2e01bc6` |
| M1  | Technical stabilization                             | P0       | VERIFIED               | Current archive validator failed on six raw photo-ID descriptions and two route-level geography items without explicit non-point reasons; a prior shell refresh was also required after source edits. | Preserve typed record links, clean catalogue prose, add explicit geography rationales and enforce them, refresh the offline shell.                                                                                                                                  | M0                                                                                                                            | Exact-head tests, shell, interface, archive/reference/assets, media and desktop/mobile Chromium checks all pass.                                                                                                                                    | `data/archive.js`, `js/geography.js`, `scripts/validate-archive.mjs`, `sw-shell.js`, QA workflows | `7702898c3b07a52baab88e02bbc1b4b7e2e01bc6` |
| M2  | Three Marks causal redesign                         | P0       | READY FOR VERIFICATION | Original five conditions were only action acknowledgements.                                                                                                                                           | Authored fictional power/rhythm mechanism; CYCLE control; reversible wrong-state feedback; separate solution condition; saved result and Pocket reward.                                                                                                             | M0; M1 baseline stable                                                                                                        | 121/121 regression tests, exact-head archive validation and desktop/mobile Chromium sequence pass; first-time player must still explain the inference unprompted.                                                                                   | World/schema, active engine/host, tests, browser QA, design and QA docs                           | `a73e51100bc29dc9e071e24ec30618351299b7f2` |
| M3  | Remove inert mechanics and stabilize action grammar | P1       | READY FOR VERIFICATION | The Forecourt exposed an inert WAIT action; the same physical button had inconsistent availability across scenes.                                                                                     | Removed the WAIT hotspot/action from world, schema and engine vocabularies; button_5 is consistently COMPARE, natively disabled in Forecourt with an accessible explanation and enabled in Return Channel; original eight archive selectors and geometry preserved. | M2 mechanism design reviewed; owner explicitly authorized M3 implementation while the M2 unfamiliar-player test remains open. | Exact-head 123/123 regression tests, 14/14 game-core tests, archive/shell/interface validation and desktop/mobile Chromium pass; every scene action mapping exercised. Physical cabinet ergonomics and assistive-technology acceptance remain open. | World data, schema, active/legacy engine, cabinet host, design contract, tests and browser QA     | `4355d9d`, `5509a1d`, `20c0a5b`            |
| M4  | Make the archive essential                          | P1       | READY FOR VERIFICATION            | Older snapshot stated the game used only photo-02. Memory Weave now implements two curated Uno-Misaki connections using five canonical records.                                                                                     | The archive-led Memory Weave thread and two source-qualified connections are implemented. Verify discoverability, endpoint inspection, connection feedback, Notebook provenance and revisit flow with an unfamiliar player.                                                                                                      | M2/M3 core loop; source provenance verification                                                                               | Player can return to originating records; content is not duplicated; relationship and provenance are traceable.                                                                                                                                     | Archive relationship data/API, game world, validation/tests, design docs                          | Pending                                    |
| M5  | Make discoveries consequential and revisitable      | P1       | READY FOR VERIFICATION            | Source-linked Notebook persistence is implemented, but the visitor-facing meaning and revisiting value remain unverified.                                                                                                                                | Verify that a confirmed relationship changes the visitor's understanding and supports reopening its source records; improve the return path only where playtest evidence shows friction.                                                                                                                                                    | M2; M4 for archive-led discovery                                                                                              | A player can state what they learned, what changed and why revisiting matters; persistence survives reload.                                                                                                                                         | Game state/save, world data, host panels, tests                                                   | Pending                                    |
| M6  | Cabinet usability and accessibility                 | P1       | IN PROGRESS            | Existing controls and dialogs have automated coverage, but real-device and assistive-technology acceptance is incomplete.                                                                             | Resolve remaining legibility, focus, touch, keyboard, reduced-motion, contrast and audio suppression issues within existing cabinet/dialog architecture.                                                                                                            | M1 for stable test baseline; coordinate with M2/M3 changes                                                                    | Desktop and mobile checks plus physical device and assistive-technology limitations recorded honestly.                                                                                                                                              | Host/CSS/machine API within owner boundaries; QA tests and owner correction brief                 | Pending                                    |
| M7  | Unfamiliar-player evaluation                        | P0       | BLOCKED                | No independent first-time-player evidence establishes curiosity or causal comprehension.                                                                                                              | Run an uncoached session, record actions/confusion and obtain the player's explanation of the mechanism and archive/fiction boundary.                                                                                                                               | M2–M6 candidate build; owner/tester availability                                                                              | Player independently enters, understands and completes the core investigation, explains why it works and identifies a reason to explore further.                                                                                                    | Playtest guide, observation report and owner evidence                                             | Pending                                    |
| M8  | Final integration and rescue assessment             | P0       | NOT STARTED            | Release readiness cannot be inferred from compilation or isolated unit tests.                                                                                                                         | Re-run all validators, browser/accessibility/save/archive checks; publish exact evidence and remaining blockers.                                                                                                                                                    | M1–M7; M7 must pass or route back to design                                                                                   | Exact candidate commit has required checks; all unknowns/limitations stated; rescue assessment is evidence-based.                                                                                                                                   | QA workflow/reports, final roadmap and integration handoffs within their owner boundaries         | Pending                                    |

---

## D. Detailed milestone specifications

### M0 — Repository reconstruction and baseline verification

**Objective:** Establish an exact, truthful description of what is on `game-design` before implementation.

**Result:** VERIFIED at code candidate `7702898c3b07a52baab88e02bbc1b4b7e2e01bc6`.

**Completed reconstruction:**

1. Confirmed the remote branch and its exact HEAD; compared it with `main` and recorded 105-ahead / 1-behind divergence.
2. Confirmed the active runtime in `index.html`: `js/game-engine.js` and `js/game/cabinet-host.mjs`; `js/machine.js` owns game-mode and artifact-window lifecycle.
3. Confirmed `game.html` and `js/game/core.mjs` / `js/game/app.mjs` are legacy paths, not the canonical player-facing application.
4. Inspected the active world/schema, game state/conditions/save APIs, machine dialog boundary, archive geography/map data, test suite, service-worker generator and GitHub workflows.
5. Identified that stale test contracts and the old offline-shell issue had already been resolved before the new baseline; the live archive-integrity failures were six raw photo-ID descriptions and two unmapped route contexts.
6. Recorded exact-head QA and browser results in A3 and F1.

**Risks / limitations:** The connected remote interface cannot reveal the user's local uncommitted working tree. No claim is made that a local checkout is clean. Branch divergence is not permission to merge.

**Verification:** Branch ref, commit, compare-to-main and exact candidate workflow runs were fetched from GitHub. Source inspection and CI references all target the recorded branch/candidate.

**Definition of done:** Exact branch/HEAD, active runtime, legacy boundary, test ownership, current CI state and unverified areas are recorded. Historical failures are kept separate from current results.

### M1 — Technical stabilization

**Objective:** Establish a reliable test and validation baseline without reverting current gameplay or falsifying archive data.

**Result:** VERIFIED at `7702898c3b07a52baab88e02bbc1b4b7e2e01bc6`.

**Implementation completed:**

1. Removed six raw `photo-N` references from catalogue prose and replaced them with natural references to linked companion records.
2. Preserved each pre-existing `metadata.related` ID and the factual meaning of the descriptions.
3. Added explicit `nonPointReason` data for unpositioned broad-area, corridor, generic-category and route-level geography items, including the unnamed Lake Saiko–Kawaguchiko shrine route and bicycle route.
4. Replaced the validator's hard-coded set of permitted unmapped names with an evidence-bearing check: any geography entry without coordinates must provide a non-empty, specific `nonPointReason`.
5. Refreshed the generated `sw-shell.js` fingerprint after the source edits. The repository's exact-head `--check` step passed.

**Files changed:** `data/archive.js`, `js/geography.js`, `scripts/validate-archive.mjs`, `sw-shell.js`.

**Verification at exact candidate SHA:**

- QA baseline #381 / run `46980750542`: 120 tests, 120 passed, 0 failed.
- Archive workflow #1659 / run `46980750485`: syntax, sitemap, SEO, game validation, game-core tests, full regression suite, offline shell, interface, archive/reference/local asset integrity and media-manifest checks all passed.
- Desktop/mobile Chromium job `143820789632` in #1659: passed; artifact `jihanki-browser-qa-1659` uploaded.

**Risks / limitations:** The offline-shell generator could not be executed from a local checkout in this environment because direct GitHub network access was unavailable. The deterministic fingerprint was recomputed from the generator's algorithm and committed dependency blob identities; the repository's exact-head `--check` passed. This is not a claim of local manual browser or physical-device testing.

**Definition of done:** All stated M1 automated checks pass on one exact candidate commit, and remaining physical-device/player gates are recorded separately. This gate is now satisfied.

### M2 — Redesign Three Marks as a causal mechanism

**Objective:** Turn the relay, pipe, slip and comparison into a small, falsifiable mechanism puzzle the player can reason about.

**Status:** READY FOR VERIFICATION — implementation and exact-head automated checks pass; unfamiliar-player comprehension remains unverified.

**Implementation delivered:** The five original evidence prerequisites remain the readiness gate; a separate `solutionConditions` flag tests the selected cycle. Return Channel button_6 now operates CYCLE, switching STEADY / THREE / REST; the former Return Channel WAIT no-op is removed. The active CRT readout exposes the selected cycle. A STEADY comparison is accepted but returns a blurred-band failure without completing or rewarding; the player can toggle the selector and retry. THREE / REST completes and preserves the fictional rubbing in game-local Pocket/Notebook. Cooling-off invalidation and both mechanism flags are covered by engine tests and save export/import. The eight archive selectors, cabinet shell, machine lifecycle and archive ownership are unchanged.

**Implementation commits:** design contract `120bc05a047a9be6d64d56bb2f5c14159c88f21c`; engine/world/schema/host/tests/browser QA `69917e9986abdebb1066579b0e83eedc4b3e91e4`; generated shell refresh `bec4350d9cd31fe8f90c21ca677e11a59bd07d32`; compatibility and browser-test corrections `cf9b0157c2309cd823b23a0fa9e540daa05712a9`, `b075cc8ffcd1cfa22ae1b9f4b723df4b99be4eee`, `bfde73dcae1830d926b12e2a834420a60197115b`; explicit reversibility test `a73e51100bc29dc9e071e24ec30618351299b7f2`.

**Exact-head evidence at `a73e511`:** QA baseline #389 / `46983691955` — 121 tests, 121 passed, 0 failed. Archive workflow #1668 / `46983691808` — archive/reference integrity, game/schema, full regression, shell freshness, interface and media checks passed. Desktop/mobile Chromium job `143831477384` passed the wrong STEADY comparison, correction to THREE / REST, recorded discovery, Pocket reward and HOME/reload/re-entry checks. Two viewports were tested with no page errors or warnings; artifact `jihanki-browser-qa-1668` / `15658559190` contains screenshots and accessibility reports.

**Remaining M2 acceptance:** Run the non-spoiler, uncoached player session in `CABINET_FORECOURT_PLAYTEST_GUIDE.md`. Record the participant's hypothesis before they use the selector, whether they can distinguish power from rhythm, why they believe a result is correct, whether feedback teaches recovery, and whether the machine/trace motivates further exploration. If they cannot explain the logic without coaching, return to M2 design. Automated CI does not close this gate.

**Existing problem:** The current five conditions acknowledge actions and require a Boolean relay flag. They do not ask the player to select or test a competing mechanism configuration. The pipe's three-pulse / pause clue is present but has no effect on the relay logic.

**M2 design decision — two independent mechanism controls (fictional, authored 3 December 2026):**

The puzzle has two independent axes:

1. **Power / vibration:** the existing cooling relay supplies the steady vibration needed for contact. OFF means no impression can register. ON enables contact but does not by itself solve the puzzle.
2. **Cycle / pressure rhythm:** a new two-position selector chooses **STEADY** or **THREE / REST**. The initial setting is STEADY. It is a hypothesis the player can test, not an implicitly correct default.

The clue relationship is explicit and deterministic:

- The relay plate's three marks are three contact positions.
- The Carbon Slip's three cuts align one-to-one with those positions.
- The return pipe's written/visual clue is three pulses followed by a pause.
- In the fictional mechanism, each pulse applies one contact; the pause releases the slip before the cycle repeats.
- STEADY keeps the pressure engaged across all three marks and produces one blurred band.
- THREE / REST applies three separate contacts, then releases the paper during the pause. With the cooling relay powered and the slip seated, this produces three distinct impressions.

This is an authored fictional machine rule. It is not a claim about the historical vending machine, photo-02, any archive photograph or a real cooling/relay design.

**Comparison contract:**

- Five existing prerequisites continue to establish that the player has obtained and examined the evidence, seated the slip and powered the relay.
- Those five prerequisites make the investigation _ready to test_. They are not the solution.
- A separate solutionConditions check requires the three-pulse cycle selector to be active.
- If prerequisites are missing, COMPARE remains incomplete and names the missing evidence/operation.
- If prerequisites are met but the selector is STEADY, COMPARE is an accepted test with a non-completing result: one blurred band, no reward, and a cause-based explanation. The player can change the selector and test again.
- If prerequisites are met and the selector is THREE / REST, COMPARE completes and preserves the fictional Return-Channel Rubbing in the game-local inventory/Notebook.
- Switching cooling OFF before comparison invalidates readiness. Switching it ON again restores readiness; no destructive or irreversible state exists.
- Selector state and relay state use existing saved game flags. No save-format version change is expected; import/export/reload tests must verify it.
- The written clue and CRT state are authoritative; audio playback, timing, colour discrimination and motion are not required.

**Interaction change required by M2:** replace the Return Channel's no-op channel-wait control in button_6 with the new pulse-cycle-selector action, labelled CYCLE with a complete accessible name. This is a justified dependency adjustment from M3: the selector must be available through the existing action bank, and leaving WAIT in that exact position would conceal a required mechanism operation. At the M2 implementation snapshot the Forecourt WAIT remained for M3; M3 removed it in commit `4355d9d`. This historical M2 dependency note is not a current runtime description.

**Exact implementation tasks:**

1. Add the selector hotspot with reversible STEADY / THREE / REST state, explicit onText / offText, and the current state in the CRT mechanism readout.
2. Correct the cooling relay copy so it describes vibration/power, not nonexistent "three positions".
3. Add optional solutionConditions and solutionFailureText to the quest schema and active engine validation.
4. Teach the compare path to distinguish incomplete prerequisites from a complete-but-wrong configuration. A wrong comparison must not grant the reward or change the quest to complete.
5. Keep the five evidence prerequisites, make the selected cycle the actual solution condition, and author distinct success / failure descriptions.
6. Replace the Return Channel WAIT hotspot and button-bank mapping with CYCLE. Update the Game Design mapping and the existing action-bank contract tests. Keep the eight archive selectors untouched.
7. Update the CRT status to show the current cycle and whether the puzzle is ready to test.
8. Add engine tests for incomplete, wrong, correct, reversible, repeated and save/export/import/reload paths.
9. Extend automated desktop/mobile Chromium QA to perform one wrong comparison, correct the cycle, complete the puzzle and verify the reward survives HOME/reload/re-entry.
10. Update the living roadmap, Game Designer handoff, QA report/guide/handoff and Work Board with exact candidate evidence after the checks finish.

**Files / ownership:** data/game/world.json, data/game/schemas.json, js/game-engine.js, js/game/cabinet-host.mjs, tests/game-engine-core.test.mjs, tests/game-action-bank-handoff.test.mjs, scripts/browser-qa.mjs, docs/design/CABINET_FORECOURT_GAME_DESIGN.md, this roadmap, and the relevant current QA/Design handoffs. Do not rewrite js/machine.js or introduce another modal, shell, puzzle engine or archive database.

**Risks / dependencies:**

- The two settings must be distinguishable in text and CRT state; visual style alone cannot convey the answer.
- The selector must be a genuine reversible state change, not a cosmetic flag.
- An incorrect comparison must be visibly different from an incomplete one.
- The reward and all game flags remain isolated from canonical archive data and receipts.
- At the M2 implementation snapshot, the Forecourt WAIT and wider action grammar remained for M3; the no-op removal is recorded in M3 above.
- Physical control comfort, assistive-technology acceptance and unfamiliar-player comprehension remain separate gates.

**Tests and verification:**

- Runtime validation rejects malformed/unknown solution conditions.
- Incomplete prerequisites are rejected with the existing incomplete guidance.
- A ready STEADY configuration produces a misaligned result and no reward.
- THREE / REST plus powered cooling completes once; repeat comparison does not duplicate the rubbing.
- Turning the selector back to STEADY restores the wrong result before completion; switching back recovers.
- Turning cooling OFF invalidates the comparison until switched ON.
- Both selector and cooling flags survive export/import and fresh-engine restoration.
- Browser QA verifies the physical action label, live CRT cycle row, failure feedback, successful completion and reward after reload/re-entry.
- The unfamiliar-player test must ask the participant to explain why THREE / REST matches the evidence. Automated tests do not satisfy that player gate.

**Player-facing acceptance criteria:**

- The player can describe what the three marks, three cuts and pipe pulses have in common.
- They can distinguish power from rhythm rather than treating the cooling relay as the answer.
- They can test STEADY and observe why it fails, or infer THREE / REST from the evidence and test it successfully.
- Failure explains the physical consequence without destroying progress.
- Success visibly preserves three separate impressions; the object is identified as fictional.
- The puzzle remains solvable with sound muted and after save/reload.

**Definition of done:** A first-time tester can explain the causal model and why the successful configuration is correct; incomplete and wrong states are distinct; wrong states are reversible; all automated engine/browser/save regressions pass on one exact candidate SHA. Until unfamiliar-player evidence exists, M2 may be technically verified but the game is not rescued.

### M3 — Remove inert mechanics and improve action grammar

**Objective:** Make every available physical action purposeful.

**Status: READY FOR VERIFICATION**

**Implementation result:** The Forecourt's `forecourt-wait` hotspot has been removed. The word/action `wait` is no longer accepted by the authored world schema, the current engine's action vocabulary or the legacy core action vocabulary/handler. No timer, forced delay or replacement filler interaction was added.

**Physical button grammar:** Button_5 is now COMPARE in both scenes. In Forecourt, the button remains in its measured position but is natively disabled; its accessible name and title state that the comparison is available in Return Channel. In Return Channel, the same button activates `three-cut-marks`. The synchronizer applies the authored disabled state and the dispatch handler independently refuses disabled mappings. This keeps the verb stable instead of making a single physical button silently mean something else. The other seven mappings in each scene are unchanged. All eight original archive selectors and the measured round-button geometry are untouched.

**Implementation commits:** `4355d9df1621cef01280e0577ce96469d7f5dab4` (world/schema/engine/host/design/tests), `5509a1da55a41955a9da7dd1b90a7340a9d5d1db` (legacy scene assertion and regenerated offline shell), and `20c0a5bcf53236387fad689f7104219be449a1cd` (live browser interaction coverage).

**Automated evidence at exact candidate `20c0a5b`:**

- Regression suite: 123 tests, 123 passed, 0 failed.
- Game-core tests: 14 passed, 0 failed.
- Archive, relationships, local assets, interface and generated offline shell validation: all passed; shell fingerprint `v-863f0037`.
- Desktop and mobile Chromium: both viewports passed. The browser run activated the full Forecourt and Return Channel button mappings, exercised the documentary PHOTO return path, Status and Notebook return paths, and verified that disabled COMPARE is skipped by keyboard Tab traversal. Two viewports; no page errors or warnings. Screenshots/accessibility reports are in artifact `jihanki-browser-qa-1675`.

**Remaining verification:** Chromium keyboard focus order and the Forecourt SEAM Enter path are automated, and desktop pointer/mobile touch execute each mapping. This does not establish a physical cabinet's button comfort or actual screen-reader behavior. Owner verification with the intended device and assistive technology remains open under M6. Do not mark M3 VERIFIED solely from emulation.

**Sequencing decision:** M3 implementation began under the user's explicit authorization while the M2 uncoached Three Marks playtest remains outstanding. This is a sequencing override only: M2 comprehension and enjoyment are not accepted by the M3 changes or its CI results.

**Definition of done:** Automated source, regression and browser contracts for the authored scene controls pass at one exact candidate; remaining physical-device and assistive-technology gates are explicitly recorded rather than assumed.

### M4 — Make the archive essential to play

**Objective:** Add one short investigation that is generated by a verified archive relationship.

**Historical problem at the 2 December audit:** the game slice was almost entirely fictional and used only `photo-02`. This has since been partly addressed by the Memory Weave scene and two source-qualified Uno-Misaki connections. The current problem is player discovery, comprehension and revisit value, not the absence of an archive-led thread.

**Tasks:**

1. Inspect existing canonical archive records and relationship definitions; do not create a parallel archive graph.
2. Select one compact cluster only after verifying its actual record IDs, provenance and typed relationship evidence.
3. Memory Weave is now the first archive-led investigation. Treat the Ueno Castle / Night Approach / Illuminated Keep cluster only as a possible future second cluster, after Memory Weave passes player evaluation and the candidate sources are rechecked.
4. Author a finite investigation with a real player action or interpretation, not simply a list of records to click.
5. Store canonical record IDs and source references; preserve original archive text and assets.
6. Label documentary evidence, interpretation and fictional machine response distinctly.
7. Provide a path back to the source record and avoid duplication of archive content.

**Tests:** Stable ID/reference validation; relationship graph integrity; no archive mutations; game save persists only game-local progress; browser integration path from record to discovery and back.

**Definition of done:** At least one new discovery is genuinely derived from an existing, source-verified archive relationship and creates a meaningful action or interpretation.

### M5 — Give discoveries meaningful and persistent consequences

**Objective:** Make a discovery change what the player can understand or revisit.

**Existing problem:** A new inventory item or a completed flag can be an arbitrary reward rather than a meaningful consequence.

**Tasks:**

1. For each reward, state what the player learns and what becomes newly inspectable or interpretable.
2. Make the Return-Channel Rubbing useful as evidence, a revisitable comparison or a durable record of the player's inference—not just another countable item.
3. Link game discoveries to canonical archive IDs without copying or mutating archive records.
4. Keep visitor impressions interpretive and game-local.
5. Do not expand Field Impression beyond its existing bounded support until JH-OWN-001 is decided.
6. Test state persistence, return to Forecourt, archive browsing and reload.

**Definition of done:** The player can explain the consequence of a discovery, access it again later and understand why a return visit is worthwhile.

### M6 — Cabinet usability and accessibility

**Objective:** Make the integrated experience understandable and operable across supported input and access modes.

**Existing problem:** Existing source/automated coverage is not a substitute for physical touch, assistive technology or complete dialog interaction acceptance.

**Tasks:**

1. Preserve existing cabinet geometry, original selector meanings, COIN, HOME, MEMORY / PICK UP, BACK TO TRACE and machine-owned artifact window.
2. Audit CRT contrast and reading comfort, hotspot discoverability, action labels and keyboard order.
3. Verify hit targets at responsive scales on real devices; record the current mobile-emulation size as a measurement, not acceptance.
4. Test focus return, focus containment, Escape/close/backdrop behavior, Notebook, Pocket and Save Tools dialogs.
5. Test reduced motion, contrast, screen-reader semantics, mute, scene audio profiles and active one-shot suppression.
6. Reuse the existing machine audio and dialog owners. Do not create another shell, modal or game page.
7. Keep `js/machine.js` refactoring separate unless a precise ownership defect requires it.

**Definition of done:** Automated desktop/mobile checks plus available manual device/accessibility evidence are recorded. Unavailable physical or assistive-technology tests stay explicitly unverified.

### M7 — Unfamiliar-player evaluation

**Objective:** Evaluate the actual player experience, not the developer's intended experience.

**Existing problem:** Current evidence does not establish independent curiosity or causal comprehension.

**Tasks:**

1. Recruit an unfamiliar tester; do not provide the strategy or solution.
2. Observe cabinet entry, first self-directed action, hypotheses, comparison attempts, consequences and return motivation.
3. Ask the tester to explain what they think happened and why the mechanism worked.
4. Check whether they distinguish documentary content, interpretation and fictional machine rules.
5. Repeat key portions with sound muted and keyboard/touch constraints as practical.
6. Record exact confusion points and reproducible steps; do not coach unless necessary for safety or technical recovery.
7. Feed failures back to M2–M6 rather than pushing directly to release.

**Definition of done:** Tester independently enters and completes the central investigation, explains its logic and identifies a reason to explore further. Otherwise M7 remains failed/blocked and the relevant design milestone reopens.

### M8 — Final integration and rescue assessment

**Objective:** Establish the final release candidate and publish a truthful rescue verdict.

**Tasks:** Run the full test suite, game/schema validation, interface hierarchy/geometry, archive relationship/local asset integrity, media manifest, offline shell, desktop/mobile Chromium, accessibility checks and save/recovery regressions. Recheck the exact candidate HEAD. Record the commit SHA, logs, artifacts, limitations and unverified device/user gates. Prepare a final report answering which problems were solved, which mechanics changed/removed, what new gameplay exists, what has actually been tested, what is still unverified, what needs owner approval and whether the game is now worth playing.

**Definition of done:** All required gates have exact-head evidence; player evaluation passes; all blockers and scope decisions are documented. Never mark the game rescued solely because CI is green.

---

## E. Blockers and owner decisions

| ID          | Decision / blocker                             | Current status    | Agent action allowed                                                                             | What requires owner / external evidence                                                                       |
| ----------- | ---------------------------------------------- | ----------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------- |
| JH-OWN-001  | Field Impression scope                         | BLOCKED           | Preserve current bounded API and game-local interpretive semantics. Do not expand the feature.   | Owner must explicitly choose include in frozen slice or defer.                                                |
| JH-OWN-002  | Independent browser/device acceptance          | OWNER TEST NEEDED | Prepare reproducible current-head playtest and accessibility checklist.                          | Physical handset/cabinet ergonomics, actual assistive technology, audio-device behavior and owner acceptance. |
| JH-OWN-003  | Merge / release / deployment                   | NOT APPROVED      | Keep all changes on `game-design`; report branch divergence.                                     | Separate owner decision after rescue and integration review.                                                  |
| JH-PROV-001 | Provenance for archive-led investigation       | OPEN              | Inspect existing canonical records and typed relationships; propose a candidate with source IDs. | Factual relationship must be supported by the repository's evidence; do not present speculation as fact.      |
| JH-PHY-001  | Eight round-control physical ergonomics        | UNVERIFIED        | Retain current measured mapping; test emulation and document measurements.                       | Actual cabinet or representative physical device acceptance.                                                  |
| JH-PLAY-001 | Unfamiliar-player motivation and comprehension | BLOCKED           | Prepare uncoached test script and observation form after a candidate puzzle exists.              | Independent tester and owner-authorized session.                                                              |

No owner approval is implied by this roadmap. The Field Impression decision, physical-device acceptance and release integration are not agent-inventable.

---

## F. Verification and change log

### F1. Baseline evidence log

| Date       | Commit / run                                         | Files or area                                                                                | Verification                                                           | Result / limitations                                                                                                                                                                |
| ---------- | ---------------------------------------------------- | -------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-03 | `151ce37836b223aac8378734e6d32015a21b71ae`           | Branch/source baseline                                                                       | Branch exists; HEAD and comparison to `main` fetched                   | `game-design` 88 ahead / 1 behind; no merge performed. Local working tree unavailable.                                                                                              |
| 2026-12-03 | QA #369 / `46965557347`                              | `tests/*.test.mjs`                                                                           | Node 22, 120 tests                                                     | 118 pass, 2 fail: dialog mapping contract; legacy 3-condition harness.                                                                                                              |
| 2026-12-03 | Archive #1643 / `46965557523`                        | workflow validation                                                                          | Syntax, sitemap, SEO, game validation and diagnostic full suite passed | Offline shell check failed; downstream interface/archive/media checks skipped.                                                                                                      |
| 2026-12-03 | Browser job `143765383367`                           | `scripts/browser-qa.mjs`                                                                     | Desktop and mobile Chromium                                            | Passed automated browser run. Not physical device, screen-reader, audible playback or player evaluation.                                                                            |
| 2026-12-03 | Source review                                        | `index.html`, active engine/host, world/schema, machine dialog API, tests, QA and Work Board | Remote source inspection at `game-design`                              | Active/legacy runtime split and current Five Marks implementation confirmed.                                                                                                        |
| 2026-12-03 | Candidate `7702898c3b07a52baab88e02bbc1b4b7e2e01bc6` | Repository branch and active runtime                                                         | Git ref/compare; source and workflow inventory                         | M0 verified; branch `game-design` 105 ahead / 1 behind `main`; local worktree remains unobservable.                                                                                 |
| 2026-12-03 | QA #381 / `46980750542`                              | Node regression tests                                                                        | Exact candidate SHA; 120 tests                                         | 120 passed, 0 failed.                                                                                                                                                               |
| 2026-12-03 | Archive #1659 / `46980750485`                        | Full archive and reference integrity workflow                                                | Exact candidate SHA; all workflow steps                                | Passed, including shell freshness, interface, archive/relationships/local assets and media manifest.                                                                                |
| 2026-12-03 | Browser job `143820789632` in #1659                  | Desktop/mobile Chromium                                                                      | M1 exact candidate SHA; artifact                                       | Passed automated desktop and mobile QA; artifact `jihanki-browser-qa-1659`; not physical-device or unfamiliar-player acceptance.                                                    |
| 2026-12-03 | QA #389 / `46983691955`                              | `tests/*.test.mjs`                                                                           | Exact M2 candidate `a73e511`; Node 22                                  | 121 tests, 121 passed, 0 failed.                                                                                                                                                    |
| 2026-12-03 | Archive #1668 / `46983691808`                        | Full archive and reference integrity                                                         | Exact M2 candidate `a73e511`; all workflow jobs                        | Archive/reference and media integrity, schema/game, offline shell, interface hierarchy and local asset checks passed.                                                               |
| 2026-12-03 | Browser job `143831477384` / artifact `15658559190`  | Desktop/mobile Chromium                                                                      | Exact M2 candidate `a73e511`; two configured viewports                 | Wrong-state → CYCLE correction → Pocket reward → HOME/reload/re-entry passed; browser runner reported no page errors/warnings. Not physical-device or unfamiliar-player acceptance. |

### F2. Implementation change log

| Date       | Milestone | Commit SHA                                                                                                                                                                                                                                                                                                         | Files modified                                                                      | Tests / checks                                                                                   | Result                 | Remaining limitations / deviation                                                                                                                    |
| ---------- | --------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ | ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026-12-03 | M0        | `7702898c3b07a52baab88e02bbc1b4b7e2e01bc6`                                                                                                                                                                                                                                                                         | Remote source inventory and this roadmap                                            | Branch comparison, active-runtime reconstruction, exact-head workflow and test inventory         | VERIFIED               | Local working-tree state cannot be observed remotely.                                                                                                |
| 2026-12-03 | M1        | `ca97a0cc0a825a1c807dce1c48cd986aa930ca4a`, `ef3da26ed5f1e0d5c65e384d7c5830fabba3d546` and `7702898c3b07a52baab88e02bbc1b4b7e2e01bc6`                                                                                                                                                                              | `data/archive.js`, `js/geography.js`, `scripts/validate-archive.mjs`, `sw-shell.js` | QA #381 120/120; archive #1659 all steps; desktop/mobile Chromium pass                           | VERIFIED at `7702898`  | The generated shell fingerprint was computed from the script's algorithm because a local checkout was unavailable; exact-head CI shell check passed. |
| 2026-12-03 | M2        | `120bc05a047a9be6d64d56bb2f5c14159c88f21c`, `69917e9986abdebb1066579b0e83eedc4b3e91e4`, `bec4350d9cd31fe8f90c21ca677e11a59bd07d32`, `cf9b0157c2309cd823b23a0fa9e540daa05712a9`, `b075cc8ffcd1cfa22ae1b9f4b723df4b99be4eee`, `bfde73dcae1830d926b12e2a834420a60197115b`, `a73e51100bc29dc9e071e24ec30618351299b7f2` | World/schema/engine/cabinet host, generated shell, tests, browser QA, Game Design   | QA #389 121/121; Archive #1668 all steps; desktop/mobile browser sequence and save/re-entry pass | READY FOR VERIFICATION | Unbriefed player explanation and curiosity gate still required.                                                                                      |

### F3. Evidence rules

- A source change is not a completed milestone.
- A passing unit test is not proof of a good player experience.
- A skipped check is **unknown**, not passed.
- An old run does not verify a newer commit.
- Browser emulation is not physical-device acceptance.
- A LISTEN event is not proof that audio was heard.
- Documentary archive claims require traceable provenance.
- Any deviation from `GAME_MECHANICS_RESCUE_STRATEGY.md` must be recorded here with its source evidence and rationale.
- No milestone may be marked VERIFIED until every stated acceptance gate has evidence at the candidate commit.

---

## Immediate execution order

1. Run one uncoached, non-spoiler evaluation covering Three Marks and Memory Weave. Record hypotheses, source comprehension, relationship explanations, caveats and confusion verbatim; do not coach.
2. Verify that the player discovers all five Memory Weave sources, understands why both connections require those sources, and can explain the documentary vs interpretive distinction.
3. Verify Notebook provenance, export/import, reload, HOME, BACK TO TRACE and reopening of original canonical records.
4. Complete physical-device, touch, keyboard/focus and relevant assistive-technology acceptance; do not equate Chromium automation with owner acceptance.
5. Fix only observed friction. Keep JH-OWN-001 blocked, preserve the three-scene slice, and defer new clusters/rooms/lore until the current experience is compelling.
