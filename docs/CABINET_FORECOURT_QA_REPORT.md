# JIHANKI — Cabinet Forecourt QA Report

**Date:** 1 December 2026  
**Role:** QA Engineer  
**Target branch:** `docs/art-game-direction-and-milestones`  
**Latest branch head before this report update:** `6d390fa3a77f2e8de20be5b6b47b6b0cf7ec5c4e`  
**Latest QA-tested source snapshot:** `28eba61cffd89e9d4313df5b90b5bd3b55377489`  
**PR #18:** open, draft, unmerged  
**Branch comparison at inspection:** 111 commits ahead, 2 behind `main`  
**Deployment:** none initiated

## 1. QA verdict

**The original P0 standalone-game architecture failure is resolved in the latest inspected implementation.** The game is now hosted by the original JIHANKI application and renders in the original CRT content surface. The existing cabinet remains the persistent environment.

The QA baseline and archive validator both passed at the latest code-and-test commit:

- QA baseline run **#73**, run ID `46678544875`, commit `28eba61cffd89e9d4313df5b90b5bd3b55377489`: **76 passed, 0 failed, 0 TODO, 0 skipped**.
- Archive validator run **#1262**, run ID `46678544909`, same commit: **success** across syntax, game world/state, interface hierarchy, archive/relationship/local-asset integrity and media-manifest checks.
- Archive validator run **#1263**, run ID `46678775878`, branch head `5b19b7aedb6b89f143e95e90611fd42f5598f386`: **success**.
- Archive validator run **#1264**, run ID `46679074183`, commit `b457f9cca73ec67e863ff516539f36a841a8139f`: **success**.
- Archive validator run **#1265**, run ID `46679214767`, commit `6d390fa3a77f2e8de20be5b6b47b6b0cf7ec5c4e`: **success**.

The commits after QA run #73 changed QA reports/handoff documentation only. The tested runtime and test source at `28eba61` remain unchanged through the latest inspected branch head.

This is a **source-level and automated acceptance pass**, not a completed real-browser release sign-off. Desktop/mobile visual behaviour, physical touch input, screen-reader operation, actual audio playback and an unfamiliar-player session still require execution against a browser build.

## 2. Machine-host architecture verified

At the latest inspected runtime snapshot:

- `index.html` is the sole playable application entry point.
- The original cabinet shell, machine artwork, CRT, selector bank, COIN, HOME and MEMORY / PICK UP controls remain in `index.html`.
- The CRT renderer mounts in the existing `#screen-content` surface.
- The Systems-owned engine scripts load in the documented order: conditions, state, save, engine; the module adapter `js/game/cabinet-host.mjs` then initializes the host integration.
- `game.html` is a compatibility redirect to `index.html`, not a playable game page or separate shell.
- The service worker no longer precaches `game.html` or the former standalone `css/game.css`; the CRT game stylesheet is part of the integrated shell.
- The game module graph does not navigate the browser to a separate scene/application.

The contextual entry is within the original archive: the visitor opens PHOTO, opens canonical documentary record `photo-02`, then uses **FOLLOW RETURN TRACE** in that record viewer. The CRT changes in place; there is no generic standalone launch screen or external route.

## 3. Existing machine controls and archive integration

QA revised the tests to follow the latest Game Designer specification in `docs/CABINET_FORECOURT_GAME_DESIGN.md` §§3–6. This supersedes an earlier proposal in which the physical selectors would have been relabelled as puzzle controls.

### Eight selectors

The eight physical selectors retain their existing labels, IDs, categories and machine-owned click handlers in both ordinary archive and game mode:

| Selector | Label / category |
| --- | --- |
| `#video` | VIDEO / `video` |
| `#photo` | PHOTO / `photo` |
| `#note` | UTAU / `utau` |
| `#yokai` | DOCS / `text` |
| `#music` | MUSIC / `music` |
| `#sound` | SOUND / `sound` |
| `#text` | NOTES / `text-index` |
| `#other` | PERFORMANCE / `performance` |

The original `js/machine.js` handler still reads each button's `data-category` and calls `showCategory(category)`. The game adapter does not replace or intercept these selector clicks. When an archive category occupies the CRT during game mode, the host provides **BACK TO TRACE** to restore the prior game scene; it may also provide a separate Game Field Notebook action without replacing canonical Notes.

### COIN

COIN remains owned by the original machine handler, which continues to call `acceptCoin("physical")`. The game adapter does not bind or intercept the coin button. Credits remain archive credits and are not a game currency, quest condition or progression key.

### HOME

During game mode the physical HOME handler calls `engine.returnToStart()`, ensures the machine remains in its game presentation, and renders the returned `cabinet-forecourt` scene in the existing CRT. It does not reset the game save or navigate away. Outside game mode, the original HOME-to-archive-home path remains available.

### MEMORY / PICK UP

The latest adapter differentiates the physical control by machine/game state:

- Ordinary archive mode and maintenance/service state pass through to the original machine behaviour.
- While in Return Channel, MEMORY / PICK UP opens the game-local POCKET panel in the CRT.
- In Forecourt, a pending Carbon Slip can be collected through the physical pickup control by dispatching the authored `pickup-tray` action.
- If the Carbon Slip is already held, the adapter consumes the game-mode pickup event and announces that it is already retrieved rather than falling through to archive dispense.
- A pending archive transaction takes priority; the game adapter yields instead of combining two deliveries.
- The original maintenance `pointerdown` long-hold path remains in `js/machine.js`.
- The CRT pickup hotspot only communicates that the slip is waiting and can focus the physical control; it does not collect the item itself.

The game item remains in the game save. It does not decrement archive stock, spend credits, create a purchase receipt or enter the canonical archive collection.

## 4. Test coverage and results

### QA baseline run #72

Run ID: `46678358184`  
Commit: `09c7434e5030aeb26a78c90da0a8fb8a9b0a6f7e`

| Result | Count |
| --- | ---: |
| Total tests | 76 |
| Passed | 76 |
| Failed | 0 |
| TODO | 0 |
| Skipped | 0 |

The baseline includes the original archive interaction/state checks, collection persistence checks, game state/save integration regression checks, soundscape handoff checks and machine-host architecture assertions.

The dedicated machine-host assertions now cover:

1. Original cabinet artwork and CRT surfaces remain in the canonical entry document.
2. All eight selectors plus COIN, HOME and pickup controls remain present.
3. `index.html` does not launch a separate game page, shell or iframe.
4. `game.html` cannot be used as a separate playable destination.
5. The service-worker shell does not precache the standalone page or game-only stylesheet.
6. The in-CRT game adapter is present in the canonical module graph and loads after the engine.
7. The original machine owns archive selector and COIN handlers.
8. Archive selectors keep their original labels and categories during game mode.
9. BACK TO TRACE restores the game scene when archive content temporarily occupies the CRT.
10. HOME returns to the stable Forecourt while preserving game state.
11. Pickup arbitration distinguishes game delivery, already-held object, Return Channel Pocket, archive transactions and maintenance.
12. Game-world transitions do not use browser navigation.
13. Contextual entry occurs through canonical `photo-02` and FOLLOW RETURN TRACE.

The legacy fake-DOM game harness remains only as regression coverage for reusable game state/save behaviour. Its pass status is not presented as proof of real browser rendering.

### Archive validator run #1260

Run ID: `46678358453`  
Commit: `09c7434e5030aeb26a78c90da0a8fb8a9b0a6f7e`  
Result: **success**.

All workflow steps passed: JavaScript syntax; Cabinet Forecourt world/game-state validation; interface hierarchy and shell geometry; archive, relationships and local assets; media manifest.

## 5. QA-owned changes in this correction round

- `tests/machine-host-architecture.test.mjs`: P0 machine-host and current control-contract acceptance tests. The selector/HOME assertions were revised after the Game Designer clarified that physical selectors remain archive navigation and HOME always returns to stable Forecourt while game mode is active.
- `docs/CABINET_FORECOURT_PLAYTEST_GUIDE.md`: the control audit now follows the latest selector, COIN, HOME and MEMORY / PICK UP rules in the Game Designer's §§3–6. It no longer instructs testers to expect game-specific labels on the physical selectors.
- `docs/CABINET_FORECOURT_QA_REPORT.md`: this report.
- `docs/CABINET_FORECOURT_QA_HANDOFF.md`: role handoff and browser verification conditions.
- Earlier workflow work in `.github/workflows/qa-baseline.yml`: triggers QA when the canonical entry, game adapter, cabinet/runtime integration, CSS, service worker, Systems engine, world/schema data or soundscape contract changes.

No QA changes were made to Web Developer-owned runtime or UI files, Systems-owned engine/state files, Game Designer-owned design/world files or Sound Designer-owned sound configuration.

## 6. Real-browser verification still required

No real-browser screenshot or interactive browser session was performed in this QA pass. The automated Node/fake-DOM and source-level checks do not prove:

- the original cabinet remains correctly composed and visible across actual desktop and mobile viewports;
- CRT content is correctly clipped, scaled and scrollable within the physical display area;
- all pointer and touch targets respond correctly on real devices;
- keyboard focus order and screen-reader announcements are understandable in the actual rendered DOM;
- actual audio playback, mute persistence and browser autoplay permissions behave as expected;
- a first-time visitor discovers the contextual photo-02 entry, archive return, Carbon Slip pickup and optional discovery without coaching.

The updated collaborator playtest guide contains the specific machine control matrix and 5–10-minute unfamiliar-player protocol. It should be run against a real browser build before the overall project owner accepts the slice.

## 7. Cross-agent handoff

### Web Developer

The source-level architecture and machine-control assertions are green. Next perform real-browser integration verification: inspect the cabinet/CRT geometry at desktop and narrow mobile widths; exercise PHOTO → `photo-02` → FOLLOW RETURN TRACE; test archive selectors and BACK TO TRACE; test HOME from Return Channel and subviews; test pickup ownership with archive transaction and maintenance states; confirm no duplicate audio cues and no console errors.

### Systems Engineer

The current public engine API is loaded from the canonical application. Keep engine scene/save state separate from archive transactions and collection. Any API or save migration change must continue to run the host and persistence tests.

### Game Designer

The latest approved design has been reflected in QA. In particular, the eight physical selectors retain their archive-category meanings; hotspots carry scene interactions; COIN remains an archive credit; HOME calls the stable engine return; MEMORY / PICK UP is context-sensitive. QA will use the latest handoff as the source of truth if this design changes again.

### Sound Designer

The shared machine audio contract remains tested through the Sound Designer's current soundscape metadata and the original audio owner. Progression remains readable without sound; real playback and mute persistence still require browser/device verification.

## 8. Branch and release state

- Latest PR head at report preparation: `28eba61cffd89e9d4313df5b90b5bd3b55377489`.
- PR #18 remains open and draft.
- Branch comparison: 107 commits ahead and 2 behind `main`.
- No merge, deployment, reset, force-push or main-branch repair was performed.
- The earlier two accidental QA-only commits on `main` remain the previously disclosed owner-controlled history issue; QA has not attempted to rewrite or revert that history.

**QA conclusion:** the machine-host architecture and current source-level control contract pass the automated gate (76/76). Overall Cabinet Forecourt acceptance remains pending real-browser, accessibility, responsive-device and unfamiliar-player verification.
