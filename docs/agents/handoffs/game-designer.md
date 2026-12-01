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

- The authoritative combined content file remains data/game/world.json. It contains two scenes (cabinet-forecourt and machine-interior), thirteen hotspots, two fictional game objects and one optional fictional quest (quest-three-marks). Do not create separate game-world, game-objects or game-quests duplicates.
- Scene exits point to existing scenes in both directions. The Forecourt service-seam enters machine-interior; Return Channel channel-return returns to cabinet-forecourt. The canonical photo-two hotspot references photo-02, which remains present in data/archive.js as “A single machine under shelter”.
- The quest has exactly three deterministic completion conditions: collect obj-carbon-slip, inspect relay-plate, and select Listen at return-pipe. The corresponding collect, inspect and listen spots exist in the authored scenes. Engine source records those actions in inventoryObjectIds, inspectedSpotIds and heardSpotIds respectively; compare checks all required conditions before granting obj-return-rubbing and the fictional discovery note.
- The engine source makes repeated collection repeat-safe and prevents a completed comparison from granting the reward again. Seating slip-slot and operating cooling-switch are optional, not quest requirements. The sound-heard condition records selection of the written Listen interaction; it does not claim audible playback and does not make sound essential to progress.
- Both authored scene orientation strings now distinguish physical HOME (exit game mode to ordinary JIHANKI home while preserving save) from BACK TO TRACE (restore the in-mode game view after archive browsing). Return Channel’s channel-return hotspot remains the distinct in-world route back to Forecourt.
- Truth boundaries remain explicit: photo-02 is Documentary/canonical; authored scenes, objects and reward are Fictional; visitor Field Impression is Interpretive and game-save-only. No game content changes canonical Notes, archive records, collection, credits, purchase receipts or stock.
- The single-application requirement remains binding: ordinary JIHANKI home → PHOTO → photo-02 → FOLLOW RETURN TRACE enters the Forecourt inside the original cabinet CRT. No separate game shell or page is approved.

These checks were performed by remote source inspection and cross-reference, not by executing scripts/validate-game.mjs or the engine tests locally. The latest documented QA baseline remains run #154 / 46732669654: 89 passed, 0 failed, 0 skipped, 0 TODO on source SHA 95876aceb51e0f154372ef2df24359e9cd61a94d. It is GitHub Actions regression evidence, not browser/device acceptance and it predates the documentation corrections and later test-description-only change.

### Owner corrections and unresolved blockers

The mandatory index and the full relevant brief JH-UI-001 — Machine Mode, HOME Lifecycle and CRT Integration were reviewed again. The per-item ledger in the original brief remains authoritative:

| Item | Current status | Designer interpretation |
| --- | --- | --- |
| C1 — HOME lifecycle | IN_PROGRESS | Authored HOME wording is aligned; machine-host/browser re-entry acceptance remains outstanding. |
| C2 — Round-control pictograms | IN_PROGRESS | The design mapping remains the existing eight-control bank and its scene-specific actions; Web source and QA source assertions exist, but browser visual/focus/keyboard/touch acceptance remains outstanding. |
| C3 — CRT visual parity | IN_PROGRESS | Source uses existing monochrome tokens; contrast and side-by-side browser evidence remain outstanding. |
| C4 — Compact CRT and module reuse | IN_PROGRESS | Compact in-CRT disclosures exist. The machine-owned public dialog adapter, including close/return/focus contract, is still not exposed; no second modal or direct private #artifact manipulation is approved. |
| C5 — Integrated acceptance | BLOCKED | Depends on C1–C4 and exact-head browser/device evidence. |

No correction item is marked SOLVED by this role. In particular, corrected authored wording does not by itself solve the HOME lifecycle correction.

JH-OWN-001 remains BLOCKED: the project owner has not decided whether the already-present Field Impression composer belongs in this frozen slice or is deferred. If approved, the design recommendation remains optional and non-blocking; it must not become a Three Marks condition, progression gate or canonical archive fact. JH-DES-002 remains blocked pending that owner decision.

### Cross-role reconciliation required (not edited here)

- The shared Work Board and Feature Registry contain older statements that contradict the current source: JH-DES-001 still says the designer handoff is a placeholder; JH-QA-001 still cites an older 82/82 baseline; JH-QA-002 still says the workflow watches obsolete flat documentation paths; Feature Registry rows JH-FTR-004 and JH-FTR-006 describe superseded CRT palette/text-label defects; JH-FTR-010 describes the old HOME return; JH-FTR-018 says no Field Impression route exists although the current host and engine expose one. The Integration Coordinator owns reconciliation of these files and the owner-correction index summary. Game Design did not edit them.
- The QA report/playtest guide and QA handoff are QA-owned. QA should rerun the archive validator after the two design-link fixes, update its evidence, and retain the distinction between automation and browser/device acceptance.
- Web’s current handoff records C1–C4 as in progress and C5 blocked. C4 remains dependent on the machine-owned public dialog adapter; Game Design does not own js/machine.js or the Web host/CSS.
- Systems’ current source has recordImpression() and the game-local save contract, but JH-OWN-001 remains a product-scope decision. Systems owns its engine and handoff; Game Design has not requested a duplicate API.
- Sound’s handoff is READY WITH KNOWN LIMITATIONS and records cue mapping against the shared JIHANKI audio owner. Audible playback, shared mute and device verification remain outside this role’s evidence.

### Owner playtest entry and safe reset

Use the QA-owned docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md. Its current quick-start instructions are:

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

**Recommendation:** Game Design contribution is READY WITH KNOWN LIMITATIONS for the owner’s independent manual playtest. The game design slice is source-consistent and the two known design-document path defects are fixed. The overall Cabinet Forecourt application remains unverified for browser/device acceptance; do not call the entire project complete, fully verified or release-ready.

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
