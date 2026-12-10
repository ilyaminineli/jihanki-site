## Current continuation — Web-owned Escape and persistence fixes (9 December 2026)

**Branch:** `game-design` only.  
**Scope:** close M15 O1/O2 in the existing CRT host; extend QA evidence; resume M16 acceptance without expanding the world.

- Escape now unwinds the existing `panelHistory` one level at a time. It exits game mode only at the game-scene root. The machine-owned `#artifact` dialog keeps its own first-priority Escape close behavior. Each panel stores its opener in a parallel host-owned focus stack; opening a CRT panel moves focus to its heading, and return focuses the live opener.
- HOME now reads the engine's `snapshot().persistence`: durable success is announced only when storage is available and the save is writable; volatile/unavailable storage and future-version read-only state receive distinct notices.
- Production-engine/host integration coverage exercises Notebook → Context → scene via Escape, root Escape exit, and the three persistence messages. The M15 matrix maps all twelve transition checks to its existing automated suite and names the remaining physical/assistive evidence separately.
- The M16 acceptance brief freezes scope to the current Chronicle/Atlas, Forecourt/Return Channel, Three Marks, five-source Memory Weave and Notebook slice. New rooms, source records, quests, collectibles or subsystems are explicitly out of scope until A01–A09 pass.

The [M15 Physical Device, Recovery and Assistive Acceptance](../../implementation/M15_HUMAN_DEVICE_ACCEPTANCE.md) protocol now provides explicit H01–H07 procedures and a NOT RUN evidence register. This is a Web/QA integration contribution, not a claim of physical-device, real screen-reader, audible-output or uncoached-player acceptance. M15 and M16 remain IN PROGRESS pending those external gates.

## Current Systems continuation — M15 machine-state ownership audit (9 December 2026)

**Status:** Current-source transition matrix committed. This is a Systems architecture/handoff contribution, not a runtime change or M15 acceptance sign-off.

- **Repository / locked branch:** ilyaminineli/jihanki-site / game-design only.
- **Branch HEAD at audit start:** 1d3ecc553c0471301753a693554c6c19023c14c4.
- **Matrix commit:** 7fd128863e59472a73a341c5bdada911d76a93da — `docs: establish M15 machine-state ownership matrix`.
- **Deliverable:** `docs/implementation/MACHINE_STATE_OWNERSHIP_TRANSITION_MATRIX.md`.
- **Task scope:** M15; JH-SYS-001 (engine/save boundary), JH-SYS-003 (machine HOME/dialog contract), and JH-UI-001 C1/C4 dependencies.
- **Relevant binding documents:** `docs/project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md`, `docs/project/DEVELOPMENT_MILESTONES.md`, and the full JH-UI-001 owner-correction brief.
- **Source/test provenance:** the reviewed runtime source files and blob SHAs are listed in the matrix. The branch's latest fully verified runtime/test candidate remains `f886accc7a5cb9df3ca198f43f9dd9b552a27812`; the Work Board records the subsequent branch changes as documentation-only with runtime/test sources unchanged.

### 1. Consolidated ownership result

The audit confirms four distinct layers that must remain separate:

1. **Machine controller and interaction model:** current cabinet view/overlay, COIN and purchase transaction, physical HOME, maintenance and machine-owned artifact-window lifecycle.
2. **Game host:** game-mode presentation inside the CRT, fixed action bank, in-CRT panel history, contextual archive returns, and requests to the machine's public transition/dialog APIs.
3. **Game engine/save:** game scenes, quest flags, game inventory, viewed canonical source IDs, Notebook entries and the isolated versioned game-save namespace.
4. **Shared audio owner:** global mute, ambient profiles, foreground media sessions, one-shots, Acoustic Field graph, panel suppression and visibility recovery.

Archive catalogue/provenance, Collection/Museum, receipts/stock and global mute remain separate data domains. The matrix documents ownership, trigger, guard, destination, persistence effect and reset boundary; it does not create another state machine or another storage key.

### 2. Important current transition semantics

- **Physical HOME during game mode:** the host releases transient presentation ownership and calls `JIHANKI_MACHINE.exitGameMode()`. The machine's `EXIT_GAME_MODE` transition owns the actual exit and normal-home render. The engine is not reset and `engine.returnToStart()` is not called.
- **Escape with the machine artifact dialog open:** the machine closes that dialog only; the underlying game/CRT context remains. Focus/audio restoration belongs to the machine window lifecycle.
- **Escape with a game CRT view displayed and no artifact dialog:** the host currently exits game mode to ordinary JIHANKI home.
- **Escape while browsing an archive category/list:** the host does not treat the list as a displayed game scene; BACK TO TRACE or physical HOME is the explicit return path.
- **Pending purchase:** game mode entry/exit and game-dialog opening are guarded. HOME from game mode can be rejected as transaction-busy; ordinary machine HOME/service transitions use the interaction model's pending-purchase recovery/refund behavior.
- **Maintenance:** the machine owns the armed physical sequence, service state, terminal and return-to-home behaviour. Entering service closes the machine window, switches the machine view/audio profile and runs the interaction-model recovery path; it does not reset the game engine.
- **Dialog close:** the machine owns the existing `#artifact` surface, Tab boundary, Escape/backdrop/close action, media cleanup, panel-audio suppression and focus restoration. The game host supplies the dialog content and initiating control through the public adapter.
- **Save boundary:** game reset/import/export operates only on the engine save namespace. HOME/mode exit does not clear the game save, archive Collection, receipts, credits or global mute preference.

### 3. Open findings raised by the audit

**O1 — Escape from an in-CRT game panel is currently a full game-mode exit.** The host checks whether a game view is displayed; it does not unwind `panelHistory` first. Therefore Escape from Pocket, Notebook, Status or Context exits to normal JIHANKI home, while Escape from the artifact dialog closes only that dialog. This behaviour needs an explicit owner/design acceptance decision and browser coverage. The Systems layer must not silently change the Web-owned host stack.

**O2 — HOME success copy overstates persistence.** The host's accepted-exit notice says “PROGRESS SAVED”, while the engine exposes persistence availability and read-only status separately. With unavailable browser storage, the engine can use volatile in-memory state; a successful navigation transition is not proof of a durable save. Web should make the notice conditional on the engine persistence snapshot. This remains an identified integration follow-up, not a Systems runtime edit.

**O3 — human/device acceptance is not complete.** JH-UI-001 C1–C4 remain IN_PROGRESS and C5 remains BLOCKED. The matrix does not mark any owner correction solved. Physical HOME/Escape, physical mobile/touch, actual screen-reader, audible-output and owner visual acceptance remain separate evidence gates.

### 4. Existing exact-head verification

The latest inspected successful workflow for the runtime/test candidate is Archive/Browser run **#2862** (Actions run `48345449585`) on `f886accc7a5cb9df3ca198f43f9dd9b552a27812`.

- Workflow conclusion: success.
- Both jobs completed successfully: Archive and Reference Integrity; Desktop and Mobile Chromium QA.
- The recorded regression suite result is **276/276**.
- The existing report records archive/reference validation, generated document indexes, offline shell, interface validation, current media manifest and desktop/mobile Chromium success; Chromium reported zero page errors and zero warnings.
- This is prior exact-head CI evidence for the unchanged runtime/test candidate. It is not a test run of the new documentation commit and is not physical-device, unfamiliar-player, screen-reader, audible-output or owner acceptance.

No local checkout was available in this session. No local Node test, local browser session, local `git status` or clean-working-tree claim is made.

### 5. Systems continuation and role boundaries

- **Systems:** preserve the machine API and save contract; do not add a second machine state store, duplicate audio owner, new save namespace or parallel modal. Revisit engine tests only when a Systems-owned defect or explicit owner decision requires it.
- **Web:** resolve O1 only after confirming the intended Escape hierarchy; qualify the HOME success message against actual persistence availability; keep machine dialog and focus ownership in the machine adapter.
- **QA:** exercise the full M15 acceptance matrix in the new document, including Escape from every CRT/dialog/archive context, pending transaction, maintenance, focus restoration, audio/mute and save recovery. Report emulation separately from physical tests.
- **Game Design / Integration Coordinator:** preserve the uncoached M11 route; record whether Escape's current behaviour is understood without prompting. The Work Board and Feature Registry remain Integration Coordinator-owned and were not edited here.
- **Project owner:** provide the outstanding physical/device and visual acceptance, and decide JH-OWN-001 Field Impression scope. No decision is inferred by this handoff.

**Disposition:** M15 remains IN PROGRESS. This contribution establishes the current ownership map and makes two cross-role risks explicit; it does not close M15, JH-SYS-001, JH-SYS-003 or any JH-UI-001 correction.

---

## Current Systems continuation — 3 December 2026 (JH-SYS-001 / JH-SYS-003)

**Status:** Systems-owned archive-save validation hardening is committed. The current canonical engine rejects imported state that fabricates archive evidence or Notebook provenance. Machine HOME/dialog ownership remains unchanged; the stale compact-CRT fallback wording has been corrected. No owner-correction item is marked solved.

- **Repository:** `ilyaminineli/jihanki-site`.
- **Locked write branch:** `game-design` only. No other branch was created or used.
- **Initial live remote HEAD inspected this round:** `99e8e63d39f69bacb3163cfcf468314e62b6b332`.
- **Concurrent commits preserved:** Sound Designer commits `3c1dac966ec41d71ca3a4fdb9790eb2f4bb4c3a1` and `b16a75a3040b8f352b3354b2f06b3a435741d2d8); Game Designer playtest preparation `1cc710bb4cf03122313ecd2b4bd942fb41c93b21). The Systems implementation commit was based on `1cc710bb4cf03122313ecd2b4bd942fb41c93b21`.
- **Systems implementation commit pushed:** `55c9727c3a8a87ff8922faa0e3273eca0f76ce2d` — `systems: validate canonical archive provenance in saves`.
- **Latest shared HEAD inspected before this handoff refresh:** `c51994a46e6d661ff296faf3331ccfeae9b4abdf` (`design: refresh Game Designer live-branch handoff`). The Systems implementation commit is an ancestor and its three changed files were verified unchanged at this HEAD.
- **Current PR context:** PR #21 is merged. PR #20 is an unrelated main-to-game-design cleanup; PR #18 is closed and unmerged. No PR was created, retargeted or merged by Systems.
- **Local checkout:** unavailable. All repository reads and writes used the remote GitHub API with an explicit `game-design` ref. No local `git status`, local Node command, or clean-working-tree claim is made.

### 1. Task, feature and owner-correction scope

- **JH-SYS-001:** engine/state/save/schema/tests; related Features JH-FTR-013–014, JH-FTR-018, JH-FTR-021–022. The implementation change is within canonical save validation and Systems unit tests.
- **JH-SYS-003:** Systems machine API contract and integration guide; related Features JH-FTR-010 and JH-FTR-012. This round updates the Systems integration guide only; no machine API/runtime change was necessary.
- **Relevant owner correction:** re-read `docs/implementation/owner-correction-briefs/README.md` and the full `JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md`. C1 and C4 remain **IN_PROGRESS**; C5 remains **BLOCKED**. No ledger entry was changed and no correction is marked SOLVED or DEFERRED.
- **Field Impression dependency:** JH-OWN-001 remains unresolved. Do not expand JH-SYS-002 or treat the current game-local Field Impression implementation as owner approval.
- **Shared tracking ownership:** Work Board, Feature Registry and cross-agent integration status remain owned by the Integration Coordinator. They were not edited.

### 2. Systems implementation

**Changed paths in commit `55c9727c3a8a87ff8922faa0e3273eca0f76ce2d`:**

1. `js/game-state.js`
   - When the world supplies `archiveRecordIds`, every saved `viewedArchiveRecordIds` value must refer to that canonical ID set.
   - Each Notebook entry's `sourceRecordIds` must contain unique, non-empty strings and, when the canonical list is available, every ID must resolve to that list.
   - Every confirmed archive connection must exist in the active world and every configured endpoint must also exist in saved `viewedArchiveRecordIds`. A forged confirmed ID can no longer bypass the live endpoint-viewing prerequisite on import.
   - Notebook truth layers continue to be checked against the existing documentary / interpretive / fictional enum.
   - Worlds without an `archiveRecordIds` list retain compatibility for source references because no canonical ID set is available to validate against.
2. `tests/game-engine-core.test.mjs`
   - Added one canonical-engine import regression test covering an unknown viewed record, unknown Notebook source ID, duplicate Notebook source IDs, invalid Notebook truth layer, and a confirmed connection with unviewed endpoints.
   - Existing endpoint gating, idempotency, source provenance, persistence and legacy version-1 tests remain in place.
3. `docs/implementation/JIHANKI_GAME_ENGINE_INTEGRATION.md`
   - Documents the stricter import-time provenance validation and version-1 compatibility.
   - Corrects stale adapter wording: the Web host already consumes the machine-owned dialog adapter for full Pocket details, game Field Notebook history and Save Tools; concise CRT previews/status are not a temporary fallback.

**Contracts preserved:** public engine API remains version 1; save format remains `jihanki-game-engine-save`, schema version 1, with the existing save / backup / recovery keys. No save schema version bump or new state namespace was introduced. No archive relationship, canonical record, quest definition, machine state, DOM, CSS, sound or player-facing control was changed.

### 3. Machine HOME and dialog contract

- Physical HOME remains machine-owned through `JIHANKI_MACHINE.exitGameMode()`; it exits game mode to ordinary JIHANKI home without clearing the game save.
- `engine.returnToStart()` remains an in-world return to the configured game starting scene. It is not physical cabinet HOME.
- The machine-owned `#artifact` lifecycle remains behind `JIHANKI_MACHINE.openGameDialog()` / `closeGameDialog(id)`; the engine remains unaware of DOM, focus, dialog lifecycle and audio.
- The current Web host uses the adapter for full Pocket details, full Field Notebook history and Save Tools. No duplicate dialog, fallback UI or second audio owner was introduced.
- No new control was added. The change is **not player-facing** except that a malformed/imported save is rejected instead of being accepted.

### 4. Verification on exact Systems commit

| Evidence                                                                              | Exact result                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| QA baseline workflow `47119318281`, commit `55c9727c3a8a87ff8922faa0e3273eca0f76ce2d` | **FAIL, 1 unrelated failure:** 133 tests, 132 passed, 1 failed, 0 skipped, 0 TODO. The failing test is #13, “the eight original rectangular archive bays remain plain category-navigation buttons” (`tests/cabinet-layout-reference.test.mjs`), an existing QA/UI-owned assertion. The new canonical archive-save validation test is test #71 and passed.                                                                                                                                                                                                                                          |
| Archive/reference workflow `47119318476`                                              | JavaScript syntax, sitemap, SEO and Cabinet Forecourt world/game-core validation succeeded; the direct game-core tests reported 14/14. The full-suite diagnostic reported 133 tests, 132 passed and 1 failed—the same QA-owned archive-bay test #13 noted above. The media-manifest check passed. Offline-shell validation failed: its generated shell manifest reported `./`, `./index.html` and many expected CSS/JS/data/media assets as missing, including `./js/game-state.js` and `./js/game-save.js`. This is a service-worker/offline-shell integration issue outside Systems-owned paths. |
| Desktop/mobile Chromium job in workflow `47119318476`                                 | **IN PROGRESS** at the last check, still at “Install Chromium”. No browser result or screenshot evidence is claimed.                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |

These are remote GitHub Actions results, not locally executed commands. No unfamiliar-player, owner, physical-device, screen-reader, audible-playback or manual offline acceptance was performed by Systems.

### 5. Dependencies and remaining work

- **QA Engineer:** investigate the rectangular archive-bay assertion failure and continue the exact-head regression run. Systems did not alter the QA-owned test or cabinet markup.
- **Web Developer / Integration Coordinator:** investigate why offline-shell validation reports the entire shell manifest missing; keep the generated shell aligned with the current app entry and runtime modules.
- **QA / Web:** finish the pending Chromium job and separately record the limits of automated desktop/mobile checks.
- **Game Designer / project owner:** use `docs/design/INVESTIGATION_COMPREHENSION_PLAYTEST.md` to evaluate both Three Marks and Memory Weave with an uncoached player. Systems should fix only engine friction supported by those observations.
- **Project owner:** resolve JH-OWN-001 Field Impression scope and provide the remaining JH-UI-001 C1/C4/C5 acceptance. No status can be inferred from these Systems changes.
- **Next Systems action:** preserve the engine contract and wait for concrete engine-level evidence from the playtest or a newly registered Systems defect. Do not add another archive cluster, free-form graph editor, new room, parallel state, or duplicate relationship system.

The Work Board and Feature Registry remain untouched and require Integration Coordinator reconciliation. This handoff update does not mark JH-SYS-001, JH-SYS-003 or JH-UI-001 complete.

---

## Historical implementation snapshot — 3 December 2026 (reviewed at HEAD 3bf9d720)

> This was the initial 3 December reconciliation before the later Sound Designer, Game Designer and Systems commits. The current live implementation and verification state are recorded in the continuation above.

- Reviewed branch HEAD: 3bf9d7203d68b009e094d5cab5f69e799808533d (game-design).
- The active world has three in-CRT scenes: cabinet-forecourt, machine-interior / Return Channel, and memory-weave.
- Three Marks is implemented as a fictional mechanism investigation.
- Memory Weave is implemented as an archive-led Uno-Misaki investigation using photo-251, photo-206, daily-2026-07-25, sound-12 and tunnel.
- Two authored connections exist: uno-misaki-two-views (documentary) and uno-misaki-field-to-work (interpretive). Their evidence caveats are binding.
- The active engine gates confirmation on all canonical endpoint records being viewed; successful confirmation is idempotent, persists and creates a source-linked game Field Notebook entry. Focused tests cover prerequisites, persistence/export-import, provenance, repeated confirmation and old-save compatibility.
- Exact-head QA workflow 47025417854 and Archive/Browser workflow 47025417915 passed; the latter includes desktop/mobile Chromium and archive/reference validation.
- These automated results do not establish unfamiliar-player comprehension, physical-device ergonomics, actual screen-reader behaviour, or audible-playback acceptance.

**Next project gate:** conduct an uncoached evaluation of Three Marks and Memory Weave, then correct only demonstrated friction. Follow docs/ARCHIVE_DRIVEN_GAMEPLAY_EXECUTION_PLAN.md and current owner-correction briefs. Do not add another archive cluster or room before this gate.

**Systems Engineer:** preserve the endpoint-view gate, stable IDs, source-linked Notebook entries, truth layers, idempotency, save/import and archive/game storage boundaries. Fix demonstrated defects without replacing existing systems.

# Systems Engineer — Persistent Handoff

## Final coordinated implementation round — Systems stabilization (2 December 2026)

**Systems contribution status: READY WITH KNOWN LIMITATIONS** for the project owner's independent manual playtest. The engine/save subsystem is integrated with the canonical cabinet host and its current automated regression checks pass. This is not whole-application acceptance or release sign-off.

### 1. Role, branch and reconstruction

- **Role:** Systems Engineer; role unchanged.
- **Repository:** `ilyaminineli/jihanki-site`.
- **Locked write branch:** `game-design` only.
- **Starting / first inspected remote HEAD:** `7586607f58885b04a1937909956f6dc2caea4fc0`.
- **Latest shared HEAD inspected before this handoff update:** `7586607f58885b04a1937909956f6dc2caea4fc0`.
- **Previous Systems handoff contribution:** `c9110e2dde1fc5db03e93f48a46b4284ba695a81`; the Systems runtime/save implementation from the preceding stabilization remains unchanged.
- **Remote changes preserved since the previous Systems handoff:** QA `f17ef7dac34fa0eddce3688df36be26e0e8adc15`, Game Design `3ef9e433fe99a2f9d0c3d133d0ce709d3a813a89`, QA `3811526909d100cbddb6f4ede89a227d5b0ce232`, and QA `7586607f58885b04a1937909956f6dc2caea4fc0`. Compare from `c9110e2` to this HEAD shows changes only in the Game Designer handoff, QA handoff/report/playtest guide and `scripts/browser-qa.mjs`. These were preserved.
- **Local checkout:** unavailable. No local `git status`, local Node execution, or clean-working-tree claim is made. Source inspection and writes use the remote GitHub repository API with an explicit `game-design` target.
- **PR/deployment:** no PR merge, release or deployment action was performed.

### 2. Required research and owner-correction review

Re-read `docs/README.md`, the current Work Board and Feature Registry, the owner-correction index and the complete applicable `JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md` brief. Also inspected the binding Machine Integration Contract, current Systems/QA/Game Designer/Sound/Web role handoffs, the QA report and owner playtest guide, the engine/state/condition/save modules, schemas, engine tests, active cabinet host and `index.html` script order.

- **Relevant owner-correction brief:** JH-UI-001, principally C1 (physical HOME/save-preserving exit) and C4 (reuse of the machine-owned artifact window). No other brief is listed in the current owner-correction index.
- **Current correction state:** C1–C4 remain **IN_PROGRESS**; C5 remains **BLOCKED**. This Systems review did not alter the original ledger and did not mark any correction SOLVED or DEFERRED.
- **Field Impression:** JH-OWN-001 remains an unresolved project-owner scope decision. The existing bounded `recordImpression()` route and game-local save support are preserved; no new scope was added and no assumption of approval is made.
- **Ownership:** Work Board, Feature Registry, integration reports and the owner-correction index remain Integration Coordinator-owned and were not edited.

### 3. Engine and cabinet-host integration verified

The active player-facing application remains `index.html`; game scenes are rendered inside the existing `#screen-content`. The current script order loads `game-conditions.js`, `game-state.js`, `game-save.js` and `game-engine.js` before `js/game/cabinet-host.mjs`.

The active host's `boot()` fetches the canonical `data/game/world.json` and calls:

```js
window.JIHANKI_GAME_ENGINE.create({
  world,
  objects: world.objects,
  quests: world.quests,
});
```

It then obtains a snapshot and subscribes to engine updates. The engine exports `API_VERSION: 1`, `create` and `validateDefinition` on `window.JIHANKI_GAME_ENGINE`. The live host uses `performAction`, state snapshots, persistence diagnostics, save import/export/reset and the optional bounded Field Impression method. No separate playable shell, route, iframe, renderer or game-only audio owner was added.

Engine review covered definition validation and stable references; deterministic condition evaluation; scene transitions and return; inspection; repeat-safe collection/use; quest-stage progression and rewards; subscriptions and detached snapshots; save persistence, migration, malformed/future-version handling, import/export and game-only reset; and save recovery diagnostics. No new Systems-owned runtime defect was established that justified another code change in this feature-frozen round.

The preceding Systems save-recovery correction remains present:

- `getSnapshot().persistence` exposes `loadedFrom`, `recovered` and `loadWarning` in addition to `available` and `readOnly`.
- Corrupt primary data and invalid orphaned backups are preserved in the game recovery namespace and reported; future-version saves retain read-only handling.
- Game save storage remains isolated under `jihanki.game-engine.*`; reset does not clear archive collection, receipts, credits, stock or unrelated preferences.

The in-world `engine.returnToStart()` action is not physical cabinet HOME. Physical HOME exits game mode through the machine-owned `JIHANKI_MACHINE.exitGameMode()` path and preserves game progress. The machine-owned `openGameDialog/closeGameDialog` adapter reuses the existing `#artifact` window and lifecycle; Web consumes that API for expanded game panels. These are distinct boundaries and must remain so.

### 4. QA TODO reconciliation — factory API

The current full suite reports two tracked TODOs:

1. **ArrowLeft/ArrowRight hotspot focus cycling:** a Web Developer host-renderer task; not Systems-owned.
2. **“The agreed JIHANKI_GAME_ENGINE factory API is exposed to the renderer”:** this TODO is attached to the legacy `tests/game-integration.test.mjs` fake-browser harness, which loads the retired `js/game/app.mjs` implementation. That legacy app imports the older pure-function modules directly. The canonical `index.html` application is different: its active `cabinet-host.mjs` demonstrably calls `window.JIHANKI_GAME_ENGINE.create()`, and the engine global is exported by `js/game-engine.js`. The TODO therefore does **not** describe a missing factory on the current integrated application. QA should replace/retire the legacy-harness assertion or add an assertion against the canonical cabinet host; Systems has not edited the QA-owned test or relabeled the TODO.

This distinction should be reconciled by QA and the Integration Coordinator so the final readiness record does not misreport the live host as missing its factory API.

### 5. Verification at the current integrated HEAD

**Exact source / commit:** `7586607f58885b04a1937909956f6dc2caea4fc0` on `game-design`.

- **GitHub Actions QA baseline run** `46919358894`: success. Command `node --test tests/*.test.mjs`, Node.js 22 in CI — **112 tests, 110 passed, 0 failed, 0 skipped, 2 tracked TODO**. Both Systems engine core/save test files are included in this run.
- **Archive/reference workflow** `46919358872`: focused world/game-core validation **14/14 passed**; interface validation passed. Archive integrity then failed with `Media checksum mismatch: media/video/README.txt`; subsequent media-manifest validation was skipped. This is outside Systems ownership.
- **Integrated desktop/mobile Chromium job** `143596179549` in workflow `46919358872`: the browser run exercised the integrated path but the workflow is **FAILED** on the existing serious Pocket-details `color-contrast` finding at desktop and mobile emulation. QA's log identifies the contrast issue as the browser failure; Web owns the label styling. Do not record this as a browser pass or as a Systems engine failure.
- **CI status boundary:** the successful QA baseline is automated regression evidence. Chromium is headless desktop/mobile emulation, not physical-device, screen-reader or audible-playback acceptance.
- **Not performed:** no local Node run, no local browser session, no physical device, no screen-reader session and no audible mix/playback audition by Systems.

The relevant current source blobs inspected include:

- `js/game-engine.js`: `d8c3c8bdc60d4ee7206ae31489fb176a86e72170`
- `js/game-state.js`: `eabc648d2eb6188077749ab20026f5e1263494f7`
- `js/game-conditions.js`: `34fdc0a5e93148cf3eeb2a1b9a97098efff48369`
- `js/game-save.js`: `472a004eb48f668a4bf4218e7677ce71c740153d`
- `tests/game-engine-core.test.mjs`: `3e9b11cf21afc9d644953370540e74e960d080be`
- `tests/game-engine-save.test.mjs`: `cf82c319ae3eddf186f1576047b47a2195d2917d`
- Active host `js/game/cabinet-host.mjs`: `9c87754ba2ca3f71ed0202e286e8186414630bf9`

### 6. Remaining issues, priorities and owners

- **P0 — Systems:** none identified in the reviewed engine/state/condition/save path.
- **P1 — Web:** serious Pocket-details `FICTIONAL` label contrast remains open in desktop/mobile Chromium (QA reports 4.49:1 against 4.5:1). Correct Web-owned styling and rerun axe/browser QA.
- **P1 — archive/media owner via Integration Coordinator:** archive integrity check reports `media/video/README.txt` checksum mismatch. Reconcile against the intended media manifest without changing authored descriptions or media provenance.
- **P2 — Web/QA:** hotspot ArrowLeft/ArrowRight focus cycling remains a tracked TODO. Ordinary visible button focus and keyboard Enter activation have separate passing browser evidence; this TODO is not a missing engine factory.
- **P2 — QA / Integration Coordinator:** remove the stale legacy-harness factory TODO or make it test the actual `index.html` / cabinet host path. Keep Systems ownership out of QA-only tests.
- **Owner acceptance still pending:** physical-device touch ergonomics, screen-reader announcements, audible playback/mute behavior, and unfamiliar-player pacing remain unverified. Sound's automated mute/cue checks do not substitute for audible device testing.
- **Owner decision:** JH-OWN-001 must decide whether the existing optional Field Impression is included or deferred. Do not expand it before that decision.
- **Integration tracking:** Work Board and Feature Registry carry an older audited HEAD and stale descriptions/status in places; the Integration Coordinator owns reconciliation. JH-SYS-003 remains listed in-progress there even though the public dialog adapter and the corrected HOME/dialog contract are present in source/docs; any status change requires coordinator evidence review, not a Systems-only edit.

### 7. Owner playtest notes for the Systems subsystem

Use the existing guide's canonical launch path: update `game-design`, start a static server with `python -m http.server 8000` (Windows: `py -m http.server 8000`), open `http://localhost:8000/`, then enter through PHOTO → canonical `photo-02` → FOLLOW RETURN TRACE. Do not open the retired `game.html` route as the game.

During the owner pass, prioritize:

1. collect the Carbon Slip, enter Return Channel, inspect/use relevant objects, and confirm repeat interactions do not duplicate items or quest rewards;
2. reload and confirm the game restores intended scene, inventory, flags, quest stages and notebook entries;
3. export a save, import it into a separate clean test profile, and confirm invalid/foreign imports are rejected without replacing current progress;
4. reset only through SAVE / STATUS → RESET GAME SAVE and verify the ordinary JIHANKI archive collection, purchases, receipts and preferences remain intact;
5. exercise physical HOME and BACK TO TRACE as different operations and confirm re-entry preserves game progress.

The exact game-only storage keys for technical recovery are:

- `jihanki.game-engine.save.v1`
- `jihanki.game-engine.backup.v1`
- `jihanki.game-engine.recovery.v1`

Do not use `localStorage.clear()`; the archive and machine state are not game-save data.

### 8. Final Systems recommendation

**READY WITH KNOWN LIMITATIONS** — the engine/save subsystem is integrated and its automated regression suite is green at the audited HEAD. The owner can begin independent manual playtesting of this subsystem while the Web contrast, archive checksum, QA TODO reconciliation and physical-device/accessibility/audio acceptance remain open. This status is not a claim that JIHANKI as a whole is ready, fully verified or ready for release.

**Changed paths in this final Systems stabilization continuation:** this handoff only. No additional runtime, schema, test, application, CSS, audio, archive, Work Board, Feature Registry or owner-correction file was changed.

---

## Current continuation — JH-SYS-001 save recovery diagnostics (2 December 2026)

**Systems status: SAVE-LOAD RECOVERY DIAGNOSTICS IMPLEMENTED; SYSTEMS QA GREEN.** This is a bounded Systems-owned engine/save improvement. It does not change player-facing UI or close any owner-correction item.

- **Repository:** `ilyaminineli/jihanki-site`
- **Locked write branch:** `game-design` only. Starting HEAD inspected for this round: `031870c23d19afb576e8c344deeb3e3071c5c448`. Latest shared HEAD inspected before this handoff update: `359e45f1d8316ce7cb686e80be44dc00d83c9de7` (`sound: clarify historical mute audit after Web fix`). All writes explicitly targeted the remote `game-design` branch.
- **Task / features:** `JH-SYS-001`; related feature scope `JH-FTR-013` (Three Marks), `JH-FTR-014` (game-local save) and `JH-FTR-018` (Field Impression's bounded game-local state, with scope still owner-pending).
- **Ownership source:** current Work Board's JH-SYS-001 row assigns engine/state/save/schema/tests and this Systems handoff to Systems. No Work Board, Feature Registry, owner-correction ledger or another specialist's file was edited.
- **Owner-correction review:** re-read `docs/implementation/owner-correction-briefs/README.md` and the full `JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md`, plus the binding Machine Integration Contract. C1–C4 remain **IN_PROGRESS** and C5 remains **BLOCKED**. This save metadata work does not alter physical HOME, machine-window lifecycle or their browser acceptance; no correction is marked SOLVED or DEFERRED. The JH-OWN-001 Field Impression scope decision remains unresolved; no further Field Impression scope was added.
- **Additional required research:** re-read `docs/README.md`, Work Board, Feature Registry, this handoff, `docs/implementation/JIHANKI_GAME_ENGINE_INTEGRATION.md`, the Art Game Design Bible, Artistic Direction, Machine-World Model, Development Milestones and the parallel-round role/ownership instructions.
- **Allowed paths used:** `js/game-engine.js`, `js/game-save.js`, `tests/game-engine-save.test.mjs`, `docs/implementation/JIHANKI_GAME_ENGINE_INTEGRATION.md` and this handoff only. No schema change was needed because the new fields are snapshot diagnostics, not saved-state fields.
- **Problem found:** `saveApi.load()` already returned the source (`new`, `primary` or `backup`), a recovery boolean and a warning, but `engine.getSnapshot().persistence` discarded that information and exposed only `available` and `readOnly`. In addition, if the primary save was absent and the backup existed but was corrupt/invalid, the loader silently returned a fresh state without preserving the raw backup in the recovery namespace or exposing a warning.
- **Engine API change:** `getSnapshot().persistence` retains the existing `available` and `readOnly` fields and now additionally exposes:
  - `loadedFrom`: `"new"`, `"primary"` or `"backup"`;
  - `recovered`: whether the load path recovered from backup or had to fall back after unusable saved data;
  - `loadWarning`: the load/migration warning, or `null` on an ordinary load.
    These are runtime diagnostics; they are not persisted and do not change the save schema.
- **Backup recovery correction:** when the primary key is missing but a backup exists and is invalid, the loader now preserves its raw content under `jihanki.game-engine.recovery.v1` and reports a stable warning such as `invalid-backup-corrupt-json`, with `loadedFrom: "new"` and `recovered: true`. The backup key itself is not deleted. Future-version backups retain their existing read-only handling.
- **Exact Systems commits in this continuation:**
  - `9a14ae52235fbefb7e17c0175968ec9ad7fb6a95` — expose save-load recovery diagnostics in the public engine snapshot.
  - `fa7b551fa4cf6749fe90a650cc690d982c209244` — add recovery test coverage (this first test fixture was corrected in a subsequent Systems commit).
  - `527d42c646713c751102635e09cb4500a2e6ba26` — correct the backup fixture so the prior cabinet state is the last-known-good backup.
  - `1b7bcd3e469b70c32c01b9488eaf74cb9ef56cd9` — preserve/report an invalid orphaned backup when the primary save is missing.
  - `d6aae060ede0398e4d1e1cb618e8f5fa3c47add7` — add test coverage for the invalid orphaned backup.
  - `fcdb90e986b4737436bf5eb2641a2175bb94c63f` — document the recovery diagnostics and invalid-backup warning in the Systems integration guide.
- **Latest relevant source blobs inspected:** `js/game-engine.js` `d8c3c8bdc60d4ee7206ae31489fb176a86e72170`; `js/game-save.js` `472a004eb48f668a4bf4218e7677ce71c740153d`; `tests/game-engine-save.test.mjs` `cf82c319ae3eddf186f1576047b47a2195d2917d`; `docs/implementation/JIHANKI_GAME_ENGINE_INTEGRATION.md` `47a11376e786a0a5b608d2b1d4a69c641c20a409`.
- **Test coverage added:** corrupt primary with no backup; valid backup restored after primary corruption; missing primary with corrupt orphaned backup; future-version primary read-only behavior; and storage-denied volatile fallback. Existing save, import/export, recovery, reset-isolation and migration tests remain.
- **Exact-head QA:** GitHub Actions run `46916064134` on HEAD `fcdb90e986b4737436bf5eb2641a2175bb94c63f` passed: `node --test tests/*.test.mjs`; **112 tests, 110 passed, 0 failed, 0 skipped, 2 TODO**. The two TODOs are the existing Web-owned hotspot-arrow-navigation and factory-integration expectations. A preceding run on `d6aae060ede0398e4d1e1cb618e8f5fa3c47add7` also passed 110/112 with the same two TODOs.
- **Integrated validation still open:** archive/reference workflow `46916064111` on the latest shared HEAD failed its archive integrity stage with `Media checksum mismatch: media/video/README.txt`; preceding JavaScript syntax, sitemap/SEO, game-core and interface stages passed. This is outside Systems ownership.
- **Browser/device boundary:** the same exact-head workflow's Chromium job found one serious axe `color-contrast` issue in the Pocket details dialog at both desktop and mobile viewports. The affected DOM belongs to Web's game dialog presentation; QA/Web own the correction. No Systems UI or CSS file was changed. The screenshots/report are attached to the Actions workflow artifact.
- **Visitor access / visibility:** no new visitor-facing control or route was added. Diagnostics are available to existing host code through `engine.getSnapshot().persistence`; this commit does not itself render a visitor notice. The existing contextual path remains PHOTO → canonical `photo-02` → FOLLOW RETURN TRACE inside the original JIHANKI cabinet. No separate game page or shell was introduced.
- **Local verification boundary:** no local checkout or working tree is available in this session. No local `git status`, local Node execution or clean-working-tree claim is made. The test results above are from remote GitHub Actions.
- **Changed paths in this round:** `js/game-engine.js`, `js/game-save.js`, `tests/game-engine-save.test.mjs`, `docs/implementation/JIHANKI_GAME_ENGINE_INTEGRATION.md` and `docs/agents/handoffs/systems-engineer.md`. No other agent-owned paths or shared tracking files were edited.
- **Remaining dependencies:** Web/QA must resolve Pocket-dialog color contrast and record desktop/mobile evidence; the archive/media owner must resolve the `media/video/README.txt` checksum; the Integration Coordinator alone reconciles the Work Board/Feature Registry; the project owner retains final JH-UI-001 acceptance and JH-OWN-001 Field Impression scope decision.

## Current continuation — JH-SYS-003 state reconciliation (2 December 2026)

**Systems status: MACHINE API IMPLEMENTED; WEB HOST ADOPTION AND QA CONTRACT HARNESS ARE NOW PRESENT. NO NEW SYSTEMS RUNTIME CHANGE IS CURRENTLY JUSTIFIED.** C1/C4 acceptance remains open because project-level browser/device and owner evidence is incomplete.

- **Repository:** `ilyaminineli/jihanki-site`
- **Locked remote write branch:** `game-design` only. This session began from remote HEAD `f2a66da96aa9f2bf0c3e4fc5651abe234853b540`. Concurrent Game Designer commits advanced the shared branch during inspection; the latest HEAD inspected immediately before this handoff write is `7e5447c51fa6e48aafdf2f002aca96a1de12f46e` (`design: refresh Game Designer remote-head handoff`). The exact remote branch was re-fetched before writing.
- **Task / Features:** `JH-SYS-003` / `JH-FTR-010`, `JH-FTR-012`.
- **Owner corrections:** `JH-UI-001` C1 and C4. Re-read the correction index and full original brief. Current ledger remains C1–C4 **IN_PROGRESS**, C5 **BLOCKED**; no item is SOLVED or DEFERRED.
- **Research completed:** `docs/README.md`; Work Board and Feature Registry (review only; coordinator-owned); owner-correction index and full JH-UI-001 brief; Machine Integration Contract; Art Game Design Bible; Artistic Direction; Machine-World Model; Liminal Art-Game Reference Study; Development Milestones; Experience Terminology; Mechanic Design Template; Agent Delegation Guide; this Systems handoff; current Web and QA handoffs; Systems integration guide; current machine adapter source and related tests.
- **Allowed paths:** `js/machine.js`, `docs/implementation/JIHANKI_GAME_ENGINE_INTEGRATION.md`, and this Systems handoff only. This continuation changed only this handoff. Do not edit the Work Board, Feature Registry, owner-correction ledger, Web/QA/Game Designer files, host renderer, CSS, HTML, archive content, service worker or audio code.
- **Latest source revisions inspected:** `js/machine.js` blob `b15265d4c9c7a8c7d4e3aec78b1bb204d9f097af`; `docs/implementation/JIHANKI_GAME_ENGINE_INTEGRATION.md` blob `5cab6bd9101015d52c711187c336fbbfc248c5ef`. Systems implementation commit remains `ba867b7e29d0150f94b6ea2fe85b43fab90e2e02` (machine-owned game-dialog adapter).
- **Single-application invariant:** `index.html` and the original cabinet remain the only player-facing application. All scenes remain CRT/view states inside `#screen-content`; expanded game content reuses the existing machine-owned `#artifact` window. No separate playable page, shell, iframe, route or replacement modal is permitted.
- **Visitor access path:** ordinary JIHANKI → PHOTO selector → canonical `photo-02` record → FOLLOW RETURN TRACE → Cabinet Forecourt in the existing CRT. Pocket details, full Field Notebook history and Save Tools open through the existing artifact window. The Systems adapter itself adds no visitor-facing control.
- **Public machine API:** `JIHANKI_MACHINE.openGameDialog({ id, title, content, returnFocus })`, `closeGameDialog(id)`, and `getState().activeGameDialogId`. Opening requires game view, no existing overlay/artifact, maintenance inactive and no pending archive purchase; it returns stable rejection reasons and leaves engine state untouched. Content is trusted local markup; callers escape dynamic data.
- **Lifecycle contract:** opening reuses private machine-owned `openSystemPanel()` internally; neither it nor `closeArtifact()` is exposed. The existing `#artifact-close`, backdrop, Escape and Tab-focus trap remain authoritative. Closing a matching game-dialog ID restores the prior shared-audio state and focus to the connected opener/captured active element; the existing CRT scene/panel and engine save remain underneath and unchanged. The host must not manipulate `#artifact` or call private machine functions.
- **Integration state:** Web has consumed the adapter for Pocket object details, full game-local Notebook history and Save Tools, retaining concise previews/status in the CRT. Save import/reset closes and re-renders the Save Tools dialog and transfers focus to the replacement opener. QA has added an adapter harness for accepted/rejected opens, matching/mismatched IDs, close, focus, view preservation, audio suppression/restoration and machine-owned close routes. This is implementation/integration evidence, not owner acceptance.
- **State-dependent visibility / controls:** no new DOM control or selector was added by Systems. The API is callable only in game view with the machine overlay available; the existing game dialogs are reached from current Pocket / Notebook / Save actions. Existing artifact controls remain the only close/wide controls; there is no second dialog control surface.
- **Current remote CI at HEAD `7e5447c51fa6e48aafdf2f002aca96a1de12f46e`:** QA baseline run `46902484844` failed: 111 tests, 99 passed, 10 failed, 2 TODO. Failures include Web/QA/Game Designer-owned source/layout checks. The dialog-focused test in `tests/game-action-bank-handoff.test.mjs` reaches the dynamic harness checks (open/close/focus/event behaviour) before failing a static regex that expects a one-line close-button binding; the source currently formats the listener across multiple lines. The compact Pocket assertion also expects a one-line `item.description || item.inspectText` expression in Web-owned host code. These are QA matcher/ownership handoffs, not evidence that the machine adapter's runtime contract failed; QA owns those tests and should make the matchers formatting-tolerant.
- **Current archive workflow:** run `46902485224` was still in progress at this handoff's last status check; the preceding exact-HEAD workflow `46902112820` failed at `node scripts/validate-archive.mjs` with `Media checksum mismatch: media/video/README.txt`; preceding syntax, sitemap/SEO, world/game-core and interface stages passed. Media/manifest repair is outside Systems ownership.
- **Current browser workflow:** the desktop/mobile Chromium job for run `46902485224` was still in progress when this handoff was written. A prior run on parent HEAD `f2a66da96aa9f2bf0c3e4fc5651abe234853b540` completed its desktop/mobile Chromium QA job successfully, but this is not independent owner acceptance or proof of physical touch-device, screen-reader or audible playback behaviour.
- **Branch / PR context:** PR #20 is an unrelated `main` → `game-design` cleanup deleting only `.idea` files; its head is not the locked branch and it is not the integration PR. PR #18 is closed and unmerged. No PR, merge, release or deployment action was taken.
- **Local verification boundary:** no local checkout is available in this session. No local `git status`, Node test command, or clean-working-tree claim is made. Inspection and this single-file handoff update use the remote GitHub API with an explicit `game-design` write target. Remote Actions results are identified above rather than represented as local test runs.
- **Current Systems assessment:** JH-SYS-003's machine adapter and integration contract are implemented; Web adoption and QA contract harness are present. No new Systems runtime defect was established by this review. Do not change machine code or QA assertions merely to accommodate brittle formatting checks. The shared Work Board still says JH-SYS-003 is in progress; the Integration Coordinator owns any status reconciliation.
- **Dependencies / next owner:** QA owns the formatting-tolerant contract/source assertions and current regression run; Web owns remaining host/UI/browser acceptance; Game Designer owns selector-document wording/table and authored content corrections; archive/media owner must resolve the `media/video/README.txt` checksum; the Integration Coordinator alone reconciles the Work Board and Feature Registry; project owner retains C1/C4/C5 browser/device acceptance and release decisions.
- **Remaining Systems work:** no independent unblocked JH-SYS-003 implementation item is currently identified. Keep JH-SYS-002 blocked until `JH-OWN-001` explicitly decides Field Impression scope. Resume Systems runtime work only under a newly registered/approved task or a concrete Systems-owned defect; do not duplicate Web, QA or archive work.
- **This continuation's changed paths:** `docs/agents/handoffs/systems-engineer.md` only. No Systems runtime, schema, test, integration-guide, owner-ledger or other-agent file was changed in this continuation.

---

## Final integration round update — 1 December 2026

**Final-round Systems status: READY WITH KNOWN LIMITATIONS** for the project owner's independent manual playtest. This classification applies only to the Systems-owned engine/state/save contract; it is not an overall game acceptance or release decision.

**Locked branch:** `game-design` only  
**Branch HEAD inspected before this handoff update:** `c8ffa92f0d656bf4f0e39fe879899d092bfb373e` (`design: record final handoff commit reference`)  
**Systems handoff content commit:** `efb25cc8eced7edc07785683fa48e8602943eea0` (this document refresh; the metadata follow-up records this exact SHA)  
**Systems commit in this round:** `b718559b9e488c05a62a8d7c89d9cee50fb48085` — changed only the title of one Systems-owned engine test; no runtime behaviour or assertion was changed.  
**Systems runtime / schema changes in this round:** none. The latest source SHAs are listed in §2 below and remained unchanged across the inspected concurrent integration commits.

### Final-round task and ownership review

This pass followed the final integration/stabilization prompt and retained the assigned Systems Engineer role. I re-read `docs/README.md`, the Work Board, Feature Registry, owner-correction index and full JH-UI-001 brief, the binding Machine Integration Contract, all available specialist handoffs, the latest QA report and playtest guide, plus the active engine, save, schema, world-data and host integration sources.

The applicable owner correction is **JH-UI-001 — Machine Mode, HOME Lifecycle and CRT Integration**. Its current ledger is C1 **IN_PROGRESS**, C2 **IN_PROGRESS**, C3 **IN_PROGRESS**, C4 **IN_PROGRESS**, C5 **BLOCKED**. Systems does not own those UI acceptance items and has not marked any correction solved. The compact CRT disclosure work exists in the Web host/CSS; reuse of the existing machine window remains dependent on a machine-owned public dialog adapter. Browser/device acceptance remains outstanding.

The one-application contract remains binding: `index.html` is the only player-facing application; game scenes remain inside the original cabinet's `#screen-content` CRT. No standalone game shell, playable `game.html`, iframe or alternate route was introduced.

### Engine and host reconciliation

Systems-owned source remains at these exact blob SHAs:

| Path                               | Current blob SHA                           | Final-round result                                                                     |
| ---------------------------------- | ------------------------------------------ | -------------------------------------------------------------------------------------- |
| `js/game-conditions.js`            | `c454a510acb7ea14fca5321904d8bb34c5e3944b` | No change; condition evaluator and reference validation retained.                      |
| `js/game-state.js`                 | `9f55a17bc77773ec4335c78058c6d0ed67beae69` | No change; bounded, validated game-only state retained.                                |
| `js/game-save.js`                  | `adba768adfedcbcb427e13a3fb4e5467fcc967d6` | No change; versioned storage, migration, backup/recovery and reset isolation retained. |
| `js/game-engine.js`                | `212ad896940e38cb334676ff1744fcd85b8f8c7d` | No change; public API and game progression retained.                                   |
| `schemas/game-world.schema.json`   | `1aac2e59db3dff16740deb3cb3ccee45200a8a0c` | No change.                                                                             |
| `schemas/game-objects.schema.json` | `f58cc88f15843220e66cf1ac93334d14bc8b9b68` | No change.                                                                             |
| `schemas/game-quest.schema.json`   | `7d76639b491fcbd805ec0263865a714f63ef624d` | No change.                                                                             |
| `schemas/game-save.schema.json`    | `82953b5db5e88700d962bcce15737b183968e6ae` | No change.                                                                             |
| `tests/game-engine-core.test.mjs`  | `63bbea6bd83e7c746afb1497f9d30c449bd0b5f3` | One test title clarified; assertions unchanged.                                        |
| `tests/game-engine-save.test.mjs`  | `80378333ed2851090e9fb1369ee50b509576ef9b` | No change.                                                                             |

The host remains Web-owned at `js/game/cabinet-host.mjs` blob `cdaa7711cda9823be190cf87ac5618d3b86155db`. It constructs the engine from the current composite `data/game/world.json`; the host's Field Notebook form calls `engine.recordImpression()`. No Systems change to the host, world data, machine controller or audio module was made.

**Important HOME distinction:** engine `returnToStart()` returns to the configured starting _game-world scene_ and preserves game progress. It is not physical cabinet HOME. Physical HOME and active-scene Escape are Web/machine-owned and use `JIHANKI_MACHINE.exitGameMode()`, preserving the engine save. The Systems-owned test title previously said “physical HOME” while calling `engine.returnToStart()`; commit `b718559b9e488c05a62a8d7c89d9cee50fb48085` corrects that title to identify the in-world engine method. Its setup and assertions are unchanged.

### Current public engine and state contract

The active API remains version 1: `getSnapshot`, `subscribe`, `enterScene`, `returnToStart`, `inspect`, `collect`, `useObject`, `performAction`, `recordImpression`, `save`, `exportSave`, `importSave`, `reset`.

The engine remains responsible for deterministic condition evaluation, scene-local inspection, repeat-safe object acquisition/use, authored quest progression and isolated game state. Relevant event vocabulary used by the current Sound/Web contract includes `object-collected` and `machine-operated`; `sound-heard` records selection of Listen and is not proof of audible playback. The engine remains audio-agnostic; the existing machine audio API remains the only sound/mute owner.

The save remains `jihanki-game-engine-save`, schema version 1, using only:

- `jihanki.game-engine.save.v1`
- `jihanki.game-engine.backup.v1`
- `jihanki.game-engine.recovery.v1`

The engine continues to validate import format/schema/world/state, migrate version 0, preserve invalid data for recovery, preserve future-version saves read-only, use volatile memory when storage is unavailable, and reset only the game namespace. The notebook remains bounded to 100 entries and 500 characters per entry; the event log remains bounded to 100 entries. Game inventory/notebook/quest state is not canonical archive Notes, Collection, receipts, credit, stock or machine view state.

### Field Impression — implemented, owner scope unresolved

The active host/engine contains the bounded Field Impression route. `recordImpression(value)` trims input, rejects blank text and text above 500 characters, and stores accepted content as `kind: "visitor-impression"`, `truthLayer: "interpretive"`, `sourceRecordIds: []` in the game-local notebook/save. It does not mutate canonical Notes or archive data, credits, receipts, collection or stock.

This source implementation is not an approval decision. **JH-OWN-001 remains BLOCKED** pending the project owner's explicit implement/defer decision. The Work Board and Feature Registry still contain stale Field Impression statements and are Integration Coordinator-owned; QA-owned documents now describe the live route and pending decision. Systems did not edit shared tracking files or duplicate the issue tracker. No additional Field Impression feature work should be started while the owner decision remains unresolved.

### Verification — exact remote evidence

The following GitHub Actions jobs ran on the exact inspected branch commit `b718559b9e488c05a62a8d7c89d9cee50fb48085`:

| Workflow                        | Run ID        | Result   | Evidence                                                                                                                                                                                                                                                                                                              |
| ------------------------------- | ------------- | -------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| JIHANKI QA baseline             | `46734630959` | **PASS** | `node --test tests/*.test.mjs`; 89 tests, 89 passed, 0 failed, 0 skipped, 0 TODO. Node.js 22. The run includes Systems engine/core and save tests.                                                                                                                                                                    |
| Archive and reference integrity | `46734631028` | **PASS** | JavaScript syntax checks; `node scripts/validate-game.mjs`; `node --test tests/game-core.test.mjs` (14/14); `node scripts/validate-interface.mjs`; `node scripts/validate-archive.mjs`; `node scripts/build-media-manifest.mjs --check`. Archive validation covered 361 runtime archive records and 341 media assets. |

The previously reported two broken relative links in Game Designer-owned documents were repaired by Game Design commits `fb3501cb14d214773098e763d9d17eb9d3495e73` and `f7ef9ce3a97c2fed348abc281aa59f64fba26a54`; the archive validator then passed on the exact Systems test commit above.

**Verification boundary:** these are remote GitHub Actions results, not commands executed locally by this Systems session. A local clone was unavailable (GitHub DNS/network resolution failed), so no local `git status`, local Node run or working-tree cleanliness claim is made. No real-browser session, mobile/touch-device pass, screen-reader test, audio audition, offline/quota test or unfamiliar-player playtest was performed by Systems. QA's 89/89 baseline does not replace these checks.

### Remaining status and owner-playtest focus

- **P0 in Systems scope:** none found in the inspected engine/state/save implementation.
- **P1 in Systems scope:** none confirmed by the current engine/schema/test review or exact-head automation.
- **P2 in Systems scope:** no runtime defect identified; only the test-title clarification above.
- **External gates:** JH-OWN-001 Field Impression implement/defer decision; JH-UI-001 C1–C4 browser/device acceptance and C5 integrated acceptance; owner JH-OWN-002 manual playtest. These are not Systems-owned defects.
- **Owner should exercise first:** contextual entry and save resume; Return Channel → Forecourt via the in-world action versus physical HOME to ordinary JIHANKI home; Carbon Slip repeat-safe pickup; deterministic Three Marks conditions and repeat-safe reward; save/reload; export/import; corrupt/future-version recovery; reset isolation; storage-unavailable feedback. Treat Field Impression as optional/unapproved until JH-OWN-001 is resolved.
- **Systems recommendation:** the Systems subsystem is ready for independent owner testing with the limitations above. Do not infer that the whole application is ready for release.

The Work Board currently still records JH-SYS-001 as `handoff-refresh-needed` and JH-SYS-002 as `blocked`; the Integration Coordinator owns that reconciliation. This handoff does not edit the Work Board or Feature Registry.

---

**Task:** JH-SYS-001 — Systems canonical handoff refresh  
**Role:** Systems Engineer  
**Previous snapshot status:** SOURCE REVIEW COMPLETE — HANDOFF REFRESHED (superseded by the final-round update above)  
**Repository:** `ilyaminineli/jihanki-site`  
**Locked branch:** `game-design`  
**Inspected base HEAD:** `8c3dabad01f7f0fad075491866eb590fe3d9054f`  
**Inspected commit:** `design: align scene orientation with machine HOME lifecycle` (1 December 2026, 19:46 UTC)  
**Work Board scope:** update this handoff only; Systems runtime/schema/test changes require a separately registered task.

## 1. Scope, ownership and authority

The current Work Board assigns JH-SYS-001 to this file only: `docs/agents/handoffs/systems-engineer.md`. It asks for the active engine API, state, save/recovery, tests and exact source revisions. JH-SYS-002 (Field Impression state/API support) remains **blocked** on JH-OWN-001 and the Game Designer's approved scope recommendation.

The source review follows the owner-selected single-application architecture in `docs/project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md`: `index.html` is the only player-facing application, the original cabinet remains present, and game scenes are rendered in its existing `#screen-content` CRT. Game logic, state, schemas, data and tests are internal modules, not another application.

**Do not create, load or restore a standalone game shell, playable `game.html`, iframe, separate launch route or parallel machine state system.** The legacy `js/game/app.mjs`, `js/game/core.mjs`, `js/game/save.mjs` and `js/game/entry.mjs` path is not the canonical application route.

### Owner-correction review

Reviewed the owner-correction index and the full [JH-UI-001 — Machine Mode, HOME Lifecycle and CRT Integration](../../implementation/owner-correction-briefs/JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md).

Systems relevance:

- **JH-UI-001-C1 — HOME lifecycle:** Systems owns the game-state/save contract; the machine-level exit itself belongs to the Web host and existing machine transition API. The engine save must survive leaving and re-entering game mode. Do not repurpose `engine.returnToStart()` as physical HOME.
- **JH-UI-001-C4 — compact CRT / existing machine windows:** keep engine scene, inventory, quest and notebook state separate from machine view/dialog state. Opening or closing an existing machine window must not mutate or reset game progress.
- **JH-UI-001-C5 — integrated acceptance:** still an integration/QA gate, not something the Systems unit suite can sign off.

The final-round correction ledger records C1–C4 as **IN_PROGRESS** and C5 as **BLOCKED**. No correction is marked solved by this handoff.

## 2. Current runtime layout and load order

The canonical application loads the Systems scripts in this order before the Web host module:

1. `js/game-conditions.js`
2. `js/game-state.js`
3. `js/game-save.js`
4. `js/game-engine.js`
5. `js/game/cabinet-host.mjs` (module; Web-owned)

The host fetches `data/game/world.json` and constructs the engine with:

```js
window.JIHANKI_GAME_ENGINE.create({
  world,
  objects: world.objects,
  quests: world.quests,
});
```

The composite `data/game/world.json` is the active content definition. Do not substitute the historical flat-file paths from the first-round prompt for the current repository layout.

### Systems-owned source files

| Path                    | Responsibility                                                                       | Inspected blob SHA                         |
| ----------------------- | ------------------------------------------------------------------------------------ | ------------------------------------------ |
| `js/game-conditions.js` | Deterministic condition evaluation and condition reference validation                | `c454a510acb7ea14fca5321904d8bb34c5e3944b` |
| `js/game-state.js`      | Initial state, truth layers, bounded events/notebook, state validation               | `9f55a17bc77773ec4335c78058c6d0ed67beae69` |
| `js/game-save.js`       | Versioned game-only storage, migration, backup/recovery, import/export/reset         | `adba768adfedcbcb427e13a3fb4e5467fcc967d6` |
| `js/game-engine.js`     | Public engine API, action dispatch, scene/object/quest progression and subscriptions | `212ad896940e38cb334676ff1744fcd85b8f8c7d` |

Schemas under `schemas/`:

- `schemas/game-world.schema.json`
- `schemas/game-objects.schema.json`
- `schemas/game-quest.schema.json`
- `schemas/game-save.schema.json`

The schema and runtime contract use version 1. Keep stable scene, hotspot, object, quest and archive IDs. Conditions are data-authored and deterministic; they do not execute JavaScript from JSON.

## 3. Public engine API

The browser global is `window.JIHANKI_GAME_ENGINE` (API version 1). The factory is:

```js
const engine = window.JIHANKI_GAME_ENGINE.create({
  world,
  objects: world.objects,
  quests: world.quests,
});
```

The engine instance currently exposes:

| Method                          | Contract                                                                                                                                                          |
| ------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getSnapshot()`                 | Returns a detached snapshot of game state, current scene, derived machine-display data, inventory, quest summaries and persistence availability/read-only status. |
| `subscribe(listener)`           | Receives a new snapshot and event after accepted state changes; returns an unsubscribe function. Listener errors do not interrupt state progression.              |
| `enterScene(sceneId)`           | Enters a scene only when it is a declared current-scene exit.                                                                                                     |
| `returnToStart()`               | Returns to the world's configured starting scene without clearing progress. This is an in-world scene return, **not** physical machine HOME.                      |
| `inspect(hotspotId)`            | Inspects a hotspot in the current scene.                                                                                                                          |
| `collect(objectId)`             | Collects an object available in the current scene; repeat collection is idempotent.                                                                               |
| `useObject(objectId, targetId)` | Validates inventory ownership and the object's allowed target before recording use.                                                                               |
| `performAction(actionId)`       | Dispatches the authored action for a current-scene hotspot.                                                                                                       |
| `recordImpression(value)`       | Records a bounded interpretive visitor note in the game-local notebook. See §7.                                                                                   |
| `save()`                        | Persists the current game state unless the save is read-only or storage is unavailable.                                                                           |
| `exportSave()`                  | Produces a versioned game-save envelope. A preserved future-version save is exported without overwriting it.                                                      |
| `importSave(data)`              | Validates format, schema, world identity and state before persisting imported state.                                                                              |
| `reset()`                       | Resets only the game engine save namespace.                                                                                                                       |

State-changing results use `accepted`, `reason` and `snapshot`, with optional `result` details. Do not make the engine responsible for DOM rendering, focus, machine navigation, audio playback or archive transactions.

### Supported action and condition vocabulary

The engine validates the authored action vocabulary: `inspect`, `enter`, `listen`, `operate`, `wait`, `collect`, `use`, `compare`, `archive-record` and `action`.

The condition evaluator supports: `scene-visited`, `hotspot-inspected` / `spot-inspected`, `object-collected`, `object-used`, `action-performed`, `sound-heard`, `archive-record-viewed` and `flag-set`. Unknown condition types and invalid references are rejected rather than executed.

## 4. State model and truth layers

State version: **1**. The active model includes:

- `worldId`, `currentSceneId`, `visitedSceneIds`;
- `inventoryObjectIds`;
- `inspectedHotspotIds`, `heardHotspotIds`, `usedObjectTargets`, `performedActionIds`;
- `viewedArchiveRecordIds`;
- boolean `flags`;
- per-quest progress, completed stages, reward state and completion timestamp;
- `notebookEntries`, bounded `eventLog`;
- `settings.reducedMotion`;
- creation/save timestamps.

Truth layers are exactly `documentary`, `interpretive` and `fictional`. Archive records are referenced by stable ID; game inventory and fictional discoveries do not copy or mutate canonical archive records.

Limits enforced by the state helper include:

- notebook: at most 100 entries;
- event log: at most 100 entries;
- notebook text: at most 500 characters per entry;
- boolean-only game flags;
- unique, non-empty identifiers in state ID arrays;
- scene, hotspot, object and quest references validated against the active world definition.

The machine's audio mute preference is intentionally not a game setting. The existing `window.JIHANKI_AUDIO` / `js/audio.js` subsystem remains the only sound and mute owner.

## 5. Save, migration and recovery contract

The save format is `jihanki-game-engine-save`, schema version 1. The active keys are:

| Key                               | Purpose                                                               |
| --------------------------------- | --------------------------------------------------------------------- |
| `jihanki.game-engine.save.v1`     | Primary game state                                                    |
| `jihanki.game-engine.backup.v1`   | Previous valid primary snapshot                                       |
| `jihanki.game-engine.recovery.v1` | Preserved raw data and reason when a save cannot be accepted/replaced |

Important behaviours verified by source inspection and represented in Systems-owned tests:

- The save envelope includes format, schema version, world ID, export timestamp and state.
- Import rejects malformed JSON/shape, unsupported versions, unknown formats, world mismatches and invalid state without replacing the current valid game state.
- Version 0 data is migrated into version 1 defaults while preserving valid scene/progression fields.
- Before a valid primary is replaced, the prior valid primary is copied to the backup key.
- Corrupt/invalid primary data is preserved in recovery before a valid backup is considered.
- A future-version primary or backup is preserved and opens the engine in read-only mode; the engine does not silently overwrite it.
- Objects declared `persistent: false` may exist for the current session but are omitted from persisted/exported inventory.
- If browser storage is unavailable, the engine falls back to volatile in-memory storage and exposes `persistence.available === false`. This is not durable persistence.
- Reset removes only the three `jihanki.game-engine.*.v1` keys; it does not clear archive collection, receipt, credit, machine or audio keys.

Never use `localStorage.clear()` to reset game progress. Never reuse archive storage keys for game state.

## 6. Machine-host integration and HOME boundary

The engine is mounted inside the original cabinet by the Web-owned `js/game/cabinet-host.mjs`. Its snapshot describes the current scene as a game-mode CRT display (`hostApplication: "jihanki"`, `surface: "crt"`, `mode: "game"`).

The latest host implementation routes physical HOME and the active-scene Escape action through the existing machine-owned:

```js
window.JIHANKI_MACHINE.exitGameMode();
```

On an accepted exit, the machine's original home renderer resumes. The engine is not reset; its game save and progression remain available for contextual re-entry via PHOTO → canonical `photo-02` → FOLLOW RETURN TRACE. The host preserves the distinct BACK TO TRACE return after opening an archive category/record while game mode remains active. Pending-transaction and maintenance guards remain machine-owned.

**Systems rule:** do not change `returnToStart()` to implement application HOME. It retains its meaning as a local return to `world.startingSceneId`; physical HOME is a machine-level mode exit implemented by the host/machine controller. The new owner correction JH-UI-001-C1 supersedes older paragraphs in historical integration material that say otherwise.

The engine must remain independent from the machine's purchase/receipt/credit/stock state. Game pickup and game rewards are game-owned state transitions, not archive purchases.

## 7. Field Impression — implemented source, scope decision still open

The previous placeholder and older integration/QA text say visitor-written Field Impressions are unavailable. That statement no longer matches the active source at the inspected HEAD:

- `js/game-engine.js` exposes `recordImpression(value)`.
- Input is trimmed; blank values are rejected; values longer than 500 characters are rejected.
- A successful entry uses `kind: "visitor-impression"`, `truthLayer: "interpretive"` and an empty `sourceRecordIds` array.
- The active Web host renders `LEAVE A FIELD IMPRESSION` in the Field Notebook and submits through this engine method.
- The entry is game-save-only. It is not written to canonical Notes, archive records, archive Collection, receipts, credits or stock.
- The host distinguishes durable browser storage from session-only fallback and disables new writes for a newer-version read-only save.

This is **implemented in inspected source**; it is not a claim of owner acceptance or browser verification. JH-OWN-001 remains blocked in the Work Board, and the Game Designer handoff explicitly says the project owner must decide whether the feature belongs in this vertical slice or is formally deferred. If retained, it must remain an optional interpretive notebook affordance and must never become a Three Marks condition or a documentary archive claim.

**Cross-role reconciliation required:** the Work Board JH-SYS-002 description and Feature Registry JH-FTR-018 row still state that no active host/API route exists. Those tracking files are Integration Coordinator-owned and were not edited. QA report/playtest text also contains older unavailable wording and is QA-owned. Reconcile only after the owner decision; do not duplicate a correction tracker or unilaterally change another role's files.

## 8. Feature and current task mapping

| Feature ID                    | Systems contribution / evidence                                                                                              | Current qualification                                                                                                                                                                           |
| ----------------------------- | ---------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| JH-FTR-013 — Three Marks      | Deterministic three-condition quest evaluation, progress stages and idempotent reward handling in the engine/world contract. | Engine/world automation is present; actual visitor/browser loop still needs integrated verification. `sound-heard` records selection of Listen, not proof that the visitor audibly heard sound. |
| JH-FTR-014 — game-local save  | Versioned primary/backup/recovery save, import/export, migration and isolated reset.                                         | Automated test source exists; browser storage/quota/offline behaviour remains outside this handoff's verification.                                                                              |
| JH-FTR-018 — Field Impression | Bounded interpretive-note API, state validation and game-save persistence are present in active source.                      | Implementation exists; project-owner implement/defer decision and QA/browser acceptance remain unresolved.                                                                                      |

Current task:

- **JH-SYS-001:** refresh this canonical handoff. Scope complete after this contribution is committed.
- **JH-SYS-002:** do not start a new runtime/API implementation while its dependency JH-OWN-001 is blocked. The API and host form already exist in source; the outstanding work is decision/status reconciliation and verification, not inventing a second API.

## 9. Systems-owned tests and verification boundary

Systems-owned suites:

- `tests/game-engine-core.test.mjs` — engine API, definition/schema validation, scene transitions, inspection, collection, object use, ordered quest progression, subscriptions, detached snapshots, invalid definitions/actions, Field Impression validation/isolation and bounded notebook IDs.
- `tests/game-engine-save.test.mjs` — persistence across engine instances, export/import, backup recovery, version migration, future-version read-only handling, save namespace isolation, volatile storage, non-persistent objects and machine-scene return persistence.

The current files were source-inspected at:

- `tests/game-engine-core.test.mjs`: `95a1f7e1ebd1e242b199ce8ed8f3096e82c3fcbe`
- `tests/game-engine-save.test.mjs`: `80378333ed2851090e9fb1369ee50b509576ef9b`

**Tests executed by this Systems session:** none. The available environment did not contain a local repository checkout, so no local `git status`, Node test command or local validator run was possible. The remote combined-status query returned no status entries for inspected commit `5488d869dfc4f49c1e05788f5860d957f2ebd55d`; the available workflow-run lookup returned no PR-triggered runs for that commit. Those empty results are not a passing CI claim. The QA handoff records a historical 87/87 baseline at `9a44601dbe87ef79fdb131be41d7e90dd236ff04`, but that predates later host/icon/UI updates and is not evidence for the latest head.

No real-browser, device, screen-reader, audio audition, offline storage, quota/recovery or unfamiliar-player test was performed by Systems in this session. Automated tests are not proof of host/UI acceptance.

## 10. Current source snapshot and changes in this handoff

**Shared remote branch:** `game-design`  
**Base HEAD inspected for this handoff:** `8c3dabad01f7f0fad075491866eb590fe3d9054f`  
**Commit:** `design: align scene orientation with machine HOME lifecycle`  
**Changed paths by this Systems task:** `docs/agents/handoffs/systems-engineer.md` only.
**Handoff content commit:** `04403c1d32a06efd06f3b6e62a89abfe8673b18f` (this is the commit that replaced the placeholder with the refreshed handoff).  
**Systems engine/schema/test paths changed by this handoff:** none.  
**Other roles' paths changed by this handoff:** none.

The latest preceding shared changes reviewed include:

- Web host HOME/ESCAPE machine-exit change and regression assertions;
- Web pictogram, game-control and CRT token updates;
- refreshed Game Designer, Web Developer, QA and Sound Designer handoffs;
- the Game Designer's `8c3dabad` correction of both authored scene-orientation strings to match physical HOME exiting to ordinary JIHANKI home.

The Work Board, Feature Registry, owner-correction ledger, QA-owned documents, Web-owned host/styles and Game Designer-owned content were not edited by this Systems contribution.

## 11. Outstanding dependencies and next owners

1. **Integration Coordinator:** reconcile JH-SYS-002 / JH-FTR-018 and the Work Board/Feature Registry with the live Field Impression API/form; keep the owner decision pending until JH-OWN-001 is explicit.
2. **Project owner:** decide whether Field Impression remains in the vertical slice or is formally deferred. Existing code does not decide product scope.
3. **QA Engineer:** run `node --test tests/*.test.mjs` and the repository validators on a current, exact branch HEAD; reconcile outdated Field Impression assertions/docs as assigned; separately complete integrated browser/device acceptance.
4. **Web Developer:** continue JH-UI-001-C4 and browser/device evidence for C1–C3; preserve the machine-owned exit, existing windows, focus/return context and shared machine audio.
5. **Game Designer:** scene orientation text was corrected in commit `8c3dabad01f7f0fad075491866eb590fe3d9054f`; retain stable scene/hotspot IDs and keep Field Impression optional if approved.
6. **Systems Engineer:** no engine change is presently registered. Continue only against a new/updated Systems task; do not edit designer-owned `data/game/world.json`, Web-owned host code, QA-owned tests or coordinator-owned board/registry under JH-SYS-001.

## 12. Continuation guardrails

- Preserve the one-cabinet / one-application machine architecture.
- Keep game save and quest state isolated from archive credits, receipts, stock, collection, machine transitions and audio preferences.
- Do not add a second engine, duplicate Field Impression API, duplicate audio owner or new machine-level state machine.
- Do not treat `returnToStart()` as physical HOME.
- Do not mark owner-correction items solved from source presence or unit tests alone.
- Do not claim tests, CI, browser/device acceptance, clean working tree or a push that was not actually observed.
- Work only on `game-design`; re-fetch its latest HEAD before each further branch update; never force-push, reset, merge or deploy without the project owner's approval.

---

## Systems continuation — production save import boundary (9 December 2026)

**Scope:** M11 save/recovery assurance; production classic engine only. The unmounted ESM save namespace remains a preserved legacy source and is not deleted or reworked here.

**Branch:** `game-design` only. Starting HEAD: `c85f0f7c02d65c6cb3925fedb2e1891bc407a665`.

### Change

- Hardened `JIHANKI_GAME_SAVE.importSave()` so the candidate state is first projected to persistent data, then explicitly revalidated before the existing save transaction writes anything.
- Added regression coverage for malformed envelope metadata, wrong format/version/world metadata, non-object state shape, invalid state schema version, invalid referenced scene, unchanged active primary/backup on rejection, and export/import of persistent-only inventory.
- No production save namespace, schema version, engine API, world definition, canonical archive data, cabinet transaction data, or legacy ESM key is changed.

### Verification boundary

This remote GitHub-only pass could not execute Node locally. The new tests must be run in CI against the exact resulting branch HEAD. Browser/device, assistive-technology, audible-playback and unfamiliar-player acceptance remain separate and open. JH-UI-001 remains C1–C4 IN_PROGRESS and C5 BLOCKED; JH-OWN-001 remains a project-owner decision.

### Follow-up gates

1. Run `node --test tests/game-engine-save.test.mjs` and the complete `node --test tests/*.test.mjs` suite.
2. Run the production game/archive validator and desktop/mobile Chromium workflow on the exact new HEAD.
3. Keep the legacy ESM save namespace untouched until a separately reviewed migration decision has a fixture-backed plan.
