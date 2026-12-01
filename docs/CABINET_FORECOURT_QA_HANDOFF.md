# JIHANKI — QA Role Handoff: Machine-Hosted Cabinet Forecourt

**Role:** QA Engineer  
**Target branch:** `docs/art-game-direction-and-milestones`  
**Branch head before this handoff update:** `cb339986aaa3769cf64f2d792fb3f49d1cecc02c`  
**Branch comparison:** 112 commits ahead, 2 behind `main`  
**PR #18:** open, draft, unmerged  
**Canonical player application:** `index.html`  
**Game CRT surface:** `#screen-content`  
**QA status:** automated machine-host acceptance gate passed; real-browser sign-off pending.

## 1. Acceptance result

The owner correction is reflected in the current source and QA contract: JIHANKI remains one application hosted by the original vending-machine cabinet. The game renderer mounts inside the original CRT. The former separate `game.html` page is now a compatibility redirect to `index.html`, not a playable destination; it is not embedded in an iframe or presented through a second shell.

The latest QA-tested source snapshot is commit `28eba61cffd89e9d4313df5b90b5bd3b55377489`; later commits through this handoff update changed QA documentation only. The latest completed QA baseline is run **#73**, ID `46678544875`, commit `28eba61cffd89e9d4313df5b90b5bd3b55377489`:

- 76 tests total
- 76 passed
- 0 failed
- 0 TODO
- 0 skipped

Archive validation:
- Run #1262, ID `46678544909`, commit `28eba61cffd89e9d4313df5b90b5bd3b55377489`: success.
- Run #1263, ID `46678775878`, branch head `5b19b7aedb6b89f143e95e90611fd42f5598f386`: success.
- Run #1264, ID `46679074183`, commit `b457f9cca73ec67e863ff516539f36a841a8139f`: success.
- Run #1265, ID `46679214767`, commit `6d390fa3a77f2e8de20be5b6b47b6b0cf7ec5c4e`: success.
- Run #1266, ID `46679505609`, commit `cb339986aaa3769cf64f2d792fb3f49d1cecc02c`: success.

The change after QA baseline run #73 was documentation-only; runtime files and QA test source remained unchanged. Archive validation passed again on the current handoff/documentation head.

**This is an automated/source-level pass. It is not evidence of real-browser visual, touch, screen-reader, audio-device or unfamiliar-player success.**

## 2. Verified machine-host integration

The inspected runtime snapshot is `d1c6c6995a19610b0c12abf94cdaccc8b871c45b`. The following architecture checks pass:

- `index.html` retains the original JIHANKI cabinet shell, artwork, CRT, all eight selector buttons, COIN, HOME and MEMORY / PICK UP.
- The canonical application loads the Systems engine scripts in the documented order, then the module host adapter `js/game/cabinet-host.mjs`.
- The game renderer uses the existing `#screen-content` CRT surface.
- The canonical PHOTO selector and `photo-02` record viewer expose contextual **FOLLOW RETURN TRACE** entry.
- `game.html` redirects to the original application; no separate player-facing game shell remains.
- `sw.js` no longer precaches the standalone page or old game-only stylesheet; the in-CRT stylesheet is integrated.
- Game-world scene transitions are state changes inside the host; automated checks find no browser-navigation path in the game module graph.

## 3. Current control contract verified by tests

The active design source is `docs/CABINET_FORECOURT_GAME_DESIGN.md` §§3–6. It supersedes the intermediate proposal to relabel physical selectors as game-only verbs.

### Physical selectors

All eight controls retain the original labels, IDs, categories, hit areas and machine-owned handlers in both archive and game mode:

| Selector | Meaning |
| --- | --- |
| `#video` | VIDEO / `video` |
| `#photo` | PHOTO / `photo` |
| `#note` | UTAU / `utau` |
| `#yokai` | DOCS / `text` |
| `#music` | MUSIC / `music` |
| `#sound` | SOUND / `sound` |
| `#text` | NOTES / `text-index` |
| `#other` | PERFORMANCE / `performance` |

The original `js/machine.js` handler maps each selector's `data-category` to `showCategory(category)`. The game adapter does not relabel or intercept them. While game mode is active, an archive category or record temporarily displayed in the CRT has **BACK TO TRACE** so the prior game scene can be restored.

### COIN

The original machine-owned click handler continues to call `acceptCoin("physical")`. The game adapter does not bind or intercept COIN. Credits remain archive credits and cannot affect game progression.

### HOME

During game mode, physical HOME calls `engine.returnToStart()`, ensures the machine is still in its game display state, and renders the stable `cabinet-forecourt` scene in the CRT. It preserves the game save. Outside game mode, the original HOME-to-archive-home behaviour remains.

### MEMORY / PICK UP

The adapter follows machine context and transaction state:

- In ordinary archive or maintenance/service mode, the original machine handler owns pickup and service behaviour.
- In Return Channel, the physical pickup control opens the game-local POCKET panel.
- In Forecourt, a pending Carbon Slip is collected by the physical control through `engine.performAction("pickup-tray")`.
- A held Carbon Slip produces an explicit already-retrieved response and does not fall through to archive dispense.
- A pending archive purchase retains priority; the game delivery is not combined with it.
- The existing maintenance long-hold `pointerdown` path remains in `js/machine.js`.
- The in-CRT pickup hotspot explains/focuses the physical control; it does not collect the object by itself.

The game object is stored only in game save state, not in archive collections, stock, credits or purchase receipts.

## 4. QA-owned deliverables

| File | QA purpose |
| --- | --- |
| `tests/machine-host-architecture.test.mjs` | P0 prohibition of separate game destinations; canonical cabinet/CRT checks; engine load order; selector, COIN, HOME, pickup, contextual PHOTO entry and archive-return checks. |
| `tests/game-integration.test.mjs` | Retained legacy game-state/save regression only. It is not treated as host-architecture acceptance. |
| `tests/helpers/fake-game-browser.mjs` | Deterministic DOM/state helper for legacy regression; not a replacement for real-browser tests. |
| `tests/soundscape-handoff.test.mjs` | Checks the current shared-audio activation/configuration contract. |
| `.github/workflows/qa-baseline.yml` | Runs QA when application entry, host/runtime integration, CSS, service worker, engine scripts, world/schema data or soundscape contract changes. |
| `docs/CABINET_FORECOURT_QA_REPORT.md` | Full QA findings and exact run record. |
| `docs/CABINET_FORECOURT_PLAYTEST_GUIDE.md` | Architecture gate, updated physical-control audit and 5–10-minute participant protocol. |
| `docs/CABINET_FORECOURT_QA_HANDOFF.md` | This role handoff and ownership boundary. |

QA modified only QA-owned tests, workflow configuration and QA documentation during this correction. QA did not modify `index.html`, `game.html`, `js/game/cabinet-host.mjs`, `js/machine.js`, `js/interaction-model.js`, CRT CSS, service-worker implementation, Systems engine files, Game Designer world/design files or Sound Designer configuration.

## 5. Next work by role

### Web Developer — real-browser integration pass

The automated machine-host checks are green. Verify in a running browser:
- original cabinet geometry and artwork remain visible at wide desktop and narrow mobile viewports;
- CRT scenes and archive categories clip and scale correctly inside the physical screen;
- PHOTO → `photo-02` → FOLLOW RETURN TRACE changes only the CRT;
- archive selectors open their original categories in game mode and BACK TO TRACE restores the exact scene;
- HOME works from Return Channel, Pocket/Notebook and an archive subview without losing progress;
- pickup correctly arbitrates pending game delivery, already-held state, in-flight archive purchase and service mode;
- keyboard, pointer and touch behavior work without console errors;
- no duplicate machine or game audio owner/cue is audible.

### Systems Engineer — engine and persistence

Keep the public engine DOM-independent and the game save/state namespace separate from purchase transactions and archive collection. Run the engine and persistence regression suite for every contract or save change.

### Game Designer — experience and source-of-truth control design

The latest selector and physical-control rules are in §§3–6 of `CABINET_FORECOURT_GAME_DESIGN.md`. Notify QA if those rules change; the acceptance tests and playtest guide should be updated against the new approved contract, not an intermediate mapping.

### Sound Designer — shared audio

Preserve the original shared audio owner and mute preference. Essential progress must remain readable while muted. Real playback/mute verification still needs browser/device execution.

### QA Engineer — remaining verification

After a browser build is available, record browser/device/viewport, console/network issues, keyboard and touch results, reduced-motion and screen-reader behaviour, audio/mute behaviour, save/recovery results and an unfamiliar-player session using `CABINET_FORECOURT_PLAYTEST_GUIDE.md`.

## 6. Limitations and release gate

No real-browser screenshot, device touch test, screen-reader pass or unfamiliar-player playtest was performed in this QA pass. Automated tests do not prove visual fidelity, responsive layout, real input behavior, actual audio output or discoverability.

The automated P0 architecture and control-contract gate is green. Overall project acceptance remains with the owner and should wait for the real-browser and participant checks above.

## 7. Branch coordination and release state

- PR #18 remains open and draft.
- No merge or deployment has been initiated by QA.
- The branch is shared with four other collaborators. QA owns only the files listed in §4.
- Do not merge, deploy, rewrite or force-push shared branch history as part of QA.
- The previously disclosed two accidental QA-only commits on `main` remain an owner-controlled history issue. QA has not reset, reverted, amended or force-pushed `main`.

**Handoff status:** automated QA gate passed; real-browser sign-off is the remaining verification dependency.