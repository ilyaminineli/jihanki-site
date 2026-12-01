# Game Designer Handoff — Machine-Hosted Cabinet Forecourt

**Role:** Game Designer  
**Branch:** `docs/art-game-direction-and-milestones`  
**Latest shared branch inspected before this correction:** `160ae89941dfb0c059e6dad2c7f1b6cb03f31881`  
**Status:** Design/data aligned to the integrated cabinet host and current QA contract  
**Owned paths:** `data/game/world.json`, `docs/CABINET_FORECOURT_GAME_DESIGN.md`, this handoff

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

### `docs/CABINET_FORECOURT_GAME_DESIGN.md`

- Corrected the selector contract: all eight original archive labels/categories and machine-owned handlers remain active in game mode.
- Defined BACK TO TRACE for returning from archive categories temporarily displayed in the CRT.
- Corrected HOME to the single `engine.returnToStart()` operation that displays Forecourt while retaining game mode and saved progress.
- Kept COIN machine-owned and archive-only.
- Documented MEMORY / PICK UP for pending Forecourt Carbon Slip, Return Channel Pocket, already-held suppression, pending transaction priority and maintenance pass-through.
- Kept Pocket, Field Notebook, inventory, quest state and rewards separate from canonical archive records, collections and purchase receipts.

### `docs/CABINET_FORECOURT_GAME_DESIGN_HANDOFF.md`

Updated this role handoff with the inspected host, current QA contract and verification boundary.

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

### Systems Engineer

Preserve `returnToStart()` as the progress-preserving return to `cabinet-forecourt`. Keep game inventory, notebook, quest flags and saves separate from archive records, collections, stock, credits and receipts. Preserve stable scene, object, spot, action and condition IDs.

### Sound Designer

Keep `window.JIHANKI_AUDIO` as the only sound owner and preserve the shared mute preference. Use existing machine sound profiles. Carbon Slip uses the pickup-only sequence, never the archive ticket cue. Avoid duplicate physical-control feedback.

### QA Engineer

Current machine-host tests cover original selector categories, BACK TO TRACE, the single HOME return, COIN ownership, pickup arbitration and contextual PHOTO entry. Complete visual desktop/mobile, keyboard/touch, screen-reader, actual-audio and unfamiliar-player playtests before release sign-off.

## 7. Verification and limits

### Automated checks inspected

- QA baseline run **#73**, run ID `46678544875`, commit `28eba61cffd89e9d4313df5b90b5bd3b55377489`: **76 passed, 0 failed, 0 TODO, 0 skipped**.
- Archive validator run **#1262**, run ID `46678544909`, same commit: **success** across JavaScript syntax, world/state validation, interface hierarchy, archive/relationship/local-asset integrity and media-manifest checks.
- Archive validator run **#1263**, run ID `46678775878`, branch head `5b19b7aedb6b89f143e95e90611fd42f5598f386`: **success**. The intervening change was QA report documentation only; runtime and QA test source were unchanged.

The QA baseline includes 17 machine-host architecture assertions together with archive, game-state/save, collection and soundscape regression checks. The QA report is `docs/CABINET_FORECOURT_QA_REPORT.md`.

### Not performed by this role

- No local checkout or local `git status`; remote GitHub files and commits were inspected and updated directly.
- No real-browser screenshot or manual desktop/mobile session.
- No physical touch-device, screen-reader or keyboard playtest.
- No verification of audible playback on a browser/device.
- No unfamiliar-player session or measured 5–10-minute pacing test.

No merge or deployment was performed. The project owner retains final acceptance authority.
