# JIHANKI — Final QA Stabilization Report

**Role:** QA Engineer  
**Status:** **READY WITH KNOWN LIMITATIONS** for the owner's independent browser test  
**Branch:** `docs/art-game-direction-and-milestones`  
**QA-tested commit:** `af3b46a614ac9ac678dbfa15b7cc59f897268c35`  
**Latest shared branch head at report preparation:** `9b898e36dcb7b69e335f0fdd8dfcb25e24ad7640`  
**PR #18:** open, draft, unmerged  
**Branch comparison:** 152 commits ahead, 2 behind `main`  
**Deployment:** none

## 1. Final QA result

The machine-host architecture and new physical game-action bank now pass the automated QA baseline.

- **QA baseline run #93**, ID `46687387310`, commit `af3b46a614ac9ac678dbfa15b7cc59f897268c35`: **82 tests passed, 0 failed, 0 TODO, 0 skipped**.
- **Archive validator run #1303**, ID `46687387123`, same commit: **success**.
- **Archive validator run #1304**, ID `46687969631`, latest report/owner-guide head `9b898e36dcb7b69e335f0fdd8dfcb25e24ad7640`: **success**.

The only change after QA run #93 was the owner-playtest guide update; the runtime and QA test source tested in run #93 are unchanged at the latest report head. Archive validation was rerun after the guide update.

This result is an automated/source-level pass on Node.js 22 GitHub Actions. It is **not** a real-browser, device, screen-reader, audio audition or unfamiliar-player playtest.

## 2. Machine-first application and layout integration

The original P0 architecture issue is resolved in the inspected source:

- `index.html` remains the sole player-facing application.
- Game scenes render inside the original `#screen-content` CRT; the cabinet remains the persistent frame.
- `game.html` is a redirect-only compatibility stub, not a separate game shell.
- The service worker serves the integrated application and caches the new game-action stylesheet.
- Scene changes do not navigate the browser away from the cabinet.

The supplied `css/layout/jihanki_layout.css` is a geometry reference, not a complete executable stylesheet. It has unscoped measurement declarations and a placeholder image URL; it is not linked directly from `index.html`. The Web Developer translated its values into the live machine and action-bank CSS.

The bank geometry uses the existing 904 × 1656 machine coordinate canvas and the shared `--scale` viewport transform:

| Surface | Position | Size |
| --- | --- | --- |
| Cabinet artwork | x=3, y=8 | 899 × 1646 |
| CRT | x=176.91, y=134.87 | 549.18 × 431.25 |
| COIN | x=776.12, y=774.88 | 62.76 × 60.24 |
| HOME | x=750.1, y=1234.22 | 114.8 × 73.57 |
| MEMORY / PICK UP | x=174.92, y=1354.35 | 553.15 × 172.3 |
| Additional game-action bank | x=126/282/437/593; y=883/1213 | 8 × 62.76 × 60.24 |

The original eight tall `.product` selectors remain archive navigation. The additional eight small game-action buttons are separate elements and do not reuse archive selector IDs.

## 3. The new eight-button bank — source-level verified

The current application contains eight native controls, `#game-action-1` through `#game-action-8`, with `data-game-control="button_1"…`button_8`. The dedicated `css/game-action-buttons.css` maps their position and size to the supplied measurements.

The host adapter defines scene-specific labels and routes each control through the same existing engine hotspot or panel path as the in-CRT interaction:

| Control | Forecourt | Return Channel |
| --- | --- | --- |
| 1 | FACE — `cabinet-face` | RELAY — `relay-plate` |
| 2 | PHOTO — `photo-two` / canonical `photo-02` | PIPE — `return-pipe` |
| 3 | LISTEN — `forecourt-hum` | USE SLIP — `slip-slot` (optional) |
| 4 | SEAM — `service-seam` | COOLING — `cooling-switch` (optional) |
| 5 | WAIT — `forecourt-wait` | COMPARE — `three-cut-marks` |
| 6 | STATUS panel | WAIT — `channel-wait` |
| 7 | POCKET panel | POCKET panel |
| 8 | NOTEBOOK panel | NOTEBOOK panel |

QA automation verifies that:

- all eight controls exist as a separate bank;
- the bank starts hidden and the individual buttons start disabled;
- the two scene maps contain the approved labels and action IDs;
- the host updates the visible text, accessible name and title per active scene;
- the bank is hidden/disabled outside the active game CRT, while maintenance is active, or while the archive artifact viewer is open;
- the buttons dispatch through existing engine hotspot/panel handlers;
- the original archive selectors remain eight separate `.product` elements, with their machine-owned `showCategory(category)` handlers;
- the game host does not take ownership of the original COIN control;
- the service worker caches the action-bank stylesheet;
- focus-visible styling and reduced-motion styling are present;
- the live button dimensions and individual positions match the supplied measurement blocks.

These are static/DOM-source and CI checks. They do not prove the buttons look correct or respond reliably on a physical device.

## 4. QA-owned deliverables

| Path | Final-round responsibility |
| --- | --- |
| `tests/cabinet-layout-reference.test.mjs` | Checks artwork, CRT, pickup, HOME, COIN, archive slots and the implemented action-bank geometry against the supplied measurement file and live CSS. |
| `tests/game-action-bank-handoff.test.mjs` | Checks design mapping, eight actual HTML buttons, scene mappings, dynamic labels/accessibility state, event safeguards and separation from archive selectors. |
| `tests/machine-host-architecture.test.mjs` | Retains the original cabinet/CRT architecture, engine loading, archive ownership, HOME, pickup and contextual PHOTO gates. |
| `tests/game-integration.test.mjs` and helper | Legacy game-state/save regression only; not presented as proof of browser rendering. |
| `tests/soundscape-handoff.test.mjs` | Shared-audio contract regression. |
| `.github/workflows/qa-baseline.yml` | Includes paths for the action-bank stylesheet, geometry folder and relevant design/engine/sound contract files, for both push and PR. |
| `docs/CABINET_FORECOURT_PLAYTEST_GUIDE.md` | Owner launch/reset instructions, layout reference, archive and action-bank control matrices, 5–10-minute playtest protocol and issue template. |
| `docs/CABINET_FORECOURT_QA_REPORT.md` | This evidence report. |
| `docs/CABINET_FORECOURT_QA_HANDOFF.md` | Persistent cross-role QA status and acceptance handoff. |
| `docs/agent-handoffs/qa-engineer.md` | Final QA role status, verification, residual issues and owner test instructions. |

QA did not edit Web Developer runtime or CSS, Systems engine or save code, Game Designer world/quest definitions, Sound Designer audio configuration, archive data or shared machine application files.

## 5. Exact verification evidence

### QA baseline

Run #93 — `46687387310` — `af3b46a614ac9ac678dbfa15b7cc59f897268c35`

| Measure | Result |
| --- | ---: |
| Tests | 82 |
| Passed | 82 |
| Failed | 0 |
| TODO | 0 |
| Skipped | 0 |

The workflow runs `node --test tests/*.test.mjs` on Node.js 22.

### Archive validator

Run #1303 — `46687387123` — same tested commit: passed syntax, Cabinet Forecourt world/game-state validation, interface hierarchy/shell geometry, archive/relationship/local-asset integrity and media-manifest validation.

Run #1304 — `46687969631` — latest documentation head `9b898e36dcb7b69e335f0fdd8dfcb25e24ad7640`: passed the same validator workflow.

No local repository checkout or local `git status` was available; all source inspection and updates used the remote repository integration.

## 6. Remaining defects and limitations

### P1 — visitor-authored Field Notebook impression is documented but not implemented

The Game Designer's current content contract includes a visitor-authored Field Impression as an interpretive, browser-local game notebook entry (`docs/CABINET_FORECOURT_GAME_DESIGN.md`, current entry in the design table). The current runtime's notebook renderer explicitly states:

`VISITOR-WRITTEN IMPRESSIONS ARE NOT AVAILABLE IN THE CURRENT ENGINE API`

The Systems integration contract and Web Developer handoff also describe the missing visitor-written impression API. Authored discovery notes can appear in the notebook, but the visitor cannot currently add their own interpretive impression. This does not prevent the core Forecourt/Return Channel loop, but it is a real mismatch with the documented content model.

**Owner/action:** Systems Engineer and Game Designer should decide whether the visitor-written impression is required in this frozen vertical slice or should be explicitly deferred. If required, Systems must expose a bounded, game-save-only API and Web must provide the CRT input path. It must not be merged into canonical archive Notes or shared archive data. QA did not implement this outside its ownership.

### P2 — soundscape documentation needs reconciliation

The current host source plays the existing `button` cue for an accepted `operate` hotspot with a flag ID (including the cooling relay). The Sound Designer's `data/game-soundscape.json` and sound handoff still contain older statements that the cooling-switch action has no such cue. This is a documentation/contract mismatch; the source-level host path is present. The Sound Designer should reconcile the declarative sound map with the current host behaviour.

### P2 — in-progress one-shot mute tail

The Sound Designer documents that the shared mute control prevents new cues and stops the ambient loop, but it cannot cancel a one-shot `Audio` object that is already playing. Muting during a cue sequence prevents the next cue, but the current cue may finish its short tail. Verify and assess this in the actual browser; QA did not edit the shared audio engine.

### Browser/device verification still outstanding

No real-browser session, screenshot, physical mobile/touch test, screen-reader pass, audible playback audition or unfamiliar-player session has been performed in this QA round. In particular, the exact physical placement/legibility of the new eight buttons at desktop and mobile scale, keyboard/touch parity, focus order, screen-reader announcement quality, shared mute behaviour and offline reload still require the owner's manual test.

## 7. Cross-agent handoff

- **Web Developer:** the new bank is present in source and automated tests pass. Complete real desktop/mobile visual and pointer/touch checks; verify focus and dynamic accessible labels; check service-worker refresh on a deployed-to-local static server; preserve keyboard gesture audio activation. Update the Web handoff, which still describes an earlier runtime snapshot.
- **Systems Engineer:** the new bank reuses existing actions/panels; no new engine action IDs were added. Decide whether the visitor-authored Field Impression API is needed in this frozen slice and preserve game-save/archive separation.
- **Game Designer:** the physical bank map is now implemented in source, but the design document's checklist still marks the buttons as unimplemented. Refresh the design handoff/checklist to distinguish source integration from browser/device verification.
- **Sound Designer:** reconcile the cooling-switch cue note with the host's accepted-operation cue; clarify whether the extra physical action bank uses the existing button feedback contract. Keep the shared audio owner and mute preference.
- **Project owner:** run the manual playtest steps in the playtest guide; decide whether visitor-authored impressions must be present for this slice or are explicitly deferred.

## 8. Branch coordination and release state

- Latest shared branch head at report preparation: `9b898e36dcb7b69e335f0fdd8dfcb25e24ad7640`.
- PR #18 remains open/draft.
- Branch comparison: 152 commits ahead, 2 behind `main`.
- No merge, deployment, reset, force-push or main-branch history repair was performed by QA.
- The previously disclosed two accidental QA-only commits on `main` remain an owner-controlled history issue. QA has not rewritten or reverted them.

**QA conclusion:** the automated source-level machine-host and new action-bank acceptance gates pass (82/82). QA's contribution is **READY WITH KNOWN LIMITATIONS** for the owner's independent browser test. The project as a whole is not release-approved; the P1 notebook gap and real-browser/device verification remain owner-visible.
