# JIHANKI — Cross-Agent Integration Audit

**Date:** 1 December 2026  
**Repository:** https://github.com/ilyaminineli/jihanki-site  
**Branch:** `docs/art-game-direction-and-milestones`  
**Audited HEAD:** `6351ac3b698881cdab27f07db47f70256946dbc2`  
**Canonical application:** [index.html](../../index.html)  
**PR #18:** open / draft / unmerged  
**Audit status:** Source reconciliation complete; specialist refreshes and owner verification remain.

## 1. Executive finding

The current branch contains a source-level in-cabinet integration. The old PR description and several agent/design documents still describe an earlier state and must not be used as the current implementation summary.

The actual runtime matches the owner-approved architecture:

- `index.html` remains the canonical player-facing application and retains the original cabinet, CRT, selectors, COIN, HOME and MEMORY / PICK UP.
- `js/game/cabinet-host.mjs` renders the Cabinet Forecourt and Return Channel inside `#screen-content`.
- Entry is contextual: PHOTO → canonical archive record `photo-02` → **FOLLOW RETURN TRACE**.
- The eight original archive selectors remain separate from the additional eight-button game-action bank.
- `game.html` is a redirect-only compatibility page to `index.html`, not a playable game destination.
- Game state, inventory, notebook and save keys are separate from machine credits, archive receipts, stock and archive collections.
- `js/audio.js` / `window.JIHANKI_AUDIO` remains the shared audio owner.

This is not release sign-off. Real browser/device/playtest evidence remains outstanding. The visitor-authored Field Impression is specified in the design but explicitly unavailable in the active Field Notebook. The owner must decide whether it belongs in this slice or should be deferred. Sound documentation also remains inconsistent with current host code.

**Recommendation: Ready for review after identified fixes.** Do not merge or deploy until the Field Impression decision, specialist documentation refreshes and independent browser/device test are complete.

## 2. Repository state and method

| Item | Value |
| --- | --- |
| Audited branch | `docs/art-game-direction-and-milestones` |
| Audited HEAD | `6351ac3b698881cdab27f07db47f70256946dbc2` |
| Base branch | `main` |
| `main` HEAD at comparison | `f6240a8671d7686c748a72ff97f07adca118bcf1` |
| Merge base | `8ed738815a41ba95844981a0278a16f7e27a49b2` |
| Ahead / behind `main` | 176 ahead / 2 behind |
| Comparison | Diverged |
| PR #18 | Open, draft, not merged |

The branch selection is supported by the current Work Board and live handoffs, not only its historical name. The latest branch commit adds `docs/agents/prompts/single_agent/lead_implementation_agent_prompt.md`; its one-machine architecture and role-ownership rules agree with the binding contract. It is a prompt/document change, not a runtime change.

The remote tree, recent commits, PR #18, Work Board, Feature Registry, role handoffs, project/design documents, QA and sound reports, playtest guide, canonical HTML/CSS/JavaScript, game-world JSON, save code, schemas, automated tests and CI workflow definitions were inspected.

Key documents:
- [Machine Integration Contract](../project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md)
- [Art Game Direction](../project/ART_GAME_DIRECTION.md)
- [Art Game Design Bible](../project/JIHANKI_ART_GAME_DESIGN_BIBLE.md)
- [Cabinet Forecourt Game Design](../design/CABINET_FORECOURT_GAME_DESIGN.md)
- [Development Milestones](../project/DEVELOPMENT_MILESTONES.md)
- [Agent Delegation Guide](../agents/AGENT_DELEGATION_GUIDE.md)
- [Lead Implementation Agent Prompt](../agents/prompts/single_agent/lead_implementation_agent_prompt.md)
- [Engine / Machine Integration](JIHANKI_GAME_ENGINE_INTEGRATION.md)
- [QA Report](../qa/CABINET_FORECOURT_QA_REPORT.md)
- [Sound Design Handoff](../sound/CABINET_FORECOURT_SOUND_DESIGN.md)

**Verification boundary:** this was a remote GitHub audit. No local checkout was available, so no local `git status` is claimed. The coordinator did not run a live browser, touch device, screen reader, audible playback session or unfamiliar-player playtest.

The QA handoff/report records a prior GitHub Actions baseline run #93 (ID `46687387310`) at `af3b46a614ac9ac678dbfa15b7cc59f897268c35`: 82 passed, 0 failed, 0 TODO, 0 skipped on Node.js 22. It also records later successful archive validation through run #1316. These are historical QA-reported results, not a new run by this audit. The repository integration returned no current-head workflow/status records for `6351ac3b698881cdab27f07db47f70256946dbc2`; current-head CI is therefore not claimed as freshly green.

## 3. Binding architecture

The owner-approved [Machine Integration Contract](../project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md) is binding: **JIHANKI itself is the game. The existing Japanese vending machine is its world, interface and persistent player-facing application.**

The original cabinet remains the persistent frame; gameplay scenes are CRT/content states inside the same application. Separate engine modules, data, schemas, saves and tests are allowed as internal implementation boundaries. They do not create a second player-facing application.

Authority order used:
1. Owner-approved architectural decisions.
2. Machine Integration Contract.
3. Current runtime and accepted integration contracts.
4. Approved design documents and milestones.
5. Specialist handoffs and QA evidence.
6. Historical prompts, superseded prototypes and old PR descriptions.

A historical standalone proposal does not authorize a separate game page.

## 4. Feature inventory

Stable Feature IDs and the full access/status fields are in [FEATURE_REGISTRY.md](../agents/FEATURE_REGISTRY.md).

| ID | Feature | Visitor access path | Runtime evidence | Current verdict |
| --- | --- | --- | --- | --- |
| JH-FTR-001 | Persistent cabinet / CRT host | Open the original site; game remains inside the cabinet | `index.html`, `#screen-content`, `js/game/cabinet-host.mjs` | Implemented, browser verification pending |
| JH-FTR-002 | Eight original archive selectors | Physical VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES, PERFORMANCE controls | `#products .product`, `js/machine.js` | Implemented, browser verification pending |
| JH-FTR-003 | Contextual game entry | PHOTO → `photo-02` → FOLLOW RETURN TRACE | Host `memory-opened` listener and artifact action | Implemented, browser verification pending |
| JH-FTR-004 | Cabinet Forecourt scene | Follow trace; inspect CRT hotspots/action bank | `data/game/world.json` scene `cabinet-forecourt`; host renderer | Implemented, browser verification pending |
| JH-FTR-005 | Return Channel scene | Forecourt SEAM / `service-seam`; return within CRT | `data/game/world.json` scene `machine-interior` | Implemented, browser verification pending |
| JH-FTR-006 | Additional eight-button bank | Eight smaller physical controls, only in active game CRT scenes | `index.html`, `css/game-action-buttons.css`, `GAME_ACTIONS_BY_SCENE` | Implemented, browser verification pending |
| JH-FTR-007 | CRT hotspots | Labelled buttons inside active scene | `renderHotspots()`, `performHotspot()`, world spot IDs | Implemented, browser verification pending |
| JH-FTR-008 | Contextual return controls | BACK TO TRACE after archive view; FOLLOW RETURN TRACE on `photo-02` | Host `addScreenReturnControl()`, `ensureArtifactTraceAction()` | Implemented, browser verification pending |
| JH-FTR-009 | COIN archive-credit path | Physical COIN button | `#coin-button`, `acceptCoin("physical")`, interaction model | Implemented and source/automated-verified |
| JH-FTR-010 | HOME / Escape return | Physical HOME; Escape in active game CRT | Host HOME capture; `engine.returnToStart()` | Implemented, browser verification pending |
| JH-FTR-011 | MEMORY / PICK UP arbitration | Physical pickup in Forecourt; Pocket in Return Channel | Host capture; `pickup-tray`; original machine dispense/service handlers | Implemented and source/automated-verified |
| JH-FTR-012 | Pocket, Field Notebook, Save/Status | CRT nav and physical game buttons | Host `renderPocket()`, `renderNotebook()`, `renderStatus()` | Partially implemented: authored entries work; visitor-written impressions do not |
| JH-FTR-013 | Optional Three Marks discovery | Collect slip, inspect relay, Listen at pipe, COMPARE | `quest-three-marks`, engine conditions and `obj-return-rubbing` | Implemented and source/automated-verified |
| JH-FTR-014 | Game-local persistence | SAVE / STATUS → export, import, reset | `js/game-engine.js`, `js/game-save.js`, isolated game keys | Implemented and source/automated-verified |
| JH-FTR-015 | Archive purchase/receipt/collection | Existing archive item and purchase flow | `js/machine.js`, `js/interaction-model.js` | Implemented and source/automated-verified |
| JH-FTR-016 | Shared machine audio | Original audio and mute system; game cues use same API | `js/audio.js`, `window.JIHANKI_AUDIO`, host cue calls | Contradictory documentation: accepted operation cue exists in source, but Sound handoff/config still say it does not |
| JH-FTR-017 | Maintenance/service priority | Existing service-arm sequence and physical pickup long-hold | `js/machine.js`, maintenance state, host guards | Implemented, browser/accessibility verification pending |
| JH-FTR-018 | Visitor-authored Field Impression | No visitor route in current canonical app | Host explicitly says unavailable; active engine has no host-visible free-text API | Designed only in active application; owner decision required |
| JH-FTR-019 | Standalone game page/shell | No approved route; `game.html` redirects to index | Redirect stub; legacy module path not loaded by index | Rejected as player-facing architecture; legacy files remain unreferenced |

### Important distinctions

- Three Marks is real game-world/engine data, not a design-only feature. It has three deterministic conditions. The `sound-heard` state records the accepted Listen interaction, not proof that the visitor physically heard audio. The clue is also written; audio cannot gate progression.
- The current Field Notebook displays authored scene/discovery entries. It is not a visitor free-text diary.
- The eight small controls are actual HTML buttons; they are not only the anonymous geometry labels in the layout export.
- Game inventory, archive collection, purchase receipts and credits remain distinct state domains.
- `game.html` is not the playable destination.

## 5. Physical interface audit

All coordinates use the original 904 × 1656 `#viewport` machine coordinate system. The raw measurement reference is [`css/layout/jihanki_layout.css`](../../css/layout/jihanki_layout.css).

### Original eight archive selectors

These are the original tall archive controls. They remain separate from the new action bank and retain their category semantics in game mode. Visible span text supplies each native button's accessible name; native buttons provide Enter/Space activation. No game-only replacement handler was added.

| Position | DOM identity | Visible / accessible name | Geometry x, y, w × h | Visibility / action | Ownership / test |
| --- | --- | --- | --- | --- | --- |
| Row 1, col 1 | `#video.product` | VIDEO | 80.44, 630.5, 143.13 × 246.5 | Original selector; opens VIDEO archive category inside CRT | Machine handler; host regression |
| Row 1, col 2 | `#photo.product` | PHOTO | 239.44, 630.5, 143.13 × 246.5 | Opens PHOTO; `photo-02` exposes trace entry | Machine + Web host; host regression |
| Row 1, col 3 | `#note.product` | UTAU | 398.44, 630.5, 143.13 × 246.5 | Opens UTAU archive category | Machine handler; host regression |
| Row 1, col 4 | `#yokai.product` | DOCS | 557.44, 630.5, 143.13 × 246.5 | Opens documents/text archive | Machine handler; host regression |
| Row 2, col 1 | `#music.product` | MUSIC | 81.44, 951.5, 143.13 × 246.5 | Opens MUSIC category | Machine handler; host regression |
| Row 2, col 2 | `#sound.product` | SOUND | 240.44, 951.5, 143.13 × 246.5 | Opens SOUND category | Machine handler; host regression |
| Row 2, col 3 | `#text.product` | NOTES | 399.44, 951.5, 143.13 × 246.5 | Opens canonical Notes; game notebook remains separate | Machine handler; host regression |
| Row 2, col 4 | `#other.product` | PERFORMANCE | 558.44, 951.5, 143.13 × 246.5 | Opens PERFORMANCE category | Machine handler; host regression |

The original machine handler starts shared audio and opens the selected archive category. The host adds a return control; it does not replace `.product` clicks.

### Additional physical game-action bank

The smaller bank is a separate set of eight native buttons within the same viewport. Each is 62.76 × 60.24 px. `css/game-action-buttons.css` positions the real HTML controls.

| DOM identity / layout ID | Geometry x, y, w × h | Forecourt mapping | Return Channel mapping |
| --- | --- | --- | --- |
| `#game-action-1` / `button_1` | 126, 883, 62.76 × 60.24 | FACE → `cabinet-face` | RELAY → `relay-plate` |
| `#game-action-2` / `button_2` | 282, 883, 62.76 × 60.24 | PHOTO → `photo-two` / `photo-02` | PIPE → `return-pipe` |
| `#game-action-3` / `button_3` | 437, 883, 62.76 × 60.24 | LISTEN → `forecourt-hum` | USE SLIP → `slip-slot` (optional) |
| `#game-action-4` / `button_4` | 593, 883, 62.76 × 60.24 | SEAM → `service-seam` | COOLING → `cooling-switch` (optional) |
| `#game-action-5` / `button_5` | 126, 1213, 62.76 × 60.24 | WAIT → `forecourt-wait` | COMPARE → `three-cut-marks` |
| `#game-action-6` / `button_6` | 282, 1213, 62.76 × 60.24 | STATUS panel | WAIT → `channel-wait` |
| `#game-action-7` / `button_7` | 437, 1213, 62.76 × 60.24 | POCKET panel | POCKET panel |
| `#game-action-8` / `button_8` | 593, 1213, 62.76 × 60.24 | NOTEBOOK panel | NOTEBOOK panel |

**Visibility and disabled rules:** the host requires an engine, active game mode, a currently displayed game CRT scene and a scene action map; it also hides/disables the bank during maintenance or while the artifact dialog is open. It toggles the parent `hidden` and `aria-hidden`, disables unavailable child buttons and updates each visible label, title and `aria-label`. Native button semantics provide keyboard Enter/Space activation; this is source-inspected, not a browser or screen-reader result.

**Action ownership:** panel buttons call the existing CRT panel renderer. Hotspot buttons call the same `performHotspot()` function as in-CRT hotspots. The bank does not create independent quest conditions or reward state.

### CRT, machine controls and conditional controls

| Surface | DOM / accessible label | Geometry | Visibility / disabled condition | Actual action / owner | Test and limitation |
| --- | --- | --- | --- | --- | --- |
| CRT | `#screen` / `#screen-content` | x=176.91, y=134.87; 549.18 × 431.25 | Persistent original CRT; only its content changes | Host renders game state inside `#screen-content` | Architecture tests; no browser visual pass |
| COIN | `#coin-button`, aria-label “Insert coin” | x=776.12, y=774.88; 62.76 × 60.24 | Original control; credit transition can reject at limit (9) | `acceptCoin("physical")`; archive credit only | Source/automated test; browser feedback pending |
| HOME | `#home-button`, aria-label “Home” | x=750.1, y=1234.22; 114.8 × 73.57 | Host capture owns active game mode; machine owns ordinary and maintenance states | Game: `engine.returnToStart()`, return Forecourt and preserve progress. Ordinary: `showHome()` | Source/automated tests; browser focus and return pending |
| MEMORY / PICK UP | `#memory-button`, visible text | x=174.92, y=1354.35; 553.15 × 172.3 | Host capture only in active game CRT and outside maintenance; pending archive purchase yields to machine | Forecourt collects pending Carbon Slip once; Return Channel opens Pocket; ordinary mode archive dispense; maintenance stays machine-owned | Source/automated tests; physical/touch arbitration pending |
| CRT hotspots | Dynamic `.crt-game-hotspot[data-game-hotspot]` buttons | Percentages relative to current CRT scene | Scene-specific; unmet prerequisites return a message | Engine action; pickup hotspot directs visitor to physical pickup button | Native button + `aria-label`; browser keyboard/touch pending |
| BACK TO TRACE | Dynamic `[data-back-to-trace]` button | Within CRT | Added when an archive category occupies the CRT in game mode | Restore previous game CRT scene | Host/architecture source tests; focus restoration pending |
| FOLLOW RETURN TRACE | Dynamic `[data-game-trace-action]` button | Existing archive record dialog | Canonical `photo-02` outside game mode | Enter machine-hosted game mode | Host source; discoverability pending |
| Pocket / Notebook / Status | CRT navigation buttons and physical action buttons | Within CRT / action bank | Rendered in active game view | Game inventory, authored notebook entries and save status/export/import/reset | Source inspected; Field Impression unavailable |
| Maintenance | Existing hidden service surface | Existing cabinet controls and CRT | Requires existing service-arm condition, then MEMORY / PICK UP pointer hold for 2600 ms; action bank hidden in service | Existing machine-owned maintenance path | Source guard exists; manual pointer/touch/keyboard accessibility not tested |

The raw `css/layout/jihanki_layout.css` is a measurement export, not a functioning stylesheet: its button labels are anonymous geometry declarations without semantic DOM identity or handlers, and it is not linked by `index.html`. Actual controls are in HTML and active CSS. The new bank shares the original 904 × 1656 viewport and `--scale`; do not add a second coordinate system.

## 6. State, persistence and archive separation

### Active engine and legacy module distinction

Canonical `index.html` loads the active classic-script engine before the host:
- `js/game-conditions.js`
- `js/game-state.js`
- `js/game-save.js`
- `js/game-engine.js`
- `js/game/cabinet-host.mjs`

The public API is exposed as `root.JIHANKI_GAME_ENGINE`. The host calls `create()`, `getSnapshot()`, `subscribe()`, `performAction()`, `returnToStart()`, `exportSave()`, `importSave()` and `reset()`. The engine is DOM/audio-agnostic; the host owns rendering and calls the shared machine audio API.

`js/game/app.mjs`, `js/game/core.mjs`, `js/game/save.mjs` and `js/game/entry.mjs` are a legacy module-oriented implementation path. They are not imported by canonical `index.html`; `app.mjs` targets a different start/game-interface DOM. Do not treat them as the active visitor route or load them as a second shell.

### Save domains

The active game save uses distinct keys:
- `jihanki.game-engine.save.v1`
- `jihanki.game-engine.backup.v1`
- `jihanki.game-engine.recovery.v1`

The CRT Save / Status panel exposes game-only export, import and reset. The save module validates and recovers local data; UI reports unavailable storage or a future-version read-only save. Game saves do not contain archive credits, purchase receipts, source records or archive collection state.

The original machine continues to own credits and purchases. The interaction model caps credits at 9. COIN is not a quest action. Carbon Slip pickup is a game inventory event, not archive stock; it does not issue an archive receipt or mutate the canonical collection.

### Machine-control arbitration

The host checks maintenance and pending archive transaction state before intercepting MEMORY / PICK UP. A pending archive purchase stays on the original machine transaction path. Maintenance retains its original hold/service path. In game mode HOME returns to Forecourt without resetting game progression; outside game mode the original HOME handler remains.

## 7. Contradictions and reconciliation matrix

| Topic | Conflicting source | Current source of truth | Verdict / required correction |
| --- | --- | --- | --- |
| Separate game app | PR #18 body still says standalone migration is unfinished / playable page remains | Current `index.html`, host adapter, redirect-only `game.html`, architecture tests and owner contract | PR description stale. Update before owner review; do not revert the integrated architecture. |
| Additional buttons | Game Designer canonical handoff is a refresh placeholder; old design checklist leaves implementation unchecked | Actual HTML/CSS bank, host mapping, QA tests and Web handoff | Controls are implemented and source/automated checked. Game Designer refreshes own checklist; browser/device tests remain. |
| Geometry export | Raw layout file may be misread as active UI | `index.html` + `css/game-action-buttons.css` contain controls; layout CSS is reference only | Keep raw file as measurement reference; do not link/import as production CSS. |
| Field Impression | Design calls for visitor-authored interpretive notes in browser-local Field Notebook | Active host explicitly says unavailable; no active host-visible free-text engine API | P1 design/runtime gap. Owner and Game Designer decide implement or defer. |
| Cooling-switch sound | Sound Design doc, sound JSON limitation and Sound Designer handoff say accepted operation cue is missing | Current host calls `JIHANKI_AUDIO.sfx("button")` only after accepted flagged `operate`; Web handoff confirms wiring | Runtime source wins; Sound Designer refreshes own handoff, doc and cue map. |
| Shared audio | Sound JSON contains event cue mapping and stale limitation text | `js/audio.js` sole owner; machine/host call it directly | Preserve one owner and mute setting; reconcile declarative docs, no second audio player. |
| Browser verification | “Ready” wording can be read as full release approval | QA/Web/Sound evidence leaves real browser/device/audio/playtest outstanding | Automated checks are not full usability proof. Keep owner testing open. |
| Agent handoffs | Work Board initially described missing handoffs | Systems and Game Designer files now exist but are placeholders; Web, QA and Sound files exist with varying freshness | Record `handoff-refresh-needed`, not “file missing”; each role updates its own file. |
| QA workflow paths | QA baseline path filters still list old flat `docs/...` locations | Canonical docs now sit under `docs/design/`, `docs/implementation/`, `docs/qa/`, `docs/sound/` | QA Engineer should update relocated doc paths. Broader archive validator watches Markdown paths. |

## 8. Open decisions and prioritised follow-up

### P1 — Field Impression decision

The design assigns visitor-authored Field Impression to the interpretive layer and browser-local game notebook. The active build supports authored scene/discovery entries but no visitor input.

**Option A — implement in this slice:** Systems defines a bounded, validated game-save-only mutation API; Web adds an accessible in-CRT input/feedback path; QA tests input validation, length limits, storage, reload, import/export, reset and isolation from canonical Notes/archive records.

**Option B — defer from this slice:** Game Designer records the owner-approved deferral in the design and acceptance checklist; Feature Registry and visitor wording keep it explicitly unavailable; the read-only authored Field Notebook remains.

Do not silently mark this implemented or change its scope.

### P2 — specialist-owned corrections

- **Systems Engineer:** replace the placeholder handoff with active engine API, state transitions, persistence/recovery, Feature IDs, tests and commit evidence.
- **Game Designer:** refresh canonical handoff; correct action-bank checklist; resolve Field Impression acceptance after owner decision.
- **Sound Designer:** reconcile own handoff, `docs/sound/CABINET_FORECOURT_SOUND_DESIGN.md` and `data/game-soundscape.json` with the current accepted-operation cue. Preserve shared audio ownership; mark audible playback unverified.
- **QA Engineer:** run complete tests at latest shared HEAD; record actual run IDs; update workflow path filters for relocated docs.
- **Web Developer:** complete browser/device verification of physical controls, CRT navigation, return/focus behaviour, touch/keyboard, responsive layout, maintenance, HOME/COIN/pickup arbitration.
- **Project owner:** perform independent browser/device/playtest using `docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md`.

### P2 — legacy standalone-code hygiene

Old module files remain unreferenced by canonical `index.html`. Keep them non-player-facing. Before deleting/archiving anything, confirm no test or historical reference depends on them and obtain owner approval. Do not restore a `game.html` launcher or load `app.mjs` as another shell.

### Owner browser test minimum

1. PHOTO → `photo-02` → FOLLOW RETURN TRACE; cabinet remains visible.
2. All eight archive selectors retain their categories; BACK TO TRACE restores the same game scene.
3. All eight game-action controls in both scenes, including labels, pointer/touch, keyboard, focus and hidden/disabled states.
4. COIN is archive credit only; HOME returns to Forecourt without clearing progress.
5. MEMORY / PICK UP collects Carbon Slip once, opens Pocket in Return Channel, yields to pending archive purchase and does not bypass maintenance.
6. Three Marks completion and repeat-safe reward.
7. Save/reload/recovery/export/import/game-only reset without archive credit, receipt or collection mutation.
8. Shared mute, written Listen fallback, cooling-switch one-cue behaviour and one-shot mute tail.
9. Portrait/landscape mobile, desktop, keyboard-only and screen-reader behaviour.
10. Unfamiliar visitor discoverability and pacing; 5–10 minute target remains unmeasured.

## 9. Release boundary

- No runtime source or archive data was modified by this coordinator audit.
- No specialist handoff was overwritten.
- No reset, force-push, history rewrite, merge or deployment was performed.
- PR #18 remains open/draft.
- Branch divergence is 176 ahead / 2 behind `main`; review before any merge.

**Final recommendation: READY FOR REVIEW AFTER IDENTIFIED FIXES.** Source integration is present, but the owner decision, specialist refreshes, current-head QA evidence and actual browser/device verification remain release gates.


## Owner-correction briefs — current owner decisions and verification

Before using this document as the basis for a new task, implementation, design revision or QA pass, read the [Owner-Correction Briefs index](../implementation/owner-correction-briefs/README.md) and inspect every relevant brief. These briefs collect explicit owner findings from review of the integrated application, including bugs, incorrect UI/design, confusing interactions and implementation suggestions. A relevant brief supersedes conflicting older instructions or assumptions in this document. Record related brief/item IDs in the task and handoff. Track resolution in the original brief; mark an item SOLVED only after the requested change is actually implemented and verified at an exact commit SHA. For UI/interaction changes, include representative real-browser/device evidence. Do not mark a defect solved from documentation edits or automated tests alone.
