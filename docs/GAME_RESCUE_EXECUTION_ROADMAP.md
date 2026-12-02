# JIHANKI — Game Rescue Execution Roadmap

**Repository:** `ilyaminineli/jihanki-site`  
**Locked working branch:** `game-design`  
**Strategic reference:** [GAME_MECHANICS_RESCUE_STRATEGY.md](./GAME_MECHANICS_RESCUE_STRATEGY.md)  
**Canonical player-facing application:** `index.html`  
**Roadmap owner:** Lead Game Rescue Agent (session execution ledger)  
**Baseline captured:** 3 December 2026 (remote GitHub source and Actions evidence)  
**Baseline branch HEAD:** `151ce37836b223aac8378734e6d32015a21b71ae`

> This is the execution ledger, not a replacement for the strategic diagnosis. Statuses in this file describe evidence at the named commit only. A newer commit requires a new exact-head check before any result is carried forward.

---

## A. Project status

### A1. Repository and branch

| Item | Baseline evidence |
| --- | --- |
| Repository | `ilyaminineli/jihanki-site` |
| Required branch | `game-design` — branch exists and source reads succeeded |
| Baseline HEAD | `151ce37836b223aac8378734e6d32015a21b71ae` |
| HEAD commit | `fix: remove stale duplicate photo description lines` |
| HEAD date | 2 December 2026, 20:38:22 UTC |
| Default branch | `main`, HEAD `2c008acb2471800258e2e8f1457eee942d4ea558` at comparison |
| Branch relationship | Diverged; `game-design` is 88 commits ahead and 1 behind `main`; merge base `5d64209d25bf7cdb5f9f995f7e462d03627883ba` |
| Local working-tree state | Not observable through the connected remote repository interface. No claim of a clean local checkout is made. |
| Merge / deployment | None performed. Do not integrate or deploy without a separate owner decision. |

The branch comparison is a safety fact, not permission to merge. Keep all rescue changes on `game-design`. The branch is deliberately not being reconciled with `main` in this task.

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

Evidence was fetched for exact HEAD `151ce37836b223aac8378734e6d32015a21b71ae`.

| Workflow | Run | Result | Verified detail |
| --- | ---: | --- | --- |
| JIHANKI QA baseline tests | #369 / `46965557347` | **FAIL** | 120 tests: 118 passed, 2 failed |
| Validate JIHANKI archive | #1643 / `46965557523` | **FAIL** | Syntax, sitemap, SEO, game validation and diagnostic full suite ran; offline-shell freshness failed |
| Desktop and mobile Chromium QA | job `143765383367` in #1643 | **PASS** | Automated Chromium desktop/mobile flow passed |
| Archive integrity job | `143765383055` in #1643 | **FAIL** | Stopped at generated offline-shell validation; later interface, archive/reference and media-manifest steps were skipped |

The two failures are known test-contract mismatches, not evidence that the active browser path is broken:

- `tests/game-action-bank-handoff.test.mjs` expects the Pocket-details dialog ID to appear in the same `const dialogs` map as the Notebook and Save dialogs. The active host correctly handles the Pocket object as a data-dependent special case and passes the stable `pocket-object-details` ID to the machine-owned dialog API. The test must assert the actual public contract, not force the implementation into an unnecessary map shape.
- `tests/game-integration.test.mjs` uses the legacy `js/game/app.mjs` DOM harness and still expects the former three-condition progression. Current world data and the active engine require five conditions, including seating the Carbon Slip and operating the cooling relay. The stale test also incorrectly describes slip seating as optional. Update or replace its assertions so it no longer contradicts the current authored world; do not weaken the five-condition design to make the old test green.

The archive workflow's `node scripts/build-service-worker-shell.mjs --check` step reports that the generated `sw-shell.js` is incomplete or stale and instructs the repository to run `node scripts/build-service-worker-shell.mjs --write`. Later integrity jobs were skipped, so their status is **unknown**, not passed.

The browser job's pass is automated emulation only. It does not establish physical-handset comfort, screen-reader acceptance, audible playback/mute correctness on a device, physical-cabinet ergonomics or unfamiliar-player comprehension.

### A4. Current playable slice

The authored world contains two fictional CRT scenes:

- `cabinet-forecourt`: cabinet-face inspection, documentary record `photo-02`, Carbon Slip pickup, forecourt listening, entry to the Return Channel and WAIT.
- `machine-interior`: relay-plate inspection, written three-pulse/pause pipe clue, Carbon Slip slot, cooling relay, COMPARE, return to Forecourt and WAIT.

The Carbon Slip and Return-Channel Rubbing are fictional game objects. The current quest `quest-three-marks` is fictional and has five deterministic requirements: collect the slip, inspect the relay, read the written pipe clue using LISTEN, seat the slip, and have the cooling relay active at comparison time. The current relay is a Boolean on/off flag. The world does not yet author a sufficiently explicit causal mapping between the pipe signal, relay behavior and the correct alignment. Do not present a new mapping as historical fact.

Both WAIT hotspots currently produce an explicit “nothing changes” response. The current world and quest use only canonical archive record `photo-02`; the objects and quest have empty documentary source-record lists. Archive relationships exist elsewhere in JIHANKI but have not yet become a meaningful playable inference in this slice.

### A5. Known outstanding defects, dependencies and constraints

1. Two current-head automated test expectations are stale and fail the QA workflow.
2. Generated `sw-shell.js` fails exact-head freshness validation; downstream archive checks are consequently unknown.
3. The five-condition Three Marks implementation is a checklist-like state gate rather than a fully inferable causal mechanism.
4. WAIT is a no-op in both scenes and occupies physical action positions.
5. The current game slice is too thinly connected to archive records and relationships.
6. Physical action-bank usability, touch comfort, screen-reader use, audible output and independent player understanding remain unverified.
7. The Field Impression composer/API exists, but further scope work is blocked by owner decision JH-OWN-001.
8. The existing Work Board and specialist handoffs contain historical HEAD/run information. Their owned documents are not being silently rewritten by this agent.

### A6. Previously completed work to preserve

- Canonical cabinet integration and in-CRT scene rendering.
- Eight original archive selectors retain their archive meanings.
- Eight additional round game-action controls are mapped into the existing cabinet geometry.
- Machine-owned HOME / game-mode exit and return-to-trace lifecycle.
- Machine-owned dialog adapter for expanded game content.
- Game-local save namespace, backup/recovery, import/export/reset.
- Separation of game inventory/notebook from canonical archive, collection, credits and receipts.
- Truth-layer vocabulary: documentary, interpretive and fictional.
- Deterministic five-condition comparison and live relay-state recheck.
- Existing desktop/mobile Chromium automation and current engine unit tests.

These items are preserved as implemented source capabilities, not all accepted user-facing experiences. Their acceptance still depends on the relevant tests and owner evidence.

### A7. Overall rescue status

**IN PROGRESS — NOT RESCUED / NOT RELEASE-READY.**

The branch has a viable artistic identity and a useful machine-hosted technical foundation. The active slice does not yet demonstrate a compelling, inferable investigation. Current CI is red, the archive-integrity pipeline is incomplete, and the required unfamiliar-player test has not been evidenced.

---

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

| ID | Name | Priority | Status | Problem | Implementation outcome | Dependencies | Acceptance / verification | Source ownership | Commit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| M0 | Repository reconstruction and baseline | P0 | IN PROGRESS | Historical reports and current branch HEAD are out of sync; the actual runtime/test boundary must be explicit. | Exact-head source inventory, branch comparison, runtime map, current QA baseline and roadmap. | None | Every status tied to exact HEAD and current workflow evidence; no stale result presented as current. | This roadmap; read-only source inspection | `151ce37836b223aac8378734e6d32015a21b71ae` baseline |
| M1 | Technical stabilization | P0 | IN PROGRESS | Two stale test contracts and stale generated offline shell keep CI red and skip later archive checks. | Correct tests to actual runtime/data contracts; regenerate shell; run complete checks on one exact candidate commit. | M0 | All relevant tests and validators pass, or remaining failures are classified with logs and exact commit. | `tests/**`, generated `sw-shell.js`; coordinate QA-owned reporting | Pending |
| M2 | Three Marks causal redesign | P0 | NOT STARTED | Five recorded conditions do not yet require the player to infer a mechanism. | Author a coherent fictional signal/mechanism model with inspectable states, hypothesis testing, incorrect-state feedback and recovery. | M0; M1 baseline stable | Unbriefed player can explain the relationship and why their configuration succeeds; sound-muted path works; save/reload preserves important state. | `data/game/world.json`, game schema, active engine/host, focused tests, design docs | Pending |
| M3 | Remove inert mechanics and stabilize action grammar | P1 | NOT STARTED | WAIT is a no-op; action positions currently expose inconsistent or inert verbs. | Remove WAIT from gameplay/control positions or replace only with a justified, meaningful, non-progression affordance; preserve clear verb semantics. | M2 design review; physical control map | Every visible action has a real purpose and distinct feedback; stable control meaning is documented and tested. | World data, schema, cabinet host, action bank CSS only if required, tests | Pending |
| M4 | Make the archive essential | P1 | NOT STARTED | Game uses only `photo-02`; existing archive relationship graph does not yet generate a second playable inference. | Create one short archive-led investigation from a source-verified relationship using canonical record IDs and clear documentary/interpretive/fictional labels. | M2/M3 core loop; source provenance verification | Player can return to originating records; content is not duplicated; relationship and provenance are traceable. | Archive relationship data/API, game world, validation/tests, design docs | Pending |
| M5 | Make discoveries consequential and revisitable | P1 | NOT STARTED | Inventory reward and notebook entry risk being mere completion tokens. | Make a discovery change what the player can interpret, inspect or revisit; preserve game/archive data ownership. | M2; M4 for archive-led discovery | A player can state what they learned, what changed and why revisiting matters; persistence survives reload. | Game state/save, world data, host panels, tests | Pending |
| M6 | Cabinet usability and accessibility | P1 | IN PROGRESS | Existing controls and dialogs have automated coverage, but real-device and assistive-technology acceptance is incomplete. | Resolve remaining legibility, focus, touch, keyboard, reduced-motion, contrast and audio suppression issues within existing cabinet/dialog architecture. | M1 for stable test baseline; coordinate with M2/M3 changes | Desktop and mobile checks plus physical device and assistive-technology limitations recorded honestly. | Host/CSS/machine API within owner boundaries; QA tests and owner correction brief | Pending |
| M7 | Unfamiliar-player evaluation | P0 | BLOCKED | No independent first-time-player evidence establishes curiosity or causal comprehension. | Run an uncoached session, record actions/confusion and obtain the player's explanation of the mechanism and archive/fiction boundary. | M2–M6 candidate build; owner/tester availability | Player independently enters, understands and completes the core investigation, explains why it works and identifies a reason to explore further. | Playtest guide, observation report and owner evidence | Pending |
| M8 | Final integration and rescue assessment | P0 | NOT STARTED | Release readiness cannot be inferred from compilation or isolated unit tests. | Re-run all validators, browser/accessibility/save/archive checks; publish exact evidence and remaining blockers. | M1–M7; M7 must pass or route back to design | Exact candidate commit has required checks; all unknowns/limitations stated; rescue assessment is evidence-based. | QA workflow/reports, final roadmap and integration handoffs within their owner boundaries | Pending |

---

## D. Detailed milestone specifications

### M0 — Repository reconstruction and baseline verification

**Objective:** Establish an exact, truthful description of what is on `game-design` before implementation.

**Existing problem:** Earlier strategy, Work Board and QA handoffs describe different source snapshots. Remote source access is available, but this session does not expose the user's local working-tree state.

**Current implementation:** Canonical path and active script load order are established. The active runtime is `js/game-engine.js` + `js/game/cabinet-host.mjs`; the legacy `js/game/core.mjs` + `js/game/app.mjs` path remains in older tests.

**Tasks:**
1. Reconfirm the branch head immediately before each write.
2. Finish inspection of active runtime dependencies, game JSON/schema, machine dialog API, relevant CSS, service worker and generated shell.
3. Label every test by target: active engine, production browser host, archive integration, or legacy harness.
4. Reconcile run dates, source SHAs and the skipped CI stages.
5. Refresh this section and record new discoveries without editing specialist-owned documents.

**Risks/dependencies:** GitHub connector cannot reveal a local uncommitted working tree. Do not claim it is clean. Branch divergence is not an instruction to merge.

**Verification:** Re-fetch branch HEAD, compare to main, fetch exact-head workflow runs and confirm each cited source file is from that ref.

**Player-facing acceptance:** Not applicable; this is a reconstruction gate.

**Definition of done:** The roadmap identifies the exact branch, HEAD, active runtime, test boundaries, current QA/CI failures and unverified areas. Historical results are visibly separated from current evidence.

### M1 — Technical stabilization

**Objective:** Establish a reliable test and validation baseline without reverting current gameplay.

**Existing problem:** Two regression assertions describe an obsolete dialog implementation and the former three-condition quest; generated `sw-shell.js` is stale.

**Proposed solution:** Update tests to express actual public behavior. The Pocket dialog is selected by `data-game-dialog="pocket-details"`, resolved against the selected object, then opened with stable ID `pocket-object-details`. The older integration harness must assert the current five authored requirements, including Carbon Slip seating and relay-on at comparison time. It must not call the slip optional. Regenerate the offline shell from the repository's prescribed script after any dependencies change.

**Exact tasks:**
1. Change the dialog test to separately assert the two fixed IDs (`notebook-history`, `save-tools`) and the Pocket special-case mapping to `pocket-object-details`.
2. Change the legacy harness sequence to verify the five requirements in order: collect, inspect, listen, seat, activate relay. Assert incomplete comparison counts and relay-off invalidation before final completion.
3. Keep active-engine tests as the source of truth for `JIHANKI_GAME_ENGINE`; do not treat the old DOM harness as active-host proof.
4. Run `node scripts/build-service-worker-shell.mjs --write`; inspect the generated dependency list/version; then run `node scripts/build-service-worker-shell.mjs --check`.
5. Run `node scripts/validate-game.mjs`, `node --test tests/game-core.test.mjs`, `node --test tests/*.test.mjs`, `node scripts/validate-interface.mjs`, `node scripts/validate-archive.mjs`, `node scripts/build-media-manifest.mjs --check`, sitemap and SEO validation, and browser Chromium QA through CI.
6. Capture logs and artifact references for the exact candidate SHA. Distinguish a skipped step from a pass.

**Required tests:** Existing test suite updated; add targeted regression only if an existing assertion cannot express the real contract.

**Risks:** A test must not be weakened to pass by removing the slip condition or masking missing runtime behavior. Offline shell generation must follow the script rather than manual guessing.

**Definition of done:** Current exact-head QA baseline passes; archive workflow completes all stages; generated shell check is clean; browser job passes. Remaining external/device checks are separately documented.

### M2 — Redesign Three Marks as a causal mechanism

**Objective:** Turn the relay, pipe, slip and comparison into a small puzzle the player can reason about.

**Existing problem:** The current five conditions are mostly interaction acknowledgements and a Boolean relay requirement. Current authored clue: three pulses, then pause. The relation among signal, marks, slip and relay is not sufficiently specified.

**Current implementation:** `relay-plate` is descriptive; `return-pipe` records LISTEN and shows the written pattern; `slip-slot` sets `carbon-slip-seated`; `cooling-switch` toggles `cooling-relay-on`; COMPARE evaluates five conditions.

**Design tasks:**
1. Define the fictional mechanism's exact model before adding state: what the three cuts encode; how a pulse/pause pattern maps to mechanism state; what the relay physically changes; and what observation confirms alignment.
2. Decide the smallest useful relay model. Do not add multiple positions, counters or randomization unless they make a real inference possible.
3. Provide a readable initial state and at least one meaningful wrong or incomplete state.
4. Make the player's operation change observable machine feedback. The comparison must test the authored mechanism, not merely whether the player clicked five controls.
5. Make failure safe, informative and reversible. Provide no destructive or irreversible dead end.
6. Keep the fictional mechanism explicitly labelled fictional. Do not imply it is a verified historical property of the source photograph or archive.
7. Preserve a complete written/visual clue path so audio is never mandatory.
8. Define save/reload behavior for every new state and migration if schema changes.

**Required code/data:** `data/game/world.json`, `data/game/schemas.json`, active condition/state/engine only where a real new distinction requires it, `js/game/cabinet-host.mjs` for displayed state, and current-engine unit/integration tests.

**Player test:** Ask an unfamiliar player to describe the evidence, propose a configuration, test it and explain why it succeeded. Do not coach them.

**Definition of done:** The player can explain the mechanism's causal relationship—not merely list controls used—and can recover from a wrong state.

### M3 — Remove inert mechanics and improve action grammar

**Objective:** Make every available physical action purposeful.

**Existing problem:** WAIT is a visible action in each scene, but its response explicitly says nothing changes. The action is currently recorded in state without a meaningful player-facing consequence.

**Tasks:**
1. Inventory every scene's visible controls and their actual state/data effects.
2. Remove WAIT from game scenes and mappings unless a real, justified purpose is established by design and player testing. Do not add timers or forced delay.
3. Keep INSPECT, TRACE, LISTEN, OPERATE, COMPARE, STATUS, POCKET and NOTEBOOK semantics stable where used.
4. If a control is unavailable in a scene, expose it as unavailable or use a clearly named action appropriate to the physical layout; do not silently change the verb represented by a button.
5. Preserve all eight original archive selectors and their meanings.
6. Update schema allowed actions, validation, host mapping, generated world data and tests together if WAIT is removed.
7. Test keyboard, pointer and touch semantics for each remaining action.

**Risks:** The measured geometry is not proof of physical ergonomics. Removing a no-op must not cause buttons to inherit ambiguous functions.

**Definition of done:** Every visible action has a discernible player purpose, state consequence or useful information outcome; no inert action is presented as progression.

### M4 — Make the archive essential to play

**Objective:** Add one short investigation that is generated by a verified archive relationship.

**Existing problem:** The current game slice is almost entirely fictional and uses only `photo-02`. The wider archive's records, places, chronology, media and typed relationships are not yet doing enough gameplay work.

**Tasks:**
1. Inspect existing canonical archive records and relationship definitions; do not create a parallel archive graph.
2. Select one compact cluster only after verifying its actual record IDs, provenance and typed relationship evidence.
3. Treat the Ueno Castle / Night Approach / Illuminated Keep cluster as a candidate from strategy only—not a confirmed relationship until checked.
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

| ID | Decision / blocker | Current status | Agent action allowed | What requires owner / external evidence |
| --- | --- | --- | --- | --- |
| JH-OWN-001 | Field Impression scope | BLOCKED | Preserve current bounded API and game-local interpretive semantics. Do not expand the feature. | Owner must explicitly choose include in frozen slice or defer. |
| JH-OWN-002 | Independent browser/device acceptance | OWNER TEST NEEDED | Prepare reproducible current-head playtest and accessibility checklist. | Physical handset/cabinet ergonomics, actual assistive technology, audio-device behavior and owner acceptance. |
| JH-OWN-003 | Merge / release / deployment | NOT APPROVED | Keep all changes on `game-design`; report branch divergence. | Separate owner decision after rescue and integration review. |
| JH-PROV-001 | Provenance for archive-led investigation | OPEN | Inspect existing canonical records and typed relationships; propose a candidate with source IDs. | Factual relationship must be supported by the repository's evidence; do not present speculation as fact. |
| JH-PHY-001 | Eight round-control physical ergonomics | UNVERIFIED | Retain current measured mapping; test emulation and document measurements. | Actual cabinet or representative physical device acceptance. |
| JH-PLAY-001 | Unfamiliar-player motivation and comprehension | BLOCKED | Prepare uncoached test script and observation form after a candidate puzzle exists. | Independent tester and owner-authorized session. |

No owner approval is implied by this roadmap. The Field Impression decision, physical-device acceptance and release integration are not agent-inventable.

---

## F. Verification and change log

### F1. Baseline evidence log

| Date | Commit / run | Files or area | Verification | Result / limitations |
| --- | --- | --- | --- | --- |
| 2026-12-03 | `151ce37836b223aac8378734e6d32015a21b71ae` | Branch/source baseline | Branch exists; HEAD and comparison to `main` fetched | `game-design` 88 ahead / 1 behind; no merge performed. Local working tree unavailable. |
| 2026-12-03 | QA #369 / `46965557347` | `tests/*.test.mjs` | Node 22, 120 tests | 118 pass, 2 fail: dialog mapping contract; legacy 3-condition harness. |
| 2026-12-03 | Archive #1643 / `46965557523` | workflow validation | Syntax, sitemap, SEO, game validation and diagnostic full suite passed | Offline shell check failed; downstream interface/archive/media checks skipped. |
| 2026-12-03 | Browser job `143765383367` | `scripts/browser-qa.mjs` | Desktop and mobile Chromium | Passed automated browser run. Not physical device, screen-reader, audible playback or player evaluation. |
| 2026-12-03 | Source review | `index.html`, active engine/host, world/schema, machine dialog API, tests, QA and Work Board | Remote source inspection at `game-design` | Active/legacy runtime split and current Five Marks implementation confirmed. |

### F2. Implementation change log

| Date | Milestone | Commit SHA | Files modified | Tests / checks | Result | Remaining limitations / deviation |
| --- | --- | --- | --- | --- | --- | --- |
| Pending | M0 completion | — | — | Exact-head source inventory | IN PROGRESS | Finish relevant CSS/service-worker and test ownership inventory. |
| Pending | M1 | — | — | Full exact-head workflow | IN PROGRESS | Two stale test contracts and generated shell failure remain. |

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

1. Finish M0's source, style, service-worker and test ownership inventory.
2. Correct the two stale test contracts without changing the intended five-condition puzzle.
3. Regenerate and validate `sw-shell.js` using the repository script.
4. Re-run exact-head QA and archive workflows. Confirm that the previously skipped integrity steps now execute.
5. Only then begin M2's explicit causal puzzle design and implementation. Do not add another scene or archive quest before the central investigation is understandable.
