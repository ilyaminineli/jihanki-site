# JIHANKI — Final QA Stabilization Report

**Date:** 1 December 2026  
**Role:** QA Engineer  
**Status:** **READY WITH KNOWN LIMITATIONS** for the project owner's independent browser test  
**Target branch:** `docs/art-game-direction-and-milestones`  
**QA-tested source/test commit:** `af3b46a614ac9ac678dbfa15b7cc59f897268c35`  
**Latest branch head inspected before this report update:** `7084eecd71aaf8242087344c4132808e239302b1`  
**PR #18:** open/draft, unmerged  
**Branch comparison at inspection:** 168 commits ahead, 2 behind `main`  
**Deployment:** none

## 1. Final QA result

The original machine-host architecture and new physical game-action bank pass the automated QA baseline.

- **QA baseline run #93**, ID `46687387310`, commit `af3b46a614ac9ac678dbfa15b7cc59f897268c35`: **82 passed, 0 failed, 0 TODO, 0 skipped**.
- **Archive validator run #1303**, ID `46687387123`, same commit: **success**.
- **Archive validator run #1304**, ID `46687969631`, report/owner-guide head `9b898e36dcb7b69e335f0fdd8dfcb25e24ad7640`: **success**.
- **Archive validator run #1309**, ID `46689430326`, latest owner-guide/report/handoff head `802d1061a67900933d8a5cdfedc54f424f607b68`: **success**.
- **Archive validator run #1310**, ID `46689654830`, QA report head `024c1a8362847e02af727f0a7c8cb12fb448d801`: **success**.
- **Archive validator run #1311**, ID `46689665817`, QA handoff head `bb8bf62f3a99c9b0f18d08383fe747e700941ba8`: **success**.
- **Archive validator run #1312**, ID `46689805200`, latest role-handoff head `c7a13e6e441d185840f2f85127ba125159300787`: **success**.
- **Archive validator run #1313**, ID `46690141561`, QA report/guide head `677de93e18db269025cceb06a4b0671386317025`: **success**.
- **Archive validator run #1314**, ID `46690240345`, QA handoff head `3693ef1c880ae71db7fa76a0162b1159bb53c055`: **success**.
- **Archive validator run #1315**, ID `46690256620`, latest QA role-handoff parent `d4b55e2c0073b43ffc4e8cee7a1129017f81f551`: **success**.
- **Archive validator run #1316**, ID `46690465442`, report/QA handoff parent `11f12eb514d6584b85cd4776ab52ea306f93743d`: **success**.
- **Archive validator run #1315**, ID `46690256620`, latest QA role-handoff head `d4b55e2c0073b43ffc4e8cee7a1129017f81f551`: **success**.

All commits after QA run #93 changed QA-owned documentation and handoff files only. Runtime and QA test source at the tested commit remained unchanged. Archive validation was rerun on the later documentation heads.

This is a source-level and automated test pass on Node.js 22 GitHub Actions. No real-browser session, physical device test, screen-reader session, audible-playback audition or unfamiliar-player test was performed.

## 2. Single JIHANKI application and cabinet layout

The original P0 standalone-game architecture defect is resolved in the inspected source:

- `index.html` remains the sole player-facing game application.
- The game renderer mounts inside the existing `#screen-content` CRT; the original cabinet is the persistent frame.
- `game.html` is a redirect-only compatibility page, not a second playable shell.
- The service worker serves the integrated application and caches the new game-action stylesheet.
- Game scene transitions remain in the machine; they do not navigate the browser to another page.

The supplied `css/layout/jihanki_layout.css` is a raw measurement export, not executable CSS. It contains unscoped measurement declarations and a placeholder image URL; it is not linked directly from `index.html`. Web translated its values into the live machine styles and `css/game-action-buttons.css`.

The reference uses a 904 × 1656 machine canvas. Main measurements include cabinet artwork 899 × 1646 at (3,8), CRT 549.18 × 431.25 at (176.91,134.87), COIN 62.76 × 60.24 at (776.12,774.88), HOME 114.8 × 73.57 at (750.1,1234.22), and MEMORY / PICK UP 553.15 × 172.3 at (174.92,1354.35). The new game-action bank has eight 62.76 × 60.24 hit areas at x=126/282/437/593 and y=883/1213.

The original eight tall `.product` selectors remain archive navigation. The smaller game-action bank is separate and uses the same responsive `--scale` transform.

## 3. Additional eight-button bank — source-level verified

The canonical app now contains eight native buttons, `#game-action-1` through `#game-action-8`, with `data-game-control="button_1"…`button_8`. They are styled in`css/game-action-buttons.css` and wired by the host adapter.

| Button | Forecourt | Return Channel |
| --- | --- | --- |
| 1 | FACE — `cabinet-face` | RELAY — `relay-plate` |
| 2 | PHOTO — `photo-two` / `photo-02` | PIPE — `return-pipe` |
| 3 | LISTEN — `forecourt-hum` | USE SLIP — `slip-slot` (optional) |
| 4 | SEAM — `service-seam` | COOLING — `cooling-switch` (optional) |
| 5 | WAIT — `forecourt-wait` | COMPARE — `three-cut-marks` |
| 6 | STATUS panel | WAIT — `channel-wait` |
| 7 | POCKET panel | POCKET panel |
| 8 | NOTEBOOK panel | NOTEBOOK panel |

The host updates the visible label and accessible name according to the active scene. The bank is hidden and controls disabled outside active game-mode CRT scenes, while maintenance is active, or while the archive artifact viewer is open. It dispatches through the existing engine hotspot/panel paths; it does not add quest conditions or create duplicate game rewards. The original archive selectors, COIN and MEMORY / PICK UP retain separate owners.

QA automated assertions cover the button IDs and data identities, both scene maps, live CSS positions/sizes, accessibility label updates, disabled/hidden gating, archive separation, maintenance/artifact guards, focus-visible and reduced-motion rules, and service-worker caching. These checks validate markup and source contracts, not real visual placement or physical input response.

## 4. QA-owned deliverables

| Path | Verification responsibility |
| --- | --- |
| `tests/cabinet-layout-reference.test.mjs` | Checks original cabinet geometry and the live game-action bank positions/sizes against the supplied measurement file and live styles. |
| `tests/game-action-bank-handoff.test.mjs` | Checks eight actual buttons, scene/action mapping, DOM/CSS wiring, dynamic accessible labels, state guards, archive isolation and service-worker asset. |
| `tests/machine-host-architecture.test.mjs` | Checks the single-app architecture, original cabinet/CRT, engine loading and machine control ownership. |
| `tests/game-integration.test.mjs` and helper | Retain legacy game-state/save regression only; not treated as browser-render proof. |
| `tests/soundscape-handoff.test.mjs` | Checks the shared-audio activation/configuration contract. |
| `.github/workflows/qa-baseline.yml` | Runs for action-bank CSS, geometry, tests and relevant design/engine/sound contract changes. |
| `docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md` | Owner launch/reset, action-bank mapping, archive controls and browser/device playtest matrix. |
| `docs/agents/reports/qa-engineer/previous-qa-handoff.md` | Cross-role QA handoff. |
| `docs/agents/handoffs/qa-engineer.md` | Persistent QA role handoff. |
| This file | Final QA evidence report. |

QA did not edit Web Developer runtime/CSS, Systems engine or save code, Game Designer world/quest data, Sound Designer configuration, archive data or shared machine files.

## 5. Verification evidence

### QA baseline run #93

Run ID: `46687387310`  
Commit: `af3b46a614ac9ac678dbfa15b7cc59f897268c35`

| Measure | Count |
| --- | ---: |
| Total tests | 82 |
| Passed | 82 |
| Failed | 0 |
| TODO | 0 |
| Skipped | 0 |

Workflow command: `node --test tests/*.test.mjs`, Node.js 22.

### Archive validator

- Run #1303, ID `46687387123`, commit `af3b46a`: passed.
- Run #1304, ID `46687969631`, owner-guide head `9b898e3`: passed.

Validator steps passed: JavaScript syntax, Cabinet Forecourt world/game-state tests, interface hierarchy/shell geometry, archive/relationship/local-asset validation and media-manifest validation.

No local checkout or local `git status` was available. Remote repository files/commits and GitHub Actions were inspected through the repository integration.

## 6. Remaining defects and known limitations

### P1 — visitor-authored Field Impression is documented but unsupported

The Game Designer's current content model includes a visitor-authored Field Impression as an interpretive, browser-local game notebook entry (`docs/design/CABINET_FORECOURT_GAME_DESIGN.md`, Field Notebook content table). The current host notebook explicitly displays that visitor-written impressions are not available in the current engine API. Authored discovery notes can appear; visitors cannot add their own impression.

This does not prevent the main Forecourt/Return Channel loop, but it is a real design/runtime mismatch. Systems Engineer and Game Designer should decide whether this is required in the frozen vertical slice or formally deferred. If required, Systems should expose a bounded game-save-only API and Web should add the CRT input path. The data must remain separate from canonical Notes and shared archive records. QA did not implement this outside its ownership.

### P2 — soundscape documentation mismatch

The current host calls the shared `button` cue for an accepted `operate` hotspot with a flag ID. The Sound Designer's `data/game-soundscape.json` still says cooling-switch has no button cue. This is a documentation/contract mismatch; reconcile the sound declaration with the current host source.

### P2 — one-shot mute tail

The Sound Designer documents that shared mute prevents new cues and mutes the loop, but cannot stop a one-shot audio object that is already playing. A cue may finish its short tail after mute. Verify this on a real browser/audio device before deciding whether an audio-engine change is warranted.

### Real-browser/device verification not performed

No real-browser screenshot/session, mobile/touch-device pass, screen-reader test, audible playback audition or unfamiliar-player 5–10-minute session was performed. Manual verification remains for:

- button placement/label legibility at desktop and mobile scales;
- pointer/touch and keyboard activation parity for all 8 controls in both scenes;
- focus order, dynamic accessible names and screen-reader announcements;
- hidden/disabled state outside game scenes and during archive/maintenance states;
- archive selector, COIN, HOME, MEMORY / PICK UP and purchase arbitration;
- save/reload/recovery and offline service-worker reload;
- muted Listen progression, mute persistence and in-progress one-shot behaviour;
- first-time discoverability and pacing.

## 7. Cross-agent follow-up

- **Web Developer:** the physical action bank is implemented in source and passes automated checks. Complete browser/device layout, touch, keyboard, focus, screen-reader and audio checks. Refresh the Web handoff, which still describes an older runtime snapshot and omits the completed bank.
- **Systems Engineer:** decide whether visitor-authored impressions belong in the frozen slice; if yes, provide a game-save-only API that never mutates archive Notes/collection.
- **Game Designer:** refresh the design checklist/handoff; it still marks the physical bank as not implemented even though the source now contains it. Confirm Field Impression acceptance or defer it explicitly.
- **Sound Designer:** reconcile the cooling-switch cue statement with current host source and update the action-bank cue mapping. Preserve one shared audio owner/mute preference.
- **Project owner:** perform the independent browser/device test using the owner guide and decide whether the Field Impression gap blocks acceptance.

## 8. Branch/release state

- Shared branch: `docs/art-game-direction-and-milestones`.
- PR #18 remains open/draft.
- Branch comparison at preparation: 168 commits ahead, 2 behind `main`.
- No merge, deployment, reset, force-push or main-branch history repair was performed by QA.
- The previously disclosed two accidental QA-only commits on `main` remain owner-controlled; QA has not rewritten or reverted them.

**QA conclusion:** the machine-host and new action-bank automated acceptance gates pass (82/82). QA contribution is **READY WITH KNOWN LIMITATIONS** for the project owner's independent browser test. This is not an overall game release approval.


## Owner-correction briefs — current owner decisions and verification

Before using this document as the basis for a new task, implementation, design revision or QA pass, read the [Owner-Correction Briefs index](../implementation/owner-correction-briefs/README.md) and inspect every relevant brief. These briefs collect explicit owner findings from review of the integrated application, including bugs, incorrect UI/design, confusing interactions and implementation suggestions. A relevant brief supersedes conflicting older instructions or assumptions in this document. Record related brief/item IDs in the task and handoff. Track resolution in the original brief; mark an item SOLVED only after the requested change is actually implemented and verified at an exact commit SHA. For UI/interaction changes, include representative real-browser/device evidence. Do not mark a defect solved from documentation edits or automated tests alone.
