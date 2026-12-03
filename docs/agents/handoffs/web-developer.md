## Current Web implementation handoff — parallel round (3 December 2026)

> This is the authoritative Web status for the current shared branch. Older sections below are retained as historical implementation records; this update supersedes their statements that the machine-owned game-dialog adapter is unavailable, that arrow-key hotspot navigation is still unimplemented, or that the current source baseline is `3bf9d72`.

**Role:** Web Developer  
**Repository:** `ilyaminineli/jihanki-site`  
**Locked write branch:** `game-design` only  
**Starting remote HEAD for this Web change:** `9896db69a5da2664e9f31a75e7514fb1e05745ae`  
**Web implementation commit:** `24b21c19d42d50efc5d87b4e3bdcde55e4b7cc9f`  
**Reviewed branch HEAD for this handoff:** `24b21c19d42d50efc5d87b4e3bdcde55e4b7cc9f`  
**Local checkout:** unavailable. Work was inspected and committed through the remote GitHub repository API. No local `git status`, local Node test run, or clean-working-tree claim is made.

### 1. Scope and owner corrections

- Continued as **Web Developer** under JH-WEB-001; no role change.
- Re-read `docs/README.md`, the Work Board, Feature Registry, the owner-correction index and the complete applicable `JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md` brief, alongside the current machine integration contract, execution plan, gameplay vision/direction, milestones and role handoffs.
- JH-UI-001 remains binding. Its C1–C4 items remain **IN_PROGRESS** and C5 remains **BLOCKED**; no owner-correction item was marked SOLVED or DEFERRED.
- The Systems-owned public `JIHANKI_MACHINE.openGameDialog/closeGameDialog` adapter is present in `js/machine.js`. The Web host consumes it for Pocket object details, full Field Notebook history and Save / Status tools. Those surfaces reuse the original machine-owned `#artifact`; this round did not alter the Systems API, shared focus trap, Escape/close lifecycle or audio suppression.
- The canonical player-facing host remains `index.html` and the original cabinet/CRT. No second game shell, route, iframe, physical control or Figma-derived geometry was added.

### 2. Web implementation committed

**Changed paths (Web-owned):**

- `js/game/cabinet-host.mjs`
- `sw-shell.js` (generated offline dependency manifest)

**CRT hotspot keyboard navigation**

- Added left/right focus cycling between visible, enabled `[data-game-hotspot]` buttons in the active CRT stage.
- The cycle follows the renderer's deterministic DOM order: upper/lower spatial band, then left-to-right; both directions wrap at the ends.
- It only engages when a CRT hotspot is already focused, the game scene is displayed, the machine is not in maintenance, and the artifact dialog is closed.
- Inputs, textareas, selects and content-editable controls retain their normal arrow-key behaviour. Arrow keys outside a focused CRT hotspot are not intercepted.
- Existing Enter/Space button activation, numeric round-control shortcuts, Escape/HOME lifecycle, hotspot dispatch and archive selector semantics are unchanged.

**Offline shell**

- Regenerated `sw-shell.js` with shell version `v-0d23fd98`.
- Removed the trailing comma in the generated array so `scripts/build-service-worker-shell.mjs --check` can parse and validate the manifest. The exact-head archive workflow now passes the generated offline-shell check.
- No new runtime dependency or service-worker cache policy was introduced.

### 3. Exact-commit verification

All evidence below is for implementation commit `24b21c19d42d50efc5d87b4e3bdcde55e4b7cc9f`.

- **QA baseline #492 / Actions run `47124759714`:** `node --test tests/*.test.mjs`, Node.js 22 — **133 passed, 0 failed, 0 skipped, 0 TODO**. [Run](https://github.com/ilyaminineli/jihanki-site/actions/runs/47124759714)
- **Archive / Browser workflow #1786 / Actions run `47124759716`:** passed. Archive/reference integrity completed successfully, including syntax, sitemap/SEO, world/game-core, the full regression diagnostic, generated offline shell, interface hierarchy/shell geometry, archive/reference/local-asset integrity and media-manifest checks. [Run](https://github.com/ilyaminineli/jihanki-site/actions/runs/47124759716)
- **Desktop/mobile Chromium QA:** passed at two viewports; browser report recorded **0 errors and 0 warnings**. The run uploaded 53 files as artifact `jihanki-browser-qa-1786` (artifact ID `15728974888`). [Artifact](https://github.com/ilyaminineli/jihanki-site/actions/runs/47124759716/artifacts/15728974888)
- The current browser script verifies general keyboard focus, the round-action Tab sequence and dialog focus restoration, but it does **not yet exercise ArrowLeft/ArrowRight hotspot cycling**. Therefore the new arrow behaviour is implemented and included in the exact-head regression/browser build, but does not yet have a dedicated automated interaction assertion. QA owns `scripts/browser-qa.mjs` and `tests/`; request a focused test there rather than editing QA-owned files from Web.
- No physical-device touch test, actual screen-reader session, audible device audition or unfamiliar-player playtest is claimed. CI Chromium emulation is not physical-device or owner acceptance.

### 4. Remaining work and coordination

- **QA Engineer:** add a focused browser assertion for ArrowLeft/ArrowRight movement and wrap between visible CRT hotspots, plus guards showing that arrow keys in text inputs and outside focused hotspots retain native behaviour.
- **Project owner / QA:** complete the uncoached Three Marks and Memory Weave playtest and physical-device, assistive-technology and audio acceptance. Correct only friction demonstrated by that evaluation; do not add another archive cluster before the gate.
- **Integration Coordinator:** reconcile the Work Board and Feature Registry against this exact implementation/CI evidence. Web has not edited those coordinator-owned files.
- **JH-UI-001:** C1–C4 remain IN_PROGRESS pending their complete browser/device/owner acceptance; C5 remains BLOCKED. The passing Actions runs do not solve those corrections by themselves.
- **No other agent-owned files were edited.** Systems machine/dialog implementation, QA tests/reports/workflows, Game Designer content/world data and Sound audio definitions remain outside this Web change.

---

## Current implementation reconciliation — 3 December 2026

> This snapshot supersedes older handoff passages below wherever they say only two CRT scenes exist, photo-02 is the only archive anchor, or the first archive-led connection thread remains unimplemented.

- Reviewed branch HEAD: 3bf9d7203d68b009e094d5cab5f69e799808533d (game-design).
- The active world has three in-CRT scenes: cabinet-forecourt, machine-interior / Return Channel, and memory-weave.
- Three Marks is implemented as a fictional mechanism investigation.
- Memory Weave is implemented as an archive-led Uno-Misaki investigation using photo-251, photo-206, daily-2026-07-25, sound-12 and tunnel.
- Two authored connections exist: uno-misaki-two-views (documentary) and uno-misaki-field-to-work (interpretive). Their evidence caveats are binding.
- The active engine gates confirmation on all canonical endpoint records being viewed; successful confirmation is idempotent, persists and creates a source-linked game Field Notebook entry. Focused tests cover prerequisites, persistence/export-import, provenance, repeated confirmation and old-save compatibility.
- Exact-head QA workflow 47025417854 and Archive/Browser workflow 47025417915 passed; the latter includes desktop/mobile Chromium and archive/reference validation.
- These automated results do not establish unfamiliar-player comprehension, physical-device ergonomics, actual screen-reader behaviour, or audible-playback acceptance.

**Next project gate:** conduct an uncoached evaluation of Three Marks and Memory Weave, then correct only demonstrated friction. Follow docs/ARCHIVE_DRIVEN_GAMEPLAY_EXECUTION_PLAN.md and current owner-correction briefs. Do not add another archive cluster or room before this gate.

**Web Developer:** preserve the production cabinet and CRT geometry, archive selector semantics, round-action bank, COIN/HOME/PICK UP ownership and existing #artifact dialog. Correct discoverability and legibility only within the actual machine interface; Figma mock layout is not a CSS spec.

# Web Developer — Persistent Role Handoff

## Final integration round — Web stabilization and owner playtest handoff (1 December 2026)

**Role:** Web Developer  
**Final Web status:** **READY WITH KNOWN LIMITATIONS** for the project owner's independent manual playtest. This is not overall project acceptance or release approval.  
**Repository:** `ilyaminineli/jihanki-site`  
**Locked write branch:** `game-design` only  
**Starting HEAD for this stabilization continuation:** `8173f1ae52598a0f1f455703a47a8500a699129d`  
**Latest shared HEAD inspected before this handoff update:** `52b88796d242a14199aa53d6430ec0f8f3d00f9d`  
**Latest completed integrated CI source SHA:** `d9d6b142dd07ae7e5867fac4ebdde93a390e462f`  
**Latest Web runtime commit:** `e1c622a3d6c5d1bfeb7c7a1332b13ccd083ad291`  
**Latest Web CRT stylesheet commit:** `80ea6391e1edec150fb6e8aa514395c7de10f6b9`  
**Web owner-correction ledger commits:** `f70d18b0acd17e275df5e92b27d42e4f7333fb58` and `52b88796d242a14199aa53d6430ec0f8f3d00f9d`. This handoff refresh follows them.  
**Local checkout:** unavailable. All inspection and writes used the remote repository API; no local `git status`, local test execution or clean-working-tree claim is made.

### 1. Role, task and owner-correction review

This is the final coordinated stabilization round, not a new development phase. The role remains Web Developer. The Web-owned paths are the cabinet game host/renderer, game presentation CSS, application script/style integration and service-worker shell integration. The canonical player-facing application remains `index.html` and the original cabinet's `#screen-content` CRT. No separate game shell, page, iframe, route, modal or navigation destination has been created.

Reviewed the required documentation index, Work Board, Feature Registry, owner-correction index, full applicable brief, Machine Integration Contract, all five role handoffs, QA report and playtest guide, active HTML/CSS/host/machine/audio/engine/world/save/service-worker sources, recent cross-role commits and the current archive/QA validation jobs.

The applicable owner correction is **JH-UI-001 — Machine Mode, HOME Lifecycle and CRT Integration**. Its original ledger remains authoritative:

- C1 — **IN_PROGRESS** (physical HOME lifecycle source is corrected; browser/return/resume acceptance pending).
- C2 — **IN_PROGRESS** (pictograms and accessible names are in source and automated assertions; visual/keyboard/touch acceptance pending).
- C3 — **IN_PROGRESS** (CRT uses the existing monochrome tokens; contrast/readability screenshots pending).
- C4 — **IN_PROGRESS** (compact CRT/disclosure work is committed; machine-window reuse still awaits a public machine-owned dialog adapter and browser/device verification).
- C5 — **BLOCKED** (integrated acceptance depends on C1–C4 and real browser/device evidence).

The original owner-correction ledger was updated by Web in commits `f70d18b0acd17e275df5e92b27d42e4f7333fb58` and `52b88796d242a14199aa53d6430ec0f8f3d00f9d` to include the latest completed QA and archive-validator evidence. No correction item was marked SOLVED. The brief index still calls the brief “ready for specialist assignment”, which conflicts with its active item ledger; the folder index, Work Board and Feature Registry are Integration Coordinator-owned and were not edited by Web.

### 2. Repository state and Web-owned work

**Branch:** `game-design`. The latest shared branch HEAD inspected before this handoff update is `52b88796d242a14199aa53d6430ec0f8f3d00f9d`. The latest completed CI source snapshot is `d9d6b142dd07ae7e5867fac4ebdde93a390e462f`. The later commits up to the inspected HEAD change only the Sound Designer handoff and the Web-owned JH-UI-001 evidence ledger; no Web runtime, application HTML, CSS, service-worker or test source changed after the tested snapshot.

Web implementation already integrated on this branch:

- `js/game/cabinet-host.mjs` — physical HOME and active-scene Escape delegate to `JIHANKI_MACHINE.exitGameMode()`; BACK TO TRACE remains distinct; game progress is preserved on mode exit. The host renders existing authored scenes/actions and maps the eight round controls to their scene-specific actions with accessible names and inline SVG glyphs.
- `index.html` — keeps the original cabinet and CRT, loads the eight round-control slots, and loads the machine/game scripts before the cabinet-host ES module.
- `css/game-action-buttons.css` — icon-only physical game-action overlays retain their measured geometry and visible keyboard focus.
- `css/crt-game.css` — existing JIHANKI monochrome style tokens; compact scene and panel presentation; 78px stage; disclosures for longer content; sticky return control.
- `sw.js` — shell/runtime cache namespace v65 includes the canonical shell, active game CSS, host, world and schema data.

**No Web runtime, application HTML, stylesheet or service-worker source change was necessary in this final stabilization pass.** The source audit did not identify a Web-owned change that could safely complete the outstanding machine-dialog adapter without crossing the Systems owner boundary.

### 3. Integrated architecture and current behavior

**Canonical entry and script order**

- The original `index.html` remains the application entry.
- The original archive/audio modules and `js/interaction-model.js` / `js/machine.js` load first, followed by game conditions/state/save/engine scripts, then `js/game/cabinet-host.mjs` as an ES module.
- The host fetches `data/game/world.json`, creates `window.JIHANKI_GAME_ENGINE`, subscribes to snapshots, and renders into the existing `#screen-content`. Scene changes do not navigate the browser.
- `game.html` is a short redirect to `index.html`; it is not a playable game page and must not be used as the player-facing entry.

**HOME, return and physical controls**

- Physical HOME in game mode calls the machine-owned `JIHANKI_MACHINE.exitGameMode()`, which uses the existing `EXIT_GAME_MODE` transition and returns to ordinary JIHANKI home without clearing the game save.
- Escape on the active game scene follows that same safe machine exit path; an open archive artifact retains its existing close behavior.
- BACK TO TRACE restores the saved in-mode game scene after archive browsing; it is not physical HOME.
- The eight original tall selector buttons remain archive navigation. The eight small round buttons are the separate game-action bank and only become active in a valid game CRT scene when maintenance and artifact-view guards allow it.
- The physical MEMORY / PICK UP control retains its transaction/maintenance/game arbitration. The Carbon Slip pickup is guarded and repeat-safe by the engine; Pocket access in Return Channel uses the same physical control without duplicating the item.
- The shared `JIHANKI_AUDIO` remains the sole audio owner. Game entry does not create a separate player or mute preference.

**Compact CRT and machine-window boundary**

- Scene orientation is collapsed under READ ORIENTATION; the duplicate text action row is removed.
- Pocket has a compact item list and per-object INSPECT OBJECT disclosure.
- Field Notebook shows two recent entries and keeps older history and the already-present Field Impression composer in disclosures.
- Save / Status exposes storage status first; scope and save tools remain in disclosures.
- Return controls remain sticky; `.crt-game` is the only CRT scroll container.
- **C4 blocker:** `openSystemPanel()` remains private inside `js/machine.js`; it is not exposed by `window.JIHANKI_MACHINE`. The private function owns the artifact window's focus restoration, Tab trap, Escape close and audio-suppression lifecycle. Web must not toggle `#artifact` directly, invent a second modal, or bypass the owner. Compact CRT disclosures are the current safe fallback until Systems/machine ownership provides an agreed public dialog adapter with open/close, prior-scene/panel return context and focus restoration.

**Service worker**

- Current cache names are `jihanki-shell-v65` and `jihanki-runtime-v65`.
- The shell includes `index.html`, `css/game-action-buttons.css`, `css/crt-game.css`, `js/game/cabinet-host.mjs`, `data/game/world.json` and `data/game/schemas.json`, along with the existing machine/audio/engine assets.
- The app registers the worker on HTTPS or localhost. No cache bump was needed because Web assets were not changed in this continuation.

### 4. Verification — exact evidence and limits

**Remote GitHub Actions evidence**

- **QA baseline run #165 / ID `46735463025`**, source commit `d9d6b142dd07ae7e5867fac4ebdde93a390e462f`: job and test step completed successfully; workflow command `node --test tests/*.test.mjs`, Node.js 22; log summary: **89 passed, 0 failed, 0 cancelled, 0 skipped, 0 TODO**.
- **Archive/reference run #1405 / ID `46735463064`**, same source commit: all job stages completed successfully — JavaScript syntax; Cabinet Forecourt world/game-state validation; interface hierarchy/shell geometry; archive, relationships and local assets; media-manifest check. Log confirms **361 runtime archive records** and **341 media assets**; Markdown relative links/anchors, HTML IDs and script references validated.
- Both Actions jobs were independently checked for successful job and step conclusions; the QA and archive job logs were also inspected. These are remote CI results, not locally executed commands or browser/device acceptance.
- The previous archive validator failure (run #1394 / ID `46732669642` at `95876aceb51e0f154372ef2df24359e9cd61a94d`) came from two Design-owned relative links. Game Design corrected them in commits `fb3501cb14d214773098e763d9d17eb9d3495e73` and `f7ef9ce3a97c2fed348abc281aa59f64fba26a54`; the later archive validator run above passed.
- The suite includes a legacy fake-browser test for `js/game/app.mjs` (`tests/game-integration.test.mjs` with `tests/helpers/fake-game-browser.mjs`). Its own source explicitly says it is not cabinet-host acceptance. It is not proof of rendering or interaction in a real browser.
- The latest tested source commit is `d9d6b142`; subsequent changes through the inspected branch HEAD are only role-handoff and correction-ledger documentation. Web did not rerun tests locally and did not perform a real browser/device session.

**Source verification performed by Web**

- Re-fetched current branch versions of `index.html`, `js/game/cabinet-host.mjs`, `js/machine.js`, `js/audio.js`, `js/game-engine.js`, `js/game-save.js`, `data/game/world.json`, `sw.js`, the QA guide/report and all role handoffs.
- Confirmed script order, world data fetch, host target `#screen-content`, public machine API list and private dialog blocker, current service-worker v65 assets, three game-only reset keys, the physical HOME vs BACK TO TRACE distinction, and the legacy `game.html` redirect.
- **No local command run by Web:** no local checkout was available. In particular, Web did not run `node --test tests/*.test.mjs`, `node scripts/validate-game.mjs`, `node scripts/validate-interface.mjs` or `node scripts/validate-archive.mjs`.
- No screenshot or manual validation exists from Web for desktop, mobile, touch, keyboard-only, screen-reader, contrast, audible playback/mute or offline reload.

### 5. Defects, unresolved items and priorities

- **P0:** none identified by the remote source review and passing automated CI. This does not rule out a browser-only critical failure because no live browser session was available.
- **P1 — C4 machine-window reuse:** existing public machine API does not expose a dialog adapter. Current compact disclosures are present, but long-form views have not been moved to the existing `#artifact` window. Systems/machine owner must supply and document the public API and return/focus contract before Web can integrate it safely.
- **P1 — browser/device acceptance:** C1–C4 remain IN_PROGRESS until representative desktop/mobile verification covers first entry, both scenes, 16 action variants, visible pictograms/focus, keyboard, touch, reduced motion, HOME/Escape, BACK TO TRACE, pending transaction/maintenance arbitration, archive overlay close/return, save/re-entry and readable CRT content.
- **P2 — sound mute tail and test coverage:** the Sound handoff notes a one-shot already playing may finish its short tail after mute. It also identifies a missing host-level call-count assertion for exactly one `sfx("button")` after an accepted flagged `operate`, and no cue after rejected, unflagged or non-`operate` actions. Sound owns audio design; QA owns the test assertion. Verify audible playback/mute on device.
- **P2 — QA guide and tracking drift:** QA's current playtest guide still references baseline #151 and an old archive-validator failure, while later QA runs #164/#165 and archive runs #1404/#1405 have passed. QA owns the guide/report/handoff and should reconcile their current evidence. The Work Board and Feature Registry still contain stale descriptions/statuses for HOME, CRT layout, action icons, Field Impression and role tasks; the Integration Coordinator owns those files and the owner-correction index.
- **Owner decision JH-OWN-001:** Field Impression is implemented in source as an optional, collapsed, game-local interpretive note with a 500-character bound; it is not a canonical archive record or quest condition. The owner has not decided whether it belongs in the frozen slice or should be deferred. Do not present it as approved, make it compulsory, or turn it into a progression gate.

### 6. Owner playtest instructions

**Prerequisites:** repository checkout; Python 3 for a local static server (Windows launcher may be `py`); a modern browser with ES-module support. No package installation, npm build or bundler is required for the owner playtest. Node.js 22 is only needed to reproduce the automated test suite.

From the repository root:

```bash
git checkout game-design
git pull --ff-only origin game-design
python -m http.server 8000
```

Open `http://localhost:8000/`. This is the canonical `index.html` application.

1. Confirm the ordinary JIHANKI home appears on first load; game mode is not the default start screen.
2. Select PHOTO, open canonical record `photo-02`, then activate FOLLOW RETURN TRACE. The cabinet remains the frame and only the CRT content changes.
3. Check both scenes, mapped physical game controls, in-CRT hotspots, Pocket, Field Notebook and Save / Status.
4. Verify channel-return returns from Return Channel to Forecourt; physical HOME exits to ordinary JIHANKI home; BACK TO TRACE returns from archive browsing to the prior game scene.
5. Save progress, reload and re-enter through the same PHOTO → `photo-02` → FOLLOW RETURN TRACE path. Check that game state resumes and archive collection/receipts/credits remain separate.
6. Exercise original archive selectors, COIN, MEMORY / PICK UP, pending transaction and maintenance arbitration before using any reset.

**Reset only the game save**

- Preferred route: while in game mode open SAVE / STATUS → RESET GAME SAVE → confirm.
- Technical recovery only, remove only these keys from this local origin's `localStorage`: `jihanki.game-engine.save.v1`, `jihanki.game-engine.backup.v1` and `jihanki.game-engine.recovery.v1`.
- Never call `localStorage.clear()`, clear all site data or remove the archive/receipt/collection keys. Prefer the in-game reset because it also resets in-memory engine state.
- After updating to a newer commit, hard reload. If stale shell assets persist, unregister only the JIHANKI service worker in browser developer tools, then reload. Do not clear all browser storage.

**What to capture:** branch/commit SHA, browser/version, viewport dimensions/orientation, first-load home, Forecourt, Return Channel, Pocket, Notebook, Save/Status, artifact overlay and post-HOME state; any failed interaction should include reproduction steps and whether it loses state or traps the visitor.

### 7. Dependencies and coordination

- **Systems Engineer:** owns `js/machine.js`. If C4 requires using the existing artifact dialog for long-form game panels, expose a reviewed public machine-owned dialog adapter with an explicit entry contract, close behavior, prior scene/panel return context, focus restoration, Tab/Escape handling and shared audio suppression. No Web shortcut to the private method.
- **QA Engineer:** update the QA report, playtest guide and QA handoff with runs #165 / `46735463025` and #1405 / `46735463064`; note the guide's stale #151 reference; rerun current-head automation after later source/test changes; complete real-browser desktop/mobile, keyboard, touch, reduced-motion and audio checks. Add the focused host-level accepted/rejected flagged-`operate` cue assertion noted by Sound.
- **Game Designer:** authored scene HOME wording and the two design-document links are now aligned/fixed. No new scene or content change is requested.
- **Sound Designer:** preserve the shared audio owner and accepted-result cue mapping; perform audible playback, mute and one-shot tail verification on device.
- **Integration Coordinator:** reconcile `docs/agents/WORK_BOARD.md`, `docs/agents/FEATURE_REGISTRY.md` and the owner-correction index against the current source/hand-offs. Existing stale references include JH-SYS-001 handoff status, JH-SYS-002 / JH-FTR-018 Field Impression availability, JH-FTR-004 CRT state, JH-FTR-006 icon/text status, JH-FTR-010 old HOME semantics, JH-QA-001 old baseline and JH-QA-002 old path-filter task. Work Board's PR #18 state also conflicts with QA/Sound/Game Designer handoffs; coordinator must reconcile.
- **Project owner:** decide JH-OWN-001 (Field Impression implement or defer) and carry out JH-OWN-002 independent manual acceptance. Do not mark owner testing complete before that happens.

### 8. Final recommendation

**Web contribution: READY WITH KNOWN LIMITATIONS** for the project's independent owner playtest. The canonical cabinet-hosted implementation is integrated, the latest completed QA baseline and archive validator pass on the tested source snapshot, and the owner has clear local launch and game-only reset instructions. C1–C4 browser/device acceptance, C4 public machine-dialog reuse, JH-OWN-001, QA guide refresh and Coordinator tracking reconciliation remain open. Overall readiness and release acceptance belong to the project owner.

---

## Previous continuation snapshot — superseded by final integration-round update above

**Role:** Web Developer  
**Task:** JH-WEB-001 — cabinet host and physical action-bank owner test  
**Related owner corrections:** JH-UI-001-C1 through C5  
**Repository:** `ilyaminineli/jihanki-site`  
**Locked write branch:** `game-design` only  
**Starting HEAD inspected in this continuation:** `33c7c47083404e4d5de615c0000f1ce250e566f6`  
**Latest shared HEAD inspected before this handoff update:** `61f6c072a897c1d70b5ae91202c1ed2326bcb73a`  
**Latest Web runtime commit:** `e1c622a3d6c5d1bfeb7c7a1332b13ccd083ad291`  
**Latest Web CRT stylesheet commit:** `80ea6391e1edec150fb6e8aa514395c7de10f6b9`  
**Local checkout:** unavailable. Remote GitHub source/branch operations only; no local working-tree status is claimed.

### 1. Responsibility and owner-correction review

This role owns the game renderer, cabinet-host integration, game-specific presentation CSS, application script/style integration and service-worker integration. The original JIHANKI `index.html` cabinet remains the only player-facing application. Do not introduce or revive `game.html`, another page shell, iframe, route, modal system or standalone game application.

Reviewed `docs/README.md`, the Work Board, Feature Registry, Agent Delegation Guide, the owner-correction index and the full relevant `JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md` brief, plus the machine integration contract and the restored current design authority `docs/design/CABINET_FORECOURT_GAME_DESIGN.md` (present at the inspected HEAD). The applicable correction items are C1–C5. The original brief is the resolution ledger; do not duplicate its issue list or edit the shared Board/Registry.

Current ledger state in JH-UI-001:

- **C1 — IN_PROGRESS:** machine-owned HOME exit is implemented and regression assertions exist. GitHub Actions run `46724567855` at commit `9a44601dbe87ef79fdb131be41d7e90dd236ff04` completed with 87 passed, 0 failed, 0 skipped, 0 TODO; real-browser/device verification remains outstanding.
- **C2 — IN_PROGRESS:** approved inline SVG pictograms and all 16 scene-specific accessible names are implemented. QA added per-scene accessible-name, decorative/focusable SVG and no-microtext assertions in `tests/cabinet-host-interaction.test.mjs` (QA commit `2629337cb5c84a4b538cda6481c485f699158a37`). QA run `46731377174` on `38698bc1` reports 89/89 passed; real-browser keyboard/touch and visual verification remain outstanding.
- **C3 — IN_PROGRESS:** the competing green literal palette was replaced with existing JIHANKI monochrome tokens; visual contrast and side-by-side browser verification remain outstanding.
- **C4 — IN_PROGRESS:** compact CRT scene/panel work is committed. Long-form game content remains in disclosures inside the single CRT until the machine exposes an approved public dialog adapter; `openSystemPanel()` is currently private to `js/machine.js`, so the host must not manipulate `#artifact` directly.
- **C5 — BLOCKED:** integrated regression acceptance depends on C1–C4 and real browser/device evidence.

Do not mark any item SOLVED from source presence or historical automation alone. Only the Integration Coordinator reconciles the shared Work Board and Feature Registry. The brief index still contains an older overall summary (“ready for specialist assignment”); use the live per-item ledger in the brief and ask the Integration Coordinator to reconcile the index/Board, not edit those shared coordination files.

### C4 continuation — compact CRT and machine-window boundary

**Implementation commits:** host `e1c622a3d6c5d1bfeb7c7a1332b13ccd083ad291`; CSS `80ea6391e1edec150fb6e8aa514395c7de10f6b9`.

**Scene access and layout:** the normal game scene keeps the concise scene identifier/title and subtitle visible, with the full authored orientation description retained in a collapsed `READ ORIENTATION` disclosure. The stage is 78 CSS px high (down from 170) at desktop and mobile rules. The duplicated textual POCKET / NOTEBOOK / STATUS CRT action row is removed because the existing eight round physical game controls already expose those actions. Quest/pocket/note counts, live notice and truth-layer label remain in the CRT.

**Panel access and compact content:**

- **Pocket:** physical round control 7 in either scene; physical MEMORY / PICK UP also opens Pocket in Return Channel. The CRT shows all game objects as a compact name/truth-layer list; each longer description is inside an `INSPECT OBJECT` disclosure. `BACK TO MACHINE DISPLAY` returns to the current machine scene.
- **Field Notebook:** physical round control 8. The CRT shows the two most recent entries; earlier entries are in an `EARLIER ENTRIES` disclosure. The existing visitor Field Impression form is still available inside a collapsed `LEAVE A FIELD IMPRESSION` disclosure, subject to the still-unresolved owner scope decision. `BACK TO NOTES ARCHIVE` or `BACK TO MACHINE DISPLAY` retains the existing return-context behavior.
- **Save / Status:** physical round control 6. Storage/read-only/session status is visible immediately. Save-scope explanation and export/import/reset tools are grouped into disclosures. Reset confirmation and game-save isolation are unchanged.

The main `.crt-game` is the only scroll container. Panel return controls use a sticky bottom treatment so the user is not required to scroll to discover the way back. Disclosure bodies remain available; no content was deleted and no game state API was changed.

**Machine-window reuse blocker (important):** `js/machine.js` defines `openSystemPanel()` inside its private closure, but `window.JIHANKI_MACHINE` exports `openItem`, `openMap`, `openSearch`, `openMuseum`, `openArchaeology`, `openSoundscape` and other module entry points—not `openSystemPanel()` or a generic game-panel adapter. `openSystemPanel()` owns the existing artifact dialog's focus return, Tab trap, Escape handling and shared-audio suppression. The Web host does not toggle `#artifact` or implement another modal. Canonical `photo-02` continues to use the existing `JIHANKI_MACHINE.openItem()` path. Long-form game panels stay in compact/disclosure form until the machine owner exposes an approved public dialog API with a clear owner, entry contract, close behavior, game scene/panel return context and focus restoration. No `js/machine.js` change was made by Web.

**Verification boundary:** GitHub Actions QA baseline run `46731377174` at commit `38698bc1e78be6f02122eb7f72fb795c706145aa` reports 89 passed, 0 failed, 0 skipped, 0 TODO (recorded by the Sound handoff). QA added `css/crt-game.css` to both push and pull-request path filters in `38698bc1`; this baseline therefore includes the compact-CRT CSS commit `80ea6391...` and updated icon assertions. It is automated regression evidence, not visual/browser/mobile acceptance. Archive validation run `46731351125` failed on two unresolved relative links in Design-owned documents; no Web files were changed for that failure. No local tests or browser/device checks were performed by Web. C4 remains IN_PROGRESS.

### 2. Repository state and preserved concurrent work

The locked branch was inspected and updated directly through branch-targeted repository operations. Every write in this continuation explicitly targeted `game-design`; no other branch was created, written or selected. There was no local checkout, so no claim about a clean local working tree is made.

Web commits created in this continuation:

| Commit                                     | Changed paths                              | Result                                                                                                                                                                                   |
| ------------------------------------------ | ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `1bcb2883d379c47645654a1a378e323ce30c474b` | `js/game/cabinet-host.mjs`                 | Physical HOME and active-scene Escape use the machine-owned game-mode exit; save is preserved.                                                                                           |
| `a16c40d77d9a5bd3a430b1be40f3c30af8094675` | `tests/cabinet-host-interaction.test.mjs`  | Added interaction-harness assertions for maintenance, pending transaction, HOME, save preservation, re-entry and Escape. This is QA-owned test territory; QA must review/adopt the diff. |
| `380b06d58145e3bab5b881ebb41fda7d99ae123c` | `tests/machine-host-architecture.test.mjs` | Initial architecture assertion update; immediately superseded by the correction below.                                                                                                   |
| `17d68c26de2f6939cee038913d96bfb8a6d4dc58` | `tests/machine-host-architecture.test.mjs` | Corrected regex assertions for the new HOME lifecycle. QA must review/adopt this QA-owned test diff.                                                                                     |
| `40d7bf5ec605da61ba87a2446ea39075ca697893` | `css/crt-game.css`                         | Replaced 68 green-tinted colour literals with existing JIHANKI monochrome design tokens.                                                                                                 |
| `e8f3f130d899ae7f7f3190bdeb46cd1211d01968` | `js/game/cabinet-host.mjs`                 | Added approved inline SVG glyph templates and the complete scene-specific accessible-name map.                                                                                           |
| `c7e33629aeca7d91988238a9ef5d82236a18128d` | `index.html`                               | Mounted eight empty, aria-hidden icon slots in the existing physical action buttons.                                                                                                     |
| `a3edfe6a306382b5ac39a13a0956ee9ac3c43e87` | `css/game-action-buttons.css`              | Removed visible microtext, styled icon-only overlays, preserved geometry and visible keyboard focus.                                                                                     |
| `dd73c76bd3fe4e9d7c854f5eac008f4ab2a61c0c` | Owner-correction brief                     | Recorded C1 implementation progress (subsequently refreshed).                                                                                                                            |
| `d9dbfd599ad43bf409ff97b2930d420265860579` | Owner-correction brief                     | Recorded C3 token-parity source work.                                                                                                                                                    |
| `7e78a10e549959cfaee46daa8df95594c3eabd53` | Owner-correction brief                     | Recorded C2 icon integration progress.                                                                                                                                                   |

Concurrent shared commits preserved:

- Game Designer: `2410f48c1928a238fb90174feed639c37197c3a2` — refreshed the design contract with approved pictogram metaphors/full names and C4 panel-placement rules. A following design commit briefly removed the file; the current branch later restored and completed it at `353abb51a049d34a3fdee2bcfab45b759f64fad3`. The current canonical path is `docs/design/CABINET_FORECOURT_GAME_DESIGN.md`.
- Sound Designer: `0eda845286b255b5f7c38c7bdc7cc29168cf9f28`, `9a44601dbe87ef79fdb131be41d7e90dd236ff04`, `f7e7627c0d9c417e08c6ee2a7a1703a8aafe3aeb` — reconciled accepted machine-operation cue and HOME sound documentation to current host behavior.
- QA Engineer: `005d6724c2e3d243a48192b6630d35d6ba3bc7c8`, `0bf2e29b47b76c0c041e39d56340004b035dce8e` — QA handoff/workflow records, including current C1 progress; `2629337cb5c84a4b538cda6481c485f699158a37` — per-scene SVG/accessibility regression assertions; `38698bc1e78be6f02122eb7f72fb795c706145aa` — added `css/crt-game.css` to the QA baseline push/PR path filters. The 89/89 baseline run is `46731377174`.
- Game Designer restore/completion: `353abb51a049d34a3fdee2bcfab45b759f64fad3` — restored the canonical design document and updated it to current icon/C4 status.

The current shared HEAD above is the source revision inspected before this handoff write. Refresh the branch tip before any subsequent commit; other agents are still working concurrently.

### 3. Player access path and current runtime behavior

**Canonical access path:** original JIHANKI home → original PHOTO selector → canonical archive record `photo-02` → `FOLLOW RETURN TRACE` → Cabinet Forecourt inside the original `#screen-content` CRT. This does not change the URL or leave the cabinet.

**Game-mode HOME / Escape**

- Physical control: `#home-button`. Existing original control, not a replacement.
- Host handler delegates to `exitGameModeFromHost("HOME")` only when game mode is active and maintenance does not own the machine.
- API: `window.JIHANKI_MACHINE.exitGameMode()`, which applies the existing machine-owned `EXIT_GAME_MODE` transition and renders ordinary JIHANKI home.
- On rejection (for example a pending archive transaction), preserve the current game view and announce that the transaction must finish or be cancelled before retry. Do not reset the engine or play the HOME cue.
- On acceptance, clear only transient game-host presentation references, hide/disable the game action bank and leave the game engine/save intact.
- Escape on an active game scene uses the same exit path when no established archive record dialog is open. Escape on an open record remains with the existing dialog-close behavior.
- **BACK TO TRACE is distinct:** it returns from temporary archive browsing to the saved in-mode game scene; it does not exit to normal home.

**Eight additional round game controls**

- Container: `#game-action-buttons`.
- Buttons: `#game-action-1` through `#game-action-8`, with `data-game-control="button_1"` through `button_8`.
- They are separate from the eight tall archive selectors. The original selectors continue to own VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERF.
- Visibility condition: engine exists, game mode is active, a game CRT view is displayed, a scene action map exists, maintenance is inactive and the archive record dialog is closed. Outside those conditions the bank is hidden and `aria-hidden`; each action button is disabled when unavailable.
- Current measured cabinet-canvas coordinates remain unchanged (left/top, px): 1=(126,883), 2=(282,883), 3=(437,883), 4=(593,883), 5=(126,1213), 6=(282,1213), 7=(437,1213), 8=(593,1213). Each hit area remains 62.76 × 60.24 px and inherits the original 904 × 1656 `#viewport` scale.
- The host defines 13 inline SVG glyph templates covering the 16 Forecourt/Return Channel action variants. Every SVG is `aria-hidden="true"` and `focusable="false"`; the button itself receives the complete approved `aria-label` and `title`. SVGs are decorative and do not replace semantic names.
- The action bank dispatches to the existing hotspot/panel action mapping; it does not introduce new quest state or reward logic.

### 4. Current implementation and verification status

**Implemented in source**

- C1 physical HOME and active-scene Escape delegate to the existing machine transition, preserve game save, and respect pending transaction / maintenance ownership.
- C2 scene-specific SVG glyphs and complete accessible names are rendered through the existing eight buttons.
- C3 all explicit colour values in `css/crt-game.css` were replaced by existing monochrome JIHANKI tokens; the source pass found no remaining raw hex/RGB literals in that stylesheet.
- C4 remains unimplemented in the current host: Pocket, Field Notebook and Save / Status still render as full CRT panels. The latest Game Designer document is the current placement contract for keeping compact summaries in the CRT and routing longer content through the existing `#artifact` / `openSystemPanel()` API only after a focused interaction note and owner coordination.
- Field Impression scope/acceptance remains subject to the project-owner decision; do not expand it as part of C4 without that decision.

**Source checks performed remotely**

- Re-fetched host, index and action-bank stylesheet after the C2 source commits.
- Counted 13 SVG template definitions, 16 `accessibleName` mappings and eight empty aria-hidden icon slots.
- Confirmed all eight action-bank left/top positions still match the supplied measurement guide.
- Confirmed the action stylesheet retains transparent backgrounds, `:focus-visible`, reduced-motion behavior and zero font-size for the old text slot.
- Confirmed no raw hex/RGB colour literals remain in `css/crt-game.css` after the C3 source update.
- These are source-level checks, not browser-rendering evidence.

**Automated evidence**

- GitHub Actions run `46724567855`, commit `9a44601dbe87ef79fdb131be41d7e90dd236ff04`: job “Browser-state and archive regression tests” completed successfully; Sound handoff reports **87 passed, 0 failed, 0 skipped, 0 TODO**. This run includes the corrected C1 interaction/architecture assertions.
- That CI run predates C2/C3 implementation commits. There is no confirmed passing test run for the later pictogram/palette changes in this handoff.
- Archive validation run `46724567737` at the same historical commit failed on two broken relative links outside Web ownership:
  - `docs/design/research/LIMINAL_ART_GAME_REFERENCE_STUDY.md:279`
  - `docs/design/templates/ART_GAME_MECHANIC_DESIGN_TEMPLATE.md:71`
    Both point to the owner-correction index through an incorrect relative path. Report to the Integration Coordinator; do not edit these Design-owned files.
- No local test command was run. Local clone attempt failed because GitHub DNS/network access was unavailable in the execution environment. No local `git status` or clean-working-tree claim is available.
- No real-browser, mobile-device, keyboard-only, touch, screen-reader, visual-contrast or owner playtest was performed. No screenshots are available.

### 5. Dependencies and ownership handoffs

- **QA Engineer:** the QA-owned C1 test changes and C2 SVG/accessibility assertions are now present; run the suite at the latest HEAD as needed and complete keyboard/touch/browser/device verification. The latest reported 89/89 run is `46731377174` on `38698bc1`, before this handoff/brief-only continuation. Update the owner playtest guide/report for the compact CRT, and preserve the archive-validator broken-link finding for Design/Coordinator resolution.
- **Game Designer:** the restored approved mapping and C4 placement contract is in `docs/design/CABINET_FORECOURT_GAME_DESIGN.md` at `353abb51a049d34a3fdee2bcfab45b759f64fad3`. No further C2 mapping is needed.
- **Systems Engineer:** coordinate before moving Field Notebook, Pocket or Save/Status long-form views into `#artifact`; preserve existing save/state APIs and return-context ownership. Field Impression scope remains an owner decision; do not expand it.
- **Integration Coordinator:** reconcile Work Board/Feature Registry after the owner-correction ledger changes. The brief index still describes the work as “ready for specialist assignment” while its individual ledger now shows C1–C4 IN_PROGRESS and C5 BLOCKED; index/Board alignment belongs to the coordinator. PR #18 status is also inconsistent in older records; no PR was created, merged or deployed by this role. The archive-validator broken links also need routing to the appropriate Design owner.

### 6. Remaining work in priority order

1. QA to run automated tests at the latest shared `game-design` HEAD and extend icon/accessibility assertions.
2. Real-browser desktop and mobile verification: normal home baseline, contextual entry, both scenes, all 16 action variants, round-button visibility/focus/touch, original archive selectors, COIN, MEMORY / PICK UP arbitration, maintenance, artifact close/Escape, physical HOME, pending transaction retry, save/re-entry and BACK TO TRACE.
3. Compare normal home and game CRT at native cabinet scale; check actual text/controls, focus visibility, contrast, scrolling, zoom and small viewport behavior; retain screenshots and environment details.
4. For C4, write a bounded interaction note first (surface owner/API, entry, close, prior scene/panel context, focus restoration). Coordinate with Game Designer and Systems before reusing `openSystemPanel()` / `#artifact`; no second modal or duplicated archive renderer.
5. Close C5 only after C1–C4 and integrated archive/audio/persistence/responsive checks are verified against an exact tested SHA.

### 7. Do not redo / continuation constraints

- Do not revert HOME to `engine.returnToStart()`; that is an in-game scene return, not the normal application HOME.
- Do not collapse BACK TO TRACE into physical HOME.
- Do not replace the eight action buttons, their positions, the archive selectors, COIN, HOME or MEMORY / PICK UP.
- Do not reintroduce text into the round control faces or use a second visual palette for the game CRT.
- Do not invent glyphs or action mappings beyond the latest Game Designer document.
- Do not edit Systems, Design, Sound or QA-owned runtime/test files without an explicit task reassignment. Do not edit the shared Work Board or Feature Registry.
- Do not claim browser/device acceptance, local cleanliness or latest-head CI success without new evidence.

---

## Historical handoff snapshot (preserved for reference; superseded where it conflicts with the current status above)

**Role:** Web Developer  
**Final-round status:** **READY WITH KNOWN LIMITATIONS**  
**Repository:** `ilyaminineli/jihanki-site`  
**Branch:** `game-design`  
**Source revision inspected:** `6a314573ce6e1f41042addd2e3525539ed589b50`  
**Latest Web Developer commit:** `6a314573ce6e1f41042addd2e3525539ed589b50`  
**Pull request:** #18 — the QA and Game Designer handoffs report it as open/draft; no merge or deployment was performed.

## 1. Final status

The Web Developer contribution is **READY WITH KNOWN LIMITATIONS** for independent owner testing.

The canonical JIHANKI application remains the only player-facing environment. The Cabinet Forecourt and Return Channel render in the original CRT. The new secondary eight-button bank is now implemented as a separate physical control layer, using the supplied layout measurements and the Game Designer's scene-specific mapping.

Source-level layout, engine, persistence and isolation checks passed. The game engine smoke path completed the optional discovery and confirmed repeat-safe collection/comparison, reload persistence and reset isolation. The full repository test suite was not run in a local checkout, no current CI status was returned for the latest branch head, and no real browser/device playtest was performed. The owner should therefore test this build before accepting it.

This is not a release sign-off and does not mark the overall game complete.

## 2. Repository and branch state

- Repository: `https://github.com/ilyaminineli/jihanki-site`
- Branch: `game-design`
- Inspected branch HEAD: `6a314573ce6e1f41042addd2e3525539ed589b50`
- Latest Web commit: `6a314573ce6e1f41042addd2e3525539ed589b50`
- Canonical browser entry: `index.html`
- Game renderer: `js/game/cabinet-host.mjs`
- CRT host surface: `#screen-content`
- Secondary control bank: `#game-action-buttons`
- Service-worker shell cache: `jihanki-shell-v63` / runtime cache `jihanki-runtime-v63`

The latest source revision was fetched from the shared branch before this handoff was written. Concurrent Systems, Game Design, Sound Design and QA commits were preserved. No main-branch commit, branch creation, force-push, history rewrite, merge or deployment was performed.

No local repository checkout or working tree was available in this environment. Files were read and committed through the repository integration, so local `git status` cleanliness is not certified.

## 3. Work completed

### Final-round Web-owned paths

| Path                          | Final change                                                                                                                                                                                                                                          |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `index.html`                  | Loads the new game-action stylesheet and adds eight separate native game-action buttons inside the existing 904 × 1656 machine viewport. The original eight tall archive selectors remain unchanged.                                                  |
| `css/game-action-buttons.css` | New physical-button bank presentation and measured positions. Uses existing JIHANKI colour/font tokens, visible focus styling, native target dimensions, and reduced-motion handling.                                                                 |
| `js/game/cabinet-host.mjs`    | Adds scene-dependent game-action mapping, label/ARIA synchronisation, visibility/disabled gating, physical-button dispatch through the existing engine hotspot/panel paths, keyboard-gesture audio activation and one accepted machine-operation cue. |
| `sw.js`                       | Bumps the shell/runtime cache namespace to v63 and precaches `css/game-action-buttons.css`.                                                                                                                                                           |

The raw `css/layout/jihanki_layout.css` file was not modified or linked. It remains the supplied geometry reference, not executable CSS.

### New physical game-action bank

The layout file measures the eight controls at 62.76 × 60.24 px in the 904 × 1656 machine coordinate system. The live CSS uses the exact measured positions. HTML uses semantic IDs `game-action-1` through `game-action-8` and `data-game-control="button_1"` through `button_8`; the generic layout element names are not reused as HTML IDs.

| Control    | Forecourt                                  | Return Channel              |
| ---------- | ------------------------------------------ | --------------------------- |
| `button_1` | FACE → `cabinet-face`                      | RELAY → `relay-plate`       |
| `button_2` | PHOTO → `photo-two` / canonical `photo-02` | PIPE → `return-pipe`        |
| `button_3` | LISTEN → `forecourt-hum`                   | USE SLIP → `slip-slot`      |
| `button_4` | SEAM → `service-seam`                      | COOLING → `cooling-switch`  |
| `button_5` | WAIT → `forecourt-wait`                    | COMPARE → `three-cut-marks` |
| `button_6` | STATUS panel                               | WAIT → `channel-wait`       |
| `button_7` | POCKET panel                               | POCKET panel                |
| `button_8` | NOTEBOOK panel                             | NOTEBOOK panel              |

The controls reuse the existing Systems engine actions and panels. They introduce no new quest conditions, inventory rules, rewards or persisted state.

The bank is hidden, disabled and removed from the accessibility tree outside active game display. It is also hidden/disabled while an archive record dialog is open, while an archive category temporarily occupies the CRT, or while machine maintenance is active. Dynamic visible labels and accessible names follow the current game scene. Native buttons provide Tab/Enter/Space activation; focus-visible styling is present.

The original tall `.product` selectors still open their original archive categories. COIN remains machine-owned archive credit. HOME and MEMORY / PICK UP keep their established machine/game arbitration. The new bank does not intercept those controls.

### Audio integration

- Game-action and CRT-hotspot activation calls the existing `JIHANKI_AUDIO.start()` on an explicit user gesture, including keyboard activation.
- An accepted `operate` hotspot (the optional COOLING switch) plays one shared `button` cue after the engine accepts the action.
- Rejected operations and inspection/listen/quest actions do not receive that operation cue.
- The original shared loop, mute preference and audio owner remain unchanged. No game-only audio player or mute state was added.

## 4. Integration with the other roles

### Systems Engineer

The host continues using `window.JIHANKI_GAME_ENGINE.create({ world, objects, quests })` and the public engine snapshot/action/save API. All new controls reuse existing hotspot IDs or the existing Pocket/Notebook/Status render panels. The Systems handoff commit `de4c8693d30634e420879bfa26f4891bfde5c8bb` independently recorded that the bank is present and aligned to the existing engine contract.

Game inventory, quest flags, notebook discoveries and save data remain separate from archive credits, purchases, receipts, catalogue stock and the canonical collection.

### Game Designer

The current Game Design document maps the additional physical controls separately from the original archive selectors. The runtime mapping follows that contract and the layout coordinates.

**Game Designer follow-up:** `docs/agents/reports/game-designer/initial-integration-handoff.md` still contains a paragraph/checklist saying the new buttons are not yet implemented. Update that implementation-status text to match the current HTML/CSS/host. The design contract itself remains the source for the labels and hotspot mapping.

### Sound Designer

The original `window.JIHANKI_AUDIO` owner remains authoritative. The accepted machine-operation cue is now wired through the same `performHotspot()` path used by both physical bank controls and in-CRT hotspots.

**Sound Designer follow-up:** review the handoff note that described the machine-operated cue as a remaining gap, and record that the Web host now emits one `sfx("button")` after an accepted flagged `operate` action. Audible playback and mute behavior still require browser testing.

### QA Engineer

A new QA-owned `tests/game-action-bank-handoff.test.mjs` is present with three test cases covering the mapped design rows and measured grid, the rendered/accessibility-gated physical bank, and the shared responsive machine coordinate system. The existing architecture, layout-reference and archive tests remain in the repository.

**QA follow-up:**

- Run the complete Node suite against the latest branch HEAD.
- Keep the three new bank tests and add/retain interaction-level assertions for actual click dispatch, both scene mappings, panel controls, hidden/inert behavior, and the original selector/COIN/HOME/pickup/maintenance regressions.
- Update `docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md` with the two scene-specific physical-button label sets.
- Add `css/game-action-buttons.css` to both push and pull-request path filters in `.github/workflows/qa-baseline.yml`. The current workflow watches `index.html`, so this integration change triggers it, but a future CSS-only correction to the new file would not trigger the workflow by itself.
- Reconcile the older layout-reference test comments with the newer approved mapping. The raw measurement file still contains no semantic labels; the Game Designer's document supplies those semantics.

## 5. Verification and evidence

All results below are source-level checks or direct engine simulations against the repository files fetched at branch HEAD `6a314573ce6e1f41042addd2e3525539ed589b50`. They are not browser/device test results.

### Source and geometry checks

- Parsed `js/game/cabinet-host.mjs` as JavaScript in the available V8 execution environment after replacing the module-only `import.meta.url` expression with a fixed test URL: **PASS**.
- Confirmed eight HTML game-action buttons, semantic IDs, `data-game-control` values, hidden-by-default bank and label slots: **PASS**.
- Confirmed Forecourt and Return Channel mapping IDs against the actual `data/game/world.json` scene hotspot IDs: **PASS**, no missing hotspots.
- Compared all eight live button positions and dimensions to `css/layout/jihanki_layout.css`: **8/8 exact** (left, top, width and height).
- Compared all original archive selector dimensions and positions to their slot references: **8/8 sizes exact; positions within 1 px**.
- Compared machine artwork, CRT, COIN, HOME and MEMORY / PICK UP against layout measurements: **5/5 exact** for left/top/width/height.
- Confirmed the new CSS uses only declared JIHANKI style tokens: **PASS**.
- Confirmed the new bank inherits the original `#viewport` scale rather than creating a second transform: **PASS**.
- Confirmed engine dependency order in `index.html`, CSS loading, v63 service-worker namespace and stylesheet precache: **PASS**.
- Confirmed original eight archive selectors, COIN, HOME and pickup controls remain in the canonical application: **PASS**.

### Engine smoke simulation

The four Systems browser scripts and `data/game/world.json` were evaluated in the available V8 environment with an isolated in-memory `localStorage` implementation. The sequence exercised:

1. FACE / `cabinet-face`
2. PHOTO / `photo-two`
3. LISTEN / `forecourt-hum`
4. Carbon Slip pickup / `pickup-tray`
5. SEAM / `service-seam`
6. RELAY / `relay-plate`
7. PIPE / `return-pipe`
8. USE SLIP / `slip-slot`
9. COOLING twice / `cooling-switch`
10. WAIT / `channel-wait`
11. COMPARE / `three-cut-marks`

All 12 engine actions were accepted; the optional quest reached `complete`, the inventory contained the Carbon Slip and Return-Channel Rubbing, and one discovery note was recorded. `returnToStart()` returned to the Forecourt. Repeated pickup returned `alreadyCollected`; repeating the completed comparison returned `alreadyCompleted` without duplicating inventory or notebook entries. Recreating the engine from the same storage restored the scene, inventory, quest and notebook state.

The simulation seeded separate archive collection/receipt sentinel keys. Game reset removed only `jihanki.game-engine.save.v1`, `jihanki.game-engine.backup.v1` and `jihanki.game-engine.recovery.v1`; the archive sentinels remained unchanged.

### Automated CI status and limitations

- The QA report records an earlier baseline of **76 passed / 0 failed** at commit `28eba61cffd89e9d4313df5b90b5bd3b55377489`, plus successful archive validation runs through #1266. That result predates the final secondary button bank and must not be presented as a test of this final implementation.
- The current branch contains three tests in `tests/game-action-bank-handoff.test.mjs`, but I did not execute the full Node suite locally.
- The latest combined commit-status lookup returned no status checks, and the available pull-request workflow-run lookup returned no runs for `6a314573ce6e1f41042addd2e3525539ed589b50`. Current CI is therefore **not verified** by this handoff.
- No local clone/working tree was available; no local `git status` was run.
- No real-browser screenshot, desktop/mobile browser session, physical touch test, screen-reader pass, actual audible playback/mute test, offline reload test or unfamiliar-player session was performed.
- No merge or deployment was performed.

## 6. Defects and remaining limitations

### P0 — Critical

No P0 defect was identified by the source checks or engine smoke simulation. This does not rule out a browser-only P0 defect.

### P1 — Before overall acceptance

- QA must execute the current full suite and archive validator against the latest branch head.
- The owner must verify in a browser that the buttons physically align with the actual artwork at desktop, narrow mobile and short-landscape sizes, and remain usable with pointer, touch and keyboard.
- The owner must verify archive category return, artifact open/close, HOME, pickup/transaction priority and maintenance long-hold with the new bank present.
- The owner must verify real audio playback, the accepted COOLING cue, shared mute persistence and sound-off progression.

### P2 — Documentation and automation follow-up

- Game Designer handoff implementation status is stale after the button-bank implementation.
- QA playtest guide and QA report should be refreshed for the new button bank and latest build.
- QA workflow path filters should include `css/game-action-buttons.css`.
- Sound Designer handoff should close the machine-operated cue gap now addressed by the host.

The raw `css/layout/jihanki_layout.css` remains a measurement export, not a stylesheet. Its declarations are not enclosed in selector/rule blocks, and its machine-image declaration contains a placeholder `url(.png)`. It must not be linked directly. The live bank geometry has been translated into `css/game-action-buttons.css`; the existing `assets/jihanki_main.png` remains the artwork.

## 7. Owner playtest quick start

No npm install or build step is required to serve the static application. A local HTTP server is required because the page loads ES modules and fetches `data/game/world.json`; do not open the app using `file://`.

From an existing local clone:

```bash
git fetch origin
git switch game-design
git pull --ff-only origin game-design
python -m http.server 8000
```

On Windows, use `py -m http.server 8000` if the `python` launcher is unavailable.

Open:

`http://localhost:8000/index.html`

Enter the game through the original cabinet:
**PHOTO selector → canonical `photo-02` record → FOLLOW RETURN TRACE**.

Do not launch `game.html`; it is only a redirect to the canonical application.

### First checks for the owner

1. In Forecourt, confirm the new bank shows: FACE, PHOTO, LISTEN, SEAM, WAIT, STATUS, POCKET, NOTEBOOK.
2. Enter Return Channel and confirm it changes to: RELAY, PIPE, USE SLIP, COOLING, COMPARE, WAIT, POCKET, NOTEBOOK.
3. Exercise each small button and verify it produces the same state change as the matching CRT hotspot or panel.
4. Confirm the original eight tall archive selectors remain independent and still browse their archive categories.
5. Confirm the bank is hidden/inert outside game mode, during archive category/record views, and during maintenance.
6. Check PHOTO opens the canonical archive record and BACK TO TRACE returns to the same game scene.
7. Check COIN remains archive credit; HOME returns to Forecourt without resetting game progress; MEMORY / PICK UP retrieves only a pending Carbon Slip and yields to archive purchase/service actions.
8. Test keyboard Tab/Enter/Space, visible focus, touch targets, reduced motion, sound mute and the COOLING operation cue.
9. Reload after progress and verify inventory/quest/notebook persistence. Repeat collection/comparison and confirm no duplicate reward.
10. For reset testing, use the game-local Status panel and RESET GAME SAVE; then verify archive collection and receipts are unchanged.

### Reset only game-specific progress

Use the Forecourt **STATUS** game-action button (button 6), or the in-CRT **SAVE / STATUS** panel, then choose **RESET GAME SAVE** and confirm.

The engine's save namespace consists of:

- `jihanki.game-engine.save.v1`
- `jihanki.game-engine.backup.v1`
- `jihanki.game-engine.recovery.v1`

Do not clear all browser site data or all local storage to reset the game; that could remove unrelated archive state. The in-game reset is the intended isolated operation.

After updating to v63, perform a hard reload. If the old shell remains cached, unregister only the JIHANKI service worker from the browser's Application/Storage tools and reload; do not clear all site storage. The service worker registers on HTTPS or localhost. Google Fonts may require a network connection; local font fallbacks remain available.

## 8. Required cross-role follow-up

- **QA Engineer:** run `node --test tests/*.test.mjs` under Node.js 22; run the repository's archive validator; add `css/game-action-buttons.css` to QA workflow path filters; update the owner playtest guide and verify all eight controls plus original machine regressions in a real browser.
- **Game Designer:** update the implementation-status paragraph/checklist in `docs/agents/reports/game-designer/initial-integration-handoff.md` and any remaining “not implemented” wording now that the bank is in source.
- **Sound Designer:** update the role handoff to acknowledge the accepted machine-operated `button` cue added by Web, and verify sound metadata remains consistent.
- **Systems Engineer:** no new engine API or persistence change is requested. The new bank uses existing scene actions and panels.

## 9. Final recommendation

The Web Developer contribution is **READY WITH KNOWN LIMITATIONS** for the project owner's independent manual playtest. The original cabinet remains the host; the second physical button bank is implemented at the supplied measured coordinates and mapped to the existing engine; archive controls and game save boundaries remain separate.

The owner should begin with the local server instructions, test the two button label sets, then perform the archive/COIN/HOME/pickup and save-isolation checks. Overall project acceptance remains with the project owner after QA's fresh automated run and real-browser/device playtesting.

---

## Remote reconstruction refresh — 2 December 2026

**Task:** JH-WEB-001 — Cabinet host and game-action controls  
**Role:** Web Developer  
**Inspected base HEAD:** `47c19329d2b7c0976212183c38f7f2c841409b2d` on locked branch `game-design`  
**Previous Web runtime commits:** host `e1c622a3d6c5d1bfeb7c7a1332b13ccd083ad291`; CRT stylesheet `80ea6391e1edec150fb6e8aa514395c7de10f6b9`  
**Web runtime paths changed in this session:** none  
**Local checkout:** unavailable. The active sandbox contains no repository checkout; `git ls-remote --heads https://github.com/ilyaminineli/jihanki-site.git game-design` failed with `Could not resolve host: github.com`. Repository inspection and this handoff write use the connected GitHub API only. No local `git status`, local test run, browser session or clean-working-tree claim is made.

### 1. Mandatory task and correction review

Re-read `docs/README.md`, `docs/agents/WORK_BOARD.md`, `docs/agents/FEATURE_REGISTRY.md`, the owner-correction index and its full applicable brief, the Machine Integration Contract, Agent Delegation Guide, required project/design specifications and current Web/Systems handoffs.

- Registered task: **JH-WEB-001**.
- Feature scope: **JH-FTR-001–012 and JH-FTR-017**.
- Allowed Web paths: active cabinet host/renderer, `index.html` script/style integration, game presentation styles, service-worker shell integration, and this role handoff. Shared Work Board, Feature Registry, cross-agent reports, other role handoffs, game-engine logic, machine-controller API and QA-owned tests/reports remain outside Web write scope.
- Reviewed `docs/implementation/owner-correction-briefs/`. Its index lists one applicable brief: **JH-UI-001 — Machine Mode, HOME Lifecycle and CRT Integration**. Relevant items are C1–C4; C5 is the integrated acceptance gate.
- Current correction states remain: C1 **IN_PROGRESS**, C2 **IN_PROGRESS**, C3 **IN_PROGRESS**, C4 **IN_PROGRESS**, C5 **BLOCKED**. No item is SOLVED or DEFERRED. The original brief remains the only detailed correction ledger.
- No separate task-brief file for JH-WEB-001 appears in the current repository tree; its registered Work Board row is the operative task record. Do not create a parallel task brief or change coordinator-owned tracking files here.

### 2. Repository reconstruction

- The remote branch exists and is named exactly `game-design`; repository permissions include push. The branch is not protected.
- Initial inspected HEAD: `595e906ab33365f901181ec77fb2eb8b9714b76c`.
- Before the handoff write, the branch advanced to `47c19329d2b7c0976212183c38f7f2c841409b2d`. Its new commit `qa: assert accepted operation cue dispatch` changes only QA-owned `tests/soundscape-handoff.test.mjs`; it does not modify Web paths. This commit was inspected and preserved.
- Previous Web handoff commit `8f317d4231106e354a5c0a76a8bb9e93feca6e30` to `595e906ab33365f901181ec77fb2eb8b9714b76c`: four commits ahead, zero behind; all documentation-only.
- QA/archive on `595e906ab33365f901181ec77fb2eb8b9714b76c`: QA run **46744218878** passed **89/89**; archive run **46744218640** passed all workflow stages.
- New exact-HEAD QA run on `47c19329d2b7c0976212183c38f7f2c841409b2d`: run **46745884577** failed **1 of 90** tests (89 passed, 1 failed). The new test `cabinet host emits exactly one button cue only for accepted flagged operate hotspots` fails at `tests/soundscape-handoff.test.mjs:213` with `the active cabinet host must retain the production performHotspot() boundary`. The test searches for `"\\nfunction addScreenReturnControl()"` (literal backslash+n) instead of an actual newline. Source inspection confirms `function performHotspot(spotId) {` exists in Web-owned `js/game/cabinet-host.mjs`, followed by `function addScreenReturnControl() {`. This is a QA-owned test-fixture/extraction defect; no QA file was edited by Web.
- New exact-HEAD archive validation run **46745884605** passed. JavaScript syntax, game-world/state tests, interface hierarchy/shell geometry, archive/relationship/local-asset validation and media-manifest validation all completed successfully.
- No open PR was returned. PR **#18** is closed, unmerged and still marked draft; its head is `docs/art-game-direction-and-milestones`, not `game-design`. Do not treat it as the current integration PR or modify it.
- The branch comparison against `main` at the preceding inspected HEAD was diverged, **262 commits ahead / 2 behind**. Do not merge, retarget, rewrite shared history or write to another branch.

### 3. Current Web implementation status

The canonical player-facing route remains:

`index.html` → normal JIHANKI home → physical PHOTO selector → canonical archive record `photo-02` → **FOLLOW RETURN TRACE**.

The original cabinet remains the persistent frame; game scenes and game panels render inside `#screen-content`. No standalone game page, new shell, iframe or alternate launch route is authorized.

Current Web-owned implementation remains present in source:

- `js/game/cabinet-host.mjs`: host rendering, contextual trace entry, scene-specific action dispatch, machine-owned HOME exit and save-preserving return behavior.
- `index.html`: canonical cabinet/CRT, original selectors and the separate eight-control game-action bank.
- `css/game-action-buttons.css`: icon-only round action overlays and keyboard focus.
- `css/crt-game.css`: monochrome JIHANKI tokens, compact CRT stage and disclosure-based detail presentation.
- `sw.js`: shell/runtime cache includes the current host, game styles and data.

The eight round controls remain distinct from the eight archive selectors. The bank is `#game-action-buttons`; controls are `#game-action-1` through `#game-action-8`. Host visibility/activation is state-dependent: valid active game scene, with the bank hidden/disabled outside game mode, during maintenance and while an archive artifact is open. The host supplies scene-specific accessible names/titles and decorative inline SVG pictograms. This remains source-level inspection, not new browser verification.

### 4. Owner-correction and integration boundary

- **C1 — IN_PROGRESS:** physical HOME and active-scene Escape use `JIHANKI_MACHINE.exitGameMode()`; BACK TO TRACE remains a separate in-mode return. Transaction rejection, maintenance ownership, save preservation and PHOTO re-entry remain to be checked in a real browser.
- **C2 — IN_PROGRESS:** eight pictogram controls and full accessible names exist in source and automated assertions. Icon legibility, keyboard traversal, touch response, target sizing and screen-reader output remain unverified in a real browser/device.
- **C3 — IN_PROGRESS:** the CRT stylesheet uses the existing monochrome design tokens. Native-CRT contrast/readability and representative desktop/mobile screenshots remain outstanding.
- **C4 — IN_PROGRESS:** compact CRT and disclosure presentation is implemented. The machine controller still keeps `openSystemPanel()` private inside `js/machine.js`; `window.JIHANKI_MACHINE` exposes `exitGameMode()` and archive/system entry points, but no approved public game-dialog adapter. The Web host must not call the private function, toggle `#artifact` directly, or create a duplicate modal.
- The Work Board assigns **JH-SYS-003** (public machine-owned dialog adapter and stale HOME contract correction) to Systems and marks it **in-progress**. Wait for the Systems-owned API/contract and coordinate on exact open/close/return/focus semantics before implementing any C4 window reuse.
- **C5 — BLOCKED:** depends on C1–C4 and integrated browser/device acceptance. Green archive validation and the prior green QA workflow do not replace current QA, which is now red on the new QA-owned test.

### 5. Dependencies, next actions and verification limits

1. **QA Engineer (JH-QA-003):** fix the newline boundary in `tests/soundscape-handoff.test.mjs` (or extract the production function with a stable parser/marker), rerun `node --test tests/*.test.mjs`, and refresh the QA handoff/report. Web did not edit the QA-owned test.
2. **Systems Engineer (JH-SYS-003):** complete the public machine-owned dialog adapter/contract, or record the accepted compact-CRT alternative, before Web changes machine-window reuse.
3. **Web + QA (JH-WEB-001 / JH-QA-001):** browser-check normal home, PHOTO → `photo-02` → trace, both scenes, all eight round controls, all eight archive selectors, BACK TO TRACE, HOME/Escape, transaction and maintenance arbitration, focus return, keyboard, touch, responsive layout, and re-entry/save preservation.
4. **Project owner (JH-OWN-002):** complete independent browser/device acceptance and record browser/version, viewport, screenshots or reproducible failures. PR/release decision remains JH-OWN-003; no merge/deploy action taken.
5. Keep Field Impression separate: JH-OWN-001 remains a project-owner scope decision; do not turn the optional composer into required progress or change Systems/Design-owned behavior from Web.

**Verification performed in this session:** remote branch/commit/history/PR/CI inspection; owner-correction and role-handoff review; Web source and public machine-API inspection; diagnosis of the latest QA failure from the Actions log.  
**Not performed:** local tests, local Git status, manual browser/device tests, screen-reader checks, physical audio audition, screenshot capture or unfamiliar-player playtest.  
**Implementation result:** no new Web runtime change was justified or made; JH-WEB-001 remains **owner-test-needed**. Existing JH-UI-001 items remain open under the original ledger.

### QA follow-up — test boundary corrected and exact-HEAD workflows green

After the reconstruction entry above, QA commit `162ae890eee72050f83bbe4b02109b3012df3047` corrected the string boundary in QA-owned `tests/soundscape-handoff.test.mjs`. The earlier failure on `47c19329d2b7c0976212183c38f7f2c841409b2d` is resolved in that later QA commit; no Web source change was needed.

Exact-head evidence on `162ae890eee72050f83bbe4b02109b3012df3047`:

- QA baseline run **46746210207** — success; `node --test tests/*.test.mjs`; **90 tests, 90 passed, 0 failed**.
- Archive/reference validation run **46746210181** — success; JavaScript syntax, Cabinet Forecourt world/game-state tests, interface hierarchy/shell geometry, archive/relationship/local-asset validation and media-manifest validation all passed.

This updates only the QA test status; it does **not** close JH-UI-001 C1–C5 or provide real-browser/device acceptance. JH-WEB-001 remains **owner-test-needed**. The last Web-owned handoff content commit is `cb8fb4f81a3b07e1770747a699be1a897bf98eaa`; this QA follow-up is a handoff-only status refresh from base `162ae890eee72050f83bbe4b02109b3012df3047`.

---

## Coordinated parallel implementation continuation — 2 December 2026

**Role:** Web Developer (unchanged)  
**Registered task:** JH-WEB-001 — Cabinet host and game-action controls  
**Feature scope:** JH-FTR-001–012 and JH-FTR-017. This implementation increment specifically updates JH-FTR-006 / JH-UI-001-C2.  
**Locked branch:** `game-design` only  
**Base HEAD before this increment:** `12b1537d742d04c239eaa59420ba16115203093e`  
**Shared HEAD inspected before this handoff refresh:** `4a0349b632fdf415fc58c12b6c395ad0f4570b69`  
**Resulting Web source commits:** `d975bc3fc380b4b82fc9f4dcada56f97421f8a4b` (index semantics), `0db9b4afa8a6e4e819e66bb6a4cfa93eed14e97f` (service-worker cache namespace)  
**Owner-correction ledger update:** `4a0349b632fdf415fc58c12b6c395ad0f4570b69`  
**Local checkout:** unavailable. `find /mnt/data -maxdepth 3 -type d -name .git` returned no repository checkout; `git ls-remote --heads https://github.com/ilyaminineli/jihanki-site.git game-design` failed with `Could not resolve host: github.com`. Reads/writes used the remote GitHub API. No local `git status`, local test run or clean-working-tree claim is made.

### 1. Synchronization and concurrent contributions

The branch was re-fetched and compared before source changes. From the previous Web handoff snapshot `453f9ffa4d654e49b645a01691b12945cccf874b`, the other agents' commits were inspected and preserved:

- QA commits `111c919133468152ddf74c427d493a8af05cd88a`, `2086a41039a8279b9a0249109c72255bac51dfcb`, `7fe64b8161a7540ea2965ee586ee39f1094a993b` refreshed QA-owned report, playtest guide and handoff; QA also corrected the function-boundary marker in `162ae890eee72050f83bbe4b02109b3012df3047`.
- Game Design commit `18b4505d1a7827d877b76fb4380a4a60fa49dfe2` reconciled the scene/content handoff and game-design document.
- Sound commits `4fa3bd1d71a249f0daf0cd1a4fa01bb36036e895` and `8a0089b1980296a553f95cf30950be09feaabe15` refreshed sound cue/mute documentation and its handoff.
- Game Design commit `12b1537d742d04c239eaa59420ba16115203093e` refreshed the design handoff and status evidence.

These shared changes were documentation-only. No other agent's runtime, test, handoff or owned files were changed by Web. The Systems handoff/source and the machine dialog API had not advanced: `openSystemPanel()` remains private in `js/machine.js`, and `window.JIHANKI_MACHINE` still has no public game-dialog adapter.

The current Work Board still registers JH-WEB-001 as **owner-test-needed** and JH-SYS-003 as **in-progress**. The Integration Coordinator alone owns Work Board and Feature Registry; their existing audited HEAD/QA evidence references were not edited here.

### 2. Implemented Web refinement — accessible game-action group

The original HTML had `aria-label="Cabinet game actions"` on a generic `div` with no explicit grouping role. The bank contains eight related native buttons. To make the group name semantically exposed to assistive technology, the existing container now declares:

- **DOM selector:** `#game-action-buttons`
- **Role/name:** `role="group"`, `aria-label="Cabinet game actions"`
- **Visibility state:** starts with `hidden` and `aria-hidden="true"`; host function `syncGameActionButtons()` continues to toggle `hidden` and `aria-hidden` from the same visibility predicate.
- **Visibility predicate:** game mode active, a supported game CRT view displayed, scene action mapping present, maintenance inactive and existing archive artifact closed.
- **Child controls:** `#game-action-1` through `#game-action-8`, individually disabled when the bank is not visible or the current scene has no corresponding action. Their full accessible names and native `title` values continue to be set from `GAME_ACTIONS_BY_SCENE`.
- **Handler/API:** no handler changed. The existing delegated click listener on `#game-action-buttons` selects the current scene map and dispatches through the existing `performHotspot()` or `renderGame(action.panel)` paths. No second action map or engine API was introduced.
- **Visitor access path:** ordinary JIHANKI home → PHOTO → canonical documentary record `photo-02` → FOLLOW RETURN TRACE → Cabinet Forecourt / Return Channel CRT. The bank is not player-visible on normal home or archive pages.
- **Geometry/responsive rule:** all eight round button hit areas remain at their existing positions on the 904 × 1656 `#viewport` canvas, inheriting the existing `--scale` behaviour. Positions remain: 1=(126,883), 2=(282,883), 3=(437,883), 4=(593,883), 5=(126,1213), 6=(282,1213), 7=(437,1213), 8=(593,1213); size remains 62.76 × 60.24 px. No coordinates, tap areas, SVGs or scene mappings changed.

This is an accessibility semantics improvement to an existing grouped control, not a new visitor action or game mechanic. It does not prove a screen reader announces the group as expected; manual assistive-technology/browser acceptance remains outstanding.

### 3. Changed files and exact commits

| Path                                                                                                | Change                                                                                                                                         | Commit                                                                        |
| --------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| `index.html`                                                                                        | Added `role="group"` to the existing `#game-action-buttons` container; preserved `aria-label`, `hidden`, `aria-hidden` and all eight controls. | `d975bc3fc380b4b82fc9f4dcada56f97421f8a4b`                                    |
| `sw.js`                                                                                             | Bumped both shell/runtime cache namespaces from v65 to v66 because the canonical HTML shell changed; asset list unchanged.                     | `0db9b4afa8a6e4e819e66bb6a4cfa93eed14e97f`                                    |
| `docs/implementation/owner-correction-briefs/JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md` | Updated C2 evidence; state remains IN_PROGRESS.                                                                                                | `4a0349b632fdf415fc58c12b6c395ad0f4570b69`                                    |
| `docs/agents/handoffs/web-developer.md`                                                             | This continuation/handoff record.                                                                                                              | This handoff update and its SHA are recorded in the subsequent metadata line. |

Current inspected blob SHAs before this handoff write: `index.html` `9ba062a28ed4b83df8e144aa6640ba26deb464c6`; `sw.js` `0cbcd0c9f5e97176034c530dbba5fe6fd8899219`; `js/game/cabinet-host.mjs` `cdaa7711cda9823be190cf87ac5618d3b86155db`; `css/game-action-buttons.css` `3d5cc8b5aadb92ba0d9e81b71f8bf0c58a9ea437`; `css/crt-game.css` `5433f1a544d89aeaeaf0124bbf99a0b20806d61b`; `js/machine.js` `ef4caf4b86c09162a4eeb6edec628cbe4a00b047`.

### 4. Current verification

Both workflows completed successfully on exact source HEAD `0db9b4afa8a6e4e819e66bb6a4cfa93eed14e97f):

| Workflow                     |           Run | Exact result                                                                                                                                            |
| ---------------------------- | ------------: | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| QA baseline                  | `46748537151` | `node --test tests/*.test.mjs`, Node.js 22 — **90 tests, 90 passed, 0 failed**                                                                          |
| Archive/reference validation | `46748537450` | **All stages passed:** JS syntax, world/game-state, interface hierarchy/shell geometry, archive/relationship/local-asset and media-manifest validation. |

The existing QA assertions continue to verify that the bank retains its label, initial hidden/aria-hidden state, eight native buttons, per-scene mapping, child disabled state, accessible names, and separate archive-selector ownership. The added `role="group"` does not replace or change any of those contracts. The service-worker version change preserves the existing shell asset list and cache strategy.

These are remote GitHub Actions checks, not local test execution. **Not performed:** real-browser desktop/mobile inspection, visual screenshot capture, keyboard traversal, touch testing, screen-reader announcement test, physical audio audition or unfamiliar-player playtest.

### 5. Owner-correction and integration status

- **JH-UI-001-C1 — IN_PROGRESS:** HOME lifecycle source exists; real-browser HOME/Escape, transaction/maintenance guard, save preservation and re-entry remain pending.
- **JH-UI-001-C2 — IN_PROGRESS:** source now gives the action bank an explicitly named group role, while buttons retain their dynamic accessible names. QA passes 90/90. Actual glyph clarity, focus traversal, touch response and group/button announcements remain to be verified in desktop/mobile browsers and assistive technology.
- **JH-UI-001-C3 — IN_PROGRESS:** monochrome token source exists; native CRT contrast/readability screenshots remain pending.
- **JH-UI-001-C4 — IN_PROGRESS:** compact CRT disclosure implementation exists. Further machine-window reuse remains blocked on Systems JH-SYS-003's public adapter/accepted compact-CRT contract; do not invoke private `openSystemPanel()`, manipulate `#artifact` directly or add a duplicate modal.
- **JH-UI-001-C5 — BLOCKED:** integrated browser/device acceptance depends on C1–C4.
- No owner-correction item is SOLVED or DEFERRED.

### 6. Prompt/source drift and continuation boundary

The older parallel-round prompt names `js/game-renderer.js`, `js/game-ui.js` and `css/game.css` as default Web files. These are not the active source paths for the current integrated repository state. Do not create duplicate legacy modules or stylesheets. Continue from the actual active files `js/game/cabinet-host.mjs`, `css/game-action-buttons.css`, `css/crt-game.css`, `index.html` and `sw.js`, subject to the current Work Board's allowed paths.

The role/task prompt does not override the owner-approved one-cabinet architecture or branch lock. Do not create or use a standalone game page, new shell, iframe, alternate route, game-only audio owner, engine or machine state system. Do not change QA, Systems, Design or Sound files. Do not edit `docs/agents/WORK_BOARD.md`, `docs/agents/FEATURE_REGISTRY.md` or other agents' handoffs.

### 7. Next actions

1. **Web + QA / JH-WEB-001 and JH-QA-001:** obtain real-browser desktop/mobile evidence for the contextual entry, both scenes, all eight game-action controls, all eight archive selectors, in-CRT hotspots, keyboard/touch/focus, screen-reader group and button names, HOME/Escape, BACK TO TRACE, save/re-entry and purchase/maintenance arbitration.
2. **Systems / JH-SYS-003:** complete the machine-owned dialog API or record an accepted compact-CRT alternative, then coordinate before any Web C4 window integration.
3. **Project owner / JH-OWN-002:** complete independent owner playtest and record browser/version, viewport/device, screenshots or reproduction steps. Owner approval remains required for C5.
4. **Project owner / JH-OWN-001:** decide the optional Field Impression scope. Do not make it a progression gate.
5. **Integration Coordinator:** reconcile the shared Work Board/Feature Registry evidence to current branch HEAD and current CI runs; Web does not edit those files.

**Current JH-WEB-001 status:** source increment implemented and automated workflows passed; overall task remains **owner-test-needed** because browser/device acceptance and the C4 dependency remain outstanding.

### Handoff commit reference

- **Substantive Web handoff refresh commit:** `dede193a89f3696db05f80c2dbd3b86a28d1c09b` (based on shared HEAD `4a0349b632fdf415fc58c12b6c395ad0f4570b69`).
- Exact-HEAD verification on that handoff commit: QA run `46748885546` — **90/90 passed**; archive/reference run `46748885531` — **all stages passed**.
- This follow-up changes only this Web-owned handoff file; it does not alter runtime code, QA tests, other role files, Work Board, Feature Registry or the original correction states.

## Final stabilization continuation — 2 December 2026

**Role:** Web Developer  
**Task:** JH-WEB-001 — Cabinet host and game-action controls  
**Status:** **READY WITH KNOWN LIMITATIONS** for independent owner testing. Web integration, QA regression and archive/reference workflows are green on the latest shared HEAD; real-browser/device and audible acceptance are still outstanding. This is not a C1–C5 acceptance or release decision.

### Repository and branch

- Repository: `ilyaminineli/jihanki-site`
- Locked branch: `game-design` only
- Starting HEAD for this Web implementation checkpoint: `6b427a5fc53b07e60be4fc6d60a9d73a63ff9393`
- Latest branch HEAD inspected before this handoff update: `d87f4330fd7361086179f2b9130b72b1ad441bad`
- Web implementation commits:
  - `ce79ea64c7bf3221dd53443066f29e49030ab224` — consume the machine-owned game-dialog adapter for long-form Pocket, Notebook and Save / Status content.
  - `7a89c8f0d9391cd9ea740138ed485cea7bb856a2` — preserve the underlying CRT DOM and dialog opener focus during successful save import/reset.
  - `c5ba123e303e34cf3d50a13355cbf0786800de46` — stop active one-shots and invalidate queued cue sequences when shared mute is enabled.
  - `2b35576e30b0dd8c1020ae01d038376b7321ec16` — style long-form game panels inside the existing machine artifact window, including readable lists, responsive controls and visible keyboard focus.
  - `ae9e173a74fcf4d7e302299ba32a8877ee850b63` — after successful save import/reset, refresh the underlying game panel after Systems closes the dialog, then focus the equivalent newly rendered Save Tools opener.
  - `53f2b6d89d93d29c4cb33c2ff1b2df4ac89d6349` — advance both service-worker cache namespaces to v72 after the save-panel refresh.
  - `5971e74d6e07e187a5726a3d533ab9b6b79af717` and `1aeaf4abdfc4cf6f2ff77728262e4b7acaaf6261` — advance service-worker cache namespaces through v71.
  - `6d13450ec604439ace418bf0b8fa7bf7d44b297a` — align Notebook dialog archive-scope wording with the QA contract.
  - `c0aa6ef8bc02834b80b69a8662d69a5814d4f3c7`, `f96aaa1633691e18e0b4974d84233d1b099072a0`, `ff133a80f985eedf3ee3f2c55476d753d2dbf4cd` — service-worker cache namespace refreshes through v69.
  - `8a0b9d17f229472ea60e9e844b85bc89860ab19e` and `9b3e4cd80dd416ec9d41df94bec0c8cec3a8dcee` — reconcile the original JH-UI-001 C4 evidence ledger against the exact completed QA/archive results; C4 remains IN_PROGRESS.
- Current source blobs at this checkpoint: `js/game/cabinet-host.mjs` `3a96e12a86a5863dceed58bdf3a6f8466176d421`; `css/artifact.css` `8ac19ce2718a9907ebfc6b1e791ce5a008858cea`; `js/audio.js` `6456858429220c0cc2ae0db7808ccc6c7714a601`; `sw.js` `b074a706d65793fbca7b9116d2d42c554f344055` (cache v72).
- No per-agent branch was created. No force-push, reset, amend, rebase, merge, PR merge or deployment was performed.

### Owner-correction and evidence reconciliation

Reviewed `docs/README.md`, the shared Work Board and Feature Registry, the owner-correction index, and the complete applicable `JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md` brief before implementation. JH-UI-001 is the relevant correction brief; C1–C4 remain IN_PROGRESS and C5 remains BLOCKED. The original brief's C4 ledger was updated in commits `8a0b9d17f229472ea60e9e844b85bc89860ab19e` and `9b3e4cd80dd416ec9d41df94bec0c8cec3a8dcee` and `b2777bafde065891f19f19db7581be2973b8b69e` and `498c24cce6b02707dcbc8399968a93a93b271fd5` and `d87f4330fd7361086179f2b9130b72b1ad441bad`; no item was marked SOLVED or DEFERRED.

The Integration Coordinator remains the sole editor of `docs/agents/WORK_BOARD.md`, `docs/agents/FEATURE_REGISTRY.md` and the coordinator integration reports. They were inspected, not edited. Their task rows/evidence still require coordinator reconciliation against the recent Systems, Web and QA commits; in particular JH-SYS-003 remains labelled in-progress and JH-QA-003 still requests a test update that must now cover this new dialog contract.

### Work completed and integration

**1. Existing machine-window adapter adoption — C4**

Systems published the machine-owned API in `js/machine.js` commit `ba867b7e29d0150f94b6ea2fe85b43fab90e2e02`. Web calls only:

- `JIHANKI_MACHINE.openGameDialog({ id, title, content, returnFocus })`
- `JIHANKI_MACHINE.closeGameDialog(id)`
- `JIHANKI_MACHINE.getState().activeGameDialogId`

The host does not call private `openSystemPanel()`, modify `#artifact` visibility or create another modal. Systems continues to own the existing artifact window's close button, backdrop, Escape, Tab trap, focus return and shared-audio suppression.

The new placement follows the Game Designer's current §9 table and JH-UI-001 §8.2:

- **Pocket:** compact item name, truth-layer and short description preview remain in the CRT. `VIEW OBJECT DETAILS` opens the full game-object descriptions in the existing machine window. The archive Collection and machine receipts remain separate.
- **Field Notebook:** the latest two entries are previewed in the CRT. `OPEN FULL FIELD NOTEBOOK` displays the complete game-local history in the existing window. The optional Field Impression composer remains collapsed in the CRT and game-save-only; it was not expanded or moved into the dialog because JH-OWN-001 has not yet decided its scope.
- **Save / Status:** storage/read-only state and a short save-scope explanation remain in the CRT. `BACKUP / IMPORT / RESET` opens the existing machine window for save-scope detail and export/import/reset operations. Reset still requires explicit confirmation and uses only the game engine reset API.

All dynamic game names, truth layers, descriptions and notebook text are escaped before insertion into the trusted local dialog markup. Opening preserves the current CRT view and panel; closing returns to that same scene/panel. If the machine rejects an open request because it is in service or an archive transaction is pending, the host announces the reason and leaves the CRT state intact.

**Focus preservation:** Systems' adapter captures the opener and performs focus restoration on close. Engine subscription updates now avoid replacing the underlying CRT DOM while `activeGameDialogId` is set. Successful reset/import then close through `closeGameDialog()` without a second CRT rerender, leaving the original opener connected for focus return.

**2. Shared audio mute behavior**

The existing single `JIHANKI_AUDIO` owner remains authoritative. Web changed only the shared `js/audio.js` implementation: active one-shot Audio instances are tracked and stopped/rewound when mute transitions from off to on; an event-sequence generation token prevents a queued pickup sequence from starting later if the visitor unmutes before the interrupted clip would have ended. The mute preference and ambient player remain shared. No additional audio context, player or preference was created.

**3. Service worker**

Both cache namespaces now read `jihanki-shell-v69` and `jihanki-runtime-v69`. The application shell still uses `index.html`; `js/game/cabinet-host.mjs` and `js/audio.js` remain the existing runtime modules. No separate game document or route was added.

### Verification

| Check                                     | Exact evidence                                                                                                                                 | Result                                                                                                                                                                                                                                                                                                                                                                                 |
| ----------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Systems adapter base                      | QA Actions run `46750425546` and archive validation run `46750425484` on the Systems adapter commit `ba867b7e29d0150f94b6ea2fe85b43fab90e2e02` | Systems recorded 90/90 QA tests and all archive/reference stages passing. The Systems handoff also notes that there was no dedicated behavioural test for the adapter at that point.                                                                                                                                                                                                   |
| Web integration syntax/archive validation | Archive validation #1450 / run `46751346593`, exact HEAD `ff133a80f985eedf3ee3f2c55476d753d2dbf4cd`                                            | **PASS** — validator completed all stages.                                                                                                                                                                                                                                                                                                                                             |
| Latest Web integration QA baseline        | QA #227 / run `46753827524`, exact tested shared HEAD `417d829a298fdd4d821a8ad62602d1487a751fba`                                               | **PASS: 94 tests, 94 passed, 0 failed, 0 skipped, 0 TODO.** Covers compact CRT and machine-window placement, accepted/rejected adapter paths, close/backdrop/Escape/focus-return harness, action-bank group semantics, shared mute stopping active one-shots and cancelling the pickup sequence, plus post-import/reset Save / Status re-render and equivalent-opener focus assertion. |
| Latest source/archive validation          | Archive #1470 / run `46753827529`, exact tested shared HEAD `417d829a298fdd4d821a8ad62602d1487a751fba`                                         | **PASS** — JavaScript syntax, Cabinet Forecourt world/game state, interface hierarchy/shell geometry, archive relationships/local assets and media manifest all passed.                                                                                                                                                                                                                |

The workflow command is `node --test tests/*.test.mjs` on Node.js 22. This session had no local repository checkout, so no local `git status`, local Node test execution or clean-working-tree claim is made. No real browser, mobile viewport, screenshots, screen-reader test, keyboard/touch session, or audible audition was available. CI and source inspection are not substitutes for those tests.

### Owner playtest launch and recovery

No package installation or build step is required; this is a static HTML/CSS/JavaScript application.

1. In the repository root: `git checkout game-design`
2. Update it: `git pull`
3. Start the local server: `python -m http.server 8000` (Windows alternative: `py -m http.server 8000`).
4. Open `http://localhost:8000/` in a modern browser. The canonical entry point is `index.html`; do not open `game.html`.
5. In the original cabinet, choose PHOTO → open canonical record `photo-02` → **FOLLOW RETURN TRACE**.

To clear only game progress, use the in-game **SAVE / STATUS → BACKUP / IMPORT / RESET → RESET GAME SAVE** flow and confirm. Technical recovery only: remove these exact origin-local keys, never the whole local storage:

- `jihanki.game-engine.save.v1`
- `jihanki.game-engine.backup.v1`
- `jihanki.game-engine.recovery.v1`

Do not call `localStorage.clear()` or use broad Clear Site Data; that can erase unrelated archive, collection and machine state. The service worker runs on localhost/HTTPS. After pulling a new revision, hard reload. If an old shell remains cached, unregister only the JIHANKI service worker for this origin and reload; do not erase game or archive saves as cache troubleshooting.

### Remaining issues and dependencies

- **P1 — integrated UI acceptance:** JH-UI-001 C1–C4 remain IN_PROGRESS pending representative real-browser desktop/mobile evidence. C5 remains BLOCKED until those checks and integrated acceptance are recorded. The Systems API is implemented; its Web adoption is now in the host.
- **P2 — audio acceptance:** verify active one-shot mute, mute/unmute during the pickup sequence, mute preference persistence, no unintended overlapping ambient loops and audio restoration after closing a game dialog on a real browser/audio output device.
- **P2 — usability/accessibility:** verify the dialog content at desktop/mobile CRT sizes, keyboard focus and visible focus, focus return to each opener, Escape/backdrop close, screen-reader names, reduced motion and touch operation. Also verify all 16 game action mappings and the eight archive selectors remain separate and discoverable.
- **Owner decision required:** JH-OWN-001 on whether visitor-authored Field Impression remains in the frozen vertical slice or is deferred. Until decided, the composer remains the existing optional, collapsed game-save-only CRT feature; no new scope was added.

### Owner test priorities

First test all three machine-window entries from their CRT panels and confirm close returns to the exact prior scene/panel and opener: Pocket object details, full Field Notebook history, and Save / Status tools. In the save window, test export, valid/invalid import, cancel reset, and confirmed game-only reset; verify archive collection, canonical Notes, receipts and credits remain unchanged. Then test HOME and Escape with the dialog closed versus dialog open, return from archive records/categories, transaction and maintenance arbitration, keyboard/Tab focus, touch, screen-reader output, service-worker reload, and the mute interruption behavior.

**Persistent handoff:** this file is the Web Developer's role handoff and has been updated for the final stabilization continuation. The original JH-UI-001 ledger was also updated; Work Board, Feature Registry and coordinator reports were left untouched.

**Final recommendation:** Web changes are committed and the owner can manually exercise them on `game-design`, with the QA assertion mismatch and browser/device acceptance gaps made explicit. Do not mark JH-UI-001 solved, do not describe the whole game as fully verified, and do not merge or deploy without the project owner's decision.

## Final evidence reconciliation — 2 December 2026

- Latest inspected shared game-design HEAD: `b2777bafde065891f19f19db7581be2973b8b69e`. This is the owner-correction documentation update after the tested source snapshot below; no later runtime change is implied.
- QA regression run #220 (Actions ID `46752886507`), exact tested HEAD `ed377496bd2819e12a5bb9f2c7fbc0ef81ec7069`: 94 tests, 94 passed, 0 failed, 0 skipped, 0 TODO. Includes the QA-owned active-one-shot mute test: active button/event/pickup cues are paused and rewound; unmuting does not resume the interrupted sequence; cues remain blocked while muted.
- Archive/reference validation #1463 (Actions ID `46752886464`), same exact HEAD `ed377496bd2819e12a5bb9f2c7fbc0ef81ec7069`: all stages passed — JavaScript syntax, game/world-state validation, interface hierarchy and cabinet geometry, archive relationships/local assets, and media manifest.
- QA #219 / `46752743868` and archive #1462 / `46752743865` passed on Web cache commit `1aeaf4abdfc4cf6f2ff77728262e4b7acaaf6261`. Archive #1461 / `46752721622` passed on dialog CSS commit `2b35576e30b0dd8c1020ae01d038376b7321ec16`. The latest #220/#1463 pair supersedes these checkpoints.
- Web-owned paths changed in this continuation: `js/game/cabinet-host.mjs`; `css/artifact.css`; `js/audio.js`; `sw.js` (both cache namespaces v72); `docs/implementation/owner-correction-briefs/JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md`; and this Web handoff. QA owns its separate test, report and playtest-guide changes.
- The Work Board and Feature Registry were inspected but not edited; both remain coordinator-owned. No PR merge, deployment or production change was performed.
- JH-UI-001 remains C1 IN_PROGRESS, C2 IN_PROGRESS, C3 IN_PROGRESS, C4 IN_PROGRESS, C5 BLOCKED. Automated evidence does not satisfy the real-browser/device evidence required before any C1–C4 item can be marked SOLVED.
- Still not verified in this environment: live integrated browser session; representative desktop/mobile viewport screenshots; touch and keyboard traversal with visible focus; screen-reader output; live focus return through machine dialogs; audible scene transitions, mute preference and overlapping-loop audition; and the owner playtest itself.

## Final save-panel refresh verification — 2 December 2026

- The Web save-tools close path now refreshes the game panel after Systems has closed its machine-owned dialog and returned focus to the original opener. The current panel is rendered from the latest engine snapshot, then focus is transferred to the equivalent new Save Tools control. This avoids stale post-import/reset content without replacing the opener while the dialog is still active.
- Web runtime commit: `ae9e173a74fcf4d7e302299ba32a8877ee850b63`; service-worker cache v72 commit: `53f2b6d89d93d29c4cb33c2ff1b2df4ac89d6349`.
- QA added a focused source-level contract assertion in commit `56344baffd03cc5f384cb2173b6a83eaaa8c2ccd`. QA #225 / Actions `46753544646` passed 94/94; archive validation #1468 / `46753544247` passed all stages on that same exact tested HEAD.
- Latest inspected shared branch HEAD before this handoff update: `498c24cce6b02707dcbc8399968a93a93b271fd5`. This is a JH-UI-001 evidence-ledger documentation update after the tested source snapshot; runtime files did not change afterward.
- The original JH-UI-001 C4 ledger was updated in commit `498c24cce6b02707dcbc8399968a93a93b271fd5`. C1–C4 remain IN_PROGRESS and C5 BLOCKED because real-browser/device acceptance has not been recorded. The Work Board and Feature Registry remain coordinator-owned and untouched.
- Still outstanding: actual browser/device visual review, keyboard/touch/screen-reader checks, live dialog focus observation, audible playback/mute audition, and the project owner's independent playtest.

## Exact-HEAD final workflow confirmation — 2 December 2026

- Latest branch after the final owner-ledger documentation update: `d87f4330fd7361086179f2b9130b72b1ad441bad`. The only commits after tested runtime/source HEAD `417d829a298fdd4d821a8ad62602d1487a751fba` are JH-UI-001 and Web-handoff documentation updates; comparison shows no runtime/test file changes.
- QA #227 / Actions `46753827524` passed **94/94** on exact HEAD `417d829a298fdd4d821a8ad62602d1487a751fba`; archive validation #1470 / `46753827529` passed all stages on the same SHA.
- The final JH-UI-001 C4 ledger update is commit `d87f4330fd7361086179f2b9130b72b1ad441bad`. Statuses remain C1–C4 IN_PROGRESS and C5 BLOCKED, pending real-browser/device and owner acceptance.
- Latest changed Web source remains the game host blob `3a96e12a86a5863dceed58bdf3a6f8466176d421`, artifact CSS `8ac19ce2718a9907ebfc6b1e791ce5a008858cea`, audio `6456858429220c0cc2ae0db7808ccc6c7714a601`, and service worker `b074a706d65793fbca7b9116d2d42c554f344055` (shell/runtime v72).

## Owner follow-up — desktop reading comfort and expanded game surface (2 December 2026)

**Related correction:** JH-UI-001-C4. **Owner:** Web Developer, with Game Design documentation support. **Locked branch:** game-design.

The desktop reading follow-up changes only the existing machine-window layer. #artifact / .artifact-window is now treated as a second approved gameplay surface alongside the compact CRT; it can host expanded game reading, evidence inspection and multi-step interactions through the existing machine-owned openGameDialog contract. No second modal, page or shell is introduced.

Web source changes:

- index.html adds a machine-window toolbar with the desktop WIDE VIEW / STANDARD WIDTH toggle and retains the existing close control.
- js/machine.js owns the toggle state on .artifact-window, exposes its pressed state to assistive technology, resets it to standard width on close, and leaves focus/close/Escape/backdrop lifecycle with the machine controller.
- css/artifact.css increases long-form and list text to 15px, media descriptions to 14px and supporting headings/meta; the standard 720px window remains the default. Wide mode expands the existing window up to 1600px on desktop. Reading text retains a comfortable measure; media/maps/comparison layouts can use additional width.
- sw.js cache namespaces advance to v73 for the changed cached shell resources.

Design/owner documents updated:

- docs/design/CABINET_FORECOURT_GAME_DESIGN.md
- docs/project/JIHANKI_ART_GAME_DESIGN_BIBLE.md
- docs/project/DEVELOPMENT_MILESTONES.md
- docs/project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md
- docs/implementation/owner-correction-briefs/README.md
- docs/implementation/owner-correction-briefs/JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md

**Acceptance boundary:** the standard/wide toggle, desktop reading size and layout, scrolling, dialog close/focus return, restoration of the previous game view, and mobile standard-width fallback still require real-browser/device verification. C4 remains IN_PROGRESS and C5 remains BLOCKED until the original acceptance evidence is recorded. No owner-correction item is marked SOLVED or DEFERRED.

## Automated verification — expanded reading mode (2 December 2026)

- Latest implementation/test source SHA: `f126012ca734f9c073615225e516cb8a28807ae5`.
- QA #245 / Actions `46765986566`: **96/96 passed**, 0 failures, Node.js 22. This includes the dedicated artifact-window reading/wide-mode contract test.
- Archive validator #1488 / Actions `46765986552`: all stages passed on the same exact SHA; 361 runtime archive records / 341 media assets.
- The following documentation-only reconciliation follows that tested source SHA; it does not alter application runtime or tests. UI acceptance remains open: no real-browser desktop/mobile screenshot or interaction session, touch, keyboard focus, screen-reader or audible-playback verification is claimed. JH-UI-001 C4 remains IN_PROGRESS and C5 remains BLOCKED.

## Structured archive dossier reading pass — 2 December 2026

- Starting branch HEAD: `8badcd058f9480c1be73c5ab87c06dc9441b354f` on `game-design`.
- The archive's structured document renderer emits its own `.archive-document-section`, credits, testimony, notes, evidence, citation and notice blocks. Those blocks were not inside `.markdown-rendered`, so the earlier 16px Markdown rules did not affect all long-form content.
- Updated `css/artifact.css` to render dossier body copy, list items, quotations and citations at 16px / 1.75 line height with an 82ch measure, section headings at 20px, and mobile copy at 15px. Small provenance/status text stays subordinate. Flow blocks use 14px.
- Added a check to `scripts/validate-interface.mjs` and bumped the service-worker shell/runtime namespaces from v73 to v74.
- Wide reader specificity correction and desktop-only media-query gate are retained. No real browser or device session is available here, so JH-UI-001-C4 remains IN_PROGRESS and C5 remains BLOCKED.

## Wide-mode tagged archive paragraph correction — 2 December 2026

- Starting HEAD: `2816bed45ed02f3daa0a29191c793ba1f7285205` on `game-design`.
- Confirmed the user's example is emitted as a `div.archive-document-paragraph.archive-document-paragraph--tagged.archive-document-paragraph--visited` with a nested `p`. The previous wide-mode styles expanded generic Markdown copy but retained the custom dossier's 82ch max-width on this nested paragraph.
- In wide mode, the tagged wrapper now grows to a centred 108ch measure and its direct paragraph fills the wrapper (`width: 100%; max-width: none`). Structured archive section paragraphs, lists, quotes, testimony, notes, evidence and citations also grow from 82ch to 108ch. Standard mode and mobile font sizes are unchanged.
- Added an interface-validator assertion for the wide wrapper + nested paragraph selectors; service-worker caches advance from v74 to v75.
- No browser screenshots or manual browser/device checks were available. JH-UI-001 C4 remains IN_PROGRESS and C5 BLOCKED.

## Owner follow-up — artifact tools and game hotspot readability (2 December 2026)

- Starting source HEAD: `1ed1f330054709a69a937756f25347db8f5d4cd4` on `game-design`.
- Updated the sticky artifact-window toolbar to use a transparent, pointer-transparent container. Its Standard/Wide and Close controls remain independently clickable with their own surfaces and larger 42px hit areas.
- Fixed the Return Channel collision source: hotspot labels no longer use their absolute scene positions as full text-card placement. The host preserves authored x/y in data attributes and orders controls by upper/lower band then left-to-right; the CRT uses a responsive four-column desktop / two-column narrow-screen card layout with wrapping labels.
- Raised the CRT's compact typography and button sizes while keeping the original cabinet/CRT geometry, physical control positions, game action IDs, machine-owned dialog lifecycle and save/engine behaviour unchanged.
- The interface validator now guards the transparent toolbar, hotspot grid, wrapping labels and coordinate metadata. Service-worker caches advance to v76.
- Owner acceptance remains open: C4 **IN_PROGRESS**, C5 **BLOCKED** until real-browser/device visual and interaction evidence is recorded.

## Automated verification update — artifact tools and game hotspot readability (2 December 2026)

- Exact implementation commit: `6bbda1f5cfaaeafbf72d13a56817dff4113ad24d`.
- QA baseline run **46771321141**: **96 tests passed, 0 failed**, Node.js 22. The run completed successfully against this exact implementation commit.
- Archive/reference validator run **46771321073**: **14 tests passed, 0 failed**; JavaScript syntax, Cabinet Forecourt world/game-state checks, interface hierarchy/shell geometry, archive/reference integrity and media-manifest validation all completed successfully against the same SHA. The interface validator reports `JIHANKI interface validation passed.`; it validated **361 runtime archive records** and **341 media assets**.
- These are remote automated checks only. No real-browser visual session, representative desktop/mobile screenshot, scroll observation, keyboard focus, screen-reader, or touch acceptance is claimed. JH-UI-001 C4 remains **IN_PROGRESS** and C5 remains **BLOCKED**.

## Owner follow-up — cabinet-wide control and label scale (2 December 2026)

- Starting branch HEAD: 41c3c4aa80209901b5b1450fc351f3ccc9cf8b4b on game-design.
- Raised the eight archive selector captions (15px → 22px on the source canvas), COIN/HOME labels (12px → 18px), MEMORY / PICK UP (14px → 18px), and the eight round-button SVG pictograms (19px → 26px). Measured physical control positions and hit-box dimensions remain unchanged.
- Raised home navigation: Memory Map 8px → 9.5px, four secondary home actions 5px → 7px with 26px controls, and Chronology 5px → 6.5px with a 22px minimum target. Increased CRT credit/status, archive listing and game-scene label/button typography as well.
- Added interface-validator assertions for these scale floors and advanced service-worker caches to v77. No action IDs, archive category mappings, game state or machine-dialog lifecycle changed.
- Browser/device acceptance remains required; JH-UI-001 C2–C4 remain IN_PROGRESS and C5 BLOCKED.

## Owner follow-up — CRT hotspot layout (2 December 2026)

- Starting branch HEAD: ccca99cb7d312d3ec61fe42b8394971b8ca48e15 on game-design.
- Changed the cramped four-column hotspot strip to two equal-width columns across desktop and mobile; four active actions now form two rows. Cards are wider, labels are centred and wrap between words, with taller hit areas.
- Removed the decorative circular dot from generated markup and its stylesheet rule.
- Preserved action IDs, aria-label/title text, world coordinate metadata, game state/dispatch and cabinet geometry. Updated interface assertions and service worker cache to v78.
- JH-UI-001 remains open pending live desktop/mobile browser acceptance.

## Verification update — CRT hotspot 2×2 layout (2 December 2026)

- Exact latest source HEAD: `4f594e7e558c635a304e47b53d3d112da862c8f7` on `game-design`.
- QA baseline run **46779258785**: **96 tests passed, 0 failed** (Node.js 22).
- Archive validator run **46779258864**: JavaScript syntax, Cabinet Forecourt game-state validation and **JIHANKI interface validation passed**. The later archive-integrity stage still fails on the previously observed unrelated `media/video/README.txt` size and checksum mismatch; manifest validation is skipped after that failure. This hotspot pass does not modify that media file.
- The new interface assertion checks the 2-column stage layout at all viewports and that hotspot markup/CSS no longer contains the decorative dot. Four active controls display as two rows; longer labels wrap at word boundaries.
- Automated checks do not establish browser visual acceptance. JH-UI-001 remains IN_PROGRESS for browser/device acceptance; C5 remains BLOCKED.

## Owner follow-up — action-aware CRT boot status (2 December 2026)

- Starting branch HEAD: 2a3858361d00c32ffdc5a54def68ab463bb729c1 on game-design.
- Added `js/boot-status.js` and loaded it immediately after `js/events.js`. The boot line now has a larger phrase bank and reflects the most recent real site action: archive category/record, dispense/credits, map/location, search query, collection tab, chronology, Sound Lab and actual audio/video playback; game scene/action/panel/save/note; receipt and maintenance state.
- Status is derived from the existing local event journal and actual media events, not random unrelated slogans. Direct status signals cover navigation surfaces without an existing journal event. Context is held while a modal overlays the HOME CRT, then flushed when the machine window closes or consumed when HOME is rendered.
- Preserved the one-time Quiet Signal, existing personality fallback, action/credit/transaction behaviour and machine-owned overlay lifecycle. No new storage key or network request. Search detail is text-only and bounded.
- Added a focused Node test and interface-validator assertions; service-worker cache namespaces advance to v79.
- Browser visual/readability acceptance remains open; JH-UI-001 is still IN_PROGRESS.

## Verification update — action-aware CRT boot status (2 December 2026)

- Exact runtime/source commit: `9e6b38c9c59591b8abada9cab2e8b404562d9ea1` on `game-design`.
- QA baseline run **46780904486**: **102 tests passed, 0 failed, 0 skipped**, Node.js 22. The suite includes the new `tests/boot-status.test.mjs` cases for non-repeating start-up variations, action/context selection, bounded text-only search detail, overlay return and actual media play/pause/end events.
- Archive/reference run **46780904503**: JavaScript syntax, Cabinet Forecourt game-state checks and **JIHANKI interface validation all passed**. The final archive-integrity stage reports the already-known `media/video/README.txt` size and checksum mismatch; media-manifest validation is skipped after that error. No media files were changed by this task.
- The implementation retains the one-time Quiet Signal priority and Personality fallback, uses only the local event journal plus real media events, and does not overwrite explicit credit/transaction screens. The latest contextual phrase is preserved while the machine window covers the CRT and is restored when it closes or HOME is rendered.
- Automated evidence is not visual browser acceptance. JH-UI-001 remains **IN_PROGRESS**; C5 remains **BLOCKED** pending the required browser/device and owner acceptance.
