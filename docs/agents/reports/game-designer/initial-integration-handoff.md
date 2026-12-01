# Game Designer Handoff — Machine-Hosted Cabinet Forecourt

**Role:** Game Designer  
**Branch:** `docs/art-game-direction-and-milestones`  
**Latest shared branch inspected before this correction:** `160ae89941dfb0c059e6dad2c7f1b6cb03f31881`  
**Status:** Design/data aligned to the integrated cabinet host and current QA contract  
**Owned paths:** `data/game/world.json`, `docs/design/CABINET_FORECOURT_GAME_DESIGN.md`, this handoff

## 1. Owner decision applied

**JIHANKI itself is the game. The original vending machine is the persistent world and the only player-facing host.**

All game scenes render inside the original `#screen-content` CRT. The physical cabinet and original controls remain. `game.html` redirects to `index.html`; it is not the playable destination. Entry is contextual: **PHOTO → canonical `photo-02` → FOLLOW RETURN TRACE**.

## 2. Current implementation inspected

- `index.html` is the sole player-facing application and loads the Systems engine plus `js/game/cabinet-host.mjs`.
- The host mounts game scenes and panels inside the existing CRT.
- All eight physical selectors retain their original visible labels, IDs, category data and machine-owned click handlers in archive and game mode. The host does not intercept selector clicks. Archive categories remain available; **BACK TO TRACE** restores the active game scene after an archive category temporarily occupies the CRT.
- Canonical PHOTO record `photo-02` provides the contextual **FOLLOW RETURN TRACE** action.
- Physical HOME in game mode calls `engine.returnToStart()`, keeps the visitor in game presentation and renders `cabinet-forecourt`. It does not exit game mode, clear progress or navigate away. Outside game mode, the original machine HOME path remains.
- COIN remains owned by `js/machine.js` and calls the original accepted-credit path; it is not game currency.
- MEMORY / PICK UP is state-aware:
  - ordinary archive mode and maintenance/service pass through to the original machine handler;
  - Return Channel opens the game-local POCKET panel;
  - Forecourt collects only a pending Carbon Slip through `engine.performAction("pickup-tray")`;
  - if the Carbon Slip is already held, the host suppresses another dispense and displays an already-retrieved message;
  - if an archive purchase is pending, the host yields without consuming the event, allowing the original machine dispense handler to proceed;
  - the original maintenance `pointerdown` long-hold remains in `js/machine.js`.
- Game inventory, quest flags and notebook discoveries remain in the Systems game-save domain. Carbon Slip is not an archive collection item, receipt or stock change.
- `window.JIHANKI_AUDIO` remains the one shared sound owner.

- The supplied `css/layout/jihanki_layout.css` is present in the branch (introduced by commit `160ae89941dfb0c059e6dad2c7f1b6cb03f31881`). It records the 904 × 1656 machine canvas, slot/lamp geometry and a separate 4×2 bank of eight 62.76 × 60.24 buttons at x=126/282/437/593 and y=883/1213.
- The current `index.html` does not link that file or contain the additional eight button elements. Its existing eight `.product` controls remain the archive selectors.
- The file is a measurement export rather than complete executable CSS (no selectors or braced rules; the image URL is the placeholder `url(.png)`). The Web Developer must translate it into the real stylesheet and DOM; it must not be linked directly as finished CSS.
- The existing page scales the single 904 × 1656 `#viewport` using its inline `--scale` calculation. The new controls must inherit that scale and coordinate space.

This is source inspection and automated verification, not a real-browser visual/device playtest.

## 3. Files changed by the Game Designer

### `data/game/world.json`

- Preserved the world ID, both scene IDs, all existing hotspot IDs, object IDs, quest ID and canonical source reference `photo-02`.
- Kept `environment: "crt-forecourt"` and `environment: "crt-return-channel"` as CRT content states.
- Updated world/scene orientation to match contextual PHOTO entry, original archive selectors, BACK TO TRACE, physical Carbon Slip pickup, Return Channel Pocket and stable HOME return.
- Kept Carbon Slip and Return-Channel Rubbing fictional and outside canonical archive data.
- Preserved the optional Three Marks conditions: collect Carbon Slip, inspect `relay-plate`, select Listen at `return-pipe`.
- Retained the written pulse response; actual audio playback is not required for progression.
- Preserved optional `slip-slot` use and `cooling-switch` operation.

### `docs/design/CABINET_FORECOURT_GAME_DESIGN.md`

- Corrected the selector contract: all eight original archive labels/categories and machine-owned handlers remain active in game mode.
- Defined BACK TO TRACE for returning from archive categories temporarily displayed in the CRT.
- Corrected HOME to the single `engine.returnToStart()` operation that displays Forecourt while retaining game mode and saved progress.
- Kept COIN machine-owned and archive-only.
- Documented MEMORY / PICK UP for pending Forecourt Carbon Slip, Return Channel Pocket, already-held suppression, pending transaction priority and maintenance pass-through.
- Kept Pocket, Field Notebook, inventory, quest state and rewards separate from canonical archive records, collections and purchase receipts.

### `docs/agents/reports/game-designer/initial-integration-handoff.md`

Updated this role handoff with the inspected host, current QA contract and verification boundary.

### `css/layout/jihanki_layout.css` — supplied layout reference

The design document treats this file as the geometry source for the new game-action bank, slot/lamp arrays and fixed-canvas coordinates. Its dimensions are recorded and mapped to scene actions, but the CSS export itself is not modified by the Game Designer.

## 4. Previous work salvaged

- Both connected original scene IDs and all stable scene/spot/action identifiers.
- Canonical documentary archive record `photo-02`; source data and media are not duplicated.
- Fictional Carbon Slip and Return-Channel Rubbing.
- Optional Three Marks discovery and deterministic three-condition completion logic.
- Optional slip-slot interaction and cooling relay.
- Written equivalent of the return-pipe pulse clue.
- Game-local persistence, inventory and Field Notebook concepts.
- Documentary, fictional and interpretive truth-layer separation.
- Systems engine API and shared machine-audio ownership.

No source archive record, source media, original selector markup, archive transaction, collection, receipt or maintenance code was modified by this role.

## 5. Delivered interaction contract

### Additional eight-button bank — designed, not yet implemented

The new physical bank is separate from the original eight archive selectors:

- Forecourt: button_1 FACE; button_2 PHOTO/photo-02; button_3 LISTEN; button_4 SEAM; button_5 WAIT; button_6 STATUS; button_7 POCKET; button_8 NOTEBOOK.
- Return Channel: button_1 RELAY; button_2 PIPE; button_3 USE SLIP; button_4 COOLING; button_5 COMPARE; button_6 WAIT; button_7 POCKET; button_8 NOTEBOOK.

The functions reuse existing scene hotspots and panels. The physical buttons are inactive outside game mode. The current source does not render them yet, so implementation and tests remain Web/QA work.

- **PHOTO → `photo-02` → FOLLOW RETURN TRACE** changes only the existing CRT contents.
- Original archive selectors remain live during game mode. The existing machine handler opens the requested category.
- **BACK TO TRACE** returns to the saved game scene after temporary archive browsing.
- **COIN** uses the original machine-owned accepted-credit handler; it is not game currency.
- **HOME** in game mode calls `engine.returnToStart()`, keeps game mode active and displays stable `cabinet-forecourt`; it does not reset saves or navigate.
- **MEMORY / PICK UP** in Forecourt collects a pending Carbon Slip; in Return Channel it opens the game Pocket; already-held state suppresses a second dispense; pending archive purchases and maintenance take priority.

The Three Marks quest remains optional and fictional. It requires exactly three conditions: collect Carbon Slip, inspect `relay-plate`, and select LISTEN at `return-pipe`. The `sound-heard` condition records the accepted Listen interaction, not proof that a person physically heard audio. The pulse clue is also written in the CRT. Seating the slip and operating the cooling relay remain optional.

## 6. Cross-role dependencies

### Web Developer

Preserve the current in-CRT mount, original selector ownership, BACK TO TRACE action, contextual PHOTO entry, stable HOME return, pickup arbitration and shared machine controls. The current adapter source matches these design contracts; remaining visual/device verification is not complete.

Additionally implement the eight new game-action buttons from `css/layout/jihanki_layout.css` using the exact coordinate/scale contract and mappings in the design document. Keep them separate from the original archive selectors. Add visible legends and accessible names, route them to the same engine hotspot/panel actions as the in-CRT controls, and keep the bank inactive outside game mode. Add tests for the eight controls in both scenes while preserving archive, coin, receipt, pickup and maintenance regressions.

### Systems Engineer

Preserve `returnToStart()` as the progress-preserving return to `cabinet-forecourt`. Keep game inventory, notebook, quest flags and saves separate from archive records, collections, stock, credits and receipts. Preserve stable scene, object, spot, action and condition IDs.

### Sound Designer

Keep `window.JIHANKI_AUDIO` as the only sound owner and preserve the shared mute preference. Use existing machine sound profiles. Carbon Slip uses the pickup-only sequence, never the archive ticket cue. Avoid duplicate physical-control feedback.

### QA Engineer

Current machine-host tests cover original selector categories, BACK TO TRACE, the single HOME return, COIN ownership, pickup arbitration and contextual PHOTO entry. After Web implements the new button bank, add coverage for all eight controls in both scenes. Complete visual desktop/mobile, keyboard/touch, screen-reader, actual-audio and unfamiliar-player playtests before release sign-off.

## 7. Verification and limits

### Automated checks inspected

- QA baseline run on branch head `e4a293a022f2aa852b4a36d645555b191707968b`, run ID `46680892057`: **76 passed, 0 failed, 0 skipped, 0 TODO**.
- Archive validation on the same branch head, run ID `46680891937`: **success**.
- The QA baseline covers the current 17 machine-host architecture assertions plus archive, game-state/save, collection and soundscape regression tests.
- These passing checks do **not** validate the additional eight-button bank: the current HTML has no elements for it, and the host has no bindings for it. Its geometry and mapping are now documented as a Web/QA implementation dependency.

### Source-level layout inspection

- Confirmed `css/layout/jihanki_layout.css` is present in the branch and records a 904 × 1656 canvas, archive slot/lamp geometry and eight additional physical button hit areas.
- Confirmed `index.html` uses the existing responsive `--scale` contract and does not yet load `jihanki_layout.css` or render the additional eight buttons.
- Confirmed the supplied layout file is a measurement export, not complete executable CSS; it has no selector/rule blocks and includes the placeholder `url(.png)`.

### Not performed by this role

- No local checkout or local `git status`; remote GitHub files and commits were inspected and updated directly.
- No real-browser screenshot or manual desktop/mobile session.
- No physical touch-device, screen-reader or keyboard playtest.
- No verification of audible playback on a browser/device.
- No unfamiliar-player session or measured 5–10-minute pacing test.
- No implementation of the additional eight physical buttons; Web Developer owns that code change and QA owns its acceptance.

No merge or deployment was performed. The project owner retains final acceptance authority.
