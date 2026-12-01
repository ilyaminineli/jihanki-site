# Game Designer — Persistent Role Handoff

## 0.2 Continuation update — compact CRT, shared QA and current branch state (1 December 2026)

**Latest shared branch HEAD inspected before this handoff update:** `f4df04a0cb84f0d21264531835a75be416b62f02`. This HEAD includes the Game Designer correction/design updates, Web compact-panel host/CSS source, owner-ledger C4 status update, QA icon/accessible-name fixes, QA workflow trigger update, and Systems/Sound handoff updates. No other role's files were changed by Game Design.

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
- Latest completed QA baseline inspected before this handoff update: GitHub Actions run `46731862060`, head `df5c6a35b26f0e47ac06ff33168a68c5785ab9cc`: **89 tests, 89 passed, 0 failed, 0 skipped, 0 TODO**. A newer QA run on the current branch tip `f4df04a0cb84f0d21264531835a75be416b62f02` was in progress at the time of this handoff refresh.
- Archive/reference integrity runs on recent heads repeatedly fail on two relative links outside the files changed in this Game Designer continuation:
  - `docs/design/research/LIMINAL_ART_GAME_REFERENCE_STUDY.md:279` → `../implementation/owner-correction-briefs/README.md` (target does not exist);
  - `docs/design/templates/ART_GAME_MECHANIC_DESIGN_TEMPLATE.md:71` → the same unresolved relative target.
  Report these to the relevant document owner / Integration Coordinator rather than editing unrelated files here. The latest archive-integrity run on the current branch tip was still in progress when this handoff was prepared.
- This role did not execute a local test or validator command and did not perform real-browser/device/screen-reader/unfamiliar-player acceptance. The CI result is external repository evidence, not a claim of manual testing.

**Tracking boundary:** the owner-correction ledger remains C1 **IN_PROGRESS**, C2 **IN_PROGRESS**, C3 **IN_PROGRESS**, C4 **IN_PROGRESS**, C5 **BLOCKED**. JH-DES-002 remains **BLOCKED** on JH-OWN-001 (owner implement/defer decision for Field Impression). Work Board and Feature Registry remain Integration Coordinator-owned and were not edited.

## 0. Continuation update — authored world correction (1 December 2026)

**Starting branch HEAD for this continuation:** `5488d869dfc4f49c1e05788f5860d957f2ebd55d`.  
**Authored-data commit:** `8c3dabad01f7f0fad075491866eb590fe3d9054f` — changed only `data/game/world.json`.  
**Design-document status commit:** `0a32f4a5d6da600dbaa3dd64c880f062dd45811d` — refreshed the source-status paragraph in `docs/design/CABINET_FORECOURT_GAME_DESIGN.md`.  
**Current branch HEAD before this handoff update:** `0a32f4a5d6da600dbaa3dd64c880f062dd45811d`.

JH-UI-001 C1 requires physical HOME to exit game mode to ordinary JIHANKI home; BACK TO TRACE remains an in-mode archive return and `channel-return` remains the scene exit from Return Channel to Forecourt. Both scene `orientation` strings had still contradicted that decision. This role corrected those authored descriptions in the Game Designer-owned combined world file.

The edit preserved the scene IDs (`cabinet-forecourt`, `machine-interior`), all 13 hotspot IDs, both object IDs, `quest-three-marks` and its three deterministic completion conditions. No runtime, schema, engine or QA file was changed. The JSON was parsed and structural invariants were checked from the remote content; the repository validator and test suite were not executed because no local checkout is available.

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
**Allowed paths for this assignment:** `data/game/world.json` (actual repository path for the combined scene/object/quest definition); `docs/design/CABINET_FORECOURT_GAME_DESIGN.md`; `docs/agents/handoffs/game-designer.md`.

**Data-layout note:** older task wording names separate `data/game-world.json`, `data/game-objects.json` and `data/game-quests.json`. Those separate paths are not present in the current repository. The active content is consolidated in `data/game/world.json`, which contains scenes, objects and quests. Preserve this existing arrangement; do not create duplicate data files.

- **JH-DES-001:** Game Designer design/handoff refresh is present; the authored scene orientation correction is committed in `data/game/world.json`. Work Board state still reads `handoff-refresh-needed`; the Integration Coordinator owns Board/Registry reconciliation.
- **JH-DES-002:** Field Impression implement/defer recommendation is documented, but task remains **BLOCKED** on explicit owner decision JH-OWN-001.
- Do not edit the shared Work Board, Feature Registry, owner-correction ledger, QA-owned test/report/guide, Systems engine/save/runtime code or Web runtime. The authored content file `data/game/world.json` is within this Game Designer scope.

Reviewed `docs/README.md`, owner-correction index and its full relevant brief, Work Board, Feature Registry, Agent Delegation Guide, own handoff, current design/QA/Systems/Sound handoffs, required project specifications, machine integration contract, design template, relevant scene/engine/host/CSS/HTML/tests and recent shared-branch contributions. The indexed applicable brief is **JH-UI-001 — Machine Mode, HOME Lifecycle and CRT Integration**. Its current per-item ledger is the authority: C1 **IN_PROGRESS**, C2 **IN_PROGRESS**, C3 **IN_PROGRESS**, C4 **OPEN**, C5 **BLOCKED**. Do not mark any item solved from design documentation or source presence alone.

## 2. Binding project identity and access path

**The vending machine is the world itself.** The original `index.html` JIHANKI cabinet is the only player-facing application. Every room/scene is content inside the original CRT `#screen-content`; do not create a playable `game.html`, second shell, iframe, global game launcher or full-page navigation destination.

Canonical entry is:

**Original JIHANKI home → original PHOTO selector → canonical archive record `photo-02` (“A single machine under shelter”) → `FOLLOW RETURN TRACE` → Cabinet Forecourt inside the same CRT.**

The eight original tall `.product` selectors remain VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERFORMANCE in both modes. They remain machine-owned archive navigation, not game actions. COIN remains archive credit. MEMORY / PICK UP remains the original machine transfer control, with archive transaction and maintenance arbitration preserved.

## 3. Authored world, quest and truth layers

**Scenes**
- `cabinet-forecourt` — stable cabinet/forecourt CRT state. The Carbon Slip waits behind the physical pickup shutter. The visitor can inspect the cabinet face, open the canonical documentary photograph, Listen to the Forecourt signal, wait, or enter the Return Channel through the seam.
- `machine-interior` (Return Channel) — fictional internal machine space, not a separate app/page. The visitor can inspect the relay plate, Listen at the return pipe, optionally use the slip slot or cooling switch, compare three marks, wait, or return to Forecourt through the `channel-return` scene hotspot.

**Optional quest:** `quest-three-marks`. Its three deterministic conditions are: collect `obj-carbon-slip` via the machine pickup action; inspect `relay-plate`; select Listen at `return-pipe`. The engine's `sound-heard` flag means the visitor selected the authored Listen action; it is not proof that audio was audible. The fictional reward is `obj-return-rubbing` plus a game-local discovery note. `slip-slot` and `cooling-switch` are optional interactions, not mandatory quest conditions.

**Truth layers and storage**
- `photo-02` is Documentary and must remain the canonical archive record/source.
- Forecourt, Return Channel, Carbon Slip, Three Marks and Return-Channel Rubbing are Fictional game content.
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

| Button | Forecourt | Return Channel |
| --- | --- | --- |
| 1 | FACE → `cabinet-face` | RELAY → `relay-plate` |
| 2 | PHOTO → `photo-two` | PIPE → `return-pipe` |
| 3 | LISTEN → `forecourt-hum` | USE SLIP → `slip-slot` |
| 4 | SEAM → `service-seam` | COOLING → `cooling-switch` |
| 5 | WAIT → `forecourt-wait` | COMPARE → `three-cut-marks` |
| 6 | STATUS panel | WAIT → `channel-wait` |
| 7 | POCKET panel | POCKET panel |
| 8 | FIELD NOTEBOOK panel | FIELD NOTEBOOK panel |

The host shows/enables the bank only when the engine exists, game mode is active, a supported game CRT view is displayed, the scene mapping exists, maintenance is inactive and the canonical artifact dialog is closed. Outside those conditions the bank is hidden, `aria-hidden`, and its buttons disabled.

**Latest source status:** Web has implemented 13 inline SVG glyph templates covering the 16 Forecourt/Return Channel action names. The eight current buttons receive a per-scene glyph plus complete native `aria-label` and `title`; the SVG is decorative (`aria-hidden="true"`, `focusable="false"`). CSS suppresses microtext and leaves transparent measured hit areas over the original artwork. C2 is **IN_PROGRESS**, not SOLVED: the owner brief still requires QA icon assertions and real-browser visual, focus, keyboard/touch verification.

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

| JH-UI-001 item | Current status | Evidence / remaining acceptance |
| --- | --- | --- |
| C1 HOME lifecycle | **IN_PROGRESS** | Machine-owned exit/save-preservation source and assertions exist; real browser/device verification pending. |
| C2 round-control pictograms | **IN_PROGRESS** | 13 SVG glyph templates, 16 scene action names and eight transparent icon slots in source; QA icon assertions and browser/device checks pending. |
| C3 CRT visual parity | **IN_PROGRESS** | Web commit `40d7bf5ec605da61ba87a2446ea39075ca697893` replaced 68 literal colours with existing JIHANKI monochrome tokens; contrast review and screenshots pending. |
| C4 compact CRT/module reuse | **IN_PROGRESS** | Web host/CSS now provide compact CRT and disclosure-based content; existing `#artifact` / `openSystemPanel()` reuse is blocked on a machine-owned public dialog adapter and browser/device acceptance. |
| C5 integrated acceptance | **BLOCKED** | Depends on C1–C4 and exact-head desktop/mobile regression evidence. |

**Required handoffs**
- **Web Developer / machine owner:** compact CRT source is present, but the public dialog adapter is not. Coordinate a machine-owned API for any long-form `#artifact` content with close/return/focus context; do not toggle `#artifact` directly or create a second modal.
- **Systems Engineer:** the stale Forecourt/Return Channel HOME descriptions in `data/game/world.json` were corrected by Game Design commit `8c3dabad01f7f0fad075491866eb590fe3d9054f`; no Systems runtime edit is requested for those authored strings. The Systems handoff should still record the `recordImpression()` API, save/read-only/session-only behaviour and the unresolved JH-OWN-001 decision.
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
