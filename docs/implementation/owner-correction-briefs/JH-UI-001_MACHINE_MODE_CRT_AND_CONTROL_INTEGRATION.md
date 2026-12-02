# JH-UI-001 — Machine Mode, HOME Lifecycle and CRT Integration

**Type:** Owner-approved corrective implementation brief  
**Status:** IN PROGRESS — C1 host correction committed; acceptance verification remains open  
**Priority:** P0 — navigation/lifecycle; P1 — visual integration and responsive refinement  
**Accountable lead:** Web Developer  
**Supporting roles:** Game Designer, Systems Engineer, QA Engineer; Integration Coordinator owns reconciliation  
**Canonical application:** index.html and the existing JIHANKI cabinet  
**Locked working branch:** game-design only  
**Source baseline inspected:** b6a36c97503d2cc38176356fd8b7635543f7ef87  
**Automated baseline at that SHA:** QA 87/87; archive/integrity 14/14  
**Date:** 1 December 2026

---

**Resolution state:** OPEN — C1–C3 have committed source corrections but browser/device acceptance remains open; C4 is IN_PROGRESS with the Systems machine-owned dialog adapter and Web host adoption now committed, while QA test reconciliation and browser/device acceptance remain open; C5 remains BLOCKED.

## 0. Correction resolution ledger

Keep this ledger current as implementation proceeds. Do not mark an item SOLVED because its design was clarified or documentation changed; use the evidence requirements below.

| Correction item                                                    | Required result                                                                                                                                                                                                                                  | Status      | Required evidence before SOLVED                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| JH-UI-001-C1 — HOME lifecycle                                      | Physical HOME exits game mode to normal JIHANKI home; BACK TO TRACE remains distinct; saved game state survives exit/re-entry.                                                                                                                   | IN_PROGRESS | Host correction `1bcb2883d379c47645654a1a378e323ce30c474b`; interaction assertions `a16c40d77d9a5bd3a430b1be40f3c30af8094675`; architecture assertions `17d68c26de2f6939cee038913d96bfb8a6d4dc58`. Latest verified QA baseline: run `46735463025` on source commit `d9d6b142dd07ae7e5867fac4ebdde93a390e462f`, **89 passed, 0 failed, 0 skipped, 0 TODO** (Node.js 22; `node --test tests/*.test.mjs`). Physical-browser HOME, Escape, transaction/maintenance guard and re-entry checks remain pending.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| JH-UI-001-C2 — Round-control pictograms                            | Eight small round game controls use restrained inline SVG pictograms over transparent hit areas; accessible names, keyboard/touch operation and scene action mappings remain intact.                                                             | IN_PROGRESS | Host commit `e8f3f130d899ae7f7f3190bdeb46cd1211d01968`; HTML slots `c7e33629aeca7d91988238a9ef5d82236a18128d`; CSS commit `a3edfe6a306382b5ac39a13a0956ee9ac3c43e87`. QA commit `2629337cb5c84a4b538cda6481c485f699158a37` adds scene-specific accessible-name, decorative/focusable SVG and no-microtext assertions. Web refinement: `#game-action-buttons` is now a named `role="group"` (HTML commit `d975bc3fc380b4b82fc9f4dcada56f97421f8a4b`); its existing hidden/`aria-hidden`/disabled synchronization and all eight button mappings remain unchanged. `sw.js` cache namespaces were bumped to v66 for the shell markup update (commit `0db9b4afa8a6e4e819e66bb6a4cfa93eed14e97f`). Exact-HEAD QA run `46748537151` reports 90/90; archive validation `46748537450` passed all stages. These automated/source checks do not prove pictogram clarity, keyboard traversal, touch-target response or screen-reader announcements; real-browser/device verification remains pending.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| JH-UI-001-C3 — CRT visual parity                                   | Game CRT reuses existing JIHANKI colour, type and surface tokens; no competing green theme.                                                                                                                                                      | IN_PROGRESS | Styling commit `40d7bf5ec605da61ba87a2446ea39075ca697893`; 68 literal colour values replaced with existing monochrome tokens; source check found zero remaining hex/RGB colour literals. QA baseline `46735463025` on source commit `d9d6b142dd07ae7e5867fac4ebdde93a390e462f` passes the automated suite; it is not a contrast or screenshot review. Representative native-CRT and desktop/mobile contrast/readability checks remain pending.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| JH-UI-001-C4 — Compact CRT, expanded game surface and module reuse | Scene/panels fit the real CRT; the existing #artifact machine window is an approved second gameplay surface for long-form reading/inspection, with optional desktop-wide mode, while archive/system functions are reused rather than duplicated. | IN_PROGRESS | Systems adapter: `ba867b7e29d0150f94b6ea2fe85b43fab90e2e02` adds public `JIHANKI_MACHINE.openGameDialog/closeGameDialog` using existing `#artifact`; exact-commit run `46750425546` QA 90/90 and archive run `46750425484` passed. Web host adoption `ce79ea64c7bf3221dd53443066f29e49030ab224`; focus preservation `7a89c8f0d9391cd9ea740138ed485cea7bb856a2`; shared mute/one-shot hardening `c5ba123e303e34cf3d50a13355cbf0786800de46`; dialog styling in existing artifact window `2b35576e30b0dd8c1020ae01d038376b7321ec16`; save-panel refresh and focus transfer after import/reset `ae9e173a74fcf4d7e302299ba32a8877ee850b63`; cache namespaces updated through v72 in `53f2b6d89d93d29c4cb33c2ff1b2df4ac89d6349`. CRT retains Pocket short preview, two recent Notebook entries, optional collapsed Field Impression, and compact Save / Status; full Pocket details, Notebook history and save tools use the existing machine-owned dialog. Dynamic game content is escaped; close/Tab/Escape/focus/audio remain Systems-owned; no private API or second modal. QA exact run #227 / `46753827524` passed **94/94** on the latest shared HEAD `417d829a298fdd4d821a8ad62602d1487a751fba`, including compact panel placement, accepted/rejected dialog adapter, close/focus harness, shared mute stopping/rewinding active one-shots, cancelled pickup sequence and explicit save-panel re-render/refocus assertion (QA commit `56344baffd03cc5f384cb2173b6a83eaaa8c2ccd`). Archive/reference validation #1470 / `46753827529` passed all stages on that same exact HEAD. Automated harness and archive checks are not browser/device proof. Desktop/mobile visual fit, touch, live keyboard focus, screen-reader behavior and audible playback/scene-transition audition remain required before SOLVED. The expanded reading requirement also needs desktop verification of the standard/wide artifact-window toggle, long-form/list text size, comfortable reading measure, scroll/close behaviour and restoration of the initiating game control; narrow screens must retain the standard window without horizontal overflow. |
| JH-UI-001-C5 — Integrated acceptance                               | All four corrections coexist without regressions to archive selectors, COIN, MEMORY / PICK UP, maintenance, archive records, audio, persistence and responsive behaviour.                                                                        | BLOCKED     | Final tested HEAD SHA; automated regression results; recorded real-browser/device test matrix and screenshots. Depends on C1–C4.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

**Status update rule:** the accountable owner updates the relevant item status and evidence after implementation/verification. The Integration Coordinator reconciles the folder index and Work Board. The overall brief status changes to SOLVED only when C1–C5 are all SOLVED. Deferred work remains not solved unless the project owner formally changes the brief's scope.

---

## Current implementation update — 2 December 2026 (machine-owned dialog adoption)

- **C4 remains IN_PROGRESS.** Systems added and published the machine-owned game-dialog adapter in `js/machine.js` (commit `ba867b7e29d0150f94b6ea2fe85b43fab90e2e02`). The public contract is `JIHANKI_MACHINE.openGameDialog({ id, title, content, returnFocus })`, `closeGameDialog(id)`, and `getState().activeGameDialogId`. It reuses the existing artifact window, preserves the current game view and CRT content, and leaves close/backdrop/Escape/Tab/focus restoration/audio suppression with the machine owner. The host must pass locally-authored content with all dynamic values escaped.
- Web now consumes that API through `openMachineGameDialog()` in `js/game/cabinet-host.mjs` (commit `ce79ea64c7bf3221dd53443066f29e49030ab224`). Pocket keeps the object name, truth-layer and short description preview in the CRT; full descriptions open in the existing machine window. The CRT Notebook retains two recent previews and the optional, collapsed Field Impression composer; full entry history opens in the machine window. Save / Status retains the compact save-state summary in the CRT; save-scope details and export/import/reset actions open in the machine window. Field Impression remains game-save-only and is not moved into the dialog pending JH-OWN-001.
- The exact game panel remains behind the existing artifact window. A follow-up host change (commit `7a89c8f0d9391cd9ea740138ed485cea7bb856a2`) prevents engine subscription updates from replacing CRT DOM while a game dialog is open; successful reset/import closes via `closeGameDialog()`, preserving the connected opener for machine-owned focus return. Rejection reasons are announced; the original engine save API is used and no canonical collection, receipt, note or archive record is mutated.
- **Shared mute stabilization:** Web addressed the Sound handoff's source-confirmed limitation in `js/audio.js` (commit `c5ba123e303e34cf3d50a13355cbf0786800de46`): active one-shot instances are tracked and paused/rewound when mute is enabled, and the event-sequence generation is invalidated so unmuting cannot resume a sequence interrupted by the visitor. This retains the single existing `JIHANKI_AUDIO` owner and preference. Audible browser/device acceptance remains separate.
- Service-worker cache namespaces were advanced to v67, v68 and v69 by commits `c0aa6ef8bc02834b80b69a8662d69a5814d4f3c7`, `f96aaa1633691e18e0b4974d84233d1b099072a0` and `ff133a80f985eedf3ee3f2c55476d753d2dbf4cd` as the precached host/audio sources changed.
- **Automated evidence at exact source HEAD `ff133a80f985eedf3ee3f2c55476d753d2dbf4cd`:** archive/reference workflow #1450 / run `46751346593` passed. QA baseline #208 / run `46751346764` reported **89 passed, 1 failed**. The failure is the QA-owned test `tests/game-action-bank-handoff.test.mjs` expecting the old `<details class="crt-game-item-detail"><summary>INSPECT OBJECT</summary>` disclosure in the CRT. This is stale relative to the now-approved C4 placement rule: the CRT provides a short preview; full details are intentionally in `#artifact`. Further expectations in that same test for the old Notebook-history and Save-Tools CRT disclosures should also be reconciled. Do not reintroduce those full disclosures in the CRT just to satisfy the obsolete assertion. QA owns this test and should assert the compact-preview plus `data-game-dialog` contract, together with adapter availability, accepted/rejected opening, and close/focus-return integration.
- **Not yet verified:** no local checkout, local Node execution, real browser, mobile viewport, screenshots, keyboard/touch session, screen-reader run or audible playback was available in this Web pass. Exact-HEAD automated evidence is not C4 browser acceptance. C1–C4 remain IN_PROGRESS and C5 remains BLOCKED. No owner-correction item is SOLVED or DEFERRED.

## Current implementation update — 1 December 2026

- **C1 is IN_PROGRESS, not SOLVED.** Physical HOME and Escape from an active game scene now delegate to the existing machine-owned `JIHANKI_MACHINE.exitGameMode()` path. The original machine renders normal JIHANKI home; BACK TO TRACE is unchanged.
- Pending archive transactions can reject the exit. In that case the host announces that the pending transaction must finish or be cancelled, without clearing the game view or playing the HOME cue. Maintenance remains the machine's owner.
- On accepted exit, only transient host presentation state is cleared. The game engine/save is not reset.
- Runtime commit: `1bcb2883d379c47645654a1a378e323ce30c474b`.
- Regression assertion commits: `a16c40d77d9a5bd3a430b1be40f3c30af8094675`, `17d68c26de2f6939cee038913d96bfb8a6d4dc58`.
- The Sound Designer's later commit `0eda845286b255b5f7c38c7bdc7cc29168cf9f28` reconciles the shared cue map to the machine-owned HOME exit and accepted operation cue.
- **Not yet verified:** the test suite was not executed in this environment; no browser/device screenshots, desktop/mobile interaction checks, or save/re-entry manual test were performed. No CI status was returned for the current head.

## Current implementation update — 1 December 2026 (continued)

- **C1 — IN_PROGRESS:** physical HOME and Escape use `JIHANKI_MACHINE.exitGameMode()`; pending transaction rejection preserves the current game view, maintenance retains machine ownership, accepted exit returns to original JIHANKI home without resetting the engine save. Runtime commit `1bcb2883d379c47645654a1a378e323ce30c474b`; regression assertion commits `a16c40d77d9a5bd3a430b1be40f3c30af8094675` and `17d68c26de2f6939cee038913d96bfb8a6d4dc58`.
- **C3 — IN_PROGRESS:** `css/crt-game.css` now uses existing JIHANKI monochrome tokens in place of its green-tinted literal palette. Commit `40d7bf5ec605da61ba87a2446ea39075ca697893`. Source-level replacement covered 68 colour literals; no raw hex/RGB colours remain in this stylesheet. Visual contrast and native-CRT browser screenshots remain unverified.
- QA's baseline run `46724567855` at commit `9a44601dbe87ef79fdb131be41d7e90dd236ff04` reported 87 passed, 0 failed, 0 skipped, 0 TODO. This is historical to that tested SHA, not a fresh run after C3.
- C2 remains IN_PROGRESS: the approved Game Designer pictograms are implemented, while independent QA assertions and browser/device verification remain. C4 is IN_PROGRESS: compact scene/panel presentation is implemented in the CRT; long-form `#artifact` reuse remains blocked on a public machine-owned dialog API rather than direct DOM/modal manipulation. C5 remains BLOCKED until C1–C4 and integrated acceptance are verified.

## Current implementation update — 1 December 2026 (C2 added)

- **C2 — IN_PROGRESS:** the Web host now renders Game Designer-approved inline SVG pictograms for the existing round action bank. The 13 abstract glyphs cover all 16 Forecourt/Return Channel actions. Each button's native accessible name and `title` use the full scene-specific wording from the design contract. The original eight buttons, transparent hit areas, coordinates, action dispatch and inactive/maintenance/record-open guards are preserved.
- C2 commits: host `e8f3f130d899ae7f7f3190bdeb46cd1211d01968`; markup `c7e33629aeca7d91988238a9ef5d82236a18128d`; styling `a3edfe6a306382b5ac39a13a0956ee9ac3c43e87`.
- C2 source check: 8 SVG slots in `index.html`, 13 SVG definitions and 16 full names in `cabinet-host.mjs`; all eight measured left/top positions remain at the design coordinates; the action stylesheet retains transparent hit areas and visible keyboard focus.
- **QA evidence:** QA added per-scene accessible-name and SVG assertions in `tests/cabinet-host-interaction.test.mjs` at commit `2629337cb5c84a4b538cda6481c485f699158a37`; baseline run `46731377174` at commit `38698bc1e78be6f02122eb7f72fb795c706145aa` reports 89 passed, 0 failed, 0 skipped, 0 TODO. This run includes the C4 compact CRT CSS because QA added `css/crt-game.css` to both workflow path-filter groups in commit `38698bc1e78be6f02122eb7f72fb795c706145aa`. Browser/device keyboard, touch and visual checks remain outstanding. The broader `tests/game-action-bank-handoff.test.mjs` remains QA-owned and was not edited by Web.
- C1–C3 remain IN_PROGRESS pending their respective browser/visual evidence; C4 is IN_PROGRESS pending the public dialog adapter and CRT desktop/mobile checks; C5 remains BLOCKED pending C1–C4 and integrated acceptance.

## Current implementation update — 1 December 2026 (C4 compact CRT pass)

- **C4 — IN_PROGRESS:** `js/game/cabinet-host.mjs` keeps scene orientation in a collapsed disclosure and removes the duplicated textual panel-action row because the eight physical round controls already own those actions. Pocket shows a compact object list with expandable descriptions; Notebook shows the two latest entries and keeps earlier entries plus the existing Field Impression form in disclosures; Save / Status shows storage state first and keeps save-scope explanation and export/import/reset tools in disclosures. The full text/history and existing actions remain available; canonical archive content and game-save isolation are unchanged.
- Host implementation: `e1c622a3d6c5d1bfeb7c7a1332b13ccd083ad291`.
- CRT presentation: `80ea6391e1edec150fb6e8aa514395c7de10f6b9` — stage reduced from 170px to 78px, including the mobile rule; disclosure summaries have focus styling; the main CRT remains the single scroll container and the panel return control remains sticky at the bottom.
- **Machine-window integration boundary:** `openSystemPanel()` exists only as a private function inside `js/machine.js`; it is not exported from `window.JIHANKI_MACHINE`. That private function owns the existing artifact focus restoration, Tab trap, Escape close and shared audio suppression. The Web host must not toggle `#artifact` directly or build another modal. The canonical `photo-02` record still uses the existing public `openItem()` route. Long-form game panels therefore remain in compact/disclosure form until the machine exposes an approved public dialog adapter and its owner/close/return contract is agreed.
- **Automated evidence:** GitHub Actions QA baseline run `46731377174` at commit `38698bc1e78be6f02122eb7f72fb795c706145aa` reports 89 passed, 0 failed, 0 skipped, 0 TODO. The workflow path filters now include `css/crt-game.css`; this run includes the C4 compact CRT CSS commit `80ea6391...`. It does not provide browser/device or visual acceptance. Archive validation run `46731351125` failed on two existing Design-document relative links; those files are outside Web ownership.
- No QA-owned tests/reports, Systems/Design/Sound runtime files, `js/machine.js`, shared Work Board or Feature Registry were edited by this C4 pass. No browser/device verification was performed; C4 remains IN_PROGRESS.

## 1. Why this task exists

The owner has reviewed the integrated game inside the local working branch and identified four connected issues:

1. The game is entered contextually from archive records, but once inside, physical HOME does not return to the normal JIHANKI home screen. It returns to the game world's starting scene instead.
2. The eight small round game controls have functions, but text labels on the small physical circles are too small to read. They need transparent hit areas with restrained abstract SVG pictograms, while their full names remain accessible through native button semantics.
3. The game CRT uses a separate green visual treatment and content layout that does not fit the actual small display comfortably. It must share the original JIHANKI design tokens and layout conventions.
4. Too many functions are being forced into the small CRT. The existing application already has a large record/system window and established modules. The next implementation must reuse them instead of compressing everything into the CRT or inventing duplicate windows.

The intent is not to redesign JIHANKI. The intent is to make Cabinet Forecourt a coherent optional mode of the existing machine, with the existing application remaining the normal home and all established systems retaining their owners.

**This brief records the latest explicit owner correction. Where an older contract, design paragraph, handoff or test expectation says physical HOME returns to the game's Forecourt/start scene, this brief supersedes it. Update conflicting documentation as part of the task.**

## 2. Binding owner decisions

### 2.1 JIHANKI home and game mode are different machine states

- **Normal JIHANKI home** is the current machine.js showHome() CRT: JIHANKI wordmark, MEMORY MAP, COLLECTION, SOUND LAB, SEARCH, SOUND / ON-OFF and CHRONOLOGY.
- **Cabinet Forecourt** is an optional game/machine mode entered through an existing contextual archive path. It is not the site's main home, not a default boot screen and not a replacement title screen.
- First load must continue to show the ordinary JIHANKI home.
- Entering the game changes CRT content only. The original cabinet remains the physical frame.
- Physical **HOME exits game mode to normal JIHANKI home**. It must not return to Forecourt and leave the visitor trapped inside game mode.
- Leaving game mode preserves the game save. It must not reset scene progress, inventory, quest flags, Field Notebook entries or visited history.
- Re-entering through the contextual trace action resumes the saved game state where the engine supports it.
- **BACK TO TRACE** is different from HOME: it restores the saved game scene after temporarily opening an archive category/record while game mode is active. It does not exit the game mode.

### 2.2 Keep the existing contextual entry route

The current supported route is:

**PHOTO → canonical record photo-02 (“A single machine under shelter”) → FOLLOW RETURN TRACE.**

Keep that route. Do not add a generic PLAY GAME button to the normal home and do not turn the home screen into a game launcher.

The Game Designer must also audit whether other existing archive records or map relationships have source-backed reasons to expose the same contextual trace. Add entry points only where the relationship is real and explainable. Do not create arbitrary links just to make the game more visible.

### 2.3 Keep the cabinet and its two button banks distinct

- The eight tall physical selectors remain VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERF. They remain archive navigation in every mode.
- The additional eight small round controls are game actions. Their geometry is defined by css/layout/jihanki_layout.css.
- COIN remains the machine's archive-credit input.
- HOME is the machine-level exit from game mode to normal JIHANKI home.
- MEMORY / PICK UP remains the machine's physical transfer control and keeps its existing archive/service/game arbitration.
- Do not create replacement controls or restyle the original artwork.

## 3. Source-confirmed findings and implementation targets

| Area                   | Current implementation                                                                                                                               | Required result                                                                                                                                                                             |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Normal home            | js/machine.js showHome() renders the existing JIHANKI home.                                                                                          | Preserve the current composition and actions. No added game card or start page.                                                                                                             |
| Game entry             | js/game/cabinet-host.mjs attaches FOLLOW RETURN TRACE to canonical photo-02.                                                                         | Preserve contextual entry; do not add a separate URL, shell or global launcher.                                                                                                             |
| HOME lifecycle         | Host currently captures #home-button and calls engine.returnToStart().                                                                               | Call the existing machine-owned JIHANKI_MACHINE.exitGameMode(); on success synchronise host flags, hide/disable the game action bank and allow the machine's original showHome() to render. |
| Existing machine API   | js/machine.js exposes enterGameMode() and exitGameMode(); js/interaction-model.js defines ENTER_GAME_MODE and EXIT_GAME_MODE.                        | Reuse this API/transition table. Do not add a second state machine.                                                                                                                         |
| Game action controls   | Eight buttons exist in index.html; GAME_ACTIONS_BY_SCENE maps them to authored hotspots/panels; CSS positions them over the small circles.           | Remove visible microtext from circular surfaces. Add compact inline SVG pictograms. Preserve accessible names and action mapping.                                                           |
| CRT surface            | #screen is 549.18 × 431.25 logical machine pixels; #screen-content is scaled by the existing CRT scale variables and clipped by the physical screen. | Design against this real content rectangle, not a desktop browser viewport or a fictional larger monitor.                                                                                   |
| Game scene             | renderScene() puts title, long description, 170px stage, status, panel buttons and feedback into a scrollable CRT.                                   | Make the scene itself the focus. Keep orientation concise and put extended explanation in an inspection/detail view or established machine window.                                          |
| Game panels            | Pocket, Field Notebook and Save / Status currently render as full CRT panels.                                                                        | Compact them. Decide which short interactions stay in CRT and which long-form content belongs in the existing larger machine dialog. Preserve a reliable return-to-scene action.            |
| Game palette           | css/crt-game.css contains independent hard-coded green gradients and green-tinted text/borders.                                                      | Remove the competing theme. Use palette, typography and border tokens already defined by modular-style.css, machine-screen.css, jihanki-analog.css and related existing styles.             |
| Archive/system modules | The machine already exposes Map, Collection/Museum, Search, Sound Lab, Chronology, Archaeology, archive records/media and listening-room modules.    | Reuse existing module renderers, actions, state and modal/window owner. Do not duplicate them inside game code.                                                                             |
| Offline behavior       | sw.js caches the application shell and static assets.                                                                                                | Cache any new local SVG assets if external files are used; inline SVG avoids extra files. Bump cache versions only for real asset changes.                                                  |

## 4. HOME must become a real mode exit

### Current bug

The active host captures physical HOME and calls engine.returnToStart(). That is a game-engine transition to the starting game scene, currently cabinet-forecourt. It is not a transition back to the JIHANKI application home. The owner therefore remains in game mode and sees the Forecourt again.

### Required behavior

Use the existing machine-owned method:

    window.JIHANKI_MACHINE.exitGameMode()

The machine method already applies EXIT_GAME_MODE, clears the active archive category, and invokes the original showHome(). The host must handle the result explicitly:

1. Capture the HOME event only when the game mode owns it.
2. Close any game-owned archive record/window in the established order, without discarding saved game state.
3. Call JIHANKI_MACHINE.exitGameMode().
4. If accepted, set host-local gameMode = false and gameViewDisplayed = false; clear only transient panel-return references.
5. Re-run action-bank visibility synchronisation so all eight game actions are hidden/inert.
6. Let the machine-owned normal home renderer take control. Do not separately write a second version of home markup from the game host.
7. Preserve engine save data. Do not call engine.reset(), engine.returnToStart() or browser navigation.
8. Re-entry through FOLLOW RETURN TRACE should rehydrate/resume the prior engine state.

### Transaction and service edge cases

The existing transition model can reject EXIT_GAME_MODE while a purchase transaction is pending, and maintenance has priority over the game host. Do not bypass those guards or silently clear credits/receipts. The Web and Systems roles must document and test what the visitor sees when HOME is requested during a pending archive transaction or active maintenance. The normal case must always exit cleanly; exceptional cases must give an understandable machine-owned message and a safe retry/recovery path.

### Keyboard and window close

- Escape while a game scene is active and no established dialog is open should follow the same safe exit-to-normal-home path as physical HOME.
- Escape while the existing #artifact dialog is open should continue to close that dialog first, using the current machine dialog behavior.
- Closing a record opened from the game should restore the proper previous game context. It must not accidentally call the full application HOME transition.
- A clear in-CRT/visible return affordance may exit game mode only if it uses the same machine-owned exit path. Do not introduce two different meanings for HOME.

## 5. Eight round controls: abstract pictograms, not unreadable text

### Geometry

Use the positions from css/layout/jihanki_layout.css; do not edit that reference file. The bank is an overlay on the existing 904 × 1656 cabinet canvas:

| Control  | Left |  Top | Width | Height |
| -------- | ---: | ---: | ----: | -----: |
| button_1 |  126 |  883 | 62.76 |  60.24 |
| button_2 |  282 |  883 | 62.76 |  60.24 |
| button_3 |  437 |  883 | 62.76 |  60.24 |
| button_4 |  593 |  883 | 62.76 |  60.24 |
| button_5 |  126 | 1213 | 62.76 |  60.24 |
| button_6 |  282 | 1213 | 62.76 |  60.24 |
| button_7 |  437 | 1213 | 62.76 |  60.24 |
| button_8 |  593 | 1213 | 62.76 |  60.24 |

### Visual treatment

- The physical circles in the cabinet artwork are already the button faces. Do not draw replacement circles, metallic rings, filled disks, labels, badges or large hit-area decorations on top of them.
- The overlay itself should be visually transparent at rest: no opaque background, no heavy border and no visible connector line.
- Add a small abstract inline SVG pictogram to each button. Keep one consistent stroke weight, silhouette language and scale. Avoid a literal text label inside the 62.76 × 60.24 area.
- Pictograms may change with the game scene when a button's action changes (for example, Forecourt PHOTO becomes Return Channel PIPE). Use distinctive, simple metaphors rather than tiny detailed illustrations.
- On hover/focus, a subtle focus outline or tiny tooltip is permitted. Do not make the artwork permanently brighter or cover its mechanical texture.
- Full action names remain in each native button's aria-label and title. SVGs must be aria-hidden="true" and focusable="false"; the button remains keyboard-operable.
- Use the existing GAME_ACTIONS_BY_SCENE mapping and dispatch paths. Icons are a visual representation only; they do not introduce a second action map or new game mechanics.
- Make the hit area usable with touch without changing visual geometry. If a larger invisible hit target is required, prove that it does not overlap neighboring archive selector controls or other machine controls.

### Existing mapping to preserve

| Button | Cabinet Forecourt               | Return Channel                    |
| ------ | ------------------------------- | --------------------------------- |
| 1      | FACE — inspect cabinet face     | RELAY — inspect relay plate       |
| 2      | PHOTO — open canonical photo-02 | PIPE — listen at return pipe      |
| 3      | LISTEN — select Forecourt hum   | USE SLIP — optional slip slot     |
| 4      | SEAM — enter Return Channel     | COOLING — optional cooling switch |
| 5      | WAIT — Forecourt wait           | COMPARE — Three Marks comparison  |
| 6      | STATUS panel                    | WAIT — Channel wait               |
| 7      | POCKET panel                    | POCKET panel                      |
| 8      | FIELD NOTEBOOK panel            | FIELD NOTEBOOK panel              |

The original tall VIDEO/PHOTO/UTAU/DOCS/MUSIC/SOUND/NOTES/PERF selectors remain archive navigation. Do not confuse the two banks.

## 6. Reuse the existing JIHANKI design system

### Explicitly prohibited in this task

- No invented green CRT palette, green radial gradients or unrelated green component theme.
- No hard-coded independent colour system in crt-game.css.
- No new global header/footer/navigation or second game UI shell.
- No changes to cabinet image, frame geometry, screen position, archive selector geometry or machine scale algorithm.
- No replacement of the main JIHANKI home.
- No loading css/layout/jihanki_layout.css as executable CSS; it is a measurement export.
- No copied implementation of Memory Map, Collection, Search, Sound Lab, Chronology, Archaeology, media players or receipt handling inside game modules.

### Required styling approach

- Use existing CSS tokens from modular-style.css: --jhk-color-_, --jhk-font-_, existing text/line/shadow tokens and established spacing conventions.
- Use the same font roles and hierarchy as regular home, archive and artifact views.
- Let the physical CRT's existing screen overlays, scan lines, reflections and shell effects continue to provide the CRT treatment. Do not paint a second screen effect inside the game scene.
- Audit every hard-coded colour in css/crt-game.css, including status, buttons, focus, panel borders, hotspot labels and impression form. Replace it with existing design tokens unless a token genuinely does not exist; any new token proposal must be documented and approved before being introduced.
- Keep the authored visual world distinct through scene content, not through an unrelated UI palette.

## 7. CRT layout: design for the actual small screen

The logical CRT surface is 549.18 × 431.25 machine pixels. The existing machine scaling then scales the whole cabinet; mobile devices may use vertical cabinet scrolling. Do not solve small-screen overflow by changing global cabinet scale or resizing the CRT.

### Scene view hierarchy

The game scene should have, in order of importance:

1. A compact machine/scene identifier and concise title.
2. A very short orientation line (one or two lines maximum by default).
3. The interactive scene stage with visible hotspot/pictogram affordances.
4. A compact state/quest feedback line.
5. No duplicated row of large textual action buttons if the round physical controls provide those actions.

Long description is still valid authored content, but it should not occupy the top half of the CRT by default. Reveal it through an inspect action, concise in-CRT detail panel, or an existing full machine window. Do not delete the text or weaken its fictional/documentary/interpretive truth labels.

### Panel and scrolling rules

- A user should not need to scroll past a large explanatory paragraph just to reach the scene.
- Avoid a fixed 170px stage if that creates a scroll trap at the real CRT scale. Choose dimensions after testing the actual content rectangle.
- Use one intentional scroll container per display state. Avoid nested scrollbars within the 549 × 431 surface.
- Keep essential return controls visible at a stable location.
- Pocket, Field Notebook and Save / Status must have a compact summary/view at the CRT size. Long data lists, extended explanatory notes, backup import/export and administrative actions may use the established larger machine dialog where that materially improves usability.
- Focus, scroll position and return context must survive opening and closing a panel where appropriate.
- Never clip a Save / Status control at the bottom edge or make the only way out dependent on scrolling to a hidden button.

## 8. Which existing JIHANKI mechanics belong where

The application already distinguishes between the small CRT, archive record content and the larger existing system window. Use these as the integration framework.

### 8.1 Existing interface and module inventory

| Existing mechanic                  | Existing owner / entry API                                            | Current presentation surface             | Integration rule for game mode                                                                                                                                   |
| ---------------------------------- | --------------------------------------------------------------------- | ---------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Main JIHANKI home                  | js/machine.js showHome()                                              | #screen-content                          | This remains the normal application home and the destination of physical HOME from game mode.                                                                    |
| Eight archive categories           | showCategory(category); js/categories.js                              | #screen-content                          | Preserve their selector semantics. In game mode add BACK TO TRACE rather than remapping selectors.                                                               |
| Archive records and media          | openItem(item); js/media-record.js, js/markdown.js, js/video.js       | Existing #artifact large dialog          | Reuse the record viewer for canonical PHOTO entry and all existing document/image/audio/video material. Never duplicate the archive renderer in the game.        |
| Memory Map                         | openMap(); js/map.js                                                  | Existing #artifact system dialog         | Reuse map renderer, bind, snapshot and restore APIs. Preserve map-return context.                                                                                |
| Collection / Museum                | openMuseum(), showCollection(); js/museum.js, js/collection.js        | Existing #artifact system dialog         | Reuse tabs, saved works, shelves, objects, trail and care/export/import behavior. Game Pocket remains a separate game inventory.                                 |
| Search                             | openSearch(); js/discovery.js                                         | Existing #artifact system dialog         | Reuse existing archive search. Do not make a duplicate game-specific archive search.                                                                             |
| Sound Lab / listening room         | openSoundscape(); js/soundscape.js, js/listening-room.js, js/audio.js | Existing #artifact system dialog         | Reuse shared audio state, mute preference, media binding and disposal. Game soundscape is a context/profile of the same audio owner, not a new audio player.     |
| Chronology                         | openTemporalArchive(); js/temporal.js                                 | Existing #artifact system dialog         | Reuse chronology interface; preserve return to the game context if opened while in game mode.                                                                    |
| Memory Archaeology / relationships | openArchaeology(item); js/discovery.js, js/relationships.js           | Existing #artifact system dialog         | Reuse relation graph and its RETURN TO RECORD path. Do not reproduce relationship logic in the game.                                                             |
| Location view                      | showLocation(place); js/geography.js                                  | #screen-content archive/location view    | Keep lightweight location list in the CRT; use existing map/record window for deeper detail. Preserve BACK TO MAP when launched from a map expedition.           |
| Service / maintenance              | js/maintenance.js and machine transaction/state guards                | Existing machine service/maintenance CRT | Maintenance always retains priority. The game must not intercept its controls or use its state as a quest gate.                                                  |
| Receipts and purchases             | js/receipts.js, js/inventory.js, machine transaction model            | Existing record/dialog/receipt surfaces  | Keep canonical archive credits, reservations, receipt print/download and recovery separate from game items and quest state.                                      |
| Game Pocket                        | js/game/cabinet-host.mjs and game engine                              | Currently full CRT panel                 | Keep it a game inventory, not Collection/Museum. Compact list in CRT; longer descriptions may open a machine-owned detail dialog if needed.                      |
| Game Field Notebook                | Game engine game-save namespace and host renderer                     | Currently full CRT panel                 | Keep it separate from canonical Notes and Museum. Compact recent entries in CRT; full note list/input can use existing larger dialog if approved.                |
| Game Save / Status                 | js/game/game-save.js, js/game/game-engine.js and host                 | Currently full CRT panel                 | Keep save isolated. Use compact status in CRT; backup/import/export/reset actions can be placed in existing larger dialog, with explicit confirmation for reset. |

### 8.2 Placement rule: CRT or existing window?

Use this decision:

**Keep in the CRT** when an interaction is short, spatial, contextual and tied to operating the machine: scene title, current scene, hotspots, concise feedback, current quest state, current inventory count, compact Pocket/Notebook/status summaries and immediate return actions.

**Use the existing #artifact system window** when content is long-form, dense, searchable, media-heavy or benefits from a larger accessible reading surface: archive records, Memory Map, Collection/Museum, Search, Sound Lab, Chronology, Archaeology, long documents, full notebook history and backup-management interfaces.

**Do not create a new window system.** openSystemPanel() is the current shared system-window path; openItem() is the existing archive record path. The game host must coordinate with those owners rather than implementing a parallel overlay/modal.

When a machine window is opened while game mode is active:

- preserve the current game scene and panel context;
- do not mutate the game save merely because an archive/system window opened;
- close the window through the established close/return behavior;
- return to the exact prior game scene/panel, not automatically to Forecourt;
- do not mistake this local window close for physical HOME / exit game mode;
- restore focus to the control that opened it, where possible.

Before moving any game panel to #artifact, make a small interaction design note describing its owner, entry method, close behavior and state context. Test that it does not break the existing archive modal's focus trap, Escape behavior, audio suppression/disposal or map snapshot/restore.

## 9. Proposed implementation milestones

These are the next corrective milestones. They are a finite integration pass, not an expansion of the game world or quest content.

### JH-UI-M0 — Source and visual contract freeze

**Owner:** Integration Coordinator + Web Developer  
**Purpose:** prevent accidental cabinet redesign and reconcile stale instructions.

Work:

- Record the current working-branch HEAD and exact source files being changed.
- Read this brief, the Machine Integration Contract, Cabinet Forecourt design and current Feature Registry before coding.
- Mark old HOME-to-Forecourt wording as superseded in contract, design, Systems integration handoff and relevant Web handoff.
- Confirm jihanki_layout.css remains an unmodified geometry guide.
- Capture current normal-home and game-mode baseline screenshots for comparison.
- No runtime source change in this milestone.

Acceptance:

- Normal-home screenshot is identified as the visual preservation baseline.
- The eight physical controls are distinguished from the eight archive selectors in all role handoffs.
- No agent plans to rewrite cabinet shell, CRT container, home screen or global scaling.

### JH-UI-M1 — Correct game-mode lifecycle and HOME navigation

**Owner:** Web Developer  
**Support:** Systems Engineer, QA Engineer  
**Feature IDs:** JH-FTR-001, 003, 008, 010, 014

Work:

- Change the host's physical HOME path to existing machine exitGameMode() API.
- Synchronise host-local flags and action-bank visibility after accepted exit.
- Preserve game save data and support re-entry/resume through FOLLOW RETURN TRACE.
- Distinguish physical HOME (exit to normal JIHANKI home) from BACK TO TRACE (return to saved scene after archive browsing) and in-CRT return actions.
- Align Escape and dialog-close ordering with existing machine behavior.
- Handle pending transaction and maintenance guards safely.

Acceptance:

- First load displays the original home.
- Entering game displays Forecourt in the original CRT.
- Physical HOME from Forecourt, Return Channel, Pocket, Notebook and Status exits to original home.
- The normal home controls are usable after exit.
- Re-entry restores prior game state.
- No URL change, reload, reset, lost inventory, lost quest flags or archive mutation occurs.
- BACK TO TRACE still returns to exact previous game context after archive navigation and does not exit game mode.

### JH-UI-M2 — Icon-only round-control affordance

**Owner:** Web Developer  
**Support:** Game Designer, QA Engineer  
**Feature ID:** JH-FTR-006

Work:

- Replace visible microtext inside the eight circles with inline SVG pictograms.
- Keep transparent overlay/background and measured positions.
- Keep scene-dependent icon/name/action mapping in one authoritative mapping, not parallel mappings.
- Preserve semantic button labels, tooltips/focus treatment, keyboard activation and touch targets.
- Check visual registration against actual cabinet screenshot at native cabinet scale.

Acceptance:

- No words are rendered inside small circular physical controls at rest.
- Eight distinct/recognisable abstract glyphs appear over existing button faces during valid game mode.
- Forecourt/Return Channel changes glyph and accessible name together.
- Controls are invisible/inert outside game mode and during maintenance or an open archive record.
- Original physical button artwork remains visible; overlay does not look like a newly drawn row of replacement buttons.
- All eight actions still dispatch to existing authored hotspot/panel.

### JH-UI-M3 — CRT visual-system parity and compact scene layout

**Owner:** Web Developer  
**Support:** Game Designer  
**Feature IDs:** JH-FTR-004, 005, 007, 012

Work:

- Audit and remove independent green palette and hard-coded green colors from css/crt-game.css.
- Reuse existing JIHANKI color/font tokens and CRT effects.
- Recompose the scene around the actual 549.18 × 431.25 CRT content surface.
- Reduce default orientation text to one or two lines; move extended explanation into existing inspect/detail affordances.
- Make interaction stage and essential return/status controls visible without current long scroll.
- Compact Pocket, Field Notebook and Save / Status panels.
- Prevent nested scroll traps and controls clipped at bottom edge.

Acceptance:

- Game CRT uses same palette, font roles, scan-line treatment and visual grammar as normal JIHANKI machine.
- No new green-only theme remains.
- Forecourt and Return Channel are usable at native CRT dimensions.
- Main hotspot/action area is visible without first scrolling through a long paragraph.
- Panels can be exited without hunting for a clipped button.
- Text and controls remain legible at mobile scale and with browser zoom/text scaling.

### JH-UI-M4 — Integrate long-form mechanics through existing machine windows

**Owner:** Web Developer  
**Support:** Game Designer, Systems Engineer  
**Feature IDs:** JH-FTR-008, 012, 014, 015, 016, 017

Work:

- Map every non-game JIHANKI mechanic to its existing owner and presentation surface using §8.
- Identify game features that genuinely need a larger display and reuse #artifact, openSystemPanel() or openItem() rather than creating another modal.
- Keep game Pocket separate from archive Collection/Museum.
- Keep game Field Notebook separate from canonical Notes.
- Keep game save isolated from archive receipts, credits and collections.
- Preserve game scene/panel return context and shared audio behavior around overlay open/close.
- Do not move an entire mechanic into the game host when the machine already exposes a public module API.

Acceptance:

- Every moved/borrowed mechanic has one existing source of truth and one UI owner.
- Existing Memory Map, Collection, Search, Sound Lab, Chronology, Archaeology, record/media, location, maintenance and receipt flows still work.
- A game-opened archive/system window closes back to exact game context.
- No duplicate search, map, collection, receipt, sound or maintenance systems are introduced.
- Existing dialog focus, Escape, scroll, audio suppression and dispose behavior remain intact.

### JH-UI-M5 — Responsive, accessible and integrated acceptance

**Owner:** QA Engineer  
**Support:** Web Developer; owner performs final review  
**Feature IDs:** JH-FTR-001–017

Work:

- Run automated tests on exact final branch HEAD.
- Test full cabinet and CRT at native logical size and actual browser viewport sizes.
- Test phone portrait, phone landscape, tablet and desktop, plus browser zoom/text scaling.
- Test pointer, touch, keyboard, focus restoration, screen-reader names, reduced motion and audio mute.
- Record actual screenshots for home, Forecourt, Return Channel, Pocket, Notebook, Status, archive overlay, map/system overlay and post-HOME return.

Acceptance:

- Final source SHA and CI workflow IDs are recorded.
- No control is clipped, obscured, too small to activate or mislabeled.
- Home/game transition can be repeated without state loss.
- Archive and maintenance behavior is unchanged.
- Manual browser/device findings are recorded separately from automated test results.
- The project owner can complete the playtest loop without an agent explaining hidden steps.

## 10. Required regression matrix

| Test                     | Steps                                                                                                                          | Expected result                                                                           |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| Normal boot              | Reload with an existing game save.                                                                                             | Original JIHANKI home appears, not Cabinet Forecourt.                                     |
| Contextual entry         | PHOTO → photo-02 → FOLLOW RETURN TRACE.                                                                                        | Forecourt appears inside the existing CRT, no navigation.                                 |
| HOME from Forecourt      | Press physical HOME.                                                                                                           | Normal JIHANKI main home appears; game save remains.                                      |
| HOME from Return Channel | Enter via SEAM, press HOME.                                                                                                    | Normal JIHANKI home appears; game save remains.                                           |
| Re-entry                 | From home re-open photo-02 and follow trace.                                                                                   | Prior game progress resumes.                                                              |
| BACK TO TRACE            | In game open an archive selector/record and use BACK TO TRACE.                                                                 | Prior scene/panel is restored; game mode remains active.                                  |
| Archive categories       | Test all eight tall selectors in ordinary and game mode.                                                                       | Original categories open correctly.                                                       |
| Round controls           | Activate all eight game controls in both scenes.                                                                               | Existing mapped actions run; SVG and accessible name match current scene action.          |
| Icon presentation        | Inspect at native cabinet scale and mobile scale.                                                                              | No tiny printed text, no opaque replacement circles, no visual obstruction.               |
| Pocket/Notebook/Status   | Open each from both scenes.                                                                                                    | Compact panel fits; clear return is always visible.                                       |
| Machine window           | Open Map, Collection, Search, Sound Lab or Chronology from normal home; test supported contextual overlay path from game mode. | Existing window works; close returns to exact previous context.                           |
| Media/record             | Open photo/audio/video/document from archive in normal mode and game mode.                                                     | Existing record/media viewer remains the owner; focus and audio clean up correctly.       |
| Transactions             | Attempt HOME while a purchase is pending.                                                                                      | Existing transaction guards and recovery remain safe; no silent credit/receipt loss.      |
| Maintenance              | Enter maintenance sequence; attempt game controls/HOME.                                                                        | Maintenance owns its flow; game controls do not intercept.                                |
| Keyboard                 | Navigate with Tab/Enter/Space/Escape.                                                                                          | Native controls work, modal Escape closes dialog first, HOME-equivalent exit is reliable. |
| Touch                    | Activate round icons, archive selectors, HOME, MEMORY / PICK UP.                                                               | No overlapping hit areas or accidental neighboring actions.                               |
| Responsive               | Test phone portrait/landscape, tablet, desktop, browser zoom and text scaling.                                                 | Cabinet scale contract is preserved; CRT content remains legible and navigable.           |
| Audio                    | Mute/unmute, open/close Sound Lab, enter/exit game, operate scene.                                                             | One shared audio owner, no duplicate playback and no stuck/suppressed audio.              |
| Persistence              | Save progress, HOME, reload, re-enter.                                                                                         | Game state persists; canonical archive state is unchanged.                                |

## 11. Files, ownership and change boundaries

### Expected primary runtime paths

- js/game/cabinet-host.mjs — host lifecycle, HOME exit, return-context coordination, game panel placement and icon markup.
- css/game-action-buttons.css — transparent SVG hit-area overlays using measured positions.
- css/crt-game.css — only the in-CRT game content, revised to existing design tokens and actual CRT dimensions.
- tests/cabinet-host-interaction.test.mjs — real host API integration behavior in the existing harness.
- tests/game-action-bank-handoff.test.mjs and/or tests/cabinet-layout-reference.test.mjs — mapping, SVG, geometry and token parity assertions.
- tests/machine-host-architecture.test.mjs — HOME lifecycle and preservation of machine-owned controls.
- sw.js — only if new external SVG/static files are added or asset changes require a shell cache bump.

### Existing paths that are references/owners, not redesign targets

- index.html — canonical existing host and DOM.
- js/machine.js — machine transitions and existing view/module APIs.
- js/interaction-model.js — existing machine transition table.
- css/modular-style.css, css/machine-shell.css, css/machine-screen.css, css/jihanki-analog.css, css/archive-system.css, css/artifact.css — existing design system and windows.
- css/layout/jihanki_layout.css — read-only measurement reference.
- js/map.js, js/museum.js, js/collection.js, js/discovery.js, js/soundscape.js, js/listening-room.js, js/temporal.js, js/geography.js, js/receipts.js, js/maintenance.js, js/audio.js — existing owners of non-game mechanics.

Do not edit all of these files merely because they are listed. Only change an owner module when the assigned integration task requires a public API correction and the owning role agrees.

### Documentation that must be reconciled

- docs/project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md
- docs/design/CABINET_FORECOURT_GAME_DESIGN.md
- docs/implementation/JIHANKI_GAME_ENGINE_INTEGRATION.md
- docs/agents/FEATURE_REGISTRY.md
- docs/agents/WORK_BOARD.md
- Web Developer, Systems Engineer, Game Designer and QA handoffs

Remove or amend old language that says physical HOME returns to cabinet-forecourt. It is not the latest owner decision.

## 12. Agent assignment and handoff protocol

The Integration Coordinator creates/updates task rows in docs/agents/WORK_BOARD.md and keeps the Feature Registry consistent. Specialists do not independently rewrite one another's handoffs or coordinator-owned files.

| Role                             | Owns                                                                                                                           | Must hand back                                                                                                             |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------------------------------------- |
| Web Developer (accountable lead) | Host lifecycle, transparent SVG controls, CRT layout, existing modal coordination, responsive implementation.                  | Changed paths; exact visitor path; HOME behavior; control map; browser screenshots; tests and blockers.                    |
| Game Designer                    | Icon metaphor mapping, priority/content hierarchy, which text remains in CRT vs detail/window, contextual entry relationships. | Approved icon/action table; screen hierarchy; content moves; no new game systems; design acceptance criteria.              |
| Systems Engineer                 | Engine save/resume semantics and transaction-safe exit/return contract; no unnecessary engine changes.                         | Confirmation that exit does not reset save; engine API assumptions; transition tests; import/export/recovery implications. |
| QA Engineer                      | Automation and real browser/device verification.                                                                               | Exact SHA, workflow IDs, viewport/device matrix, screenshot set, reproduced failures and manual test record.               |
| Integration Coordinator          | Reconcile source and docs, update Work Board/Feature Registry, ensure no contradictory home contract remains.                  | One integrated change record and unresolved owner decisions.                                                               |

All agents must work only on game-design. Fetch its latest HEAD before work and do not create individual branches. If the branch head changes during work, preserve other agents' commits and reconcile; never force-push, reset, merge or deploy without owner approval.

## 13. Definition of done

This task is complete only when:

- normal JIHANKI home remains the application home;
- game mode is entered contextually and visibly behaves like a mode;
- physical HOME exits to normal JIHANKI home, preserving game state;
- BACK TO TRACE restores the game without exiting the mode;
- eight round controls show abstract SVG icons over existing physical artwork, without readable microtext;
- game CRT uses the original JIHANKI palette and type system;
- scene and panels fit the actual small CRT;
- long-form mechanics reuse existing #artifact window and module owners where appropriate;
- all original archive and machine mechanics remain functional;
- automated tests pass at the final SHA;
- browser/device screenshots and manual verification are recorded;
- no second app, shell, global navigation or duplicate mechanics have been introduced.

**No merge or deployment is authorised by this brief.** The project owner makes that decision after reviewing the implementation and evidence.

## Final integration-round evidence update — 1 December 2026

**Latest branch inspected for this Web continuation:** `3ea1be7f948d7f9b95414210a971dc17761904a5` on locked branch `game-design`. The latest completed source/automated evidence below is at `d9d6b142dd07ae7e5867fac4ebdde93a390e462f`; the current branch tip subsequently added a Systems handoff-only commit. No Web-owned runtime, stylesheet, application-shell or service-worker path changed after the previously recorded Web implementation commits.

### Exact integrated CI evidence

- **QA baseline:** GitHub Actions run `46735463025`, commit `d9d6b142dd07ae7e5867fac4ebdde93a390e462f` — **89 passed, 0 failed, 0 skipped, 0 TODO**. The job and test step both completed successfully. Workflow command: `node --test tests/*.test.mjs`, Node.js 22.
- **Archive/reference validation:** GitHub Actions run `46735463064`, the same commit — **success**. JavaScript syntax, Cabinet Forecourt world/game-state tests, interface hierarchy/shell geometry, archive/relationship/local-asset integrity and media-manifest checks all completed successfully. This is the passing rerun after the two Design-owned relative links were corrected in commits `fb3501cb14d214773098e763d9d17eb9d3495e73` and `f7ef9ce3a97c2fed348abc281aa59f64fba26a54`.
- These are remote Actions results. Web did not run the commands locally. The current branch tip after the tested commit adds only the Systems role-handoff document; no test or Web runtime source changed after the tested commit. No browser/device evidence is implied by either workflow.
- The newer `tests/game-integration.test.mjs` / `tests/helpers/fake-game-browser.mjs` content is an isolated legacy `js/game/app.mjs` harness. Its own header explicitly says it is not cabinet-host acceptance. Passing it is not proof of the integrated `index.html`/CRT UI in a real browser.

### Web source and integration checkpoint

- **Canonical player-facing entry:** `index.html`; the original cabinet and CRT remain present. `game.html` is only a redirect to `index.html`, not a playable application.
- **Script order:** archive/audio modules, `js/interaction-model.js`, `js/machine.js`, game condition/state/save/engine scripts, then the module `js/game/cabinet-host.mjs`. The host loads `data/game/world.json` and renders into `#screen-content`.
- **Current Web implementation commits:** `e1c622a3d6c5d1bfeb7c7a1332b13ccd083ad291` (compact CRT/host) and `80ea6391e1edec150fb6e8aa514395c7de10f6b9` (78px CRT stage, disclosures and sticky return layout). Prior Web commits supply HOME lifecycle, pictograms, action slots and monochrome token parity as detailed above.
- **Service worker:** `sw.js` currently uses `jihanki-shell-v65` / `jihanki-runtime-v65` and precaches the canonical shell, game host, world/schema data, and active game CSS. The current shell assets are included; no cache bump was necessary because no Web asset changed in this continuation.
- **HOME and navigation:** physical HOME and active-scene Escape call `JIHANKI_MACHINE.exitGameMode()`; BACK TO TRACE is a separate in-mode return. The game save is not reset on HOME.
- **Machine-window boundary:** `openSystemPanel()` remains private inside `js/machine.js` and absent from the public `window.JIHANKI_MACHINE` API. It owns the existing artifact window's close/focus/Tab/Escape/audio-suppression lifecycle. C4 must not be “completed” by direct `#artifact` manipulation or a new modal. Compact in-CRT disclosures remain the safe current fallback until Systems/machine ownership supplies an agreed public dialog adapter and return-context contract.

### Launch and safe reset for the project owner

This is a static HTML/CSS/JavaScript site. There is no npm build or package installation step for the owner playtest.

1. Update the shared branch from the repository root: `git checkout game-design`, then `git pull --ff-only origin game-design`.
2. Start a local static server in the repository root: `python -m http.server 8000` (Windows alternative: `py -m http.server 8000`).
3. Open `http://localhost:8000/`; this serves the canonical `index.html`. Use a modern browser with ES-module support. HTTPS or localhost is required for service-worker registration.
4. Enter the optional game mode from the ordinary cabinet home: **PHOTO → canonical record `photo-02` → FOLLOW RETURN TRACE**. Stay in the original machine; do not use `game.html` as an entry point.
5. To reset only game progress, use **SAVE / STATUS → RESET GAME SAVE → confirm**. Technical recovery only: remove `jihanki.game-engine.save.v1`, `jihanki.game-engine.backup.v1`, and `jihanki.game-engine.recovery.v1` from this origin's localStorage. Do not call `localStorage.clear()`, clear all site data, or delete unrelated archive/receipt/collection keys. Prefer the in-game reset because it also resets in-memory engine state.
6. After updating to a newer commit, hard reload. If stale shell content persists, unregister only the JIHANKI service worker in browser developer tools and reload; do not clear all site storage.

### Final-round issue and dependency classification

- **P0:** no critical defect was identified in the remote Web source review or passing source/automated CI. This does not rule out a browser-only P0 because Web did not run a browser session.
- **P1:** C4 machine-window reuse is incomplete: the public machine-owned dialog adapter is not available. The current compact disclosure implementation remains usable as the present fallback, but the owner should review whether long-form content must move to the existing machine window before accepting C4.
- **P1 acceptance gate:** C1–C4 still require real-browser checks at representative desktop and mobile sizes, including normal home, both game scenes, all 16 mapped round-control variants, control visibility, keyboard/focus, touch, HOME/ Escape, transaction/maintenance arbitration, archive overlay close/return, save/re-entry and readable CRT content. No screenshots or manual playtest were produced by Web.
- **P2 / handoff:** QA's current playtest guide still names older baseline run #151, while the QA report has a newer #154 baseline and the later full CI run on `b718559b`. QA owns the guide/report/handoff and should reconcile them, including the archive validator's new successful rerun. The Work Board/Feature Registry still carry stale feature/status text; the Integration Coordinator owns those files and the index.
- **Owner decision:** `JH-OWN-001` remains blocked. Field Impression exists in host/engine as a collapsed optional interpretive game-notebook composer with a 500-character limit and game-save-only persistence; its presence is not the project owner's decision to include it in this frozen slice. Do not make it a required quest or documentary archive fact.
- **Audio note:** one shared `JIHANKI_AUDIO` remains the owner. The Sound handoff records that a one-shot already playing can finish its short tail after mute; audible playback/mute/device checks still need a real browser/audio device.

**Web final status:** **READY WITH KNOWN LIMITATIONS** for the project's independent owner playtest. The canonical host and the Web-owned source changes are integrated; automated QA and archive validation pass on the tested source commit. Real-browser/device acceptance, C4's public machine-window adapter, JH-OWN-001, and cross-role document/registry reconciliation remain open. This is not overall project acceptance or release approval.

## Integration Coordinator verification update — 1 December 2026

The locked \`game-design\` branch was rechecked at \`904974a15e853c2397c7ab9853884c13f7d28799\`. Exact-HEAD remote GitHub Actions evidence:

- QA baseline #171 / run \`46737013359\`: **89 passed, 0 failed, 0 cancelled, 0 skipped, 0 TODO**, Node.js 22.
- Archive validator #1411 / run \`46737013367\`: all stages passed; **361 runtime archive records** and **341 media assets** validated.

These are source/automated checks, not browser/device, screen-reader or audible-playback acceptance. No owner-correction item changes state: C1–C4 remain IN_PROGRESS, C5 remains BLOCKED, and none is SOLVED or DEFERRED. The originating item ledger remains authoritative.

At this audit snapshot the branch is 261 commits ahead and 2 behind \`main\`. PR #18 is closed, still marked draft and unmerged. No merge or deployment was made. No local checkout or local working-tree status is claimed.

## Current implementation update — 2 December 2026 (expanded reading surface)

- **C4 remains IN_PROGRESS.** The existing machine-owned #artifact window is now explicitly documented as the second approved gameplay surface alongside the compact CRT: it can host full object inspection, evidence/clue detail, multi-part comparisons, game-local history and multi-step game tools without creating a second modal or page.
- Web adds an optional desktop WIDE VIEW / STANDARD WIDTH toggle to the existing machine window. The default 720px layout remains unchanged; wide mode expands the existing window up to 1600px and is hidden below the desktop breakpoint. Closing any machine window resets the next open to standard width.
- Long-form archive Markdown, list items, artifact descriptions, media-record descriptions and full game-dialog entries now use larger reading typography (15px body/list content, 14px media descriptions, larger metadata and headings). Text remains centred to a comfortable line measure while media/maps can use the expanded frame. Cabinet geometry, CRT dimensions, the compact game scene and physical button positions are unchanged.
- Runtime source paths: index.html, js/machine.js, css/artifact.css, sw.js (shell/runtime cache v73). Design updates: docs/design/CABINET_FORECOURT_GAME_DESIGN.md, docs/project/JIHANKI_ART_GAME_DESIGN_BIBLE.md, docs/project/DEVELOPMENT_MILESTONES.md and docs/project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md.
- Automated acceptance is still required at the new exact HEAD. Real-browser desktop checks must verify reading size, wide toggle, scroll, close, focus return and game-dialog scene restoration; mobile must verify standard-width fallback and no horizontal overflow. Do not mark C4 SOLVED from source or CI alone.

## Verification update — expanded reading mode automation (2 December 2026)

- Implementation and focused QA test are on the shared `game-design` branch. Exact tested source HEAD: `f126012ca734f9c073615225e516cb8a28807ae5`.
- QA baseline **#245 / Actions run `46765986566`**: **96 tests passed, 0 failed**, Node.js 22. The added artifact-window test verifies the accessible WIDE VIEW control, machine-owned toggle state, reset-to-standard on close, standard and expanded width constraints, 15px long-form/list typography, comfortable reading measure and narrow-screen fallback.
- Archive/reference validator **#1488 / Actions run `46765986552`** passed all stages on the same exact SHA: JavaScript syntax, game/world-state tests, interface hierarchy and cabinet geometry, archive/relationship/local-asset integrity and media manifest. The validator reports **361 runtime archive records** and **341 media assets**.
- These are automated/source checks. They do not prove visual readability, desktop wide-window fit, mobile fallback, actual scroll behaviour, keyboard focus, screen-reader output or touch operation in a browser. **C4 remains IN_PROGRESS; C5 remains BLOCKED.** Do not mark either solved from these runs.

## Follow-up implementation note — 2 December 2026 (custom dossier reading)

- Starting exact branch HEAD: `8badcd058f9480c1be73c5ab87c06dc9441b354f` (`game-design`).
- The structured archive document renderer (`js/archive-documents.js`) returns its own long-form markup: sections, credits, original testimony, notes, evidence, citations and fiction notices. These blocks are not wrapped in the generic `.markdown-rendered` class, so the earlier artifact typography rules did not reach all reading content.
- `css/artifact.css` now explicitly styles those structured-document paragraphs, lists and quotes at 16px / 1.75 line-height with an 82ch measure, section headings at 20px, and a 15px mobile fallback. Status/handling labels remain compact. Flow/code blocks retain a separate 14px treatment.
- `scripts/validate-interface.mjs` now guards this custom-renderer typography. Service-worker shell/runtime caches advance to v74 for the updated cached stylesheet.
- No change to the approved machine geometry or 720px standard / 1600px optional desktop wide-window model. The desktop-only gate and specificity override already present on this branch remain intact.
- C4 remains **IN_PROGRESS** pending real-browser desktop/mobile verification; C5 remains **BLOCKED**. No SOLVED/DEFERRED status change.

## Follow-up implementation note — 2 December 2026 (wide-mode tagged paragraphs)

- Starting exact HEAD: `2816bed45ed02f3daa0a29191c793ba1f7285205` on `game-design`.
- The custom structured-document typography introduced an 82ch cap on the nested paragraph inside `.archive-document-paragraph--tagged`. Wide mode expanded the machine window but left this special wrapper and its child paragraph at the standard reading measure.
- `css/artifact.css` now expands the tagged wrapper to a centred 108ch measure and lets its direct child paragraph fill that wrapper. The same 108ch wide-mode cap is applied to custom-renderer paragraphs, list items, quotes, testimony, notes, evidence and citation copy. Default mode stays at 82ch; 16px/1.75 desktop type and 15px mobile type remain unchanged.
- `scripts/validate-interface.mjs` now asserts both the tagged wrapper and nested paragraph wide selectors. Service-worker caches move to v75 for the stylesheet change.
- The control remains desktop-only and the standard 720px machine window remains the default. C4 stays **IN_PROGRESS** pending real-browser desktop/mobile acceptance; C5 stays **BLOCKED**.

## Follow-up implementation update — 2 December 2026 (artifact tools and game hotspot layout)

- Starting exact HEAD: `1ed1f330054709a69a937756f25347db8f5d4cd4` on `game-design`.
- The sticky `.artifact-window-tools` row painted an opaque window-colour strip while pinned during scroll. Its container is now transparent and pointer-transparent; the width/close buttons retain their own visible surfaces, pointer events and larger 42px targets.
- Return Channel scene hotspots were presented as large absolutely positioned text cards at authored percentage coordinates. Long labels overlapped and clipped. The host now retains the authored coordinates as `data-world-x` / `data-world-y`, groups controls into upper/lower spatial bands and sorts them left-to-right. The CRT presents the controls in a four-column desktop / two-column narrow-screen layout, with wrapping labels and larger card targets.
- The CRT heading, orientation, status, list, button, summary and form typography/spacing is increased from the prior highly compressed treatment. Cabinet/CRT geometry, physical button geometry and mappings, world data, game actions, machine-dialog ownership and close/focus lifecycle are unchanged.
- `scripts/validate-interface.mjs` now checks transparent toolbar integration, pointer ownership, larger tool targets, hotspot reflow and label wrapping. Service-worker cache namespaces advance from v75 to v76.
- C4 remains **IN_PROGRESS** and C5 remains **BLOCKED**. No real-browser/device screenshots, desktop/mobile interaction, keyboard or touch acceptance is claimed by this source change; those checks remain outstanding.

## Automated verification update — artifact tools and game hotspot readability (2 December 2026)

- Exact implementation commit: `6bbda1f5cfaaeafbf72d13a56817dff4113ad24d`.
- QA baseline run **46771321141**: **96 tests passed, 0 failed**, Node.js 22. The run completed successfully against this exact implementation commit.
- Archive/reference validator run **46771321073**: **14 tests passed, 0 failed**; JavaScript syntax, Cabinet Forecourt world/game-state checks, interface hierarchy/shell geometry, archive/reference integrity and media-manifest validation all completed successfully against the same SHA. The interface validator reports `JIHANKI interface validation passed.`; it validated **361 runtime archive records** and **341 media assets**.
- These are remote automated checks only. No real-browser visual session, representative desktop/mobile screenshot, scroll observation, keyboard focus, screen-reader, or touch acceptance is claimed. JH-UI-001 C4 remains **IN_PROGRESS** and C5 remains **BLOCKED**.

## Follow-up implementation update — 2 December 2026 (cabinet-wide button and label scale)

- Starting branch HEAD: 41c3c4aa80209901b5b1450fc351f3ccc9cf8b4b on game-design.
- Audited the actual rendered CSS scale rather than treating the source-canvas pixel values as on-screen text size. The 904px cabinet canvas is scaled down in the viewport, so archive-selector labels (15px), COIN/HOME (12px), MEMORY / PICK UP (14px), game pictograms (19px), home secondary navigation (5px) and home chronology (5px) were materially undersized in the supplied full-cabinet view.
- Raised selector captions to 22px; COIN/HOME and MEMORY / PICK UP to 18px; round game-action SVGs to 26px; the home primary action to 9.5px and secondary/chronology controls to 7–6.5px, with taller click surfaces and wrapping where needed. CRT archive metadata/list text and game-scene hotspot/list/button labels were raised as well.
- Physical selector and side-control coordinates, widths and heights remain at the measured geometry. Game-action hit-box coordinates/dimensions, cabinet artwork, CRT viewport dimensions, machine ownership and all navigation/action mappings remain unchanged.
- scripts/validate-interface.mjs now checks the enlarged label/control scales and existing geometry; service-worker cache namespaces advance from v76 to v77.
- This is a scale/typography source correction, not browser acceptance. JH-UI-001 C2–C4 remain IN_PROGRESS, C5 remains BLOCKED pending desktop/mobile visual, keyboard and touch review. No physical geometry has been changed.

## Follow-up implementation update — 2 December 2026 (CRT hotspot 2×2 layout)

- Starting branch HEAD: ccca99cb7d312d3ec61fe42b8394971b8ca48e15 on game-design.
- The four-column CRT hotspot presentation compressed multi-word labels into narrow vertical strips. The stage now uses two equal columns at desktop and mobile sizes, producing a clear two-row layout for four visible controls and additional rows only when a scene exposes more actions.
- Removed the decorative hotspot dot from generated markup and CSS. Cards now centre their full-width text, wrap on word boundaries and have a larger 36–38px logical minimum height/padding.
- Preserved hotspot IDs, full aria-label/title text, engine action dispatch, authored world x/y metadata, machine shell/CRT geometry and physical controls. This changes presentation only.
- Interface validation now asserts two columns at all viewports and the absence of decorative dot markup. Service-worker shell/runtime cache advances from v77 to v78.
- Browser acceptance remains outstanding. JH-UI-001 C2–C4 remain **IN_PROGRESS**, C5 remains **BLOCKED**; no SOLVED status is claimed.

## Verification update — CRT hotspot 2×2 layout (2 December 2026)

- Exact latest source HEAD: `4f594e7e558c635a304e47b53d3d112da862c8f7` on `game-design`.
- QA baseline run **46779258785**: **96 tests passed, 0 failed** (Node.js 22).
- Archive validator run **46779258864**: JavaScript syntax, Cabinet Forecourt game-state validation and **JIHANKI interface validation passed**. The later archive-integrity stage still fails on the previously observed unrelated `media/video/README.txt` size and checksum mismatch; manifest validation is skipped after that failure. This hotspot pass does not modify that media file.
- The new interface assertion checks the 2-column stage layout at all viewports and that hotspot markup/CSS no longer contains the decorative dot. Four active controls display as two rows; longer labels wrap at word boundaries.
- Automated checks do not establish browser visual acceptance. JH-UI-001 remains IN_PROGRESS for browser/device acceptance; C5 remains BLOCKED.

## Follow-up implementation update — 2 December 2026 (action-aware CRT boot status)

- Starting branch HEAD: 2a3858361d00c32ffdc5a54def68ab463bb729c1 on game-design.
- Replaced the narrow home-only slogan choice with a small machine-owned status controller loaded after the local event journal. It has varied boot/home messages and separate contextual phrase pools for archive categories, record inspection/dispensing, credits, Memory Map/locations, search, personal collection, chronology, Sound Lab, media playback, game scenes/actions/panels/save/notes, receipts and maintenance.
- The controller listens to the existing local `jihanki:event` journal and to real DOM media play/pause/end events. Machine navigation adds status signals for Memory Map, search, archaeology, Sound Lab and Chronology; the game host adds signals for accepted/rejected actions, panels, saves, notes and game exit. It stores the most recent context for the next HOME render and flushes it to an underlying HOME CRT when the existing machine window closes.
- The one-time Quiet Signal remains highest priority. Existing personality messages remain in the fallback pool. Credit/transaction message screens and their explicit footers are not overwritten. User-entered search text is bounded and rendered through `textContent`; no status line inserts HTML.
- Home status typography receives a little more width and slightly clearer letter spacing. Service-worker shell/runtime caches advance from v78 to v79. The interface validator and a focused Node test cover event-to-message mapping, variation cycling, sanitization and overlay return.
- JH-UI-001 remains **IN_PROGRESS** pending real-browser/device readability and behaviour acceptance; C5 remains **BLOCKED**. No item is marked SOLVED from source/CI alone.

## Verification update — action-aware CRT boot status (2 December 2026)

- Exact runtime/source commit: `9e6b38c9c59591b8abada9cab2e8b404562d9ea1` on `game-design`.
- QA baseline run **46780904486**: **102 tests passed, 0 failed, 0 skipped**, Node.js 22. The suite includes the new `tests/boot-status.test.mjs` cases for non-repeating start-up variations, action/context selection, bounded text-only search detail, overlay return and actual media play/pause/end events.
- Archive/reference run **46780904503**: JavaScript syntax, Cabinet Forecourt game-state checks and **JIHANKI interface validation all passed**. The final archive-integrity stage reports the already-known `media/video/README.txt` size and checksum mismatch; media-manifest validation is skipped after that error. No media files were changed by this task.
- The implementation retains the one-time Quiet Signal priority and Personality fallback, uses only the local event journal plus real media events, and does not overwrite explicit credit/transaction screens. The latest contextual phrase is preserved while the machine window covers the CRT and is restored when it closes or HOME is rendered.
- Automated evidence is not visual browser acceptance. JH-UI-001 remains **IN_PROGRESS**; C5 remains **BLOCKED** pending the required browser/device and owner acceptance.
