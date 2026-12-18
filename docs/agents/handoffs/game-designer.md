# JIHANKI — Game Designer Live Handoff

**Updated:** 19 December 2026  
**Repository:** ilyaminineli/jihanki-site  
**Locked write branch:** `game-design` only  
**Role:** Game Designer  
**Task:** JH-DES-001 — Three Marks / Memory Weave design handoff and comprehension protocol  
**Latest source-verified runtime candidate:** [`3792594592b057c35817680987725bbbc9f8e4fc`](https://github.com/ilyaminineli/jihanki-site/commit/3792594592b057c35817680987725bbbc9f8e4fc)  
**QA baseline:** [run #50412853926](https://github.com/ilyaminineli/jihanki-site/actions/runs/50412853926) — 336/336 tests passed.  
**Archive/Browser:** [run #50412853903](https://github.com/ilyaminineli/jihanki-site/actions/runs/50412853903) — 72/72 production game tests, 10/10 additional validation tests, 336/336 regression tests, archive/reference integrity and desktop/mobile Chromium 14/14 passed; zero browser errors/warnings. Artifact [jihanki-browser-qa-3237](https://github.com/ilyaminineli/jihanki-site/actions/runs/50412853903/artifacts/17278341821).  
**Session rule:** Re-check the branch head immediately before each human session and record the exact commit actually opened. The candidate above is the tested runtime source; later documentation-only commits do not change that runtime.

## Current implementation contract

- The only player-facing application is the original `index.html` cabinet. The active production game engine is `js/game-engine.js`; `js/game/cabinet-host.mjs` renders the game inside the existing CRT. The legacy ESM engine is not the mounted production runtime.
- The active world has three in-CRT scenes: Cabinet Yard, Return Channel (`machine-interior`) and Memory Weave.
- The cabinet round-action bank uses the fixed labels **INSPECT, FOLLOW, LISTEN, COMPARE, LOCATE, PRESERVE, CONTEXT, RETURN**. The action resolver changes a target, enabled state or return destination according to scene/panel context; it does not remap the visible action labels across scenes.
- The global **CONTEXT** action opens the existing machine context panel. PERSONAL TOOLS exposes **POCKET**, **FIELD NOTEBOOK** and **SAVE / STATUS**; applicable Return Channel mechanism tools are listed in the same panel. The Field Notebook is therefore reachable without returning to Yard. Whether a first-time visitor discovers CONTEXT and understands its contents remains untested.
- Physical **HOME** exits game mode to ordinary JIHANKI home and preserves game progress. **RETURN** is the in-context action; **BACK TO TRACE** restores the active game scene after temporary archive browsing; **BACK TO FIELD NOTEBOOK** restores Notebook context after opening a source from a saved discovery. These paths are distinct.
- Three Marks' canonical condition vocabulary includes `listen-selected`: this records selection of the LISTEN interaction, not proof of audible playback. Written/visual clues remain authoritative and sound remains optional.
- Memory Weave retains five canonical endpoints — `photo-251`, `photo-206`, `daily-2026-07-25`, `sound-12` and `tunnel` — and its two authored evidence-qualified connections. The documentary claim and interpretive claim retain their separate truth layers and limitations. Opening records is not proof that a visitor read or understood them.
- The world-wide source progress count includes the Yard entry `photo-02` plus the five Memory Weave records, so it can show **6 / 6 SOURCES READ**. Memory Weave itself still has five endpoints.

## Design decision still required

The production action labels differ from the preferred owner-approved grammar in [Gameplay Direction](https://github.com/ilyaminineli/jihanki-site/blob/game-design/docs/design/JIHANKI_GAMEPLAY_DIRECTION.md#L52-L69): INSPECT, TRACE, LISTEN, OPERATE, COMPARE, STATUS, POCKET, NOTEBOOK. The present fixed registry must not be silently remapped to that table or vice versa. Keep both facts explicit; the owner must resolve the intended long-term grammar after the real-cabinet control study. No new labels, controls, action remapping or redesign are authorised by this handoff refresh.

## Current acceptance and execution order

1. **M11-HUM-001 / M16-A09:** the primary uncoached whole-cabinet round starts at ordinary home and uses the existing protocol unchanged. Initial target: 3–5 unfamiliar participants. Record natural route, predictions, actual outcomes, verbatim explanations, help codes and observed friction. Do not expose this handoff, the AI walkthrough or moderator answers before the uncoached window ends.
2. **M11.5 / JH-UX-001:** the separate physical-control comprehension study targets 6–8 unfamiliar participants. It adds control-neutral tasks after its own uncoached phase; keep these results separately coded.
3. **M11.6 / JH-DES-003:** optional static pair concept probe remains **PROPOSED / NOT RUN**. It follows the M11 cold-start round and debrief, requires editorial truth-layer/limitation review and explicit participant agreement, and does not authorise runtime implementation.
4. Physical-device, real keyboard/screen-reader and audible-output acceptance remain separate. Chromium, DOM/axe and AI/source walkthroughs do not close them.

**Current disposition:** protocol and technical preflight are prepared; no participant session, physical-device acceptance, real assistive-technology acceptance, audible-output audition or project-owner sign-off has been recorded. M11 and M16 remain in progress. M17 remains blocked by the frozen M16 acceptance gate.

**Scope of this refresh:** documentation only. No game runtime, world data, canonical archive record, source relationship, CSS, media, save behavior, Feature Registry or owner-correction ledger was changed. The older dated handoff entries below are retained as history, not current implementation guidance.

---

## Historical Game Designer handoff snapshots — retained for traceability
### Parallel-round follow-up — Memory Weave verification (3 December 2026; historical)

**Role:** Game Designer — unchanged.  
**Registered task:** JH-DES-001 — Game Designer handoff and implementation checklist (**Work Board: in-review**).  
**Feature scope:** JH-FTR-020 Memory Weave; JH-FTR-021 evidence-gated archive relationship confirmation; JH-FTR-022 source-linked game Field Notebook discoveries.  
**Related owner correction:** JH-UI-001. C1–C4 remain IN_PROGRESS; C5 remains BLOCKED. JH-OWN-001 remains unresolved; JH-DES-002 remains BLOCKED.  
**Locked repository/branch:** ilyaminineli/jihanki-site / game-design only.

### 1. Latest live branch and commits

- **Latest inspected shared branch HEAD before this handoff update:** `85dd5f99e58d7893a054d1f06a34cbb5abe2efe3`.
- **Starting shared HEAD for this parallel round:** `b16a75a3040b8f352b3354b2f06b3a435741d2d8`.
- **Game Designer commits in this workstream:**
  - `1cc710bb4cf03122313ecd2b4bd942fb41c93b21` — created `docs/design/INVESTIGATION_COMPREHENSION_PLAYTEST.md`.
  - `c51994a46e6d661ff296faf3331ccfeae9b4abdf` — refreshed this handoff after the initial protocol.
  - `00770b521bc6e2703d8432a1b224233d3d40856e` — reconciled the design contract with the parallel-round acceptance state and linked the protocol.
  - `cbd1f11dba42e0c63673a05a5eb62a16c883a3a0` — added the Memory Weave global/source-count question to the moderator protocol.
  - `774614267e64f43132c7058f759dbf599c64bb12` — clarified the distinction between the game's global source register and Memory Weave's five connection endpoints.
  - `07b18ef29b0fa61cdd753198d38237b518b4bb1a` — updated the moderator protocol with the completed #1778 browser result.
  - `85dd5f99e58d7893a054d1f06a34cbb5abe2efe3` — added exact Memory Weave browser/CI evidence and offline-shell limitation to `docs/design/CABINET_YARD_GAME_DESIGN.md`.
- **Game Designer-owned files changed in this continuation:** `docs/design/INVESTIGATION_COMPREHENSION_PLAYTEST.md`, `docs/design/CABINET_YARD_GAME_DESIGN.md`, and this handoff. No game runtime, world definition, canonical archive record, CSS, service-worker manifest, QA script/report, Sound/Systems/Web handoff, shared Work Board, Feature Registry or owner-correction ledger was edited by Game Design.
- Other-role changes were preserved. QA's recent commits `e366c43da23d3d004361e6af6e4280b073d0e0b7`, `807565139881374d71944d840901eeca3ff6ed20`, `9a9bf68c64ba2c214c2285b434ee8ac3d865aac5` and `bbe03c3191a0dfea9759b4e9560a05260da84d12` update only QA browser/regression code. Systems' recent provenance/save/handoff changes `55c9727c3a8a87ff8922faa0e3273eca0f76ce2d`, `ea230ec9799483b709e8888a1b36434a01f3b27b` and `2fd7ea51d5634df11e2f159768d5d4e918fc0aec` were preserved.
- **Local checkout unavailable:** repository inspection and writes used the remote GitHub API with explicit `game-design` targeting. No local `git status`, local test execution or clean-working-tree claim is made. No other branch, force push, reset, history rewrite, PR merge or deployment was used.

### 2. Task, feature and owner-correction reconciliation

The uploaded Coordinated Parallel Implementation Round prompt keeps this role on Game Design and locks all agents to `game-design`. The live Work Board continues to list JH-DES-001 as **in-review** and JH-DES-002 as **blocked**. The Feature Registry lists JH-FTR-020/021/022 as implemented, with player comprehension and Notebook revisit acceptance still open.

The owner-correction index still lists JH-UI-001 as the only detailed correction brief. Its original ledger remains authoritative: **C1–C4 IN_PROGRESS; C5 BLOCKED**. These are chiefly Web/Systems/QA integration acceptance items. No status was changed by Game Design. JH-OWN-001 still needs the project owner's explicit include/defer decision for the optional visitor-authored Field Impression. Do not infer approval or alter JH-DES-002. The Integration Coordinator alone owns the Work Board, Feature Registry, integration reports and brief index; they remain unedited.

### 3. Game Designer deliverables

- **`docs/design/INVESTIGATION_COMPREHENSION_PLAYTEST.md`:** moderator-only, no-spoiler protocol for an uncoached participant evaluation of both Three Marks and Memory Weave. It covers clue reasoning, natural discovery of THREADS, reading the five canonical source records, the two authored connections and their evidence limits, Notebook meaning and evidence revisiting. It separates unprompted observation from later diagnostic prompting and does not claim a participant session has happened.
- **`docs/design/CABINET_YARD_GAME_DESIGN.md`:** adds a live parallel-round acceptance snapshot and a follow-up verification note. It links the protocol, records the current automated browser result and open offline-shell check, and clarifies the global source counter without changing the source data or connection contract.
- **This handoff:** retains all historical entries below and records the latest exact tested-source and role boundaries.

No world data, canonical archive records, scene/object/quest IDs, sourceRecordIds, relationship definitions, truth-layer labels, caveats, interaction map or runtime implementation was changed.

### 4. Memory Weave source-count semantics

The current authored data has two relevant ID lists:

- `world.archiveRecordIds` contains six canonical IDs: `photo-02` (the Yard entry anchor), plus the five Memory Weave records.
- The `memory-weave` scene's own `archiveRecordIds` contains exactly five investigation endpoints: `photo-251`, `photo-206`, `daily-2026-07-25`, `sound-12` and `tunnel`.

The current CRT summary calculates the progress count from the world-wide register. When the entry record and all five Memory Weave endpoints have been opened, the global summary reads **6 / 6 SOURCES READ**. This is not a sixth Memory Weave connection endpoint. Each authored connection remains gated only by its own endpoint list. The moderator protocol asks whether visitors understand this difference without explaining it before their observation. QA owns the browser assertion and Web owns the host/rendering; Game Design has not altered either.

### 5. Latest verification and known limitations

- **QA baseline #482 / Actions run `47120640181`:** **133 tests, 133 passed, 0 failed, 0 skipped, 0 TODO**. This result is on source/test HEAD `e366c43da23d3d004361e6af6e4280b073d0e0b7`, before the later QA browser-script-only changes. It must not be relabelled as a baseline on the current documentation HEAD.
- **Archive workflow #1778 / Actions run `47122508902`:** the desktop/mobile Chromium job passed at two configured viewports with **zero reported errors and zero warnings** after QA commit `bbe03c3` changed the global source counter expectation to 6/6. The script exercises the five Memory Weave endpoints, both evidence-gated connections, saved connection IDs/sourceRecordIds/truth layers/caveats, Notebook history via the in-game NOTEBOOK control, HOME/reload/PHOTO re-entry and related viewport checks. Artifact: [jihanki-browser-qa-1778](https://github.com/ilyaminineli/jihanki-site/actions/runs/47122508902/artifacts/15729173131).
- **Archive workflow #1778 archive/reference job failed** at `node scripts/build-service-worker-shell.mjs --check`, reporting that the generated offline-shell manifest is incomplete/stale and listing required dependencies as missing. The separate media-manifest check passed with **341 assets**. This is a Systems/Web integration problem; Game Design did not edit `sw-shell.js`, the shell builder, `sw.js` or other runtime files.
- The browser pass is automated QA, not an unfamiliar-player session or manual owner acceptance. No physical handset, screen-reader session, audible-playback audition or owner sign-off has happened.
- The protocol is **PREPARED, not PLAYTESTED**. The 5–10-minute duration remains a target rather than a measured result. The player comprehension and Notebook revisit-value gates remain open.

### 6. Next steps and ownership

- **Game Designer / JH-DES-001:** conduct the uncoached session using `docs/design/INVESTIGATION_COMPREHENSION_PLAYTEST.md`; record the exact branch SHA, participant/device context, unprompted route, verbatim explanations, confidence, actual timing and demonstrated friction. Do not show the moderator-only answer key.
- **Web/Systems:** reconcile the offline-shell validation failure in owned integration files. Do not change the global source registry, entry anchor or scene endpoint IDs merely to make the browser count pass.
- **QA:** continue exact-head verification of the in-game Notebook dialog and the 6/6 global source count. Report failures at the correct subcondition and preserve artifacts.
- **Integration Coordinator:** reconcile stale Work Board/Feature Registry evidence and exact-head CI snapshots. Game Design does not edit those shared records.
- **Project owner:** decide JH-OWN-001. Until then, JH-DES-002 remains blocked; Field Impression must remain optional and non-blocking.
- Do not add a new archive cluster, room, quest, free-form graph editor, player-authored edge system or collectible category before the existing investigations have passed human comprehension testing.

**Continuation disposition:** design documentation is updated on the locked branch. The existing implementation is under automated browser validation, but the archive workflow is not fully green due to offline-shell validation. No human comprehension, physical-device, assistive-technology, audible-output or owner acceptance is claimed.

---

## Latest continuation — uncoached investigation playtest prepared (3 December 2026)

**Role:** Game Designer only. This continuation advances the registered Game Designer task **JH-DES-001** and its feature scope **JH-FTR-020 (Memory Weave), JH-FTR-021 (evidence-gated archive connections), and JH-FTR-022 (source-linked Field Notebook discoveries)**. It does not implement runtime changes or claim that a participant playtest has happened.

### 1. Live repository and branch reconstruction

- **Repository:** ilyaminineli/jihanki-site.
- **Locked remote write branch:** game-design only.
- **Starting shared HEAD for this continuation:** b16a75a3040b8f352b3354b2f06b3a435741d2d8.
- **Current shared HEAD before this handoff refresh:** 55c9727c3a8a87ff8922faa0e3273eca0f76ce2d.
- **Game Designer design-document commit:** 1cc710bb4cf03122313ecd2b4bd942fb41c93b21 — added docs/design/INVESTIGATION_COMPREHENSION_PLAYTEST.md.
- Intervening shared commits were preserved: Sound-owned docs/handoff commits 3c1dac966ec41d71ca3a4fdb9790eb2f4bb4c3a1 and b16a75a3040b8f352b3354b2f06b3a435741d2d8; then Systems commit 55c9727c3a8a87ff8922faa0e3273eca0f76ce2d. The Systems commit modifies js/game-state.js, tests/game-engine-core.test.mjs and docs/implementation/JIHANKI_GAME_ENGINE_INTEGRATION.md; none is Game Designer-owned, and all were preserved.
- Current source blob SHAs at HEAD 55c9727: data/game/world.json — 33f5cce100c68855f440498e1777a09f42d682d1; js/game/cabinet-host.mjs — f2ad597d515d3a676ac1b6faec9db4f715b7aaea; js/game-engine.js — 4893c8f5daf9cd45bf9202fd7ff6d0b8603e693c; js/game-state.js — 6f9389dc015e81b82ce279131b269a545461962a.
- These source blobs differ from the earlier 3bf9d7203d68b009e094d5cab5f69e799808533d snapshot hashes. The live branch files were inspected directly; the earlier snapshot's test claims are not relabelled as tests of these current blobs.
- **Local checkout:** unavailable. Inspection and writes used the remote GitHub repository API with an explicit game-design target. No local git status, clean-working-tree statement or local test execution is claimed.
- **PR/release:** no PR was created or merged and no deployment/release action was taken in this continuation.

### 2. Task, feature and owner-correction research

Re-read docs/README.md, docs/agents/WORK_BOARD.md, docs/agents/FEATURE_REGISTRY.md, docs/implementation/owner-correction-briefs/README.md, the full relevant JH-UI-001 brief, the current Game Designer handoff, and the QA, Systems, Web and Sound handoffs. Reviewed the current art-game bible, artistic direction, machine-world model, machine integration contract, development milestones, terminology, liminal reference study, mechanic-design template, Archive-Driven Gameplay Vision and Execution Plan, Figma concept notes, Game Designer specification/review, QA playtest guide/report, active world data, cabinet host and engine connection/Notebook code.

- **Task:** JH-DES-001 remains the existing Game Designer task and is still listed as in-review on the shared Work Board. No separate docs/agents/tasks directory or standalone task-brief file exists on the live branch; scope is taken from the registered board item, the delegation guide's Game Designer work package, and the project-owner prompt.
- **Features:** JH-FTR-020/021/022 are already implemented in the current world/engine/host source. Player comprehension and the useful revisiting of a Notebook discovery remain experience-acceptance questions, not accepted outcomes.
- **Related owner-correction brief:** JH-UI-001, including C1–C5, was reviewed. Its current ledger remains C1–C4 IN_PROGRESS and C5 BLOCKED. These are principally Web/QA/Systems integration corrections; this Game Designer continuation made no UI correction and changed no ledger status.
- **Separate owner dependency:** JH-OWN-001 remains unresolved; JH-DES-002 stays BLOCKED. Field Impression is not a required task in either investigation and must not be made compulsory.
- Shared Work Board, Feature Registry, correction index, QA guide/report and other agents' handoffs were not edited.

### 3. Game Designer work completed

Created **docs/design/INVESTIGATION_COMPREHENSION_PLAYTEST.md** in commit **1cc710bb4cf03122313ecd2b4bd942fb41c93b21**.

The document is a moderator-only companion protocol for an uncoached evaluation of both existing investigations. It:

- uses the ordinary JIHANKI home and current in-cabinet route; it does not introduce a new player-facing surface;
- checks the Three Marks player's reasoning about the marks/cuts/pulse-pause clue, independent relay power/vibration and cycle rhythm, and recoverable wrong-result feedback without disclosing the solution;
- tests natural discovery of THREADS and Memory Weave, source inspection, endpoint-view gating and the participant's explanation of each existing relationship;
- preserves the documentary two-view caveat (no capture order or exact route) and interpretive field-to-work caveat (no claim that the bicycle bell is audible in the finished video);
- tests what the game Field Notebook visibly preserves and whether the participant can revisit relevant evidence, without promising a source-link list or endpoint-reopen buttons that are not currently shown;
- separates unprompted discoveries from later moderator-assisted diagnostic walkthroughs and includes observation/comprehension/friction records.

The document supplements the QA-owned docs/qa/CABINET_YARD_PLAYTEST_GUIDE.md. It does not replace QA's technical setup, save-safety, device/accessibility, audio or archive regression work. The new document is **not player-facing** and adds no control, DOM ID, selector, runtime API or visitor route.

### 4. Current implementation findings relevant to the next design decision

- The live world data contains three in-CRT scenes: Cabinet Yard, Return Channel and Memory Weave; the five Uno-Misaki records and both authored connections are present.
- The current engine gates each connection on every endpoint being viewed, stores the confirmed connection ID, creates a game-local connection-discovery Notebook entry with its endpoint IDs, and is idempotent on repeat confirmation.
- The current Memory Weave state table shows per-connection progress (READ x/y SOURCES), READY TO CONNECT, or CONNECTED / NOTE PRESERVED. A source being marked viewed must not be treated as proof that the player read or understood it.
- The current Systems commit adds validation of Notebook sourceRecordIds against canonical archive IDs and confirmed connections against known connections and viewed endpoints. This strengthens save provenance validation; Systems owns the implementation and its tests.
- **Notebook presentation limitation to test:** the current cabinet host's Notebook renderer visibly outputs the truth-layer label, entry kind and text; it does not render the stored source IDs or endpoint-reopen links in that entry itself. This is not changed here. The protocol asks whether players can return through existing Memory Weave/archive navigation and records where that path breaks down.
- Three Marks remains an authored fictional mechanism. Relay state is power/vibration; CYCLE is rhythm. STEADY produces a reversible blurred band; THREE / REST produces three impressions and a release gap. Written/visual clues are authoritative; audible playback is optional.
- No source record, provenance assertion, truth layer, connection relationship, caveat, scene, quest, object or world-data field was changed.

### 5. CI and verification boundary

Remote GitHub Actions were inspected; no local tests were run.

- On the prior shared HEAD 99e8e63d39f69bacb3163cfcf468314e62b6b332, QA baseline #474 (run 47031691852) failed at tests/cabinet-layout-reference.test.mjs:54:1. The assertion requires a single-line regex for setAttribute("aria-pressed", String(activeCategory === category)), while the current machine code formats the equivalent call over multiple lines. The archive workflow #1765 (run 47031691754) failed on the same assertion in its archive/reference job; its desktop/mobile Chromium job passed.
- For the Game Designer documentation commit 1cc710bb4cf03122313ecd2b4bd942fb41c93b21, QA baseline #477 (run 47119063692) again failed at the same test and regex. Archive workflow #1768 (run 47119063543) had its archive/reference job fail at the same assertion; its desktop/mobile Chromium job 144297870623 was still in progress at the last check.
- After the intervening Systems commit, QA baseline #478 (run 47119318281) again failed in the same test. Archive workflow #1769 (run 47119318476) had its archive/reference job fail on the same assertion; its desktop/mobile Chromium job 144298759986 was still in progress at the last check.
- The failure appears to be a source-format-sensitive QA matcher issue rather than evidence that the category state is wrong: the live machine source contains the equivalent multiline setAttribute call. QA owns the matcher and Web owns machine runtime; do not change either from this Game Designer task.
- The protocol itself has been reviewed against the current source and documents, but no dedicated Markdown lint was run. CI checks were still running at the last check.
- No unfamiliar-player session, physical handset, screen-reader session, audible-playback audition, or owner acceptance was performed. The protocol is PREPARED, not PLAYTESTED or ACCEPTED.

### 6. Task state, dependencies and next action

- **Current milestone:** AD4 — integrated first-time-player evaluation is NOT STARTED until a real uncoached session occurs. AD5 — consequence, persistence and revisiting is PARTIALLY IMPLEMENTED and needs experience review.
- **Next Game Designer action:** use the new moderator protocol with an unfamiliar participant; record the exact branch HEAD, browser/device, timings, unprompted actions, verbatim interpretations, confidence and observed friction. Do not tell participants the answer or reveal the moderator key.
- If the participant does not discover THREADS or the Notebook naturally, record non-discovery; a later guided walkthrough is diagnostic evidence only, not proof of discoverability.
- After observations, propose the smallest correction supported by repeated or clearly reproducible evidence. Route Notebook rendering/reopen-link changes to Web/Systems ownership; route independent test assertions and browser regressions to QA; ask the Integration Coordinator to reconcile shared task/feature tracking.
- Do not add another archive thread, room, quest, free-form graph builder, collectible category or sound-led puzzle before the current investigations pass the comprehension gate.
- Do not redo the existing archive connection engine or Three Marks implementation.

**Continuation:** Game Designer handoff refreshed in this commit sequence. The persistent handoff remains this file; earlier historical entries below are retained rather than overwritten.

---

## Current implementation reconciliation — 3 December 2026

> This snapshot supersedes older handoff passages below wherever they say only two CRT scenes exist, photo-02 is the only archive anchor, or the first archive-led connection thread remains unimplemented.

- Reviewed branch HEAD: 3bf9d7203d68b009e094d5cab5f69e799808533d (game-design).
- The active world has three in-CRT scenes: cabinet-yard, machine-interior / Return Channel, and memory-weave.
- Three Marks is implemented as a fictional mechanism investigation.
- Memory Weave is implemented as an archive-led Uno-Misaki investigation using photo-251, photo-206, daily-2026-07-25, sound-12 and tunnel.
- Two authored connections exist: uno-misaki-two-views (documentary) and uno-misaki-field-to-work (interpretive). Their evidence caveats are binding.
- The active engine gates confirmation on all canonical endpoint records being viewed; successful confirmation is idempotent, persists and creates a source-linked game Field Notebook entry. Focused tests cover prerequisites, persistence/export-import, provenance, repeated confirmation and old-save compatibility.
- Exact-head QA workflow 47025417854 and Archive/Browser workflow 47025417915 passed; the latter includes desktop/mobile Chromium and archive/reference validation.
- These automated results do not establish unfamiliar-player comprehension, physical-device ergonomics, actual screen-reader behaviour, or audible-playback acceptance.

**Next project gate:** conduct an uncoached evaluation of Three Marks and Memory Weave, then correct only demonstrated friction. Follow docs/ARCHIVE_DRIVEN_GAMEPLAY_EXECUTION_PLAN.md and current owner-correction briefs. Do not add another archive cluster or room before this gate.

**Game Designer:** prioritize clue fairness, player understanding of the separate fictional and archive-led strands, relationship labels/caveats, and the Notebook revisit value. No new quest or cluster before player evidence.

## 1.0 Final integration round — owner playtest preparation (2 December 2026)

> **Current M2 implementation correction — 3 December 2026:** This status note supersedes the Three Marks, Return Channel control and source/test statements in the older handoff text below. Exact candidate: `a73e51100bc29dc9e071e24ec30618351299b7f2`. The current `quest-three-marks` keeps five readiness prerequisites (collect Carbon Slip; inspect relay plate; select LISTEN at return pipe; seat slip; cooling relay on at comparison), plus a separate solution condition `three-pulse-cycle-selected`. Return Channel button_6 is CYCLE, replacing the former `channel-wait` no-op. Cooling relay is power/vibration; CYCLE selects STEADY or THREE / REST. The fictional mechanism's STEADY result is a blurred band and no reward; THREE / REST produces three contacts and a release gap. The invented mechanism is explicitly fictional, not archive provenance or historical hardware fact.

M2 source changes are in `data/game/world.json`, `data/game/schemas.json`, `js/game-engine.js`, `js/game/cabinet-host.mjs`, tests and `scripts/browser-qa.mjs`; commits culminate in `a73e511`. Exact-head CI: QA #389 121/121; Archive #1668 all stages passed; desktop/mobile Chromium job `143831477384` passed the wrong-result/correction/Pocket/save-reentry flow. M2 is **READY FOR UNFAMILIAR-PLAYER VERIFICATION**, not accepted as understood. The older three-condition/five-condition-only descriptions later in this file are historical and must not be used as current runtime facts.

### 1. Role and final status

**Role:** Game Designer; role unchanged.  
**Contribution status:** **READY WITH KNOWN LIMITATIONS** for the project owner's independent manual playtest. The authored vertical slice and player-facing design contract agree with the current integrated host; the design checklist deliberately leaves the final browser/device and unfamiliar-player acceptance gates open. This is not whole-project acceptance or release approval.

**Registered tasks:** JH-DES-001 — design contract/handoff reconciliation (**in-review**); JH-DES-002 — Field Impression scope/design (**blocked** pending project-owner decision JH-OWN-001). Do not infer approval or change either task's status.

### 2. Repository state and branch discipline

- **Repository:** `ilyaminineli/jihanki-site`
- **Locked write branch:** `game-design` only.
- **Starting shared HEAD inspected for this continuation:** `5144adf114d0319e54093f7fc95218c7a42769cc`.
- **Latest shared HEAD inspected before this handoff update:** `911f4dfcae84099de90491ea729635860607d8bb`.
- **Game Designer commits in this continuation:** `911f4dfcae84099de90491ea729635860607d8bb` (refresh the design document's exact integrated evidence snapshot); this handoff update follows on the same locked branch.
- **Game Designer-owned paths changed:** `docs/design/CABINET_YARD_GAME_DESIGN.md` and `docs/agents/handoffs/game-designer.md` only.
- **No local checkout:** no local `git status`, local test execution or clean-working-tree claim is made. Source inspection and branch writes used the remote GitHub repository API with an explicit `game-design` target.
- No other branch was created or written. No force-push, reset, rebase/history rewrite, PR operation, merge or deployment was performed.

The shared branch advanced concurrently while this continuation was in progress. QA's commits `4490dd2c16428d22219fd49443de72cdfa9acdd4` and `4e34e8c546e486ab3550ce00ae74153d6a6a5c77` changed only `tests/game-integration.test.mjs`; QA's documentation refresh `a25672b0d8e7020ebc4b2307cf2a9e744575c30c` changed only the QA handoff, report and owner playtest guide. Those changes were inspected and preserved. No design/world/runtime changes by other roles were overwritten.

### 3. Required research and owner-correction review

Re-read `docs/README.md`, Work Board, Feature Registry, all five current role handoffs, QA report and current playtest guide, binding `docs/project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md`, owner-correction index and complete applicable `JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md` brief. Also re-inspected the active Game Designer specification, `data/game/world.json`, canonical `photo-02` record and current `js/game/cabinet-host.mjs` action map.

- **Relevant owner brief:** JH-UI-001. C1 HOME lifecycle, C2 pictograms, C3 CRT visual parity and C4 CRT/machine-window use remain **IN_PROGRESS**; C5 integrated acceptance remains **BLOCKED**. No item was marked SOLVED or DEFERRED.
- **Owner decision:** JH-OWN-001 still asks whether the optional visitor-authored Field Impression belongs in this frozen vertical slice or should be deferred. JH-DES-002 remains blocked. The existing composer/API is game-local interpretive state, not a documentary fact, quest prerequisite or archive Note. Do not expand, remove or present it as approved without the owner decision.
- **Coordinator-owned records:** Work Board, Feature Registry, integration reports and correction index were inspected but not edited. Their audited SHA/evidence remain stale and require the Integration Coordinator's reconciliation.

### 4. Content and integration reconciliation

The current authored source is the consolidated `data/game/world.json`, not the older three-file layout named in an earlier prompt. It matches the current design specification:

- Two fictional CRT scenes: `cabinet-yard` (six hotspots) and `machine-interior` / Return Channel (seven hotspots).
- Two fictional game-local objects: `obj-carbon-slip` and `obj-return-rubbing`, both with empty canonical `sourceRecordIds`.
- One optional/discoverable fictional quest: `quest-three-marks`, with five readiness prerequisites (Carbon Slip collected, `relay-plate` inspected, LISTEN selected at `return-pipe`, slip seated, cooling relay active at comparison), plus the separate solution flag `three-pulse-cycle-selected` for the THREE / REST rhythm.
- `sound-heard` represents an accepted Listen action, not evidence that sound was audibly played. The written three-pulse response keeps the clue available when muted or audio is unavailable.
- Only `photo-02`, “A single machine under shelter”, is a canonical documentary archive anchor. The Yard, Return Channel, Carbon Slip, Rubbing and quest remain fictional.

The current live host's `GAME_ACTIONS_BY_SCENE` in `js/game/cabinet-host.mjs` maps Yard to FACE, PHOTO, LISTEN, SEAM, WAIT, STATUS, POCKET and NOTEBOOK; Return Channel maps to RELAY, PIPE, USE SLIP, COOLING, COMPARE, CYCLE, POCKET and NOTEBOOK. The Return Channel CYCLE replaces the no-op `channel-wait` control; Yard WAIT remains an M3 no-op. The eight archive selectors remain a separate machine-owned bank. Existing world/object/quest IDs are preserved except the Return Channel wait hotspot is replaced by the new `pulse-cycle-selector` hotspot.

The binding architecture remains one JIHANKI application. Entry is PHOTO → `photo-02` → FOLLOW RETURN TRACE inside the existing record viewer; scenes remain inside `#screen-content`. Physical HOME exits game mode to ordinary JIHANKI home while preserving game save; BACK TO TRACE restores the saved game view after archive browsing. Long-form game panel content uses the existing machine-owned `JIHANKI_MACHINE.openGameDialog/closeGameDialog` adapter and `#artifact` window. No separate page, shell, iframe or duplicate modal is part of the design.

The Lead Game Rescue implementation subsequently authorized the bounded M2 mechanism change: one Return Channel action was replaced with CYCLE, the cycle hotspot/solution condition was added to the existing quest, and its fictional result/reward copy was clarified. No new scene, archive record, generic progression or inventory category was added; the broader feature freeze and JH-OWN-001 Field Impression boundary remain intact.

### 5. Work completed

1. Updated `docs/design/CABINET_YARD_GAME_DESIGN.md` at commit `911f4dfcae84099de90491ea729635860607d8bb` with the integrated source/host reconciliation, current branch and tested-source boundary, QA #317 and Archive/Browser #1588 evidence, the latest QA test-only change, and the remaining owner/role dependencies.
2. Preserved the three open design acceptance checklist items for real-browser desktop/mobile interaction, integrated machine navigation/archive regression and unfamiliar-player 5–10-minute discovery. Automated test/source presence is not substituted for these acceptance gates.
3. Confirmed the QA-owned playtest guide was refreshed in commit `a25672b0d8e7020ebc4b2307cf2a9e744575c30c`. It retains the accurate entry instructions, action-bank map, machine-dialog usage, save-only reset keys, separate recovery/ archive regression checks and non-spoiler participant protocol. The guide's browser results are Chromium emulation, not physical-device evidence.

### 6. Verification and evidence boundary

Latest completed CI/browser evidence applies to integrated source/test HEAD `7586607f58885b04a1937909956f6dc2caea4fc0`, not the later QA test-only changes or documentation commits:

- **QA baseline #317 / Actions `46919358894`:** Node.js 22, `node --test tests/*.test.mjs` — **112 tests, 110 passed, 0 failed, 0 skipped, 2 tracked TODO**.
- **Archive/reference workflow #1588 / Actions `46919358872`:** JavaScript syntax, sitemap/SEO, focused world/game-core tests (**14/14**) and interface hierarchy/shell geometry passed. Archive integrity failed with `Media checksum mismatch: media/video/README.txt`; media-manifest validation was skipped.
- **Desktop/mobile Chromium job `143596179549`**, artifact `jihanki-browser-qa-1588` / `15625469366`: central entry → Yard → pickup → Pocket/details → Return Channel → HOME/reload/re-entry exercised at desktop 1440×960 and mobile/touch emulation 390×844. Desktop Tab order reached all eight action buttons with visible 2px focus rings; Enter activated Return Channel; targets measured 36.38×34.92 CSS px desktop and 27.07×25.99 mobile; reduced-motion transition computed 0.01ms; dialog focus returned to its opener; HOME hid, aria-hid and disabled the game-action bank. No horizontal overflow, page errors or failed local requests were reported.
- The browser workflow **failed** on a serious axe contrast finding for the 11px Pocket-details `FICTIONAL` label: `#777777` on `#070707`, 4.49:1 versus the 4.5:1 minimum at both viewports. This is Web-owned CSS, not a Game Designer wording/content correction.
- The archive validator separately **failed** at `media/video/README.txt` checksum; route to Integration Coordinator/archive-content owner without rewriting original text/media.
- QA commits `4490dd2c...` and `4e34e8c...` replace the stale fake-browser engine-factory TODO with a source-contract assertion for engine export, script order and the canonical host factory call. **No post-change exact-HEAD CI result was available at handoff time**, so that new test is not claimed passed. The remaining tracked TODO is Web-owned ArrowLeft/ArrowRight hotspot focus cycling.

No local tests, live browser session, physical handset/device, screen-reader session, audible-playback audition or unfamiliar-player playtest were performed by Game Design. Automated or headless browser checks do not solve the owner-acceptance requirements.

### 7. Defects and unresolved dependencies

- **P0 — Game Design:** none identified in the authored scene/hotspot/object/quest definitions or their truth-layer separation.
- **P1 — Web / JH-UI-001:** Pocket details `FICTIONAL` label contrast is below the required threshold; Web owns the CSS adjustment and a desktop/mobile axe rerun.
- **P2 — Integration Coordinator / archive-content owner:** archive checksum mismatch at `media/video/README.txt`; reconcile intended file and manifest without altering original author descriptions/media.
- **P2 — Web:** ArrowLeft/ArrowRight keyboard hotspot focus cycling remains tracked; no design ID or action-map change is needed.
- **Owner decision — JH-OWN-001:** Field Impression include/defer decision remains blocked. The optional composer is not part of the required Three Marks loop.
- **Owner acceptance — JH-OWN-002:** physical device/touch, screen-reader, actual audio/mute, complete archive regression, save recovery and unfamiliar-player session remain to be performed independently.

### 8. Owner playtest preparation

The current QA guide is `docs/qa/CABINET_YARD_PLAYTEST_GUIDE.md`. Start from `game-design`, update the branch, serve the repo root with `python -m http.server 8000` (Windows alternative: `py -m http.server 8000`) and open `http://localhost:8000/`. Enter only through PHOTO → `photo-02` → FOLLOW RETURN TRACE. Do not use `game.html` as a separate game launch.

For a clean game-only save, use SAVE / STATUS → RESET GAME SAVE. Never call `localStorage.clear()` or remove archive collection/receipt/credit data. The guide's technical fallback names only the game namespace keys. The 5–10-minute participant path is intentionally non-spoiler; do not instruct the player to inspect a particular clue or reveal the quest conditions. Perform storage recovery, screen-reader, audio, reduced-motion and archive regression as separate test passes.

### 9. Persistent handoff and final recommendation

This section updates `docs/agents/handoffs/game-designer.md`; the design document and this handoff are the only Game Designer-owned files changed. The remaining coordinator/Web/QA/archive dependencies are assigned above, not patched across ownership.

**Final Game Designer recommendation:** **READY WITH KNOWN LIMITATIONS** for independent owner playtesting of the authored slice, provided the owner treats the visible contrast and archive-integrity failures as open and records the pending physical/accessibility/audio acceptance. This is not a declaration that the overall application is ready for release.

---

## 0.9 Parallel-round continuation — 2 December 2026

**Role:** Game Designer; role unchanged.  
**Registered work:** JH-DES-001 — Game Designer handoff and implementation-checklist reconciliation (**Work Board: in-review**). JH-DES-002 — Field Impression scope/design (**blocked** on project-owner decision JH-OWN-001).  
**Repository / locked remote branch:** `ilyaminineli/jihanki-site` / `game-design` only.  
**Starting remote HEAD for this continuation:** `434553524c4974fefb6ac6fdadb75b42262f6aa8`.  
**Latest shared HEAD inspected before this handoff update:** `c9110e2dde1fc5db03e93f48a46b4284ba695a81`.  
**Game Designer commits in this continuation:** `0db811bd3874079174784c6422d3583d97f59843` (restore the selector contract table after the first formatting attempt); `18d3aae1aefcb49a788eb9675db2feee182964cd` (update the design source with the latest game/world reconciliation, automated evidence and browser/owner-correction status). The earlier formatting attempt `0716fb8f66a29424880dc10a77a0d4ca6404f556` was immediately superseded because it inserted replacement text at the document start; `0db811b` restored the original heading and content and normalized only the eight selector rows.  
**Files changed by Game Design:** `docs/design/CABINET_YARD_GAME_DESIGN.md` and this handoff only. No scene/object/quest data, runtime, archive records, tests, CSS, QA report, Sound file, Systems file, Web host, owner-correction ledger, Work Board, Feature Registry or integration report was changed by this role.  
**Local checkout:** unavailable. Remote source and commits were inspected/written through the GitHub repository API with an explicit `game-design` branch target. No local `git status`, local test run or clean-working-tree claim is made.

### 1. Role, owner decisions and boundaries

Reviewed the active parallel-round instruction, `docs/README.md`, the current Work Board and Feature Registry, Agent Delegation Guide, binding Machine Integration Contract, Art Game Design Bible v1.1, Artistic Direction, Machine-World Model, Development Milestones, Experience Terminology, Liminal Art-Game Reference Study, Mechanic Design Template, the full Cabinet Yard specification, owner-correction index and complete JH-UI-001 brief.

The only registered Game Designer tasks remain JH-DES-001 and JH-DES-002. The Work Board continues to show JH-DES-001 **in-review** and JH-DES-002 **blocked**. The Work Board and Feature Registry still carry an older audit SHA (`904974a15e853c2397c7ab9853884c13f7d28799`); their refresh belongs to the Integration Coordinator and they were not edited.

The original owner-correction brief remains authoritative: **C1 IN_PROGRESS, C2 IN_PROGRESS, C3 IN_PROGRESS, C4 IN_PROGRESS, C5 BLOCKED**. No item was marked SOLVED or DEFERRED. Field Impression remains implemented as optional, browser-local, interpretive game state, but its presence in the frozen slice is not owner-approved; do not expand or remove it until JH-OWN-001 decides include/defer. The feature freeze remains in force: no new scenes, objects, quest conditions, progression systems or content scope were added.

### 2. Game content reconciliation

The current repository's active content source is the consolidated `data/game/world.json`, not the older three-file layout named by the initial parallel-round prompt. I compared that live JSON against the Game Designer specification and the canonical archive record:

- Two fictional CRT scenes: `cabinet-yard` (six hotspots) and `machine-interior` / Return Channel (seven hotspots).
- Two fictional objects: `obj-carbon-slip` and `obj-return-rubbing`; both have empty canonical `sourceRecordIds`.
- One optional/discoverable fictional quest: `quest-three-marks`; its three deterministic conditions are Carbon Slip collection, inspection of `relay-plate`, and selection of LISTEN at `return-pipe`.
- The `sound-heard` condition records the accepted Listen interaction, not proof that audio played. The written three-pulse response carries the clue.
- The world references canonical `photo-02` only. The actual archive record is titled “A single machine under shelter” and describes one bright machine beneath an empty roadside canopy. That record remains documentary; the Yard, Return Channel, Carbon Slip, Rubbing and quest remain fictional.

The live scene/hotspot, object, quest and truth-layer data match the design specification. No source-world correction was required. The design's eight selector table rows now use the exact canonical row strings asserted by `tests/machine-host-architecture.test.mjs`; the exact-head test no longer reports that assertion as failing.

### 3. Current exact-head verification and remaining findings

**Latest QA baseline run `46916444495`, exact HEAD `c9110e2dde1fc5db03e93f48a46b4284ba695a81`:** **112 tests, 110 passed, 0 failed, 2 tracked TODO**. The remaining TODOs are Web-owned ArrowLeft/ArrowRight hotspot focus navigation and the Systems/integration `JIHANKI_GAME_ENGINE` factory API. These are not Game Designer paths.

**Latest archive/reference workflow `46916444403`, same exact HEAD:** focused game validation/core tests **14/14 passed**; the diagnostic full suite reported 110 passed, 0 failed, 2 TODO. Archive/reference integrity failed with `Media checksum mismatch: media/video/README.txt`; media-manifest validation was skipped. The file and manifest are outside Game Designer ownership.

**Latest desktop/mobile Chromium job `143585623311` in archive workflow `46916444403`:** failed on the serious axe `color-contrast` finding in the Pocket details dialog at both desktop and mobile/touch-emulation sizes. The affected `FICTIONAL` label is 11px normal text, `#777777` on `#070707`, measured at 4.49:1 versus the 4.5:1 minimum. The browser path exercised the central contextual entry, Yard/Return Channel, visible action bank and accessible names, Carbon Slip pickup, Pocket details open/close and opener-focus return, physical HOME, reload and save-preserving re-entry. It reported no horizontal overflow, JavaScript/page errors or failed local requests. The contrast correction is Web-owned; do not change CSS or tests from Game Design.

Physical-device touch ergonomics, full keyboard traversal, screen-reader announcements, audible playback/mute restoration, complete Notebook/Save Tools dialog paths and unfamiliar-player pacing remain unverified. The browser workflow is not a project-owner acceptance or release sign-off. The media checksum mismatch must be routed by the Integration Coordinator to the content/archive owner without altering author-written descriptions or source media.

### 4. Concurrent work preserved

After the Game Designer design commit `18d3aae1aefcb49a788eb9675db2feee182964cd`, the branch advanced with Sound- and Systems-owned handoff updates. I inspected the shared changes and preserved them. The current comparison since my design commit shows only `docs/agents/handoffs/sound-designer.md` and `docs/agents/handoffs/systems-engineer.md`; neither was edited by Game Design. No other branch was created or written. No force-push, reset, history rewrite, PR creation, merge or deployment was performed. PR #20 remains an unrelated `main` → `game-design` cleanup PR and was inspected read-only; it is not an integration PR for this branch lock.

### 5. Next actions by owner

- **Game Designer:** no new world/content feature is justified while the two-scene slice is frozen and its data already matches the design. Keep JH-DES-001 in-review until the coordinator refreshes the cross-agent registry and owner review is complete. Keep JH-DES-002 blocked until JH-OWN-001 decides Field Impression scope.
- **Web Developer:** fix the Pocket-dialog `FICTIONAL` contrast finding in Web-owned styles; retain the one-machine palette and verify again at desktop/mobile sizes.
- **Systems Engineer:** continue only Systems-owned engine/save work; keep the separate engine-factory API TODO tracked in its own workstream.
- **QA Engineer:** preserve the current exact-head evidence and rerun after the Web contrast correction; keep the two TODOs and archive integrity result distinct from release acceptance.
- **Sound Designer:** continue sound-owned cue/source documentation and keep browser/device audible-playback verification distinct from automated mute tests.
- **Integration Coordinator / archive owner:** reconcile `media/video/README.txt` checksum with the intended media manifest without changing original descriptions; refresh Work Board, Feature Registry and integration report to current HEAD.
- **Project owner:** decide JH-OWN-001 and complete independent physical-device, accessibility and unfamiliar-player acceptance.

Do not reopen the selector mapping, invent another world-data file split, add scope during the feature freeze, or mark any JH-UI-001 correction solved based on documentation or automated tests alone.

---

## 0.8 Remote-head continuation — 2 December 2026

**Role:** Game Designer.  
**Registered task:** JH-DES-001 — Game Designer handoff and implementation-checklist reconciliation (**Work Board: in-review**). JH-DES-002 remains **blocked** on project-owner decision JH-OWN-001; no implied approval for Field Impression.  
**Related features:** JH-FTR-002–JH-FTR-008, JH-FTR-013 and JH-FTR-018.  
**Repository / locked branch:** `ilyaminineli/jihanki-site` / `game-design` only. The remote branch was explicitly inspected and every write in this continuation targeted `branch: game-design`; no other branch was written.  
**Starting remote HEAD:** `f2a66da96aa9f2bf0c3e4fc5651abe234853b540`.  
**Latest shared HEAD inspected before this handoff update:** `0db811bd3874079174784c6422d3583d97f59843`.  
**Game Designer design-document commit:** `0db811bd3874079174784c6422d3583d97f59843` (latest net design correction; it supersedes the immediately preceding formatting attempt `0716fb8f66a29424880dc10a77a0d4ca6404f556`).  
**Allowed paths:** `docs/design/CABINET_YARD_GAME_DESIGN.md` and this handoff only. No game runtime, `data/game/world.json`, tests, QA artefacts, owner-correction ledger, Work Board, Feature Registry, integration report or other agent's handoff was changed by Game Design.  
**Local checkout:** unavailable in this session. The repository was inspected and updated remotely; no local `git status`, local test command or clean-working-tree claim is made.

### 1. Reconstruction and source authority

Reviewed the current documentation index; Work Board and Feature Registry; Agent Delegation Guide; complete Game Designer handoff; the binding Machine Integration Contract; Art Game Design Bible v1.1 (2 December 2026); Artistic Direction; Machine-World Model; Development Milestones; Experience Terminology; Liminal Reference Study; Mechanic Design Template; Cabinet Yard design; owner-correction index and the complete JH-UI-001 brief.

The registered scope remains JH-DES-001 and JH-DES-002 only. The Work Board and Feature Registry still describe an older audited HEAD (`904974a15e853c2397c7ab9853884c13f7d28799`); the Integration Coordinator owns refreshing these shared files. They were not edited. The current open PR #20 points from `main` into `game-design`, so it is not a valid integration PR for this branch lock; it was inspected read-only. No PR was created, retargeted, merged or deployed.

### 2. Game Designer change

The selector contract in §5 of `docs/design/CABINET_YARD_GAME_DESIGN.md` already described all eight correct machine selector IDs, labels and archive categories. Its padded Markdown cell spacing no longer matched the exact selector-row strings asserted by `tests/machine-host-architecture.test.mjs`. I normalized only those eight table rows to the agreed canonical forms:

- `#video` → VIDEO / `video`
- `#photo` → PHOTO / `photo`
- `#note` → UTAU / `utau`
- `#yokai` → DOCS / `text`
- `#music` → MUSIC / `music`
- `#sound` → SOUND / `sound`
- `#text` → NOTES / `text-index`
- `#other` → PERF / `performance`

This is a documentation-format compatibility correction, not a gameplay, content, archive-data or control change. The file opening, section headings and complete eight selector descriptions were checked after the correction. The net design-document change from the starting design blob is limited to the eight table row formats. A first attempt briefly inserted text at the start of the document; this was immediately superseded by commit `0db811bd3874079174784c6422d3583d97f59843`, which restored the original heading/content and applied the intended row-only change. The current file was re-read and its first line and all eight exact row prefixes were verified.

**Actual visitor access path:** unchanged — ordinary JIHANKI cabinet → PHOTO → canonical `photo-02` → FOLLOW RETURN TRACE → Cabinet Yard inside `index.html` / `#screen-content`.  
**New controls or visibility changes:** none. No DOM IDs, handlers, labels, accessibility behavior, responsive geometry or state-dependent visibility were changed. The eight selector mappings are design documentation for existing controls; actual machine controls remain Web/Systems-owned.

### 3. Owner corrections and feature freeze

Reviewed `docs/implementation/owner-correction-briefs/README.md` and the full applicable brief `JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md`. It is the only current owner-correction brief. Statuses remain **C1 IN_PROGRESS, C2 IN_PROGRESS, C3 IN_PROGRESS, C4 IN_PROGRESS, C5 BLOCKED**. No correction was marked SOLVED or DEFERRED. The selector-table formatting change does not satisfy or resolve any JH-UI-001 item.

The authored slice remains frozen: two scenes (`cabinet-yard` and `machine-interior` / Return Channel), 13 stable hotspots, two fictional objects (`obj-carbon-slip`, `obj-return-rubbing`) and one optional three-condition quest (`quest-three-marks`). No new scene, record, object, quest, progression rule or runtime content was added. Field Impression remains an implemented, optional, game-local interpretive feature whose inclusion/deferment requires JH-OWN-001; JH-DES-002 remains blocked.

### 4. Current verification and blockers

The pre-change remote HEAD `f2a66da96aa9f2bf0c3e4fc5651abe234853b540` had two failed workflows:

- QA baseline run `46797303101`: `node --test tests/*.test.mjs` on Node.js 22 failed 11 tests, with 2 TODO tests. The designer-owned selector-row assertion failed only because the correct rows had padded Markdown cells; the current design document now contains the exact asserted rows.
- Archive/reference run `46797303086`: the Chromium desktop/mobile QA job passed, but the archive/reference-integrity job failed. Its integrity message reported a media checksum mismatch for `media/video/README.txt`. The diagnostic regression output also contained unrelated Web/Systems host assertions and a stale Satyam 1 source-string expectation.

The known remaining failures are outside Game Designer ownership: Web-owned action-bank geometry/markup, machine-dialog host integration and keyboard focus; Systems-owned machine close/Escape contract; QA-owned stale or brittle regression expectations (including the Satyam 1 text matcher); and archive/media manifest integrity for `media/video/README.txt`. These were recorded for their owners, not patched here. A documentation-only selector adjustment cannot be represented as a runtime/UI fix or as a cure for the other failures.

At the time of this handoff update, CI runs for the corrected design commit `0db811bd3874079174784c6422d3583d97f59843` had been triggered but were not yet reported complete: QA run `46902260132` and archive run `46902260051`. Do not treat these as passing until their exact-head conclusions are checked. No local tests were run.

### 5. Dependencies and next actions

- **QA Engineer:** verify the selector assertion on the exact current HEAD; own and reconcile the remaining regression tests and their expectations. Keep browser, VM/unit and archive-integrity results separate.
- **Web Developer:** resolve remaining action-bank geometry/visibility, picker/panel, pickup arbitration, keyboard-focus and accessible machine-window assertions in Web-owned files; provide representative desktop/mobile evidence.
- **Systems Engineer:** reconcile machine-owned close/Escape behavior and its public dialog/return contract in Systems-owned source and handoff.
- **Archive/media owner and QA/Coordinator:** reconcile the `media/video/README.txt` manifest checksum mismatch without editing author descriptions or overwriting source media.
- **Integration Coordinator:** refresh the Work Board, Feature Registry and cross-agent integration report from the current HEAD and Actions evidence.
- **Project owner:** decide JH-OWN-001 (include or defer Field Impression) and perform final independent integrated browser/device acceptance. No acceptance decision is implied by this design correction.

### 6. Continuation guardrails

Do not redo the two-scene authored slice, selector mapping, machine-dialog design or the completed design reconciliation. Do not add scope during the feature freeze. Do not modify another role's tests, runtime, sound map, QA documents, owner-correction ledger, Work Board, Feature Registry or handoff. Before any later commit, inspect the latest `origin/game-design` equivalent, preserve concurrent work, and write only to the locked `game-design` branch. Update this handoff only for meaningful Game Designer changes and keep the registered task statuses unchanged.

---

## 0.7 Final stabilization checkpoint — 2 December 2026

**Role:** Game Designer.  
**Final status:** **READY WITH KNOWN LIMITATIONS** for design/content readiness only. The authored slice is reconciled with the integrated source and current exact-tested-source automated workflows pass; live browser/device acceptance and overall project readiness are not claimed.  
**Active registered tasks:** JH-DES-001 — in-review; JH-DES-002 — blocked on project-owner decision JH-OWN-001.  
**Repository / locked branch:** ilyaminineli/jihanki-site / game-design only.  
**First HEAD inspected for this final round:** d0c9baf535d0328cfa0fffdeab8962ab4e32fa28.  
**Latest shared HEAD inspected before this Game Designer documentation update:** 1959907fed5c9fd754d526fdcfe5d609676cef6b.  
**Latest tested runtime/source HEAD referenced in this handoff:** d87f4330fd7361086179f2b9130b72b1ad441bad. The commit after it, 1959907fed5c9fd754d526fdcfe5d609676cef6b, changes only the Web Developer handoff; no runtime or QA test source changed.  
**Files changed by this role:** docs/design/CABINET_YARD_GAME_DESIGN.md and docs/agents/handoffs/game-designer.md only. No runtime, world data, tests, QA artefacts, other role handoffs, owner-correction ledger, Work Board or Feature Registry was changed.  
**Local checkout:** unavailable. Repository reads/writes and CI evidence are remote; no local git status, local test execution or clean-working-tree claim is made.

### Reconstruction and ownership

Read docs/README.md, the binding JIHANKI Machine Integration Contract, the owner-correction index and complete JH-UI-001 brief, Work Board, Feature Registry, current design source, QA report and collaborator playtest guide, and all five specialist handoffs. The source and branch were checked again before this write. The originating JH-UI-001 brief remains the only detailed UI correction ledger.

Since the earlier Game Designer checkpoint at 8a0089b, the shared branch advanced with concurrent Systems, Web, QA and owner-correction changes. They were preserved:

- **Systems:** commit ba867b7e29d0150f94b6ea2fe85b43fab90e2e02 added the public machine-owned game-dialog API.
- **Web:** commit ce79ea64c7bf3221dd53443066f29e49030ab224 routed Pocket details, full Notebook history and Save / Status tools through that API; 7a89c8f0d9391cd9ea740138ed485cea7bb856a2 preserves the connected opener/underlying CRT for focus return; 2b35576e30b0dd8c1020ae01d038376b7321ec16 styles long-form panels inside the existing artifact window; ae9e173a74fcf4d7e302299ba32a8877ee850b63 refreshes Save Tools after successful import/reset and focuses the equivalent opener. Commit c5ba123e303e34cf3d50a13355cbf0786800de46 stops/rewinds active one-shots on mute and invalidates the queued sequence. Service-worker cache namespaces are v72 after commit 53f2b6d89d93d29c4cb33c2ff1b2df4ac89d6349.
- **QA:** commits 7d84dd3c93a8ca74e1836951560d215da5779483 and c421c346369daf00c8b443300e402070aa193482 updated the machine-dialog harness; a6f78195c84b6c60a7c775a73fd2ef5db4759e5c made transition/event assertions portable across the VM realm; ed377496bd2819e12a5bb9f2c7fbc0ef81ec7069 added active-one-shot/cancelled-sequence mute coverage; 56344baffd03cc5f384cb2173b6a83eaaa8c2ccd added Save Tools post-import/reset focus assertions. Exact-tested-source QA #228 passes 94/94.
- **Owner correction:** Web refreshed C4 integration evidence in b2777bafde065891f19f19db7581be2973b8b69e, 498c24cce6b02707dcbc8399968a93a93b271fd5 and d87f4330fd7361086179f2b9130b72b1ad441bad; C4 remains IN_PROGRESS pending browser/device acceptance.
- **Product direction:** JIHANKI is described in current project docs as one continuous exploratory art-game and memory archive experience. Cabinet Yard is its first authored investigation, not an attached second application. This framing does not expand the frozen two-scene slice.

### Binding architecture and feature freeze

The original index.html cabinet remains the only player-facing application. The physical cabinet is the persistent frame; Yard and Return Channel are scene states inside #screen-content. Longer Pocket, Notebook-history and Save / Status views reuse the existing machine-owned artifact window. No standalone game page, second shell, iframe, separate navigation route or global PLAY launcher was added.

The final feature freeze remains in force: no new region, scene, quest chain, progression system, inventory mechanic, archive redesign, dependency or rendering framework was introduced by Game Design. No world-data or runtime change was necessary.

### Authored world and archive-source reconciliation

The live data/game/world.json at inspected HEAD contains:

- **Two fictional CRT scenes:** cabinet-yard (Cabinet Yard) and machine-interior (Return Channel).
- **Thirteen stable hotspots** across the two scenes; existing IDs and action mappings remain unchanged.
- **Two fictional game objects:** obj-carbon-slip and obj-return-rubbing. Both have empty canonical source-record ID lists.
- **One optional fictional quest:** quest-three-marks, with three deterministic conditions — collect Carbon Slip through the physical MEMORY / PICK UP control; inspect relay-plate; select Listen at return-pipe.
- **One documentary anchor:** canonical photo-02. The normal archive viewer renders inbound related-record cards from photo-107, photo-113 and photo-131 via existing metadata.related edges. Their descriptions support a recurring vending-machine image thread, not proof of a shared physical machine or site.
- **A bounded contextual route:** PHOTO → photo-02 → FOLLOW RETURN TRACE enters/resumes the game inside the original cabinet. This is not a separate registered Memory Trace item; the existing Satyam 1 trace is unrelated and remains outside this encounter.

Physical MEMORY / PICK UP retrieves Carbon Slip; completing the optional Three Marks discovery can add the fictional Return-Channel Rubbing to game-local Pocket/Field Notebook state. Neither is an archive record or purchase receipt. The quest's sound-heard condition records selection of Listen, not proof of audible playback. The written pulse count/pause remains a clue while muted or audio is unavailable. Seating the slip and operating the cooling relay remain optional.

### Field Impression — implemented, owner scope unresolved

The collapsed interpretive composer is implemented in the Field Notebook with a 500-character limit. It calls Systems' recordImpression() API and stores kind visitor-impression, truthLayer interpretive and sourceRecordIds [] in versioned game-local state. Full Notebook history identifies entries as game-local rather than canonical Notes or receipts. It does not mutate archive records, Collection, credits, purchase receipts or stock.

This is not owner approval. JH-OWN-001 must explicitly include or defer Field Impression; until then JH-DES-002 remains BLOCKED. Keep it optional and non-blocking, outside quest conditions, progression gates and documentary facts.

### Action bank, machine dialogs and sound integration

The eight smaller game-action controls remain separate from the eight original archive selectors. The host provides 13 inline SVG glyph templates across 16 scene-specific action mappings; the bank has role=group and accessible name Cabinet game actions. Buttons retain full scene-specific aria-label/title, transparent measured hit areas and responsive cabinet scaling. The group is hidden/aria-hidden and disabled outside valid active game scenes. Source assertions do not prove live visual clarity, touch response, screen-reader announcements or keyboard usability.

The C4 source path is now integrated across Systems and Web. Pocket long-form descriptions, full Notebook history and Save / Status backup/import/reset use the existing machine-owned artifact window; compact previews remain in the CRT. The machine adapter owns state guards, active dialog identity, close/backdrop/Escape/Tab, focus restoration and shared-audio suppression. The host escapes dynamic game/visitor values and does not call private machine functions. The artifact styles are in css/artifact.css. After successful import/reset the host refreshes the Save Tools view and focuses its equivalent new opener. QA tests cover accepted/rejected dialog paths, connected-opener focus return, close/Escape/backdrop, shared mute interruption and the Save Tools focus transfer. Current source/VM test evidence is green, but C4 is not solved until representative browser/device acceptance.

The one shared JIHANKI_AUDIO owner is retained. Web stops/rewinds active one-shots on mute and cancels the remaining event-sequence queue; QA regression coverage verifies the source behavior. Real audible playback, preference persistence, pickup sequence timing, and audio restoration after closing a dialog still need browser/audio-device testing.

### Exact-HEAD verification

Both remote workflows passed on exact tested source HEAD d87f4330fd7361086179f2b9130b72b1ad441bad:

| Check                       |                 Run | Result                                                                                                                                                                               |
| --------------------------- | ------------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| QA baseline                 |  #228 / 46753989740 | **94 tests, 94 passed, 0 failed, 0 skipped, 0 TODO.** Node.js 22; node --test tests/*.test.mjs.                                                                                      |
| Archive/reference validator | #1471 / 46753989889 | **All stages passed.** Game validation: 2 scenes, 2 objects, 1 quest; focused game tests 14/14; interface validation; 361 runtime archive records; current 341-asset media manifest. |

These are remote Actions and source/VM-harness results, not local commands. No real-browser screenshot/session, representative desktop/mobile viewport, touch device, keyboard/focus traversal, screen-reader, visual contrast, audible playback/mute audition or unfamiliar-player 5–10-minute session was performed by Game Design.

### Defects, owner playtest and dependencies

- **P0:** no authored-world/design P0 was identified in the reviewed source. This does not rule out browser-only P0 defects.
- **P1 — integrated acceptance:** JH-UI-001 C1–C4 remain IN_PROGRESS and C5 BLOCKED. Source/automated evidence exists, but representative live browser/device acceptance is outstanding.
- **P1 — QA-owned playtest artefacts:** the current QA report, QA handoff and collaborator playtest guide still lead with older #189/#1429 evidence and the obsolete CRT-disclosure-only panel description. QA must refresh them to #228/#1471 and the current machine-dialog routes before the guide is used as the definitive test procedure.
- **P1 — role handoff reconciliation:** the Systems handoff still says Web adoption and dialog tests are pending; the Sound handoff still describes the old active-one-shot mute behavior; the Web handoff has been refreshed through d87f4330fd7361086179f2b9130b72b1ad441bad but predates this final exact-HEAD workflow pair. Each role owner should refresh its own current handoff. Game Design did not edit those files.
- **P1 — owner scope decision:** JH-OWN-001 remains unresolved; Field Impression must not be described as approved.
- **Coordinator follow-up:** Work Board and Feature Registry still show the earlier audited HEAD 904974a15... and QA #171/#1411. The Integration Coordinator owns their refresh; neither was edited here.
- **P2:** no new content or polish is recommended during the feature freeze.

Owner testing should begin at ordinary JIHANKI home: choose PHOTO, open photo-02, inspect the related-record cards (especially photo-113 and photo-131) without inferring a common machine/site, then choose FOLLOW RETURN TRACE. Explore both scenes; retrieve Carbon Slip with physical MEMORY / PICK UP; inspect relay-plate; select Listen at return-pipe; then decide whether to attempt Three Marks. Confirm Return-Channel Rubbing stays a fictional game reward in Pocket/Notebook only. Distinguish the in-world channel-return hotspot, BACK TO TRACE after archive browsing and physical HOME to normal JIHANKI home.

Exercise all three machine-dialog entries — Pocket details, full Field Notebook history, and Save / Status backup/import/reset — checking open/close, exact scene/panel return, focus restoration, Escape/backdrop/Tab and state/transaction/maintenance guards. Test valid and invalid import, cancel reset and confirmed game-only reset; verify canonical Notes, archive collection, purchase receipts and credits remain unchanged. Confirm the written pulse clue works when muted; do not treat sound-heard as proof a clip played. Use only the QA guide after QA refreshes its stale dialog instructions. For technical recovery use the in-game reset, never clear all localStorage/site data.

### Dependencies and persistent handoff

- **QA Engineer:** update docs/qa/CABINET_YARD_QA_REPORT.md, docs/qa/CABINET_YARD_PLAYTEST_GUIDE.md and docs/agents/handoffs/qa-engineer.md to #228/#1471 and the current dialog/mute/focus tests; replace the obsolete disclosure-only instructions. Keep automated harness, browser/device, screen-reader and audible-playback evidence distinct.
- **Web Developer:** refresh the Web handoff after the current #228/#1471 validation pair; report browser verification when available.
- **Systems Engineer:** refresh the Systems handoff to record Web adapter adoption and QA contract coverage; its current section still states those are pending.
- **Sound Designer:** refresh the Sound handoff to distinguish the earlier mute limitation from the implemented active-one-shot interruption and QA regression; real audible playback still needs audition.
- **Integration Coordinator:** update Work Board, Feature Registry and owner-correction evidence to the current HEAD and run IDs. These are coordinator-owned.
- **Project owner:** decide JH-OWN-001 (include/defer Field Impression) and complete the independent browser/device playtest. No overall project acceptance is claimed.

The registered Work Board status remains JH-DES-001 in-review and JH-DES-002 blocked. Original JH-UI-001 statuses remain C1–C4 IN_PROGRESS and C5 BLOCKED; no item was marked SOLVED or DEFERRED. No PR merge or deployment was performed. This handoff is current for the Game Designer role.

---

## 0.6 Current shared-branch continuation — 2 December 2026

**Role:** Game Designer. No role change.  
**Registered task:** JH-DES-001 — Game Designer handoff and implementation-checklist reconciliation. **Work Board status: in-review.**  
**Related feature IDs:** JH-FTR-002–JH-FTR-008, JH-FTR-013, JH-FTR-018.  
**Locked repository/branch:** `ilyaminineli/jihanki-site` / `game-design` only.  
**Latest shared remote HEAD inspected before this checkpoint:** `8a0089b1980296a553f95cf30950be09feaabe15`.  
**Base HEAD immediately before this Game Designer documentation refresh:** `8a0089b1980296a553f95cf30950be09feaabe15`.  
**Allowed paths:** `docs/design/CABINET_YARD_GAME_DESIGN.md` and `docs/agents/handoffs/game-designer.md`. No other role's paths or coordinator-owned tracking were changed.  
**Local checkout:** unavailable through this session. Reads and writes use the remote GitHub branch; no local `git status`, local test run or clean-working-tree claim is made.

### Branch synchronization and concurrent changes preserved

Since Game Designer commit `18b4505d1a7827d877b76fb4380a4a60fa49dfe2`, the branch added two Sound-owned documentation commits. The current HEAD `8a0089b` is two commits ahead of that design commit; the compare lists only:

- `docs/sound/CABINET_YARD_SOUND_DESIGN.md`
- `docs/agents/handoffs/sound-designer.md`

No Game Designer-owned file, runtime, authored world data or QA test source changed in those commits. The Sound handoff records the current sound cue contract, the owner-approval boundary and the outstanding real-browser audible/mute audition. Those contributions were preserved.

The registered Work Board assignments remain unchanged: **JH-DES-001 is in-review; JH-DES-002 remains blocked by JH-OWN-001**. No new Game Designer task is registered, so this checkpoint continues JH-DES-001 rather than inventing a new task or expanding scope.

### Binding architecture and owner-correction review

Re-read `docs/project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md`, `docs/README.md`, the Work Board, Feature Registry, owner-correction index and the complete applicable **JH-UI-001 — Machine Mode, HOME Lifecycle and CRT Integration** brief.

The project-owner contract remains binding: the original `index.html` JIHANKI cabinet is the only player-facing application. The cabinet remains the persistent frame; gameplay remains inside the existing CRT/screen. No standalone `game.html`, second shell, iframe, new browser destination or global PLAY launcher is part of the design.

JH-UI-001 still records **C1 IN_PROGRESS, C2 IN_PROGRESS, C3 IN_PROGRESS, C4 IN_PROGRESS and C5 BLOCKED**. Its original ledger remains authoritative; this documentation refresh does not change any correction status. The main unresolved design-adjacent dependency is C4's public machine-owned dialog adapter/accepted compact-CRT alternative. The Web host must not access private `openSystemPanel()`, directly toggle `#artifact`, or create a duplicate modal.

### Authored content / design-source reconciliation

The current runtime uses the combined `data/game/world.json` (rather than the older prompt's three separate world/object/quest JSON filenames). I parsed the current file and confirmed that the design still aligns with it:

- Two fictional scenes: `cabinet-yard` and `machine-interior` (presented as Return Channel).
- Thirteen stable hotspots across those two scenes.
- Two fictional objects: `obj-carbon-slip` and `obj-return-rubbing`; neither invents a canonical archive source record.
- One optional quest, `quest-three-marks`, with exactly three conditions: collect `obj-carbon-slip`, inspect `relay-plate`, and select Listen at `return-pipe`.
- The canonical contextual documentary anchor remains `photo-02`.
- HOME exits game mode to ordinary JIHANKI home without clearing the game save; BACK TO TRACE restores the game view after archive browsing; `channel-return` is a separate in-world transition to Yard.

The `sound-heard` condition records the authored Listen interaction. It must not be documented as proof that the visitor actually heard audible output. The Sound handoff confirms that written information remains available and mute/blocked sound must not block progression.

No content or runtime change was necessary. The existing two-scene/three-condition slice remains frozen pending owner decisions and acceptance; no new scene, object, quest, progression gate, archive fact or UI feature was added.

### Exact-HEAD automated verification

- QA baseline **#182 / run ID `46747680592`**, exact HEAD `8a0089b1980296a553f95cf30950be09feaabe15`: **90 passed, 0 failed, 0 skipped, 0 TODO**. The Actions log confirms `node --test tests/*.test.mjs` on Node.js 22.
- Archive/reference validator **#1422 / run ID `46747680280`**, same exact HEAD: all stages passed. Logs confirm game validation, interface validation, archive integrity for **361 runtime records** and current media manifest of **341 assets**.
- These are GitHub Actions results, not local test execution or browser/device acceptance. No browser screenshot/session, touch-device, keyboard traversal, screen-reader, contrast, audible playback or unfamiliar-player test was performed by Game Design.

### Cross-role status / handoff

- **QA:** its tests and latest QA-owned artefacts remain outside Game Designer ownership. The latest exact-HEAD suite and archive validator are green (#182/#1422). No QA file was changed.
- **Sound:** the shared cue mapping is documented and exact-head CI is green. Real-browser playback, sound balance, shared mute persistence and one-shot mute-tail audition remain outstanding. No Sound file was changed.
- **Web / Systems:** C4 still depends on a public machine-owned dialog adapter or explicit accepted compact-CRT decision, with close/return/focus contract. No implementation path was duplicated by Game Design.
- **Integration Coordinator:** Work Board and Feature Registry remain coordinator-owned and still contain older QA evidence references (#171/#1411). The Coordinator should align the audited HEAD and exact QA/archive evidence to `8a0089b` / #182 / #1422. No shared tracker was edited.
- **Project owner:** JH-OWN-001 must explicitly include or defer the existing Field Impression composer. Its presence in the host and game-save API is not approval. JH-DES-002 remains blocked; the composer must stay optional and non-blocking, outside Three Marks, progression and canonical archive data.
- **Owner acceptance:** real-browser/device testing for C1–C5 remains open. No item is SOLVED or DEFERRED.

### Continuation boundary

Continue only JH-DES-001 in the two Game Designer-owned paths unless the Integration Coordinator registers another task. Do not modify `data/game/world.json` or other role-owned files under this documentation-only task. Preserve all stable IDs, truth layers, scene routes and the single-cabinet architecture. Do not mark owner corrections solved from documentation or CI alone.

---

## 0.5 Continuation checkpoint — 2 December 2026

**Role:** Game Designer  
**Active task:** JH-DES-001 — handoff and implementation-checklist reconciliation. **Status: in-review.**  
**Features in scope:** JH-FTR-002–JH-FTR-008, JH-FTR-013 and JH-FTR-018.  
**Locked repository / branch:** `ilyaminineli/jihanki-site` / `game-design` only.  
**First remote HEAD inspected this session:** `595e906ab33365f901181ec77fb2eb8b9714b76c`.  
**Base HEAD immediately before the Game Designer documentation write:** `7fe64b8161a7540ea2965ee586ee39f1094a993b`.  
**Allowed paths:** `docs/design/CABINET_YARD_GAME_DESIGN.md` and `docs/agents/handoffs/game-designer.md` only. No runtime, test, QA, Web, Systems, Sound, Work Board, Feature Registry or owner-correction ledger files were edited.  
**Local checkout:** unavailable. All repository reads and the branch write use the connected GitHub repository API; no local `git status`, local test run or clean-working-tree claim is made.

### Shared branch changes preserved during this continuation

The remote branch advanced while being inspected. These commits were fetched and preserved before the Game Designer write:

- `47c19329d2b7c0976212183c38f7f2c841409b2d` — QA added the focused operation-cue assertion in `tests/soundscape-handoff.test.mjs`.
- `cb8fb4f81a3b07e1770747a699be1a897bf98eaa` — Web refreshed its own handoff; no Game Designer-owned file changed.
- `162ae890eee72050f83bbe4b02109b3012df3047` — QA corrected the operation-cue test's function-boundary marker; only the QA-owned test changed.
- `453f9ffa4d654e49b645a01691b12945cccf874b` — Web added its QA follow-up to the Web handoff.
- `111c919133468152ddf74c427d493a8af05cd88a` — QA refreshed the current QA report.
- `2086a41039a8279b9a0249109c72255bac51dfcb` — QA refreshed the owner playtest guide.
- `7fe64b8161a7540ea2965ee586ee39f1094a993b` — QA refreshed its persistent role handoff.

The initial operation-cue test attempt failed in runs #173/#174 because the function-boundary marker used a literal backslash-n. QA corrected the QA-owned test; the exact-HEAD run #179 now passes. No QA, Web, Systems or Sound files were edited by Game Design.

### Repository and authored implementation state

- The only player-facing environment remains the original JIHANKI cabinet at `index.html`; access is PHOTO → canonical documentary record `photo-02` → FOLLOW RETURN TRACE → CRT scene. No second game shell or page is used.
- `data/game/world.json` remains unchanged in this continuation: two fictional scenes (`cabinet-yard`, `machine-interior` / Return Channel), thirteen stable hotspot IDs, two fictional object IDs and optional `quest-three-marks`.
- Three Marks still has exactly three completion conditions: collect `obj-carbon-slip`, inspect `relay-plate`, and select Listen at `return-pipe`. Selecting Listen is what the `sound-heard` condition records; audible playback is not required. The slip-slot and cooling-switch interactions remain optional.
- The only canonical archive anchor is `photo-02` (Documentary). Scenes, Carbon Slip, Return-Channel Rubbing and Three Marks remain Fictional. Field Impression is Interpretive and stored only in game-local state.
- The original eight archive selectors remain distinct from the eight small scene-mapped game-action controls. Their measured 904 × 1656 coordinate model, transparent hit areas, inline pictograms, native accessible names and visibility rules are unchanged. This continuation changes no control, DOM ID, handler, coordinates or responsive rule.
- Physical HOME exits game mode to normal JIHANKI home while preserving the game save. BACK TO TRACE returns from temporary archive browsing to the saved game view. The in-world `channel-return` hotspot transitions from Return Channel to Yard. These behaviours must remain distinct.
- Compact CRT disclosures exist, but C4 still depends on a machine-owned public dialog adapter for long-form content. The private `openSystemPanel()` must not be called directly; do not manipulate `#artifact` or add a second modal.

### Owner-correction research and status

Reviewed `docs/implementation/owner-correction-briefs/README.md` and the complete applicable brief **JH-UI-001 — Machine Mode, HOME Lifecycle and CRT Integration**. It is the only indexed owner-correction brief. Its original ledger remains authoritative:

- C1 — HOME lifecycle: **IN_PROGRESS**.
- C2 — round-control pictograms: **IN_PROGRESS**.
- C3 — CRT visual parity: **IN_PROGRESS**.
- C4 — compact CRT and machine-window reuse: **IN_PROGRESS**.
- C5 — integrated acceptance: **BLOCKED**.

No correction is SOLVED or DEFERRED. Browser/device evidence at representative desktop and mobile sizes remains necessary; automation and documentation updates do not solve visible UI corrections.

**JH-DES-002 / JH-OWN-001:** the optional Field Impression composer and Systems `recordImpression()` API are already implemented in current host/engine source. The project owner has not decided whether the feature belongs in the frozen vertical slice or should be deferred. Keep JH-DES-002 **BLOCKED**. It must not become a Three Marks condition, progression gate or canonical archive fact.

### Exact verification at the latest branch HEAD

- QA baseline **#179 / run ID `46746839376`**, exact current commit `7fe64b8161a7540ea2965ee586ee39f1094a993b`: **90 tests passed, 0 failed, 0 skipped, 0 TODO**. GitHub Actions log confirms command `node --test tests/*.test.mjs` on Node.js 22.
- Archive/reference validator **#1419 / run ID `46746839345`**, same exact commit: all stages passed. Logs confirm JavaScript syntax, game validation, interface validation, archive integrity for **361 runtime records**, and a current **341-asset** media manifest.
- The failed #173/#174 attempts were fixed in QA commit `162ae890`; #179 is the latest verified suite. This was a QA test-source correction, not a game-runtime fix.
- I parsed the remote `data/game/world.json` and checked both scene IDs, all thirteen hotspot IDs, both object IDs, the optional quest ID and its exact three conditions, the `photo-02` archive anchor and HOME/BACK TO TRACE orientation. This was a source-content check, not a run of the repository validator.
- No local Node test, real-browser session, desktop/mobile viewport capture, touch-device, keyboard traversal, screen-reader, contrast, audible-playback or unfamiliar-player test was performed by Game Design.

### PR and cross-role dependencies

- PR #18 remains closed, draft-marked and unmerged. Its head is `docs/art-game-direction-and-milestones` at `902f66a8ef3a7b7607106f9d304f84dc355f50a8`, not `game-design`; it is historical review context only. No PR, merge or deployment was made.
- The Integration Coordinator owns Work Board and Feature Registry updates; neither was edited. JH-DES-001 remains **in-review**; JH-DES-002 remains **blocked**. The shared board and Feature Registry still cite older QA evidence (run #171/#1411); these coordinator-owned references need alignment to #179/#1419.
- QA has refreshed the QA report, playtest guide and persistent QA handoff, but their latest evidence headers still cite #175/#1415. The current exact-HEAD Actions evidence is now #179/#1419; QA/Coordinator should align those references without changing the test scope.
- The QA report, QA playtest guide and Feature Registry describe Field Impression as implemented with owner scope pending. An older P1 statement remains only in the QA report's explicitly superseded historical section.
- The current Web handoff's QA follow-up cites #175/#1415; Web owns any subsequent refresh of that reference.
- Systems/Web own the public machine-dialog adapter dependency for C4. Project owner owns JH-OWN-001 and the independent browser/device acceptance.

### Continuation rules

1. Continue only JH-DES-001 within the two allowed Game Designer paths unless a new task is registered.
2. Preserve the current world IDs, quest conditions, truth layers and single-cabinet architecture. Do not change `data/game/world.json` under this documentation-only continuation.
3. Do not edit QA tests/reports, Web/Systems/Sound implementation, coordinator-owned files or the original JH-UI-001 ledger.
4. Do not mark JH-UI-001 corrections or JH-DES-002 solved; visible UI acceptance and the owner scope decision remain open.
5. Before another write, re-fetch the locked `game-design` HEAD and use an expected-HEAD, fast-forward-only update. The resulting commit SHA for this continuation is included in the session closeout.

---

## 0.4 Final-round completion — current CI reconciliation and remaining owners (1 December 2026)

**Role:** Game Designer  
**Final contribution status:** **READY WITH KNOWN LIMITATIONS** for independent owner playtest. This is not integrated browser/device acceptance, overall project sign-off or release approval.  
**Repository:** `ilyaminineli/jihanki-site`  
**Locked branch:** `game-design` only  
**Final-round starting HEAD:** `8173f1ae52598a0f1f455703a47a8500a699129d`  
**Shared HEAD inspected immediately before this handoff update:** `376232ac021858ee893c772ba37e0fa0c1b834ea`  
**Initial 0.4 handoff commit:** `cb7fe81af69af80a91b2040fb572845dd7a2c95d` (the final metadata refresh follows this commit).  
**Latest runtime/test CI source snapshot:** `d9d6b142dd07ae7e5867fac4ebdde93a390e462f`  
**Game Designer-owned design specification commit:** `376232ac021858ee893c772ba37e0fa0c1b834ea`  
**Previous Game Designer stabilization commits:** link fixes `fb3501cb14d214773098e763d9d17eb9d3495e73` and `f7ef9ce3a97c2fed348abc281aa59f64fba26a54`; final handoff updates `c2aff9657c5b936ab5e4fb831a797c9c2b5a20e7` and `c8ffa92f0d656bf4f0e39fe879899d092bfb373e`.  
**Local checkout:** unavailable; this work used remote GitHub source inspection and branch-targeted writes. No local `git status`, local test execution or clean-working-tree claim is made.

### Final-round Game Designer work

1. **Archive validator defects fixed:** the relative Owner-Correction Briefs index links in `docs/design/research/LIMINAL_ART_GAME_REFERENCE_STUDY.md` and `docs/design/templates/ART_GAME_MECHANIC_DESIGN_TEMPLATE.md` now resolve to `../../implementation/owner-correction-briefs/README.md`. The exact design commits are listed above. The subsequent successful archive validator run #1405 confirms Markdown relative links/anchors passed on source snapshot `d9d6b142`.
2. **Design specification reconciled:** `docs/design/CABINET_YARD_GAME_DESIGN.md` was updated in commit `376232ac021858ee893c772ba37e0fa0c1b834ea`. It now records the current control-bank implementation, completed QA accessibility assertions, exact successful CI evidence, current C1–C5 statuses and remaining browser/device acceptance. It no longer says that the old NOTEBOOK assertion is still failing or that the SVG/accessibility assertions are missing.
3. **Feature freeze preserved:** no new scenes, objects, quests, progression, game modes, dependencies or runtime behaviour were introduced. The combined authored data remains `data/game/world.json`; the design's two scenes, thirteen hotspots, two objects and three-condition optional quest remain unchanged.
4. **Persistent handoff:** this file records the final state, evidence, ownership boundary, playtest entry/reset and next-owner actions.

### Exact latest automated evidence

The current owner-correction brief records QA baseline run **#165 / ID `46735463025`** and archive/reference validator run **#1405 / ID `46735463064`**, both on runtime/test source commit `d9d6b142dd07ae7e5867fac4ebdde93a390e462f`. I independently inspected their completed GitHub Actions jobs and logs:

- QA job `142958003142`: **89 tests, 89 passed, 0 failed, 0 cancelled, 0 skipped, 0 TODO**. Its regression step completed successfully.
- Archive job `142958003404`: all stages succeeded, including JavaScript syntax, Cabinet Yard world/game-state validation, interface hierarchy/shell geometry, archive/reference integrity and media manifest. The log reports **361 runtime archive records** validated and a current manifest of **341 assets**. The archive/reference stage reports `JIHANKI integrity check passed`.
- The link repair commits are explicitly recognized in the owner-correction ledger as the fix for the earlier archive run #1394 failure.

After `d9d6b142`, the shared branch added only role handoff / owner-ledger documentation changes and this Game Designer design-document reconciliation; no runtime or QA test source changed. The latest branch HEAD inspected before this handoff update is therefore `376232ac...`, while the latest tested runtime/test source snapshot remains `d9d6b142...`. These CI results do not certify real-browser, physical-device, screen-reader, visual-contrast, audible playback or unfamiliar-player behaviour. No local commands were run by Game Design.

### Authored content and integration state

- `cabinet-yard` and `machine-interior` remain the only authored scenes; the Return Channel connects back to Yard through `channel-return`.
- The canonical PHOTO entry still resolves to archive record `photo-02`, “A single machine under shelter”. It is Documentary. The scenes, Carbon Slip, Return-Channel Rubbing and Three Marks are Fictional. Field Impression is Interpretive and game-save-only.
- `quest-three-marks` remains optional. Its only completion conditions are: collect `obj-carbon-slip`, inspect `relay-plate`, and select Listen at `return-pipe`. The written Listen response carries the information; audible sound is not a prerequisite. The repeat-safe engine grants `obj-return-rubbing` and one fictional discovery note.
- Physical HOME exits game mode to ordinary JIHANKI home while preserving game save. BACK TO TRACE restores the previous in-mode game view after archive browsing. The Return Channel `channel-return` hotspot is a separate in-world scene transition.
- The eight original tall archive selectors remain distinct from the eight small icon-only game-action controls. QA source assertions now cover the complete per-scene accessible names, decorative non-focusable SVGs, 13 glyph templates and 16 action mappings.
- Compact scene, Pocket, Notebook and Save/Status disclosures exist in the original CRT. The machine API still does not expose the private `openSystemPanel()` as a public game-panel dialog adapter. The Web host correctly avoids manipulating `#artifact` directly or creating a second modal.

### Owner-correction ledger — do not mark solved prematurely

The mandatory index and complete relevant brief **JH-UI-001 — Machine Mode, HOME Lifecycle and CRT Integration** were reviewed. Its latest per-item ledger remains:

| Correction                                | Status          | Outstanding acceptance                                                                                                         |
| ----------------------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| C1 — HOME lifecycle                       | **IN_PROGRESS** | Real-browser HOME/Escape, transaction/maintenance rejection, save preservation and re-entry checks                             |
| C2 — Round-control pictograms             | **IN_PROGRESS** | Real-browser icon clarity, native focus, keyboard, touch-target and screen-reader checks                                       |
| C3 — CRT visual parity                    | **IN_PROGRESS** | Native-CRT contrast/readability and representative desktop/mobile evidence                                                     |
| C4 — Compact CRT and machine-window reuse | **IN_PROGRESS** | Compact CRT source exists; public machine-owned dialog adapter, close/return/focus contract and browser/device evidence remain |
| C5 — Integrated acceptance                | **BLOCKED**     | Depends on C1–C4 and recorded integrated browser/device evidence                                                               |

No correction is SOLVED by this Game Designer update. The successful automated runs prove the source/test and archive validation scopes only.

**JH-OWN-001 remains BLOCKED:** the project owner must explicitly decide whether the existing optional Field Impression composer belongs in this frozen slice or is deferred. If included, it should remain optional and non-blocking, never a Three Marks condition, progression gate or canonical archive record. **JH-DES-002 remains blocked** until that decision exists.

### Remaining work that belongs to other owners

- **QA Engineer:** `docs/qa/CABINET_YARD_QA_REPORT.md`, `docs/qa/CABINET_YARD_PLAYTEST_GUIDE.md` and `docs/agents/handoffs/qa-engineer.md` still show the older baseline #154/#151 and still say the two documentation links fail. They must be reconciled with run #165 (`46735463025`, 89/89) and archive run #1405 (`46735463064`, success). Preserve the honest statement that real-browser/device acceptance has not been completed. The QA role owns all three files; Game Design did not edit them.
- **Integration Coordinator:** `docs/agents/WORK_BOARD.md` still labels JH-DES-001 as a placeholder/handoff refresh needed, JH-QA-001 as only 82/82 with no current baseline, JH-QA-002 as unfinished old workflow filters, and JH-SYS-001 / JH-SND-001 as stale handoffs. `docs/agents/FEATURE_REGISTRY.md` still describes the old CRT palette and visible microtext as current defects, claims HOME still returns to Yard, and claims no Field Impression route exists. The Owner-Correction Briefs index also still says JH-UI-001 is “ready for specialist assignment”, despite its active C1–C5 ledger. These are coordinator-owned tracking/index files and were not edited by Game Design.
- **Web / machine API owner:** C4 needs a public machine-owned dialog adapter with an explicit open/close contract, exact prior scene/panel restoration, focus restoration and Escape/audio suppression. Do not bypass the private `openSystemPanel()`, touch `#artifact` directly or create a second modal.
- **Project owner:** complete JH-OWN-001 and JH-OWN-002. No agent should mark owner acceptance completed on the owner's behalf.
- **Sound / QA:** the Sound handoff still identifies a P2 in-flight one-shot tail after mute and missing explicit host call-count coverage for the accepted/rejected/unflagged `operate` cue. Sound owns audio design/source; QA owns its assertions. Browser audio audition is still needed.

### Owner playtest instructions

Use the QA-owned `docs/qa/CABINET_YARD_PLAYTEST_GUIDE.md` after QA refreshes its baseline header:

1. Update the shared branch: `git checkout game-design` then `git pull --ff-only origin game-design`.
2. From repository root: `python -m http.server 8000` (Windows may use `py -m http.server 8000`).
3. Open `http://localhost:8000/`. Remain in the original `index.html` cabinet; do not open `game.html` as a player-facing game entry.
4. Enter with PHOTO → `photo-02` → FOLLOW RETURN TRACE.
5. Test HOME versus BACK TO TRACE, Return Channel → Yard, game save/re-entry, Carbon Slip repeat-safety, the optional Three Marks discovery, all sixteen scene-specific action mappings, archive selector and transaction arbitration, CRT disclosures, keyboard/touch/focus, reduced motion and shared audio/mute.

Reset only game progress using **SAVE / STATUS → RESET GAME SAVE**. Do not clear all site storage. The game-only keys documented in the QA guide are `jihanki.game-engine.save.v1`, `jihanki.game-engine.backup.v1` and `jihanki.game-engine.recovery.v1`. After changing commits, hard reload; unregister only the JIHANKI service worker if an old shell persists.

### Deferred improvements — recommendations only, not approved work

These are post-playtest candidates, not part of the frozen implementation round:

1. **Finish C4 through a formal machine-owned panel adapter.** Define panel ownership, open/close lifecycle, return-to-exact-scene behaviour, keyboard focus restoration and Escape/audio suppression before moving long-form Notebook, Pocket or Save tools out of the CRT.
2. **Run a structured first-time discoverability test.** Observe whether an unfamiliar visitor finds PHOTO → `photo-02` → FOLLOW RETURN TRACE without coaching, recognises the two physical button banks and can leave safely. Only change labels/layout where observed confusion justifies it.
3. **Improve action-bank comprehension from evidence.** After desktop/mobile touch tests, consider a lightweight in-machine pictogram legend or focus/pressed feedback only if people cannot infer the abstract glyphs; avoid restoring microtext to the small physical faces.
4. **Close the accessibility/audio tail.** Add real keyboard and screen-reader traversal evidence, check contrast at representative sizes, and consider cancelling in-flight one-shots on mute only if the owner/audio design considers the current short tail unacceptable.
5. **Resolve Field Impression scope before polishing it.** Keep the current affordance optional if approved; otherwise formally defer and remove it from the slice in a coordinated, owner-approved change. Do not let it delay the core exploration path.

No suggestion above is implemented or scheduled by this handoff.

**Final recommendation:** Game Design is **READY WITH KNOWN LIMITATIONS** for independent manual owner playtest. Both known documentation-link failures are fixed and the later CI confirms the runtime/test snapshot passes 89/89 plus archive/reference/media validation. The overall Cabinet Yard application remains **NOT YET ACCEPTED** until the owner has completed the manual browser/device playtest and the outstanding correction/decision gates are resolved.

---

## 0.3 Final integration round — design stabilization and owner playtest preparation (1 December 2026)

**Role:** Game Designer  
**Final role status:** **READY WITH KNOWN LIMITATIONS** — authored content and design documentation are reconciled with the current runtime source; owner/browser/device acceptance remains outstanding. This is not an overall project readiness or release sign-off.  
**Repository:** ilyaminineli/jihanki-site  
**Locked branch:** game-design only  
**Starting shared HEAD inspected for this round:** 8173f1ae52598a0f1f455703a47a8500a699129d  
**Latest shared HEAD inspected before this handoff refresh:** b718559b9e488c05a62a8d7c89d9cee50fb48085  
**First final-round handoff commit:** c2aff9657c5b936ab5e4fb831a797c9c2b5a20e7 (this handoff's stabilization/playtest update; the current metadata refresh follows it).  
**Local checkout:** unavailable. Work used remote GitHub source inspection and branch-targeted writes; no local git status or clean-working-tree claim is made.

### Work completed in this final round

- Fixed the Owner-Correction Briefs index link in docs/design/research/LIMINAL_ART_GAME_REFERENCE_STUDY.md (line 279). The relative path now correctly traverses from docs/design/research/ to docs/implementation/owner-correction-briefs/README.md. Commit: fb3501cb14d214773098e763d9d17eb9d3495e73.
- Fixed the same broken relative link in docs/design/templates/ART_GAME_MECHANIC_DESIGN_TEMPLATE.md (line 71). Commit: f7ef9ce3a97c2fed348abc281aa59f64fba26a54.
- Re-fetched both files after the writes and confirmed each corrected path targets the existing owner-correction index. The latest archive validator run known to this role (run #1394 / 46732669642, source SHA 95876aceb51e0f154372ef2df24359e9cd61a94d) failed on exactly these two links. The path corrections are committed, but the validator has not been rerun after them; do not claim archive validation is green yet.
- No new scene, object, quest, progression mechanic, game mode, dependency or runtime implementation was added. The main design specification and authored world data were re-fetched and checked; neither required another content change in this round.

### Current authored-slice verification

- The authoritative combined content file remains data/game/world.json. It contains two scenes (cabinet-yard and machine-interior), thirteen hotspots, two fictional game objects and one optional fictional quest (quest-three-marks). Do not create separate game-world, game-objects or game-quests duplicates.
- Scene exits point to existing scenes in both directions. The Yard service-seam enters machine-interior; Return Channel channel-return returns to cabinet-yard. The canonical photo-two hotspot references photo-02, which remains present in data/archive.js as “A single machine under shelter”.
- The quest has exactly three deterministic completion conditions: collect obj-carbon-slip, inspect relay-plate, and select Listen at return-pipe. The corresponding collect, inspect and listen spots exist in the authored scenes. Engine source records those actions in inventoryObjectIds, inspectedSpotIds and heardSpotIds respectively; compare checks all required conditions before granting obj-return-rubbing and the fictional discovery note.
- The engine source makes repeated collection repeat-safe and prevents a completed comparison from granting the reward again. Seating slip-slot and operating cooling-switch are optional, not quest requirements. The sound-heard condition records selection of the written Listen interaction; it does not claim audible playback and does not make sound essential to progress.
- Both authored scene orientation strings now distinguish physical HOME (exit game mode to ordinary JIHANKI home while preserving save) from BACK TO TRACE (restore the in-mode game view after archive browsing). Return Channel’s channel-return hotspot remains the distinct in-world route back to Yard.
- Truth boundaries remain explicit: photo-02 is Documentary/canonical; authored scenes, objects and reward are Fictional; visitor Field Impression is Interpretive and game-save-only. No game content changes canonical Notes, archive records, collection, credits, purchase receipts or stock.
- The single-application requirement remains binding: ordinary JIHANKI home → PHOTO → photo-02 → FOLLOW RETURN TRACE enters the Yard inside the original cabinet CRT. No separate game shell or page is approved.

These checks were performed by remote source inspection and cross-reference, not by executing scripts/validate-game.mjs or the engine tests locally. The latest documented QA baseline remains run #154 / 46732669654: 89 passed, 0 failed, 0 skipped, 0 TODO on source SHA 95876aceb51e0f154372ef2df24359e9cd61a94d. It is GitHub Actions regression evidence, not browser/device acceptance and it predates the documentation corrections and later test-description-only change.

### Owner corrections and unresolved blockers

The mandatory index and the full relevant brief JH-UI-001 — Machine Mode, HOME Lifecycle and CRT Integration were reviewed again. The per-item ledger in the original brief remains authoritative:

| Item                              | Current status | Designer interpretation                                                                                                                                                                                       |
| --------------------------------- | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| C1 — HOME lifecycle               | IN_PROGRESS    | Authored HOME wording is aligned; machine-host/browser re-entry acceptance remains outstanding.                                                                                                               |
| C2 — Round-control pictograms     | IN_PROGRESS    | The design mapping remains the existing eight-control bank and its scene-specific actions; Web source and QA source assertions exist, but browser visual/focus/keyboard/touch acceptance remains outstanding. |
| C3 — CRT visual parity            | IN_PROGRESS    | Source uses existing monochrome tokens; contrast and side-by-side browser evidence remain outstanding.                                                                                                        |
| C4 — Compact CRT and module reuse | IN_PROGRESS    | Compact in-CRT disclosures exist. The machine-owned public dialog adapter, including close/return/focus contract, is still not exposed; no second modal or direct private #artifact manipulation is approved. |
| C5 — Integrated acceptance        | BLOCKED        | Depends on C1–C4 and exact-head browser/device evidence.                                                                                                                                                      |

No correction item is marked SOLVED by this role. In particular, corrected authored wording does not by itself solve the HOME lifecycle correction.

JH-OWN-001 remains BLOCKED: the project owner has not decided whether the already-present Field Impression composer belongs in this frozen slice or is deferred. If approved, the design recommendation remains optional and non-blocking; it must not become a Three Marks condition, progression gate or canonical archive fact. JH-DES-002 remains blocked pending that owner decision.

### Cross-role reconciliation required (not edited here)

- The shared Work Board and Feature Registry contain older statements that contradict the current source: JH-DES-001 still says the designer handoff is a placeholder; JH-QA-001 still cites an older 82/82 baseline; JH-QA-002 still says the workflow watches obsolete flat documentation paths; Feature Registry rows JH-FTR-004 and JH-FTR-006 describe superseded CRT palette/text-label defects; JH-FTR-010 describes the old HOME return; JH-FTR-018 says no Field Impression route exists although the current host and engine expose one. The Integration Coordinator owns reconciliation of these files and the owner-correction index summary. Game Design did not edit them.
- The QA report/playtest guide and QA handoff are QA-owned. QA should rerun the archive validator after the two design-link fixes, update its evidence, and retain the distinction between automation and browser/device acceptance.
- Web’s current handoff records C1–C4 as in progress and C5 blocked. C4 remains dependent on the machine-owned public dialog adapter; Game Design does not own js/machine.js or the Web host/CSS.
- Systems’ current source has recordImpression() and the game-local save contract, but JH-OWN-001 remains a product-scope decision. Systems owns its engine and handoff; Game Design has not requested a duplicate API.
- Sound’s handoff is READY WITH KNOWN LIMITATIONS and records cue mapping against the shared JIHANKI audio owner. Audible playback, shared mute and device verification remain outside this role’s evidence.

### Owner playtest entry and safe reset

Use the QA-owned docs/qa/CABINET_YARD_PLAYTEST_GUIDE.md. Its current quick-start instructions are:

1. Update the shared branch: git checkout game-design; git pull.
2. From the repository root start the static server: python -m http.server 8000 (Windows: py -m http.server 8000). No package install or build step is required.
3. Open http://localhost:8000/ and stay in index.html. Do not open game.html as the game entry.
4. In the original cabinet select PHOTO, open photo-02, then activate FOLLOW RETURN TRACE in the record viewer. Only the CRT content should change.

To reset only game progress, use SAVE / STATUS inside the CRT → RESET GAME SAVE → confirm. The technical recovery keys are jihanki.game-engine.save.v1, jihanki.game-engine.backup.v1 and jihanki.game-engine.recovery.v1. Do not clear all local storage or site data; that risks unrelated archive preferences/state. After updating to a newer commit, hard-reload; unregister only the JIHANKI service worker if the old app shell persists.

Owner should pay particular attention to HOME versus BACK TO TRACE, re-entry/save preservation, channel-return, the two-scene action mapping, the 3-condition optional discovery and repeat-safe reward, Field Impression scope/visibility, archive selector and transaction arbitration, CRT readability, keyboard focus, touch targets, reduced motion, mute and whether any sound overlaps. No unfamiliar-player pacing or real-device test has yet been performed by Game Design.

### Verification boundary and remaining issue classification

- Commands run by Game Design: none. No local checkout was available, so no Node test command, scripts/validate-game.mjs, browser automation, git status or device test is claimed.
- External QA evidence: GitHub Actions baseline run #154 / 46732669654 at 95876aceb51e0f154372ef2df24359e9cd61a94d — 89/89 automated tests. Archive validator run #1394 / 46732669642 at the same source SHA — failed on the two design-document links now corrected; rerun pending.
- Browser, representative desktop/mobile viewport, touch-device, keyboard, screen-reader, contrast, audible playback and unfamiliar-player verification were not performed by this role.
- No new design-owned P0 or P1 gameplay/content defect was found by the source audit. No new P2 polish item was introduced. The unresolved archive-validator rerun and C1–C5 browser/device gates are acceptance limitations, not claims of a passing full application.

**Recommendation:** Game Design contribution is READY WITH KNOWN LIMITATIONS for the owner’s independent manual playtest. The game design slice is source-consistent and the two known design-document path defects are fixed. The overall Cabinet Yard application remains unverified for browser/device acceptance; do not call the entire project complete, fully verified or release-ready.

---

# Game Designer — Persistent Role Handoff

## 0.2 Continuation update — compact CRT, shared QA and current branch state (1 December 2026)

**Latest shared branch HEAD inspected before this handoff update:** `7a19f9c0b005f15d8105bed8f918fdadaedf4575`. This HEAD includes the Game Designer correction/design updates, Web compact-panel host/CSS source, owner-ledger C4 status update, QA icon/accessible-name fixes, QA workflow trigger update, and Systems/Sound handoff updates. No other role's files were changed by Game Design.

**Current Game Designer commits**

- `8c3dabad01f7f0fad075491866eb590fe3d9054f` — changed only `data/game/world.json`: corrected both physical-HOME orientation strings while preserving all scene/hotspot/object/quest IDs and the three quest conditions.
- `0a32f4a5d6da600dbaa3dd64c880f062dd45811d` — updated the design document's source-status paragraph for the authored-data correction.
- `004b12613e0c4ca434ad518ff3afb8cbc4712796` — recorded Web's compact CRT source status and C4 placement boundary in the design document.
- `d7f0b037935397710ddebd3bc246bcfb32a34fba` — aligned design-document C4 status with the owner-correction ledger (**IN_PROGRESS**).

**C4 implementation boundary**

- Web host commit `e1c622a3d6c5d1bfeb7c7a1332b13ccd083ad291` and CSS commit `80ea6391e1edec150fb6e8aa514395c7de10f6b9` provide compact CRT presentation: READ ORIENTATION disclosure; Pocket item descriptions under INSPECT OBJECT; two recent Notebook entries with collapsible earlier history and Field Impression composer; Save / Status scope and tools in disclosures; sticky return controls; and removal of the duplicate in-CRT panel action row.
- The current machine API does **not** expose `openSystemPanel()`, which remains private inside `js/machine.js`. The Web handoff explicitly says not to toggle `#artifact` directly or implement a second modal. Long-form game panels therefore remain in the CRT for now.
- JH-UI-001-C4 is **IN_PROGRESS** in the original correction ledger, not SOLVED. The next requirement is a machine-owned public dialog adapter/API with clear ownership, open/close behavior, prior game scene/panel context and focus restoration, followed by browser/device acceptance. Game Design has documented the content placement contract; it does not own the machine API.

**Current CI evidence**

- GitHub Actions run `46732213246`, branch HEAD `7a19f9c0b005f15d8105bed8f918fdadaedf4575`: **89 tests, 89 passed, 0 failed, 0 skipped, 0 TODO**. This run includes the refreshed QA report and is the latest completed QA baseline inspected for this handoff.
- Archive/reference integrity run `46732213201` on the same HEAD failed on two relative links outside the files changed in this Game Designer continuation:
  - `docs/design/research/LIMINAL_ART_GAME_REFERENCE_STUDY.md:279` → `../implementation/owner-correction-briefs/README.md` (target does not exist);
  - `docs/design/templates/ART_GAME_MECHANIC_DESIGN_TEMPLATE.md:71` → the same unresolved relative target.
    Report these to the relevant document owner / Integration Coordinator rather than editing unrelated files here.
- This role did not execute a local test or validator command and did not perform real-browser/device/screen-reader/unfamiliar-player acceptance. The CI result is external repository evidence, not a claim of manual testing.

**Tracking boundary:** the owner-correction ledger remains C1 **IN_PROGRESS**, C2 **IN_PROGRESS**, C3 **IN_PROGRESS**, C4 **IN_PROGRESS**, C5 **BLOCKED**. JH-DES-002 remains **BLOCKED** on JH-OWN-001 (owner implement/defer decision for Field Impression). Work Board and Feature Registry remain Integration Coordinator-owned and were not edited.

## 0. Continuation update — authored world correction (1 December 2026)

**Starting branch HEAD for this continuation:** `5488d869dfc4f49c1e05788f5860d957f2ebd55d`.  
**Authored-data commit:** `8c3dabad01f7f0fad075491866eb590fe3d9054f` — changed only `data/game/world.json`.  
**Design-document status commit:** `0a32f4a5d6da600dbaa3dd64c880f062dd45811d` — refreshed the source-status paragraph in `docs/design/CABINET_YARD_GAME_DESIGN.md`.  
**Current branch HEAD before this handoff update:** `0a32f4a5d6da600dbaa3dd64c880f062dd45811d`.

JH-UI-001 C1 requires physical HOME to exit game mode to ordinary JIHANKI home; BACK TO TRACE remains an in-mode archive return and `channel-return` remains the scene exit from Return Channel to Yard. Both scene `orientation` strings had still contradicted that decision. This role corrected those authored descriptions in the Game Designer-owned combined world file.

The edit preserved the scene IDs (`cabinet-yard`, `machine-interior`), all 13 hotspot IDs, both object IDs, `quest-three-marks` and its three deterministic completion conditions. No runtime, schema, engine or QA file was changed. The JSON was parsed and structural invariants were checked from the remote content; the repository validator and test suite were not executed because no local checkout is available.

JH-DES-002 remains blocked on JH-OWN-001. The current Field Impression source route does not constitute the project owner's decision to include it in the approved slice.

**Status:** Game Designer has refreshed the design specification and handoff, and corrected the authored physical-HOME orientation in the canonical world data. JH-DES-002 remains **BLOCKED** on the project owner's Field Impression decision. This is not a gameplay, browser-QA or release sign-off.

**Repository:** `ilyaminineli/jihanki-site`  
**Locked write branch:** `game-design` only  
**First HEAD inspected in this session:** `33c7c47083404e4d5de615c0000f1ce250e566f6`  
**Base HEAD before the first design update:** `40d7bf5ec605da61ba87a2446ea39075ca697893`  
**Latest shared HEAD inspected before the authored-data correction:** `0a32f4a5d6da600dbaa3dd64c880f062dd45811d`  
**Current role's commits:** `2410f48c1928a238fb90174feed639c37197c3a2` (initial spec reconciliation); `353abb51a049d34a3fdee2bcfab45b759f64fad3` (restored and completed spec); `8c3dabad01f7f0fad075491866eb590fe3d9054f` (corrected both scene-orientation strings in `data/game/world.json`); `0a32f4a5d6da600dbaa3dd64c880f062dd45811d` (synced the design document's source-status paragraph to the authored-data correction).  
**Branch-history correction:** `8f071b2d9648d63050546cd27e8ae0e2e5c59ae4` is an accidentally empty-file documentation commit immediately corrected by `353abb51a049d34a3fdee2bcfab45b759f64fad3`. Shared history was not rewritten. The canonical design file was re-fetched and verified after restoration.  
**Local checkout:** unavailable. Source inspection and writes were performed through remote GitHub operations. No local `git status` or clean-working-tree claim is made.

## 1. Role, task IDs and ownership

**Role:** Game Designer — owns scene/object/quest definitions, interaction design, puzzle logic, authored game content and game-design documentation.

**Task IDs:** `JH-DES-001`, `JH-DES-002`.  
**Feature IDs:** `JH-FTR-002`–`JH-FTR-008`, `JH-FTR-013`, `JH-FTR-018`.  
**Allowed paths for this assignment:** `data/game/world.json` (actual repository path for the combined scene/object/quest definition); `docs/design/CABINET_YARD_GAME_DESIGN.md`; `docs/agents/handoffs/game-designer.md`.

**Data-layout note:** older task wording names separate `data/game-world.json`, `data/game-objects.json` and `data/game-quests.json`. Those separate paths are not present in the current repository. The active content is consolidated in `data/game/world.json`, which contains scenes, objects and quests. Preserve this existing arrangement; do not create duplicate data files.

- **JH-DES-001:** Game Designer design/handoff refresh is present; the authored scene orientation correction is committed in `data/game/world.json`. Work Board state still reads `handoff-refresh-needed`; the Integration Coordinator owns Board/Registry reconciliation.
- **JH-DES-002:** Field Impression implement/defer recommendation is documented, but task remains **BLOCKED** on explicit owner decision JH-OWN-001.
- Do not edit the shared Work Board, Feature Registry, owner-correction ledger, QA-owned test/report/guide, Systems engine/save/runtime code or Web runtime. The authored content file `data/game/world.json` is within this Game Designer scope.

Reviewed `docs/README.md`, owner-correction index and its full relevant brief, Work Board, Feature Registry, Agent Delegation Guide, own handoff, current design/QA/Systems/Sound handoffs, required project specifications, machine integration contract, design template, relevant scene/engine/host/CSS/HTML/tests and recent shared-branch contributions. The indexed applicable brief is **JH-UI-001 — Machine Mode, HOME Lifecycle and CRT Integration**. Its current per-item ledger is the authority: C1 **IN_PROGRESS**, C2 **IN_PROGRESS**, C3 **IN_PROGRESS**, C4 **OPEN**, C5 **BLOCKED**. Do not mark any item solved from design documentation or source presence alone.

## 2. Binding project identity and access path

**The vending machine is the world itself.** The original `index.html` JIHANKI cabinet is the only player-facing application. Every room/scene is content inside the original CRT `#screen-content`; do not create a playable `game.html`, second shell, iframe, global game launcher or full-page navigation destination.

Canonical entry is:

**Original JIHANKI home → original PHOTO selector → canonical archive record `photo-02` (“A single machine under shelter”) → `FOLLOW RETURN TRACE` → Cabinet Yard inside the same CRT.**

The eight original tall `.product` selectors remain VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERF in both modes. They remain machine-owned archive navigation, not game actions. COIN remains archive credit. MEMORY / PICK UP remains the original machine transfer control, with archive transaction and maintenance arbitration preserved.

## 3. Authored world, quest and truth layers

**Scenes**

- `cabinet-yard` — stable cabinet/yard CRT state. The Carbon Slip waits behind the physical pickup shutter. The visitor can inspect the cabinet face, open the canonical documentary photograph, Listen to the Yard signal, wait, or enter the Return Channel through the seam.
- `machine-interior` (Return Channel) — fictional internal machine space, not a separate app/page. The visitor can inspect the relay plate, Listen at the return pipe, optionally use the slip slot or cooling switch, compare three marks, wait, or return to Yard through the `channel-return` scene hotspot.

**Optional quest:** `quest-three-marks`. Its three deterministic conditions are: collect `obj-carbon-slip` via the machine pickup action; inspect `relay-plate`; select Listen at `return-pipe`. The engine's `sound-heard` flag means the visitor selected the authored Listen action; it is not proof that audio was audible. The fictional reward is `obj-return-rubbing` plus a game-local discovery note. `slip-slot` and `cooling-switch` are optional interactions, not mandatory quest conditions.

**Truth layers and storage**

- `photo-02` is Documentary and must remain the canonical archive record/source.
- Yard, Return Channel, Carbon Slip, Three Marks and Return-Channel Rubbing are Fictional game content.
- Visitor Field Impression is Interpretive and stays in the game-local save.
- Never invent archival facts, dates, provenance or participant relationships. Game objects, rewards and impressions must not mutate canonical Notes, archive collection, credits, receipts or stock.

There is no conventional RPG level/XP grind, combat, leaderboard or compulsory main story. The 5–10 minute target is an authored target only; no unfamiliar-player pacing session has been conducted.

## 4. Physical game-action bank

**DOM and source identity**

- Container: `#game-action-buttons`.
- Buttons: `#game-action-1` through `#game-action-8`.
- Values: `data-game-control="button_1"` through `button_8`.
- Separate from the eight original tall archive selectors.
- Geometry remains on the shared 904 × 1656 cabinet canvas: 62.76 × 60.24 px each; left positions 126/282/437/593 px and top rows 883/1213 px; the existing `#viewport` scale remains authoritative.

**Visitor access:** PHOTO → `photo-02` → `FOLLOW RETURN TRACE` → active game CRT scene, then activate a round game control.

**Scene map (all actions reuse existing engine hotspot/panel paths):**

| Button | Yard                | Return Channel              |
| ------ | ------------------------ | --------------------------- |
| 1      | FACE → `cabinet-face`    | RELAY → `relay-plate`       |
| 2      | PHOTO → `photo-two`      | PIPE → `return-pipe`        |
| 3      | LISTEN → `yard-hum` | USE SLIP → `slip-slot`      |
| 4      | SEAM → `service-seam`    | COOLING → `cooling-switch`  |
| 5      | WAIT → `yard-wait`  | COMPARE → `three-cut-marks` |
| 6      | STATUS panel             | WAIT → `channel-wait`       |
| 7      | POCKET panel             | POCKET panel                |
| 8      | FIELD NOTEBOOK panel     | FIELD NOTEBOOK panel        |

The host shows/enables the bank only when the engine exists, game mode is active, a supported game CRT view is displayed, the scene mapping exists, maintenance is inactive and the canonical artifact dialog is closed. Outside those conditions the bank is hidden, `aria-hidden`, and its buttons disabled.

**Latest source status:** Web has implemented 13 inline SVG glyph templates covering the 16 Yard/Return Channel action names. The eight current buttons receive a per-scene glyph plus complete native `aria-label` and `title`; the SVG is decorative (`aria-hidden="true"`, `focusable="false"`). CSS suppresses microtext and leaves transparent measured hit areas over the original artwork. C2 is **IN_PROGRESS**, not SOLVED: the owner brief still requires QA icon assertions and real-browser visual, focus, keyboard/touch verification.

Source commits recorded in JH-UI-001: host `e8f3f130d899ae7f7f3190bdeb46cd1211d01968`; HTML icon slots `c7e33629aeca7d91988238a9ef5d82236a18128d`; CSS `a3edfe6a306382b5ac39a13a0956ee9ac3c43e87`.

## 5. HOME, BACK TO TRACE and save

- Physical `#home-button` in active game mode calls machine-owned `JIHANKI_MACHINE.exitGameMode()` / `EXIT_GAME_MODE`. The existing machine renderer restores ordinary JIHANKI home. The game engine save and progress remain intact. HOME must not call `engine.returnToStart()`, reload the browser or clear game state.
- If a pending archive transaction rejects exit, the game view is preserved and the host announces the safe retry/cancel condition. Maintenance retains machine ownership.
- **BACK TO TRACE** is distinct: while still in game mode, it restores the previous game scene after an archive selector/category/record temporarily occupies the CRT.
- Escape exits through the same machine-owned path only when a game scene owns the key; an open archive record dialog gets first handling.
- Re-entering through canonical `FOLLOW RETURN TRACE` resumes saved state where supported.

C1 remains **IN_PROGRESS** in the owner brief; the source transition and regression assertions exist but browser/device acceptance has not been supplied.

## 6. Visitor Field Impression — implementation versus owner scope

The live host renders a required **LEAVE A FIELD IMPRESSION** text area inside the Field Notebook, reached through button 8 / NOTEBOOK. It is limited to 500 characters and carries interpretive/privacy explanation and status feedback. Submission calls engine `recordImpression()`; the Systems engine trims the value and stores it in the versioned game save as `kind: "visitor-impression"`, `truthLayer: "interpretive"`, `sourceRecordIds: []`. It is not written to canonical Notes, archive, collection, receipts, credits or stock. If persistent browser storage is unavailable, the interface reports session-only storage; newer-version read-only saves cannot accept new text.

`tests/cabinet-host-interaction.test.mjs` contains assertions for form rendering, the 500-character bound, submission and game-save/archive separation. This role did not run the test on current HEAD and no browser/device test has been conducted. The current QA report, playtest guide and Feature Registry still claim that no visitor input route exists; those records are stale relative to the live host/engine source and their owners/Integration Coordinator must reconcile them.

**JH-DES-002 remains BLOCKED on JH-OWN-001.** The project owner must decide whether Field Impression belongs in this vertical slice or is formally deferred. Design recommendation: retain it only as an optional, non-blocking notebook affordance if approved; never make it a Carbon Slip/Three Marks condition, progression unlock or canonical archive fact. This recommendation is not an owner decision.

## 7. Owner-correction status and dependencies

| JH-UI-001 item              | Current status  | Evidence / remaining acceptance                                                                                                                                                                        |
| --------------------------- | --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| C1 HOME lifecycle           | **IN_PROGRESS** | Machine-owned exit/save-preservation source and assertions exist; real browser/device verification pending.                                                                                            |
| C2 round-control pictograms | **IN_PROGRESS** | 13 SVG glyph templates, 16 scene action names and eight transparent icon slots in source; QA icon assertions and browser/device checks pending.                                                        |
| C3 CRT visual parity        | **IN_PROGRESS** | Web commit `40d7bf5ec605da61ba87a2446ea39075ca697893` replaced 68 literal colours with existing JIHANKI monochrome tokens; contrast review and screenshots pending.                                    |
| C4 compact CRT/module reuse | **IN_PROGRESS** | Web host/CSS now provide compact CRT and disclosure-based content; existing `#artifact` / `openSystemPanel()` reuse is blocked on a machine-owned public dialog adapter and browser/device acceptance. |
| C5 integrated acceptance    | **BLOCKED**     | Depends on C1–C4 and exact-head desktop/mobile regression evidence.                                                                                                                                    |

**Required handoffs**

- **Web Developer / machine owner:** compact CRT source is present, but the public dialog adapter is not. Coordinate a machine-owned API for any long-form `#artifact` content with close/return/focus context; do not toggle `#artifact` directly or create a second modal.
- **Systems Engineer:** the stale Yard/Return Channel HOME descriptions in `data/game/world.json` were corrected by Game Design commit `8c3dabad01f7f0fad075491866eb590fe3d9054f`; no Systems runtime edit is requested for those authored strings. The Systems handoff should still record the `recordImpression()` API, save/read-only/session-only behaviour and the unresolved JH-OWN-001 decision.
- **QA Engineer:** the stale generic button-8 accessible-name assertion has been corrected and icon-only assertions have been added in QA-owned tests. Latest completed baseline run `46731862060` at `df5c6a35b26f0e47ac06ff33168a68c5785ab9cc` reports 89/89 passing. Continue real-browser desktop/mobile keyboard, touch, focus and icon-visibility acceptance; do not infer visual acceptance from source/automation.
- **QA Engineer / Integration Coordinator:** QA report and playtest guide still have stale HOME and Field Impression statements; QA owns these documents. Work Board and Feature Registry still have stale HOME/Field Impression status; Integration Coordinator owns those shared tracking files.
- **Integration Coordinator:** reconcile JH-DES-001 and JH-DES-002 against the refreshed design and this handoff, and update FTR-010 (old HOME path) / FTR-018 (claims no active input route). Do not ask Game Design to edit coordinator-owned tracking.
- **Project owner:** resolve JH-OWN-001 Field Impression inclusion/deferral and complete JH-OWN-002 independent acceptance.

## 8. Verification record

**Remote source inspection performed:** owner-correction index and full JH-UI-001 brief; Work Board; Feature Registry; required project/design specifications; integration contract; design and role handoffs; canonical index/host/CSS/world/engine/audio/test sources; QA report and playtest guide; latest branch commit history. Current design file was re-fetched after the authored-data correction and its source-status reference was updated.

**Tests run by this role:** no repository test command or `scripts/validate-game.mjs` execution. No local checkout was available, so no local command execution or `git status` was possible. The world JSON was parsed and structurally checked through remote source content: both scene IDs, all 13 hotspot IDs, both object IDs, the quest ID and all three completion conditions were unchanged; only the two orientation strings changed. Remote CI evidence is recorded in §0.2. No real-browser, mobile/touch, screen-reader, audible playback, visual-contrast or unfamiliar-player session was performed by Game Design.

## 9. Remaining work in priority order

1. QA's accessible-name and SVG/accessibility mapping checks are committed; continue exact-head baseline/validator runs after subsequent CSS/host changes and complete browser/device verification.
2. Verify C1–C3 in a real browser/device: ordinary home baseline, contextual entry, both scenes, all 16 action variants, eight round icons, original archive selectors, COIN, MEMORY / PICK UP, maintenance/transaction guards, record dialog/Escape, HOME, BACK TO TRACE, save/re-entry, keyboard, touch, screen reader and reduced motion. Save screenshots and viewport/device details.
3. Complete C4 only with a machine-owned public dialog adapter; document owner/API, entry, close, prior game scene/panel context and focus restoration. Compact summaries/disclosures already exist in CRT. Do not manipulate private `openSystemPanel()` or `#artifact` from the game host; use `openItem()` only for canonical archive records.
4. Game Designer has corrected both world orientation strings in `data/game/world.json` at `8c3dabad01f7f0fad075491866eb590fe3d9054f`. Systems should refresh its own save/Field Impression handoff; QA updates its report/playtest guide; Integration Coordinator updates the Work Board/Registry after owner decision.
5. Keep JH-DES-002 blocked until JH-OWN-001 is explicit; close C5 only after C1–C4 and integrated browser/device acceptance at an exact SHA.

## 10. Do not redo / continuation constraints

- Do not revert HOME to `engine.returnToStart()`; it is a scene return, not the application HOME.
- Do not collapse BACK TO TRACE into physical HOME.
- Do not replace the eight physical action overlays or their measured positions, the original archive selectors, COIN, HOME or MEMORY / PICK UP.
- Do not restore text labels to the round control faces or introduce a separate CRT palette.
- Do not invent a new action map or alter the canonical archive truth layer.
- Do not edit Web, Systems, Sound or QA-owned code/tests without explicit reassignment; do not edit Work Board, Feature Registry or the JH-UI-001 ledger.
- Do not claim browser/device acceptance, local cleanliness, or latest-head CI success without new evidence.
