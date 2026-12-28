# JIHANKI — Cabinet Yard Game Design

## Current source alignment — 19 December 2026

**Source-verified runtime candidate:** [`3792594592b057c35817680987725bbbc9f8e4fc`](https://github.com/ilyaminineli/jihanki-site/commit/3792594592b057c35817680987725bbbc9f8e4fc), branch `game-design`.

Automated verification on that candidate:

- QA baseline [#50412853926](https://github.com/ilyaminineli/jihanki-site/actions/runs/50412853926): **336/336** tests passed.
- Archive/Browser [#50412853903](https://github.com/ilyaminineli/jihanki-site/actions/runs/50412853903): **72/72** production game tests, **10/10** additional game validation tests, **336/336** regression tests, archive/reference integrity and desktop/mobile Chromium **14/14** passed; zero browser errors/warnings. Browser artifact [jihanki-browser-qa-3237](https://github.com/ilyaminineli/jihanki-site/actions/runs/50412853903/artifacts/17278341821).
- Archive integrity verified **384 runtime archive records** and relationships; media manifest current at **365 assets**.

### Current runtime facts that supersede older implementation snapshots
- The eight upper selectors remain archive-category navigation in all machine modes; active gameplay does not turn them into B1–B8 scene actions. The fixed round-button bank owns the eight contextual game verbs, while the existing Context panel exposes scene-specific machine tools.

- The active world contains three scenes: Cabinet Yard, Return Channel and Memory Weave, all rendered inside the original `index.html` cabinet.
- The eight round action labels are fixed in the production registry: **INSPECT, FOLLOW, LISTEN, COMPARE, LOCATE, PRESERVE, CONTEXT, RETURN**. The target and enabled state are contextual; the visible action label is not remapped between scenes.
- **CONTEXT** opens PERSONAL TOOLS with POCKET, FIELD NOTEBOOK and SAVE / STATUS. The Field Notebook does not require first returning to Yard. Visitor discovery of this route remains an open human question.
- Physical **HOME** exits game mode to ordinary JIHANKI home and preserves game progress. **RETURN**, **BACK TO TRACE** and **BACK TO FIELD NOTEBOOK** remain distinct contextual returns.
- The canonical Three Marks condition `listen-selected` means the visitor selected LISTEN; it does not establish audible playback. Written and visual evidence remains authoritative.
- Memory Weave has five endpoints: `photo-251`, `photo-206`, `daily-2026-07-25`, `sound-12` and `tunnel`. The global `6 / 6 SOURCES READ` count additionally includes Yard entry `photo-02`; it does not create a sixth Memory Weave endpoint. Both authored connections retain their separate truth layers, endpoint prerequisites and caveats.

### Design decision still open

The implemented action labels differ from the preferred grammar in [JIHANKI Gameplay Direction](https://github.com/ilyaminineli/jihanki-site/blob/game-design/docs/design/JIHANKI_GAMEPLAY_DIRECTION.md#L52-L69). Do not silently reconcile them by code change. The Project Owner's decision and real-cabinet control study remain required before any remapping or visual redesign.

**Acceptance boundary:** the protocols are prepared, not conducted. CI, source walkthroughs and AI-assisted review do not establish natural discovery, comprehension or physical comfort. M11 and M16 remain in progress; M17 remains blocked. No additional room, archive cluster, quest or machine system is authorised before the existing slice completes its human acceptance gates.

---

**Role:** Game Designer  
**Status:** Current Game Designer design contract. Automated runtime/archive/browser validation is green on the latest source-verified candidate; unfamiliar-player, physical-device, assistive-technology, audible-output and owner acceptance remain open.  
**Branch:** `game-design`

**Current integration snapshot — 3 December 2026:** This design contract remains focused on Cabinet Yard and its fictional Three Marks mechanism, but the current world also contains the separate Memory Weave archive investigation. The current playable world therefore has three in-CRT scenes: cabinet-yard, machine-interior / Return Channel, and memory-weave. See the current archive integration appendix at the end of this document and the Archive-Driven Gameplay Execution Plan for the verified source and save contract. The Yard's photo-02 anchor does not imply that it is the only canonical record used by the game as a whole.

## Historical Memory Weave verification — 3 December 2026 (superseded by current source alignment above)

The Memory Weave browser path has now passed its latest automated desktop/mobile retest. QA commit `bbe03c3191a0dfea9759b4e9560a05260da84d12` adjusted the browser assertion to expect the **game-wide** source register at `6 / 6 SOURCES READ`, which includes the Yard entry record `photo-02` and the five Memory Weave endpoints. The scene-specific investigation still has exactly five endpoints: `photo-251`, `photo-206`, `daily-2026-07-25`, `sound-12` and `tunnel`. No sixth connection endpoint was added.

**Archive workflow #1778 / Actions run `47122508902`** on QA script HEAD `bbe03c3191a0dfea9759b4e9560a05260da84d12` reports the desktop/mobile Chromium job passed at two configured viewports with **zero reported errors and zero warnings**. The updated script tests the five canonical source openings, both evidence-gated connections, their saved IDs/provenance/caveats, Field Notebook history via the in-game NOTEBOOK control, and save-preserving re-entry. Browser artifact: [jihanki-browser-qa-1778](https://github.com/ilyaminineli/jihanki-site/actions/runs/47122508902/artifacts/15729173131). This is automated browser verification, not a human comprehension test, physical-device acceptance, screen-reader assessment, audible-playback audition or owner sign-off.

The same Archive workflow's archive/reference job **failed** at `node scripts/build-service-worker-shell.mjs --check`: the generated offline-shell manifest is reported incomplete/stale and the required local dependencies are listed as missing. The separate media-manifest check passed with **341 assets**. This is a Systems/Web integration issue, not a Game Designer content issue; do not edit the generated shell or service-worker/runtime files from this role.

The exact-head QA baseline result **#482 / Actions `47120640181` (133/133)** belongs to the earlier source/test HEAD `e366c43`, not the later QA browser-script commits. Do not combine that baseline with #1778 into a same-SHA all-green claim. No uncoached participant session has occurred; the moderator protocol remains prepared rather than playtested.

---

## Historical parallel-round status — 3 December 2026 (superseded by current source alignment above)

**Registered task:** JH-DES-001 — Game Designer handoff and implementation checklist  
**Feature scope:** JH-FTR-020 (Memory Weave), JH-FTR-021 (evidence-gated archive connections), JH-FTR-022 (source-linked Field Notebook discoveries)  
**Related owner correction:** JH-UI-001 (C1–C4 remain IN_PROGRESS; C5 remains BLOCKED). JH-OWN-001 is still unresolved; JH-DES-002 remains BLOCKED.

**Live branch snapshot:** `game-design` at `e366c43da23d3d004361e6af6e4280b073d0e0b7`. The active world remains the three-scene in-CRT experience: Cabinet Yard, Return Channel and Memory Weave. The five canonical Uno-Misaki endpoints and both authored connections remain in source. Their truth layers and caveats are unchanged.

**Game Designer contribution:** the moderator-only [Investigation Comprehension Playtest](INVESTIGATION_COMPREHENSION_PLAYTEST.md) is prepared for an uncoached evaluation of Three Marks and Memory Weave. It tests natural discovery, clue reasoning, source-reading comprehension, the documentary/interpretive distinction, both explicit caveats and Notebook revisiting. It is a protocol, not a report of a completed participant session. The detailed expected interpretation is moderator-only and must not be shown before uncoached observations.

**Latest exact-head verification observed (QA-owned):**

- QA baseline #482 / Actions run `47120640181` passed **133/133** tests on `e366c43`.
- Archive workflow #1773 / Actions run `47120639986` did **not** pass. Its archive/reference job failed at `node scripts/build-service-worker-shell.mjs --check`, reporting the generated offline-shell manifest incomplete/stale and listing required dependencies as missing. The separate media-manifest check passed (341 assets).
- The desktop/mobile browser job in that same workflow failed while exercising the Memory Weave Notebook path. The script reached the Field Notebook history opener after checking the two connection discoveries, then timed out waiting for `#artifact.open` after activating `data-game-dialog="notebook-history"` (10-second timeout at `scripts/browser-qa.mjs:895`; artifact `jihanki-browser-qa-1773`, ID `15731005585`). This report does not establish whether the failure is in the test expectation or live dialog behavior; Web/QA need to inspect it. It is not evidence that the Notebook dialog passed.
- The QA baseline is green, but the full archive/browser workflow is not. Neither result is unfamiliar-player, physical-device, screen-reader, actual audible-playback or owner acceptance.

**Design disposition:** no Game Designer scene, object, quest, canonical record, archive connection, truth-layer label, caveat, action mapping or runtime change was made in this round. Do not weaken the documentary two-view limit (no exact capture order or route) or the interpretive field-to-work limit (no claim that the bicycle bell is audible in the finished video). Do not add another room, archive cluster, quest, free-form graph editor or collectible system before the existing investigations are evaluated.

**Next gate:** conduct the uncoached session using the protocol above. Record the actual tested branch SHA, participant/device context, unprompted actions, verbatim explanations, confidence and observed friction. Route the Notebook history dialog and offline-shell failures to the appropriate Web/QA/Systems owners; keep JH-UI-001 statuses unchanged until their required acceptance evidence exists.

---

## 1. Binding design decision

**JIHANKI itself is the game. The original vending machine is the world and the only player-facing host.**

The existing `index.html` application is the canonical environment. The physical cabinet remains visible as the persistent frame. Every game scene is content rendered inside the original CRT, `#screen-content`. Scenes are not browser pages, external rooms, separate applications, full-page shells or destinations reached through a launcher.

The eight physical selectors keep their original labels, IDs, archive categories and machine-owned click handlers in both ordinary archive mode and game mode. They continue to open VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERF content inside the same cabinet display. When an archive category temporarily occupies the CRT, the host adds **BACK TO TRACE** to restore the active game scene. Game-specific actions remain in-CRT hotspots and panels; they do not replace the physical archive selector bank.

COIN remains the original machine-owned credit input. **Physical HOME is the machine-mode exit, not an in-game scene return:** while game mode is active it calls the machine-owned `JIHANKI_MACHINE.exitGameMode()` / `EXIT_GAME_MODE` transition and restores ordinary JIHANKI home. The game save is preserved. **BACK TO TRACE** is the separate in-mode return from an archive view to the saved game scene. MEMORY / PICK UP retrieves the Carbon Slip in Yard, opens the game Pocket in Return Channel, and yields to archive transactions or maintenance when those systems own the action.

Separate engine modules, scene data, quest logic, inventory and game save keys are allowed. They are internal implementation boundaries, not player-facing applications.

The standalone interpretation is superseded. `game.html` is not an approved playable destination. A separate `.game-shell`, duplicate game navigation, iframe or link away from JIHANKI is not permitted. The Web Developer owns presentation and host-control integration; this document defines the authored player experience and control semantics.

## 2. The physical cabinet and actual geometry

The source layout in `index.html`, `css/machine-shell.css` and `css/machine-screen.css` defines a 904 × 1656 machine coordinate canvas. The original artwork `#machine-image` is 899 × 1646, positioned inside `#jihanki` at x=3, y=8.

| Surface                           | Position and size in machine coordinates                         | Design consequence                                                                                               |
| --------------------------------- | ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| CRT `#screen`                     | x=176.91, y=134.87; 549.18 × 431.25                              | Game renderer mounts inside `#screen-content`. Scene positions are relative to this CRT content rectangle.       |
| Selector row 1                    | y=630.5; x=80.44 / 239.44 / 398.44 / 557.44; each 143.13 × 246.5 | Preserve all four original physical controls and hit areas.                                                      |
| Selector row 2                    | y=951.5; x=81.44 / 240.44 / 399.44 / 558.44; each 143.13 × 246.5 | Preserve all four original physical controls and hit areas.                                                      |
| COIN `#coin-button`               | x=776.12, y=774.88; 62.76 × 60.24                                | Existing machine-owned credit input only.                                                                        |
| HOME `#home-button`               | x=750.1, y=1234.22; 114.8 × 73.57                                | In game mode, exits to ordinary JIHANKI home through `JIHANKI_MACHINE.exitGameMode()`; game save remains intact. |
| MEMORY / PICK UP `#memory-button` | x=174.92, y=1354.35; 553.15 × 172.3                              | Physical transfer input; game pickup is arbitrated against archive dispense and maintenance.                     |

These are source-layout measurements, not a proposal to move or resize controls. Do not position hotspots on the whole-cabinet canvas or browser viewport. The CRT is the changing display; the original body, artwork and tactile controls remain visible around it.

### Additional measurements from `css/layout/jihanki_layout.css`

The supplied measurement sheet introduces a **second bank of eight small physical action buttons**, separate from the eight tall archive-slot controls.

| Layout element  | Position and dimensions on the 904 × 1656 canvas | Meaning                                                                                                      |
| --------------- | ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------ |
| `slots_array`   | x=81, y=630.5; 620.13 × 568.5                    | Eight existing tall archive windows, each 143.13 × 246.5.                                                    |
| `lamps_array`   | x=120, y=629; 544 × 332                          | Eight slot indicators: four at y=629 (66 × 12) and four at y=950 (66 × 11), paired row-major with slots 1–8. |
| `buttons_array` | x=126, y=883; 529.76 × 390.24                    | Additional eight-button game-action bank. Each button is 62.76 × 60.24.                                      |

The eight new button hit areas are arranged row-major:

| Layout button |   x |    y | Width × height |
| ------------- | --: | ---: | -------------: |
| `button_1`    | 126 |  883 |  62.76 × 60.24 |
| `button_2`    | 282 |  883 |  62.76 × 60.24 |
| `button_3`    | 437 |  883 |  62.76 × 60.24 |
| `button_4`    | 593 |  883 |  62.76 × 60.24 |
| `button_5`    | 126 | 1213 |  62.76 × 60.24 |
| `button_6`    | 282 | 1213 |  62.76 × 60.24 |
| `button_7`    | 437 | 1213 |  62.76 × 60.24 |
| `button_8`    | 593 | 1213 |  62.76 × 60.24 |

The sheet's screen, COIN, HOME and MEMORY / PICK UP dimensions match the existing machine geometry listed above. Its slot coordinates differ slightly from the current runtime selector CSS (sub-pixel x offsets and approximately 1 px in the lower-row y position). Treat those as a visual-registration check, not permission to overwrite working archive hit areas without checking the cabinet artwork.

### Responsive scale contract

All positions in the layout sheet use the machine's 904 × 1656 coordinate space. The original `#viewport` scales that fixed canvas as one unit; individual controls must not independently re-scale or use browser-viewport coordinates.

The existing inline script in `index.html` computes `widthScale = min(viewportWidth / 904, 1)` and `heightScale = min(visualViewportHeight / 1656, 1)`. Normally `--scale = min(widthScale, heightScale)`. On narrow or short-landscape screens where the full cabinet cannot fit, the viewport uses `widthScale` and enables vertical machine scrolling.

The scale logic is already in the application. The new controls should inherit it through the existing `#viewport`, not create a second scale system.

**File status:** `css/layout/jihanki_layout.css` is a measurement export, not a load-ready stylesheet: its declarations are not enclosed in selectors/rules, and the machine-image background contains the placeholder `url(.png)`. It is not linked by the current `index.html`. Use it as the geometry source and translate its values into real rules in the Web Developer-owned stylesheet; retain the existing `assets/jihanki_main.png` image element.

## 3. Entry: a contextual archive action

There is no separate game homepage, launch screen or generic game-launch control.

1. The visitor opens JIHANKI and sees the original vending machine and its ordinary archive/home CRT.
2. They use the existing **PHOTO** selector.
3. They browse the canonical photograph record `photo-02`, “A single machine under shelter”.
4. The existing record viewer offers the contextual action **FOLLOW RETURN TRACE**.
5. Selecting it changes only the CRT content to the saved `cabinet-yard` scene. The cabinet, artwork, controls and surrounding application remain in place.

FOLLOW RETURN TRACE is a contextual action on the canonical documentary record, not a link, route, iframe, modal game embed or replacement shell. It does not use browser navigation.

The game engine retains its own scene and save. The entry action resumes the saved game state where supported, or starts at `cabinet-yard` on a first visit. While game mode is active, physical HOME calls `JIHANKI_MACHINE.exitGameMode()`, exits game mode and restores ordinary JIHANKI home. The game save is preserved; physical HOME does not call `engine.returnToStart()`. When the visitor is still in game mode but an archive category or record occupies the CRT, **BACK TO TRACE** restores the previously displayed game scene without resetting or advancing quest state.

When game mode is not active, the original machine HOME handler retains its normal behaviour. The visitor can browse the ordinary archive through the original machine controls and re-enter the trace through PHOTO → `photo-02` → FOLLOW RETURN TRACE.

Truth layers remain explicit: `photo-02` is documentary and canonical; Cabinet Yard, Return Channel, Carbon Slip and The Three Marks are fictional; visitor-authored impressions are interpretive. The photograph is an archive anchor, not evidence that the real photographed machine contained the fictional mechanism.

## 4. Machine and CRT state model

The cabinet is one persistent application. CRT contents change without replacing the cabinet or taking the visitor out of JIHANKI.

| Machine/display state                             | CRT presentation                                      | Expected behaviour                                                                                                                                                                                                                                                                 |
| ------------------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Ordinary machine home                             | Existing JIHANKI home/archive screen                  | Original archive selectors, COIN, HOME, pickup, receipts, collections and service behaviour.                                                                                                                                                                                       |
| Cabinet Yard                                      | Yard Signal / surface trace                           | Game hotspots and game-local Status, Pocket and Notebook panels appear inside the CRT. Original physical selectors continue to open archive categories.                                                                                                                            |
| Return Channel                                    | Internal service diagram / operation view             | In-CRT hotspots inspect the relay, listen to the pipe, seat the slip, operate the relay and compare. Seating the slip and activating the relay are required to complete the optional investigation. Physical selectors continue archive navigation. MEMORY / PICK UP opens Pocket. |
| Archive category opened during game mode          | Existing archive category content inside the same CRT | Original machine selector handler opens the category. The host adds BACK TO TRACE to restore the previous game scene.                                                                                                                                                              |
| Canonical archive record opened from a game scene | Existing record viewer/media in the same CRT          | The record remains canonical; FOLLOW RETURN TRACE or BACK TO TRACE restores the saved game display.                                                                                                                                                                                |
| Game Pocket                                       | Game-local inventory panel inside the CRT             | Shows game objects; it does not replace the canonical archive collection.                                                                                                                                                                                                          |
| Game Field Notebook                               | Game-local discoveries inside the CRT                 | Separate from canonical Notes and purchase receipts.                                                                                                                                                                                                                               |
| Maintenance / service                             | Existing hidden maintenance terminal                  | Preserve its current access sequence and behaviour. It is optional, not a quest prerequisite.                                                                                                                                                                                      |

The machine's player-facing content surfaces are intentionally complementary:

- **CRT (#screen-content) — immediate machine state.** Keep the scene, current place/room, concise orientation, hotspots and immediate feedback visible. This is the quick operating surface for the original cabinet controls and the eight round action buttons.
- **Artifact window (#artifact / .artifact-window) — expanded reading and interaction.** Use it when the player needs to read at length, inspect an object or evidence item, compare several clues, follow a relationship, browse full game-local history, annotate (where approved), or work with multi-step game tools. This is an approved game surface inside JIHANKI, not merely an archive-only dialog or an overflow workaround.
- Both surfaces belong to the same machine. The artifact window preserves the current CRT scene and the control that opened it; closing returns to that context. It is owned by the existing machine controller and public game-dialog adapter. Do not create a second modal, a second focus manager or a separate game page.
- On desktop, the existing artifact window may enter an optional wide reading mode. Long text should retain a comfortable line length inside the wider frame; media, maps and spatial comparison layouts may use the additional width. On narrow/mobile screens, retain the standard constrained window and existing vertical scrolling.
- Do not force every game interaction into the eight round buttons or the 549 × 431 CRT. The buttons are a concise physical action vocabulary; the CRT and machine-owned artifact window together provide the full interaction space. New controls inside the window should be contextual to the content and remain accessible by keyboard and touch.

The cabinet artwork and its eight original selector controls, COIN, HOME and MEMORY / PICK UP remain the persistent host. Selectors keep their archive category function in game mode; the game host does not replace or intercept their clicks. When an archive category temporarily occupies the CRT, **BACK TO TRACE** restores the prior scene without resetting or advancing quest state. A game-owned artifact window overlays the machine display and, on close, restores the exact previous CRT scene/panel and initiating control.

Game state remains separate from archive state: opening an archive category or record does not collect a game object, complete a quest, change credits, create a purchase receipt or modify canonical archive collections.

## 5. The eight existing selectors: binding table

The physical selector bank retains its original labels, IDs, categories, hit areas and machine-owned click handlers in both ordinary archive mode and game mode. The game adapter does not relabel the buttons, substitute puzzle verbs for archive categories or intercept selector clicks.

| Existing selector | Existing label / category | Meaning while game mode is active                                                                                                            |
| ----------------- | ------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------- |
| `#video`          | VIDEO / `video`           | Opens the canonical video archive in the same CRT. The current game scene remains the return context.                                        |
| `#photo`          | PHOTO / `photo`           | Opens the canonical photo archive in the same CRT. Opening `photo-02` exposes FOLLOW RETURN TRACE in its record viewer.                      |
| `#note`           | UTAU / `utau`             | Opens the existing UTAU and vocal-work archive.                                                                                              |
| `#yokai`          | DOCS / `text`             | Opens the existing documents and text archive.                                                                                               |
| `#music`          | MUSIC / `music`           | Opens the existing music archive.                                                                                                            |
| `#sound`          | SOUND / `sound`           | Opens the existing sound archive/listening material through the shared machine audio owner.                                                  |
| `#text`           | NOTES / `text-index`      | Opens canonical Notes. The host may add a separate GAME FIELD NOTEBOOK action in this CRT view; game entries remain a separate state domain. |
| `#other`          | PERF / `performance`      | Opens the existing performance archive.                                                                                                      |

The original `js/machine.js` selector handler reads each button's `data-category` and opens the canonical archive category. The game host does not attach a competing click handler to `.product` elements or mutate their labels/categories.

When a selector opens an archive category while game mode is active, the host keeps the engine's scene/save intact and adds **BACK TO TRACE** in the same CRT. Returning restores the exact scene context. Opening a category or record must not silently trigger a quest action or mutate game inventory.

Scene-specific actions such as inspect, listen, use, operate, compare and enter remain labelled controls inside the CRT content. They do not overwrite the physical selector controls. When game mode is not active, the original archive behaviour remains unchanged.

### Shared eight-button action vocabulary

The additional physical controls are a **fixed verb bank**, not a second set of scene-specific menu slots. The eight tall .product selectors remain the archive categories; these eight small round overlays remain additional controls in the original cabinet.

| Physical button | Permanent verb | Meaning                                                                         |
| --------------- | -------------- | ------------------------------------------------------------------------------- |
| 01              | **INSPECT**    | Inspect the current object, mechanism or focused archive record                 |
| 02              | **FOLLOW**     | Follow the next trace, linked record or route in the current context            |
| 03              | **LISTEN**     | Listen to the scene or focused sound object                                     |
| 04              | **COMPARE**    | Compare the current mechanism or confirm an evidence-gated archive relationship |
| 05              | **LOCATE**     | Open the existing geographic Memory Map                                         |
| 06              | **PRESERVE**   | Keep the relevant record in the visitor's personal Museum                       |
| 07              | **CONTEXT**    | Open Pocket, Field Notebook, Save / Status and scene-specific tools             |
| 08              | **RETURN**     | Move back one level; physical HOME remains the machine exit                     |

The verb and its position never change between scenes. The current scene and focused record supply the target. A verb with no meaningful target is visibly disabled; it is never reassigned to an unrelated operation.

#### Scene resolution

| Scene          | INSPECT                     | FOLLOW                                              | LISTEN                       | COMPARE                                         |
| -------------- | --------------------------- | --------------------------------------------------- | ---------------------------- | ----------------------------------------------- |
| Cabinet Yard   | Inspect cabinet face        | Enter Return Channel                                | Yard signal                  | Open Memory Weave                               |
| Return Channel | Inspect relay plate         | Follow its linked archive record                    | Read the return-pipe signal  | Test the Three Marks                            |
| Memory Weave   | Open the next unread source | Follow the next endpoint of the selected connection | Open the bicycle-bell source | Connect only after all endpoints have been read |

LOCATE always uses the existing Memory Map. PRESERVE uses the visitor's personal Museum and never mutates canonical archive records, machine credits, purchase receipts or the game save. CONTEXT opens the same utility hub in every scene.

#### Context tools

Pocket, Field Notebook and Save / Status are reached from CONTEXT. In Return Channel, the same Context panel additionally exposes the three existing mechanism tools—seat the Carbon Slip, operate the cooling relay and select the pulse cycle. These remain calls to the existing game-engine hotspot handlers; the quest requirements are not changed.

RETURN unwinds one level at a time: utility panel → Context → current scene. From Memory Weave it returns to Cabinet Yard; from Return Channel it returns to Cabinet Yard. Physical HOME continues to exit to ordinary JIHANKI home through the machine-owned transition.

#### Physical and accessible presentation

The hit areas retain the supplied 904 × 1656 cabinet geometry and responsive #viewport scale. Keep the existing round-button artwork transparent and minimal: one restrained inline SVG per control, without added permanent borders, labels or filled backgrounds. Pictograms are decorative (aria-hidden="true", focusable="false"); every physical button receives a stable, human-readable aria-label and matching title from the shared action descriptor. The visible CRT legend repeats all eight numbers and verbs so visitors can learn the bank without hovering.

The round buttons remain hidden and disabled outside an active supported game CRT, during maintenance, and while a canonical archive record is open. The eight tall archive selectors, COIN, HOME and MEMORY / PICK UP retain their separate machine-owned roles.

The screen may offer the same scene action as a touch target, but it must dispatch through the same existing hotspot handler as its physical verb. There must not be a second scene-specific mapping in the CRT.

## 6. COIN, HOME and MEMORY / PICK UP

### COIN — original credit control

The original `#coin-button` and its machine-owned accepted-credit handler remain in force. COIN is not game currency, a quest key, access token, paywall, randomizer or progression gate. Cabinet Yard has no coin condition. Credits remain archive credits; game progress, object pickup and notebook entries never consume them, alter catalogue stock or create purchase receipts.

### HOME — exit game mode to ordinary JIHANKI home

While game mode is active, physical `#home-button` calls the existing machine API `JIHANKI_MACHINE.exitGameMode()`, which applies `EXIT_GAME_MODE` and lets the machine-owned renderer restore the normal JIHANKI home (MEMORY MAP, COLLECTION, SOUND LAB, SEARCH, SOUND and CHRONOLOGY). The game host closes only its transient presentation state; the game engine save, inventory, notebook entries, quest progress, flags and visited-scene history remain intact.

Physical HOME is not a reset, a shortcut to the Yard, or an engine scene-navigation action. It must not call `engine.returnToStart()`, reload the page or clear game data. If the machine rejects the transition because an archive transaction is busy, the visitor receives an explicit message and can retry after completing or cancelling that transaction. Outside game mode, the original machine HOME behaviour remains unchanged.

The in-CRT `channel-return` hotspot is a local scene transition from Return Channel to Yard. It preserves progress. **BACK TO TRACE** restores the saved game scene after temporary archive browsing while game mode remains active. When a record dialog is open, Escape first belongs to the record viewer; a subsequent Escape in the active game scene may use the same game-mode exit as physical HOME.

### MEMORY / PICK UP — physical transfer, Pocket access and transaction priority

The same physical `#memory-button` retains the machine's transfer role, with distinct, mutually exclusive actions:

| Machine context                             | Physical MEMORY / PICK UP behaviour                                                                   |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Ordinary archive mode / archive record view | Preserve original archive dispense, credit, stock, receipt and collection behaviour.                  |
| Yard, Carbon Slip pending                   | Dispatch `engine.performAction("pickup-tray")`; add `obj-carbon-slip` to game-local inventory only.   |
| Yard, Carbon Slip already held              | Show an already-retrieved message and suppress a second dispense; do not invent another archive item. |
| Return Channel                              | Open the game-local POCKET panel. Do not invoke archive dispense or consume stock.                    |
| Maintenance/service gesture                 | Preserve the original machine's maintenance long-hold/sequence; it takes precedence over game pickup. |

In Yard, the CRT's `pickup-tray` hotspot explains that the slip is waiting. It does not collect the object by itself. The host may consume the physical click for game collection only when game mode and the Yard view are active, the Carbon Slip is not already held, the authored `pickup-tray` action is present, no archive purchase is pending and maintenance is not active.

A pending archive transaction has priority: allow the original machine dispense handler to complete it before collecting a game object. When the game view is not displayed because an archive category/record is open, the original archive pickup path remains active. Preserve the original service `pointerdown` long-hold path.

A game pickup is not an archive transaction:

- no credit is spent, reserved or refunded;
- no catalogue stock is decremented;
- no archive purchase/dispense state or transaction receipt is created;
- nothing is added to `JIHANKI_COLLECTION` or the canonical archive;
- Carbon Slip is stored only in the Systems-owned game save.

The first accepted Carbon Slip collection may use the shared-audio `takeOff` + `pickupClose` sequence once. It must not use the `ticket` cue reserved for real archive purchases. Return Channel Pocket access and the already-held response should use existing machine button feedback without a purchase sound sequence.

## 7. Cabinet Yard: scene states inside the CRT

The original scene IDs remain stable to protect saves and agent integrations.

### `cabinet-yard` — surface trace

This is the first game-world display state inside the CRT. It presents a restrained roadside signal, the documentary archive connection, the pending game object and an entry to the return path.

It is not a second image of the vending machine and not an outdoor walking simulator. The physical JIHANKI cabinet is already the outer world and must not be duplicated inside the CRT. The world data uses `environment: "crt-yard"` to identify the in-CRT display state.

### `machine-interior` — internal service view

This is a compact CRT diagram or diagnostic view of the machine's internal geography. Present the relay plate, return pipe and paper slot as parts of the same mechanism. It is not a separately navigable room website, a first-person world, a full-viewport illustration or another application shell.

The world data uses `environment: "crt-return-channel"`. A scene transition changes the current game scene and CRT content only.

### Hotspot geometry and actions

The `position.x` and `position.y` values in `data/game/world.json` are percentages relative to `#screen-content`, not the 904 × 1656 whole-cabinet canvas or browser viewport. Keep the scene title, orientation/status, feedback and action labels legible within the 549.18 × 431.25 CRT surface.

| Scene / hotspot                    | Meaning                                 | State effect                                                                                                            |
| ---------------------------------- | --------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Yard / `cabinet-face`              | Inspect cabinet/display status          | Records an inspection in game state.                                                                                    |
| Yard / `photo-two`                 | Open documentary `photo-02`             | Opens the canonical archive record in the same application.                                                             |
| Yard / `pickup-tray`               | Carbon Slip waiting at physical shutter | Collected only when MEMORY / PICK UP dispatches the action.                                                             |
| Yard / `yard-hum`                  | Optional Listen interaction             | Records the Listen action; written response remains available.                                                          |
| Yard / `service-seam`              | Enter internal return path              | Changes CRT scene to `machine-interior`.                                                                                |
| Return Channel / `relay-plate`     | Inspect three marks                     | Satisfies one of the required discovery conditions.                                                                     |
| Return Channel / `return-pipe`     | Listen to written pulse clue            | Satisfies one required condition when Listen is selected; playback is not required.                                     |
| Return Channel / `slip-slot`       | Seat Carbon Slip beside marks           | Sets `carbon-slip-seated`; required for comparison.                                                                     |
| Return Channel / `cooling-switch`  | Operate cooling relay                   | Toggles `cooling-relay-on`; relay must be active at comparison time.                                                    |
| Return Channel / `three-cut-marks` | Compare the three traces                | Rechecks all five live conditions and completes the optional discovery only when the mechanism is correctly configured. |
| Return Channel / `channel-return`  | Return to Yard                          | Local CRT transition; progress is preserved.                                                                            |

## 8. Optional discovery — The Three Marks

- **ID:** `quest-three-marks`
- **Truth layer:** fictional
- **Availability:** optional / discoverable after entering the Return Channel
- **Confirmation action:** the in-CRT COMPARE hotspot / `three-cut-marks`

The quest remains optional and discoverable, but completing it now requires a causal mechanism state rather than a three-item checklist. Its five deterministic conditions are:

1. Retrieve `obj-carbon-slip` using the physical MEMORY / PICK UP control.
2. Inspect `relay-plate`.
3. Select LISTEN at `return-pipe` to read its written three-pulse / pause clue.
4. Seat the Carbon Slip at `slip-slot`, setting `carbon-slip-seated`.
5. Have the cooling relay actively vibrating (`cooling-relay-on` is true) at the moment COMPARE is activated.

The engine records the third condition as the accepted Listen interaction (`sound-heard`), not proof that the visitor physically heard a cue. Written and visual feedback are authoritative. Muted audio, absent speakers, blocked playback or volume level cannot prevent progression.

COMPARE is non-punitive and reversible. Before all five conditions are met it gives contextual guidance; it does not consume the slip, lock the screen or create a fail state. The comparison rechecks the current relay flag at activation time. Switching the relay off after the interface reports readiness invalidates the comparison until the visitor operates it again. The reward and discovery notebook entry are granted once; repeating a completed comparison does not duplicate them.

Seating the paper and operating the cooling relay are required to complete this optional investigation. Ambient playback remains optional. No timer, rapid clicking, random chance, coin insertion or external clock affects the quest.

The slip gives the player a physical reference; the plate gives it a second reference; the pipe provides a written rhythm; the relay's active state makes the comparison operational. The player has to configure and observe a mechanism, not merely visit three hotspots. This remains fictional and is not a claim about the construction of the real photographed machine.

## 9. Objects, notebook and truth layers

| Material                                      | Truth layer  | State domain                                                                                 |
| --------------------------------------------- | ------------ | -------------------------------------------------------------------------------------------- |
| `photo-02` — “A single machine under shelter” | Documentary  | Canonical archive record and source media; referenced by stable ID only.                     |
| Cabinet Yard and Return Channel               | Fictional    | CRT scene definitions and separate game save.                                                |
| Carbon Slip                                   | Fictional    | Game inventory; retrieved through physical pickup.                                           |
| Return-Channel Rubbing                        | Fictional    | Game reward/inventory and discovery note; not a purchase receipt or archive collection item. |
| The Three Marks                               | Fictional    | Optional quest state in the game engine.                                                     |
| Visitor-authored field impression             | Interpretive | Browser-local game notebook; never merged into the shared archive.                           |

The Systems engine adds quest `completionText` to its game-local notebook as a discovery note with the quest's truth layer. The Return-Channel Rubbing is a separate game inventory reward. The machine NOTES archive must not absorb game impressions as canonical Notes. The game-only Field Notebook remains a separate game-state surface.

The game notebook is not the purchase-receipt printer. A receipt is created only by the original accepted archive transaction. Do not issue a receipt code, transaction event or archive collection entry for a fictional discovery.

### Visitor Field Impression — source-backed affordance; owner scope decision pending

The current host `js/game/cabinet-host.mjs` renders a **LEAVE A FIELD IMPRESSION** text area inside the collapsed composer in the game Field Notebook. The visitor reaches it through game action button 8 / NOTEBOOK; the text area is limited to 500 characters and is accompanied by an interpretive/privacy explanation and an inline status message. Submitting calls the Systems engine's `recordImpression()` API. The engine stores a trimmed entry in the versioned game-local save as `kind: "visitor-impression"`, `truthLayer: "interpretive"` and `sourceRecordIds: []`. It is not written to canonical Notes, the shared archive, archive collection, purchase receipts, machine credits or stock. Where persistent browser storage is unavailable, the interface reports session-only storage; a newer-version read-only save cannot accept new impressions.

This is implemented in the current host and engine source, not merely proposed. The Field Notebook contains a collapsed, visitor-authored interpretive composer with a 500-character limit. Submission calls the Systems-owned recordImpression() API and writes kind "visitor-impression", truthLayer "interpretive" and sourceRecordIds [] into versioned game-local state. The current UI and full-history dialog identify the entries as game-local rather than canonical archive Notes or receipts. The feature does not mutate canonical archive records, Collection, credits, purchase receipts or stock. The automated suite includes game-local Field Impression and save-separation coverage; exact-HEAD QA #228 passed 94/94. No browser/device verification is recorded.

JH-DES-002 remains **BLOCKED** by owner task JH-OWN-001: the project owner must decide whether visitor-authored impressions are part of this first vertical slice or should be formally deferred. The design recommendation is to retain the form only as an optional, non-blocking notebook affordance if approved. It must never be a condition for the Carbon Slip / Three Marks loop, unlock progression, or become a documentary archive fact. This recommendation is not an owner decision and does not change task status.

### CRT summary versus existing machine window — JH-UI-001-C4 design handoff

Keep the CRT scene short and operational, but do not treat its 549 × 431 logical pixels as the only place where gameplay may happen. The machine-owned `#artifact` window is the second approved gameplay surface: it is the expanded reading, inspection and multi-step interaction space of the same cabinet. Do not add a game-specific modal or duplicate archive/system renderer.

| Game panel     | Compact CRT responsibility                                                             | Longer content / operation surface                                                                                                                                                       | Entry and return context                                                                                                                                |
| -------------- | -------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Pocket         | Item count and a short list/preview of retrieved game objects.                         | Full descriptions or a longer inventory view may use the existing `#artifact` system window with a game-owned content renderer; never use Collection/Museum for game inventory.          | Physical MEMORY / PICK UP opens Pocket in Return Channel; button 7 opens it in either game scene. Closing returns to the exact prior scene and control. |
| Field Notebook | Recent discovery count and a short preview; keep the interpretive truth layer visible. | Full history and, **only if JH-OWN-001 approves Field Impression**, the text composer may use the existing `#artifact` window for a readable writing surface. Never use canonical Notes. | Button 8 opens the Notebook. Closing restores the exact game scene/panel; it is not HOME and does not exit game mode.                                   |
| Save / Status  | Compact save/read-only/session-only status and a short explanation of what is stored.  | Import, export and reset controls with confirmation belong in the existing `#artifact` window when they need more space; no second modal.                                                | Button 6 opens Status. Closing returns to the exact game scene/panel and focus source.                                                                  |

This is the Game Designer's interaction/content placement contract for JH-UI-001-C4. Systems added the public machine-owned JIHANKI_MACHINE.openGameDialog({ id, title, content, returnFocus }) / closeGameDialog(id) adapter in commit ba867b7e29d0150f94b6ea2fe85b43fab90e2e02. Web adopted it in host commit ce79ea64c7bf3221dd53443066f29e49030ab224 and the focus-preservation follow-up 7a89c8f0d9391cd9ea740138ed485cea7bb856a2. Pocket descriptions, full Field Notebook history and Save / Status backup/import/reset tools now use the existing machine-owned artifact window; concise previews and status remain in the original CRT. The existing machine controller owns open/close, backdrop, Escape, Tab, focus restoration and shared-audio suppression. The follow-up Save Tools handler in commit ae9e173a74fcf4d7e302299ba32a8877ee850b63 refreshes the save panel after successful import/reset and moves focus to its equivalent opener control. QA commit 56344baffd03cc5f384cb2173b6a83eaaa8c2ccd asserts the close/re-render/refocus sequence. The existing artifact window is styled by css/artifact.css (commit 2b35576e30b0dd8c1020ae01d038376b7321ec16); the service-worker cache is v72. The host escapes dynamic game/visitor values and does not call private openSystemPanel() or manipulate #artifact.

QA contract assertions cover accepted dialog opening, explicit guard rejection, close/mismatched IDs, active game/dialog state, restoration to the connected opener, close/backdrop/Escape lifecycle, shared-mute interruption, and Save Tools focus refresh after import/reset. Exact-HEAD QA run #228 (46753989740) passed 94/94 on source HEAD d87f4330fd7361086179f2b9130b72b1ad441bad; archive validator #1471 (46753989889) passed all stages on the same SHA. The current branch HEAD 1959907fed5c9fd754d526fdcfe5d609676cef6b adds only Web handoff documentation after that verified source SHA.

C4 nevertheless remains IN_PROGRESS. The completed Chromium run on exact HEAD `fcdb90e986b4737436bf5eb2641a2175bb94c63f` exercised the Pocket details dialog on desktop 1440×960 and mobile/touch emulation 390×844, including open/close and focus return to its opener, within the PHOTO → `photo-02` → FOLLOW RETURN TRACE → Yard → Return Channel → HOME → reload/re-entry path. It also checked the visible action bank and accessible names, no horizontal overflow, no JavaScript/page errors and no failed local requests. However, that browser job failed on one serious axe `color-contrast` violation in the Pocket details `FICTIONAL` label: foreground `#777777`, background `#070707`, 11px normal text, measured 4.49:1 against the 4.5:1 minimum. This is a real browser finding, not a solved correction. A newer browser retest on current HEAD `e41deb51a5a7d2bfa2e0d2dfaba120c2fb349040` (archive workflow `46916217594`) is still in progress at this snapshot. Mobile emulation is not physical-device testing; full keyboard traversal, screen-reader announcements, audible playback/mute restoration, all Notebook/Save Tools dialog paths and unfamiliar-player pacing remain unverified. The owner-correction ledger must remain open until the outstanding checks record exact browser/device, viewport, commit and evidence. Keep game objects separate from Collection/Museum, Field Impression separate from canonical Notes, and Save Tools scoped to game save only.

Satyam 1 remains outside this vertical slice. Do not substitute it for `photo-02` or merge its documentary trace into the fictional Return Channel.

## 10. Shared machine sound and mute

There is one sound owner: the original application's `window.JIHANKI_AUDIO` in `js/audio.js`. Do not create a game-only audio context, ambient player, mute button or preference.

| CRT / machine state                        | Existing profile |
| ------------------------------------------ | ---------------- |
| Stable Cabinet Yard                        | `idle`           |
| Return Channel / internal service view     | `service`        |
| Close inspection or archive record reading | `reading`        |
| Ordinary archive categories                | `browsing`       |
| Game Pocket / Field Notebook               | `collection`     |

Follow the Sound Designer's shared event mapping: `scene-entered` changes profile without a transition sting or loop restart; `machine-home` restores `idle`; `sound-heard` displays the written response but starts no new field recording; quest completion and bookkeeping remain silent by default.

Carbon Slip retrieval may play the existing `takeOff` + `pickupClose` sequence once on the accepted `obj-carbon-slip` collection event. Do not use `ticket`; that cue is reserved for an actual archive dispense. Sound remains optional and mute-safe.

## 11. Accessibility and pacing

- Keep all original physical selector hit areas, labels, category data and handlers unchanged.
- Every CRT hotspot is a labelled, keyboard- and touch-accessible control. Pointer, touch and keyboard activation must dispatch the same authored action.
- Archive subviews must provide BACK TO TRACE and restore the saved game scene and focus context.
- Do not hijack keyboard or browser controls outside the active CRT interaction context.
- The Return Channel pulse clue is fully described in text.
- Reduced motion preserves scene information, hotspots and focus positions.
- No clue depends on colour alone, audio alone, a timing window, random chance or pixel-perfect pointer placement.
- There is no WAIT action or time-based progression gate.
- Storage failures must be reported honestly; do not imply account sync or server persistence.

**Pacing target:** approximately 5–10 minutes for an unfamiliar first visit, paced by observation rather than waiting. This remains an unmeasured target. Do not add mandatory delays or repetitive actions to force a duration.

## 12. Role handoffs

### Web Developer — player-facing host

1. Keep `index.html` as the sole player-facing application and mount all game-world content inside `#screen-content`.
2. Keep the original cabinet artwork, eight physical selectors, COIN, HOME and MEMORY / PICK UP present.
3. Preserve original selector labels, category data and machine-owned handlers in both game and archive mode. When a category occupies the CRT, provide BACK TO TRACE; do not intercept `.product` clicks.
4. Keep entry contextual: PHOTO → canonical `photo-02` record → FOLLOW RETURN TRACE.
5. In game mode, route physical HOME to `JIHANKI_MACHINE.exitGameMode()` / `EXIT_GAME_MODE`; restore ordinary JIHANKI home and preserve the game save. Keep BACK TO TRACE as the separate return from archive views to the saved game scene.
6. In Return Channel, physical MEMORY / PICK UP opens the game Pocket and must not call archive `dispense()`.
7. In Yard, physical MEMORY / PICK UP collects only a pending Carbon Slip. If already held, stop the event from reaching archive dispense and show an already-held status.
8. If an archive purchase is pending, yield the click to the original archive transaction handler. In ordinary/archive view or maintenance, preserve the original dispense/service handlers. Never interfere with the maintenance `pointerdown` hold.
9. Keep COIN on its original machine-owned credit handler; it is not game currency.
10. Keep the Pocket, Field Notebook, archive collection, purchase receipts and maintenance state logically separate.
11. Keep one shared `window.JIHANKI_AUDIO`; do not add a game-only sound or mute system.
12. Keep `css/layout/jihanki_layout.css` as a measurement reference only; the current live hit areas are rendered through `css/game-action-buttons.css` and the existing `#viewport` scale.
13. Preserve the current `#game-action-buttons` bank and eight `#game-action-1`–`#game-action-8` elements, separate from the eight tall `.product` archive selectors and the COIN/HOME/MEMORY controls.
14. Replace the current visible microtext labels with the owner-approved transparent SVG pictograms specified in §5. Keep complete action names in each native `aria-label` and `title`; use `aria-hidden="true"` and `focusable="false"` on each inline SVG. Preserve the shared scene mapping and dispatch to the same hotspot/panel paths.
15. Keep the bank hidden, `aria-hidden` and disabled outside active game mode, outside the two supported CRT scene states, during maintenance and while an archive record is open. Verify all eight controls in both scenes and confirm the original selectors, transactions, pickup and maintenance remain unaffected.
16. Use the existing 904 × 1656 `#viewport` and `--scale` logic. Do not introduce a separate responsive coordinate system.

### Systems Engineer — game-state API

1. Preserve the public engine API and stable scene/object/quest/action IDs.
2. Keep game inventory, notebook, quest state and save keys isolated from credits, archive collection, receipts, stock and machine view state.
3. Keep `pickup-tray` dispatchable through `performAction("pickup-tray")`; repeated calls must not duplicate the object.
4. Keep engine scene navigation and machine-mode lifecycle separate. The Return Channel's `channel-return` hotspot returns to Yard as an in-game scene transition. Physical HOME is owned by the machine host and must call `JIHANKI_MACHINE.exitGameMode()`; it must not be wired to `returnToStart()`.

### Sound Designer — shared machine audio

1. Preserve the original `window.JIHANKI_AUDIO` owner and shared mute preference.
2. Use existing machine profiles only; do not add another ambient loop or game-only control.
3. Carbon Slip pickup uses the pickup-only cue sequence, never the purchase ticket cue.
4. Prevent duplicate button and engine-event cues.

### QA Engineer — independent verification

1. Treat any separate playable page, iframe or full-page game shell as P0.
2. Verify the cabinet remains visible and functional throughout game scenes and archive views.
3. Verify the eight original selector categories, BACK TO TRACE, contextual PHOTO entry, HOME-to-normal-home exit, COIN and MEMORY / PICK UP.
4. Verify pending archive purchases complete through the original machine handler before game delivery; maintenance long-hold remains available.
5. Verify game object pickup does not change credits, stock, purchase receipts or canonical archive collections.
6. Verify muted Listen progression, notebook separation, keyboard, touch and reduced motion.
7. The eight-button bank now exists in source and has host-test coverage. Independently verify all eight pictograms, full accessible names, both scene mappings, responsive geometry, touch/keyboard focus and parity with in-CRT actions; record screenshots and device/browser details.

## 13. Design acceptance checklist

- [x] The original scene IDs remain stable and are defined as CRT content states.
- [x] Scene data does not ask for a duplicate cabinet image or separate walkable room application.
- [x] The eight physical selectors retain their original labels, categories and machine-owned handlers in archive and game modes.
- [x] Archive categories opened during game mode have a BACK TO TRACE path to the saved game scene.
- [x] Game entry is contextual to canonical PHOTO `photo-02` and FOLLOW RETURN TRACE.
- [x] COIN remains the original archive-credit input and never gates game progress.
- [x] Physical HOME exits game mode to ordinary JIHANKI home via `JIHANKI_MACHINE.exitGameMode()`; game save is preserved. BACK TO TRACE remains the local in-mode return.
- [x] MEMORY / PICK UP retrieves the Carbon Slip only when pending, opens Pocket in Return Channel, and respects archive transaction/maintenance priority.
- [x] Documentary, fictional and interpretive material remain distinct.
- [x] The optional Three Marks investigation requires five conditions, including a seated slip and the cooling relay active at comparison time; switching the relay off invalidates readiness, and the written Listen clue remains sufficient without audio playback.
- [x] The Field Notebook and game reward remain separate from purchase receipts and canonical archive collections.
- [x] The supplied layout geometry and responsive scale contract are documented.
- [x] The eight additional game-action buttons have a complete Yard/Return Channel mapping separate from archive selectors.
- [x] The eight additional physical buttons exist in the current HTML/CSS/host source, with per-scene dispatch and automated host-test coverage.
- [x] Current host/HTML/CSS source renders the scene-specific inline SVG pictograms over transparent action hit areas, suppresses visible microtext and assigns complete accessible names/titles.
- [x] The eight-button bank is a labelled semantic group (role="group", accessible name "Cabinet game actions") and starts hidden/aria-hidden outside active gameplay.
- [x] Pocket details, full Notebook history and Save / Status tools use the existing machine-owned dialog API; compact previews/status remain in the original CRT.
- [x] Successful Save Tools import/reset refreshes the panel and focuses the equivalent new opener; live browser/focus acceptance remains pending.
- [x] QA covers action-bank semantics, compact CRT/dialog placement, accepted/rejected machine-dialog operations, connected-opener focus return, machine close/backdrop/Escape lifecycle, shared-mute interruption and Save Tools focus refresh after import/reset; exact tested-source QA run #228 (`d87f433`) passed 94/94, and archive validator #1471 passed all stages on the same SHA.
- [ ] A real-browser desktop/mobile session verifies control visibility, icons, focus, touch targets and action parity.
- [ ] A real-browser session verifies in-CRT navigation, BACK TO TRACE, HOME, pickup arbitration and archive regression.
- [ ] An unfamiliar-player session uses the [Investigation Comprehension Playtest](INVESTIGATION_COMPREHENSION_PLAYTEST.md) to verify discoverability, clue reasoning, the two archive connections and Notebook revisit value; the 5–10-minute duration remains a target, not an assumed result.

**Design handoff:** This document defines the player experience and content contract. It does not certify browser/device acceptance or an unfamiliar-player session.

### Historical integrated verification snapshot — 2 December 2026 (before the P0 mechanism rework)

The active authored payload is the consolidated `data/game/world.json`. The live payload and the Game Designer specification reconcile as follows:

- Two fictional CRT scene states: `cabinet-yard` (six hotspots) and `machine-interior` / Return Channel (seven hotspots).
- Two fictional game-local objects: `obj-carbon-slip` and `obj-return-rubbing`; both have empty canonical source-record ID lists.
- One optional/discoverable fictional quest: `quest-three-marks`, completed by collecting Carbon Slip, inspecting `relay-plate` and selecting LISTEN at `return-pipe`. The `sound-heard` condition records the accepted interaction, not proof of audible playback; the written pulse response preserves clue accessibility.
- In the Yard scene, `photo-02` (“A single machine under shelter”) remains the documentary entry anchor. The full game world also registers the five canonical Uno-Misaki records used by Memory Weave: `photo-251`, `photo-206`, `daily-2026-07-25`, `sound-12` and `tunnel`. None of those records is evidence for the fictional Three Marks mechanism.
- The live host's `GAME_ACTIONS_BY_SCENE` mapping in `js/game/cabinet-host.mjs` matches the design and owner playtest guide: eight Yard actions and eight Return Channel actions, with Pocket and Notebook available in both scenes. Stable hotspot, object and quest IDs remain unchanged.

No scene, object, quest, archive record, world-data or runtime change was needed in this Game Designer continuation. The feature freeze remains in force.

**Branch and tested-source boundary:**

- Current shared remote branch HEAD at this design update: `a25672b0d8e7020ebc4b2307cf2a9e744575c30c`.
- Latest integrated source and CI-tested HEAD: `7586607f58885b04a1937909956f6dc2caea4fc0`.
- The five commits from `7586607` to `5144adf` touched only Systems/Sound handoffs and the Sound design document. The two QA source commits `4490dd2c16428d22219fd49443de72cdfa9acdd4` and `4e34e8c546e486ab3550ce00ae74153d6a6a5c77` touched only `tests/game-integration.test.mjs`. A further QA documentation commit `a25672b0d8e7020ebc4b2307cf2a9e744575c30c` refreshed the QA handoff, report and owner playtest guide. No game runtime, world data, HTML, CSS or service-worker code changed after the tested source SHA. The new QA factory-contract source assertion has not yet completed an exact-head CI run.

**Latest completed automated and browser evidence on source HEAD `7586607`:**

- QA baseline run **#317 / `46919358894`** completed successfully on Node.js 22. Command: `node --test tests/*.test.mjs`. Result: **112 tests, 110 passed, 0 failed, 0 skipped, 2 tracked TODO**. At that tested SHA, TODOs covered Web-owned ArrowLeft/ArrowRight hotspot-focus cycling and the legacy fake-browser factory assertion. QA has since replaced the latter with a source-level canonical-host assertion verifying engine export, script order and the active host's `JIHANKI_GAME_ENGINE.create()` call; that assertion remains pending CI. Arrow-key hotspot focus remains the outstanding Web-owned TODO.
- Archive/reference workflow **#1588 / `46919358872`** passed JavaScript syntax, sitemap/SEO, focused world/game-core validation (**14/14**) and interface hierarchy/shell geometry. Archive/reference integrity failed at `Media checksum mismatch: media/video/README.txt`; media-manifest validation was skipped. The README/manifest are outside Game Designer ownership.
- The desktop/mobile Chromium job **`143596179549`** in workflow #1588 exercised the contextual PHOTO → `photo-02` → FOLLOW RETURN TRACE path, Yard and Return Channel, Carbon Slip pickup, Pocket details, HOME and save-preserving re-entry at desktop 1440×960 and mobile/touch-emulation 390×844. Extended QA checks also verified sequential Tab access to all eight controls, visible 2px focus rings, Enter activation, target dimensions (36.38×34.92 CSS px desktop; 27.07×25.99 mobile), reduced-motion 0.01ms transition, dialog focus return and hidden/disabled action-bank state after HOME. It reported no horizontal overflow, page errors or failed local requests.
- The Chromium job remains **FAILED** on one serious axe Pocket-details contrast violation: the 11px `FICTIONAL` truth-layer label at `section > ul > li > .crt-game-list-heading > span`, `#777777` on `#070707`, measured 4.49:1 against the 4.5:1 minimum at both viewports. The browser artifact is `jihanki-browser-qa-1588` / `15625469366`. This correction belongs to Web; Game Design must preserve the truth-layer wording and not edit CSS.
- These CI/browser checks are not physical-device, screen-reader, audible-playback or unfamiliar-player acceptance. The three manual acceptance checklist items above remain unchecked.

**Owner-playtest documentation reconciliation:**

- The QA-owned playtest guide has been refreshed to the latest completed QA #317 / archive-browser #1588 evidence while explicitly stating that the newer factory-contract test awaits CI. It retains the canonical entry path, action mapping, machine-owned dialog path, save-only reset keys and non-spoiler 5–10-minute protocol.
- The current Web handoff still contains an older C4 statement that no public machine-dialog adapter is available. That conflicts with the current Systems handoff, live host call to `JIHANKI_MACHINE.openGameDialog/closeGameDialog`, the JH-UI-001 ledger and the playtest guide. Web owns refreshing its handoff; do not revert the integrated adapter.
- The Work Board and Feature Registry still cite an older coordinator audit SHA. The Integration Coordinator alone owns reconciling those shared records and the integration report to the current branch.

The original JH-UI-001 ledger remains authoritative: **C1 IN_PROGRESS, C2 IN_PROGRESS, C3 IN_PROGRESS, C4 IN_PROGRESS, C5 BLOCKED**. No item was marked SOLVED or DEFERRED. JH-DES-001 remains **in-review** pending coordinator/owner reconciliation; JH-DES-002 remains **blocked** pending the project owner's JH-OWN-001 Field Impression include/defer decision. Field Impression is optional interpretive state and is not a required quest condition. Neither optional Field Impression nor the optional cooling-relay / slip-seating actions are prerequisites for the Three Marks discovery.

## Owner-correction reference

The current owner-level HOME lifecycle, action-bank pictogram, CRT visual-system and window-reuse requirements are recorded in [JH-UI-001](../implementation/owner-correction-briefs/JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md). They supersede any earlier wording in this document. The current owner ledger remains **C1 IN_PROGRESS, C2 IN_PROGRESS, C3 IN_PROGRESS, C4 IN_PROGRESS and C5 BLOCKED**; no item is SOLVED or DEFERRED. The latest completed QA baseline on parent HEAD `fcdb90e986b4737436bf5eb2641a2175bb94c63f`, run `46916064134`, reports **112 tests, 110 passed, 0 failed and 2 tracked TODO** (Web arrow-key hotspot navigation and the Systems/integration engine-factory API); focused game tests pass 14/14. Archive/reference workflow `46916064111` fails on `Media checksum mismatch: media/video/README.txt`; its diagnostic suite reports 110 passed, 0 failed and 2 TODO. The desktop/mobile Chromium job in that same workflow fails on the serious Pocket-dialog contrast issue described above. A further archive/browser retest on current HEAD `e41deb51a5a7d2bfa2e0d2dfaba120c2fb349040` (run `46916217594`) is in progress. The browser flow verified the central contextual entry, both scene states, action-bank visibility/names, Carbon Slip pickup, Pocket details close/focus return, HOME and save-preserving re-entry, but it does not constitute full physical-device, screen-reader, keyboard or audio acceptance. C1–C4 therefore remain IN_PROGRESS and C5 remains BLOCKED. Field Impression is implemented as game-local interpretive state, but JH-DES-002 remains blocked on the project owner's JH-OWN-001 include/defer decision. This design refresh does not solve any UI correction.

### Owner-approved P0 gameplay update — 2 December 2026

This section supersedes the Three Marks condition count and optional-operation wording in the historical snapshot above.

- `data/game/world.json` now defines five required comparison conditions: Carbon Slip collected, relay plate inspected, pipe Listen interaction recorded, slip seated, cooling relay active.
- The active game engine rechecks all five conditions at comparison time. A relay switched off after readiness blocks completion until it is switched on again.
- The CRT now shows the current slip, plate, pipe and relay states and gives contextual guidance for missing steps.
- The quest remains optional/discoverable; its internal slip-seating and relay operations are no longer optional if a visitor chooses to complete it.
- Pocket examination is per object. The existing machine window's accessible name follows its visible heading. Game dialog content has its own `css/game-dialog.css` owner; the shared window remains in `css/artifact.css`.
- Relationship definitions are now stored separately by record, place and trail theme while `JIHANKI_RELATIONSHIPS` remains the stable query API.
- Responsive artboard scaling has been extracted from `machine.js` into `js/machine-layout.js`. The remaining stateful machine coordinator extractions are planned, not yet performed.
- Service-worker shell dependencies are generated and content-fingerprinted; the bounded runtime cache uses the same release namespace.

**Verification boundary:** automated regression assertions and validator rules were added/updated with these changes, but no fresh GitHub Actions run has been returned for the current branch HEAD, and no real browser/device, assistive-technology, physical cabinet or unfamiliar-player acceptance has been completed on this reworked source. Do not treat the historical QA results above as evidence for the new mechanic.

## 14. Role of Cabinet Yard in the integrated art game

Cabinet Yard is the first authored investigation in JIHANKI's one continuous art-game experience. It is not a separate game product, an optional app attached to the archive or a destination that visitors reach after leaving the machine.

Its purpose is to demonstrate how an actual archive encounter can deepen into exploration:

1. The visitor reaches the encounter through the existing JIHANKI machine and its archive/navigation systems.
2. A canonical record, place, sound, receipt or relationship provides the entry point.
3. The scene presents an authored spatial or operational context inside the existing CRT.
4. Physical machine controls and existing archive functions remain usable.
5. The visitor inspects the canonical source through the existing artifact viewer where detail is needed.
6. Relationships, geography, chronology, listening, collection and receipts remain available as meaningful ways to continue.
7. Game state records fictional objects, investigation conditions and scene progress without changing the archive record or purchase ledger.
8. The visitor can return to the prior trace or ordinary JIHANKI home without losing progress.

The vertical slice should prove that the game uses the archive rather than merely linking to it. At minimum, it should connect one actual source record, one evidence-aware relationship, one machine interaction, one discovered game object, one receipt or trace, and one visitor-visible consequence.

**Current slice evidence:** canonical photo-02 is the documentary anchor. The existing archive relationship engine resolves inbound metadata.related edges from photo-107, photo-113 and photo-131 to photo-02 as typed related-record connections, and the normal record viewer renders them as related-record cards. The descriptions support a recurring vending-machine image thread: photo-113 recalls similar illuminated machines in the first-night SAIKONEON photographs; photo-131 extends the imagery from forest roads to an anonymous roadside canopy; photo-107 records a remembered vending-machine purchase. These are thematic/source-described relationships, not evidence that the photographs depict one physical machine or the same location. The visitor's trace route remains PHOTO → photo-02 → FOLLOW RETURN TRACE inside the original machine. Physical MEMORY / PICK UP retrieves the fictional Carbon Slip; the optional five-condition mechanism investigation can add the fictional Return-Channel Rubbing to the game Pocket/Field Notebook. Neither game object is a canonical archive record. The in-machine FOLLOW RETURN TRACE route is a contextual trace path, not a claim that a separate curated Memory Trace entity is registered for this slice; the existing Satyam 1 Memory Trace refers to different source IDs and remains outside this encounter.

All text and content follow the five rules in the Art Game Design Bible and Development Milestones: show material before interpreting it; distinguish documentary, recollection, interpretation and fiction; reserve machine voice for machine communication; make connections concrete; reward attention rather than completionism.

Cabinet Yard is successful when a visitor feels they have explored a part of JIHANKI itself, and when the archive remains present in every step—not when the visitor feels they have entered a second application.

## Owner-correction briefs — current owner decisions and verification

Before using this document as the basis for a new task, implementation, design revision or QA pass, read the [Owner-Correction Briefs index](../implementation/owner-correction-briefs/README.md) and inspect every relevant brief. These briefs collect explicit owner findings from review of the integrated application, including bugs, incorrect UI/design, confusing interactions and implementation suggestions. A relevant brief supersedes conflicting older instructions or assumptions in this document. Record related brief/item IDs in the task and handoff. Track resolution in the original brief; mark an item SOLVED only after the requested change is actually implemented and verified at an exact commit SHA. For UI/interaction changes, include representative real-browser/device evidence. Do not mark a defect solved from documentation edits or automated tests alone.

## M2 mechanism design decision — 3 December 2026

The Three Marks mechanism is a **fictional, deterministic contact-and-release system** authored for the game. It is not represented as historical machine engineering or documentary archive knowledge.

### Causal model

The mechanism has two independent controls:

- **Cooling relay / power:** OFF stops the vibration; ON supplies the vibration needed for the paper contacts to register. Power is necessary but is not the solution.
- **Cycle selector / rhythm:** STEADY keeps pressure across all marks; THREE / REST applies three separate contacts, then releases the paper during a pause.

The player receives three connected pieces of evidence: the relay plate has three contact marks; the Carbon Slip has three matching cuts; the return pipe repeats three pulses followed by a pause. The player must connect one pulse to each contact and the pause to release/reset.

### Outcomes

| State                                                               | Observable result                                                          | Progress                                                                           |
| ------------------------------------------------------------------- | -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------- |
| Missing evidence, unseated slip or cooling OFF                      | Comparison is incomplete; feedback names the missing evidence or operation | No completion                                                                      |
| Cooling ON, slip seated, prerequisites ready, selector STEADY       | Continuous pressure makes one blurred band across the three contacts       | Accepted test, no reward; reversible                                               |
| Cooling ON, slip seated, prerequisites ready, selector THREE / REST | Three distinct contact impressions, followed by a release gap              | Complete; fictional Return-Channel Rubbing preserved in game-local Notebook/Pocket |

The selector and cooling state are separate saved flags. A wrong comparison does not damage the slip or lock the mechanism. The correct state can be tested again after any reversible change. Written/visual clues and state readout are authoritative; sound playback is optional.

### Action-bank dependency adjustment

The Return Channel's button_6 is CYCLE, replacing the earlier inert control mapping so the new mechanism can be operated through the existing physical game-action bank. Button_5 is scene-specific: THREADS opens the Uno-Misaki archive relationship table in Yard, while COMPARE invokes the Three Marks comparison in Return Channel. Both actions remain available only in the scene where they have an authored destination. The active world, schema and engine no longer expose WAIT. All eight original archive selectors and the measured round-control geometry remain unchanged. Automated control-state and browser checks cover this mapping; physical-device ergonomics and assistive-technology acceptance remain open.

## M11.5 — First-time physical-control comprehension

The fixed eight-verb bank is implemented as a candidate on PR #23. Its human-facing acceptance is not inferred from source or browser automation. Run the dedicated [M11 Physical-Control Comprehension Study](research/2026-12-06-JIHANKI-M11-PHYSICAL-CONTROL-COMPREHENSION.md) and use its [anonymous session record](research/2026-12-06-JIHANKI-M11-PHYSICAL-CONTROL-SESSION-RECORD-TEMPLATE.md) before proposing another remap or visual treatment.

The study covers round-bank discovery and grouping, all eight verbs in Cabinet Yard, Return Channel and Memory Weave, Context hub findability, disabled-state feedback, RETURN / HOME / BACK TO TRACE distinctions, input accessibility and actual physical ergonomics where real hardware exists. It is a protocol only; no participant result is recorded here.

Do not show moderator-only target mappings before the uncoached phase. Preserve the original eight archive selectors and machine-owned COIN, HOME and MEMORY / PICK UP. The current PR candidate and automated evidence do not close outstanding owner/physical-device gates in JH-UI-001.

---

## Current archive integration appendix — Memory Weave (3 December 2026)

The active world now contains the separate `memory-weave` scene inside the existing CRT. It is entered from Cabinet Yard through the THREADS action. This scene is not a new browser page, cabinet panel, physical-control bank, or replacement for Yard / Return Channel.

It references five canonical records through stable IDs:

- `photo-251` — Uno-Misaki Tunnel portal photograph;
- `photo-206` — illuminated tunnel interior photograph;
- `daily-2026-07-25` — dated field diary;
- `sound-12` — bicycle-bell recording;
- `tunnel` — audiovisual work.

Two authored connections are available after the player has opened every endpoint:

1. `uno-misaki-two-views` — documentary connection between `photo-251` and `photo-206`, establishing two views of the same named tunnel during the same visit. It does not establish capture order or an exact route.
2. `uno-misaki-field-to-work` — interpretive connection between `daily-2026-07-25`, `sound-12` and `tunnel`. It connects a dated visit, a specific bicycle-bell recording and a later audiovisual work; it does not prove the bell is audible in the finished video.

The active engine gates connection confirmation on viewed canonical endpoints, makes repeat confirmation idempotent, persists the confirmed ID, and creates a game Field Notebook entry with sourceRecordIds and the connection's truth layer. This is game-local visitor state. It does not alter the canonical archive, archive Collection, credits, stock, or transaction receipts.

This implementation is now the baseline for design review. The remaining acceptance is whether a first-time visitor can discover the THREADS route, understand why each source is required, explain the documentary/interpretive distinction and its caveats, and revisit the resulting Notebook entry. Do not design another archive thread until this has been tested.

## Physical archive bays as investigation surfaces — unified navigation extension

The eight rectangular archive bays remain the canonical category selectors; the eight round controls remain the fixed game verbs. The two sets have different jobs and must not be remapped into one another.

During an active game trace, the archive bays also expose a small **evidence-tray layer**:

- PHOTO carries the Return Channel entry photograph and the two Uno-Misaki tunnel photographs.
- NOTES carries the 25 July field diary.
- SOUND carries the Uno-Misaki bicycle-bell recording.
- VIDEO carries the TUNNEL audiovisual work.
- UTAU, DOCS/TEXT and MUSIC/PERF remain ordinary archive bays unless a future authored investigation explicitly references canonical records in those categories.

The bay's small physical label reports its relevant source count and read progress. Selecting a bay opens its normal archive category list, augmented with a compact trace summary and READ / UNREAD markers on the relevant canonical records. Opening a record uses the existing artifact viewer; its return control goes back to the same physical bay, not directly to the CRT scene. The bay's progress updates from the game save's viewed-record IDs.

This is a navigation and evidence-discovery layer, not a second archive. It does not duplicate records, add a credit cost, change stock, create synthetic source IDs or alter the canonical archive, Collection, Museum, receipts or transaction ledger. Bays with no source records for the current world continue to browse normally.

The round controls carry their permanent verb text directly beneath their pictograms. The CRT no longer spends two small lines repeating all eight verbs; it gives a short reminder that the labelled round controls are the action bank. This keeps the hierarchy physical and gives the CRT more room for scene-specific evidence, progress and next-action guidance.

The expected return path is:

1. Select a physical archive bay (for example PHOTO).
2. Choose a relevant canonical source from that bay's ordinary archive list.
3. Read it in the existing artifact window.
4. Use BACK TO PHOTO SLOT to continue with the same category and its updated evidence state.
5. Use the separate BACK TO TRACE control to return to the current game scene.

The browser regression exercises this return chain and checks that the PHOTO tray advances from 0/3 to 1/3 after opening photo-02. This automated coverage is not a substitute for first-time-player comprehension or physical-device ergonomics testing.
