# JIHANKI — Final QA Role Handoff

**Role:** QA Engineer  
**Status:** **READY WITH KNOWN LIMITATIONS**  
**Branch:** `game-design`  
**QA-tested source/test commit:** `af3b46a614ac9ac678dbfa15b7cc59f897268c35`  
**Latest branch head before this handoff update:** `d8492f082af1688a09958d0040bd0c57a42ef6a0`  
**Canonical application:** `index.html`  
**PR #18:** open/draft; no merge or deployment by QA.

## 1. Final status

The automated machine-host and game-action-bank QA gates pass. The latest QA baseline run #93 (ID `46687387310`) completed on `af3b46a`:

- 82 tests
- 82 passed
- 0 failed
- 0 TODO
- 0 skipped

Archive validator #1303 (ID `46687387123`) passed on `af3b46a`. Archive validator #1304 (ID `46687969631`) passed on documentation head `9b898e3`; archive validator #1309 (ID `46689430326`) passed on the latest documentation head `802d106`.
Archive validator #1310 (ID `46689654830`) passed on report head `024c1a8`; #1311 (ID `46689665817`) passed on role-handoff head `bb8bf62`; and #1312 (ID `46689805200`) passed on the latest agent-handoff head `c7a13e6`. Archive validator #1313 (ID `46690141561`) passed on `677de93`; #1314 (ID `46690240345`) passed on `3693ef1`; #1315 (ID `46690256620`) passed on `d4b55e2`; and #1316 (ID `46690465442`) passed on `11f12eb`.

Changes after QA baseline #93 were QA-owned documentation and handoff updates only. Runtime and QA test source remained unchanged after the tested commit.

This is a source-level and automated pass. No real-browser, physical-device, screen-reader, audible-playback or unfamiliar-player session was performed. Overall release acceptance remains with the project owner.

## 2. Verified implementation

### Machine-host architecture

- Original JIHANKI `index.html` is the only player-facing game environment.
- The cabinet remains visible; the game renders inside the original `#screen-content` CRT.
- `game.html` is redirect-only, not a playable second application.
- Game scene transitions stay inside the machine; the service worker supports the integrated app.
- Contextual entry uses PHOTO → canonical `photo-02` → FOLLOW RETURN TRACE.

### Original eight archive selectors

The original selector elements/labels/categories and machine-owned handlers remain unchanged in archive and game mode:
VIDEO/video, PHOTO/photo, UTAU/utau, DOCS/text, MUSIC/music, SOUND/sound, NOTES/text-index and PERF/performance. Archive category views use BACK TO TRACE to restore the previous game scene.

### Additional physical game-action bank

The supplied `css/layout/jihanki_layout.css` gave the geometry for an additional bank; Web translated it into `css/game-action-buttons.css` and the original cabinet DOM. The eight smaller action controls are separate from the original archive selectors.

The host maps them per scene:

| Button | Forecourt                | Return Channel              |
| ------ | ------------------------ | --------------------------- |
| 1      | FACE / `cabinet-face`    | RELAY / `relay-plate`       |
| 2      | PHOTO / `photo-two`      | PIPE / `return-pipe`        |
| 3      | LISTEN / `forecourt-hum` | USE SLIP / `slip-slot`      |
| 4      | SEAM / `service-seam`    | COOLING / `cooling-switch`  |
| 5      | WAIT / `forecourt-wait`  | COMPARE / `three-cut-marks` |
| 6      | STATUS panel             | WAIT / `channel-wait`       |
| 7      | POCKET panel             | POCKET panel                |
| 8      | NOTEBOOK panel           | NOTEBOOK panel              |

The QA suite checks all eight markup IDs/data mappings, source labels/actions in both scenes, button dimensions and coordinates against the supplied layout file, label/ARIA updating, hidden/disabled gating outside game mode, reuse of engine hotspot/panel handlers, archive selector isolation, CSS focus/reduced-motion rules and service-worker caching.

The measurement export itself remains a raw geometry reference, not a live stylesheet: it is not linked from `index.html`. The live game-action stylesheet owns the translated rules within the existing 904 × 1656 viewport and shared scale.

## 3. QA-owned changes

- `tests/cabinet-layout-reference.test.mjs`: original cabinet geometry and live game-action bank positions/dimensions checked against supplied measurement blocks.
- `tests/game-action-bank-handoff.test.mjs`: design mapping, DOM, CSS, host dispatch, visibility/accessibility, archive isolation and service-worker contract.
- `tests/machine-host-architecture.test.mjs`: P0 single-app architecture and machine control ownership checks.
- `tests/game-integration.test.mjs` and `tests/helpers/fake-game-browser.mjs`: legacy save/state regression, not browser-render proof.
- `tests/soundscape-handoff.test.mjs`: shared-audio contract.
- `.github/workflows/qa-baseline.yml`: now includes `css/game-action-buttons.css`, `css/layout/**` and relevant design/engine/sound contracts in push and PR path filters.
- `docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md`: owner quick start, game-only reset steps, measured layout, archive selectors, new action-bank map and manual browser test matrix.
- `docs/qa/CABINET_FORECOURT_QA_REPORT.md`: final evidence report.
- `docs/agents/reports/qa-engineer/previous-qa-handoff.md`: this cross-role handoff.
- `docs/agents/handoffs/qa-engineer.md`: persistent role handoff.

No QA-owned change modifies Web runtime/stylesheet, Systems engine, Game Designer world/quest data or Sound Designer configuration.

## 4. Open defects / dependencies

### P1 — visitor-authored Field Notebook impression

The design specifies a visitor-authored Field Impression as an interpretive, browser-local game notebook entry. Current `js/game/cabinet-host.mjs` explicitly displays “VISITOR-WRITTEN IMPRESSIONS ARE NOT AVAILABLE IN THE CURRENT ENGINE API”. The engine exposes authored discovery notes but no visitor-impression mutation API.

This does not block the main scene/quest loop, but it remains a design/runtime mismatch. Systems and Game Design should decide whether it is required for the frozen slice or explicitly deferred. If required, Systems should expose a game-save-only API and Web should add the CRT input flow. It must never be merged into canonical archive Notes or shared archive data.

### P2 — soundscape documentation mismatch

The Sound Designer's `data/game-soundscape.json` still says a successful cooling-switch operation has no button cue. Current host source plays the existing `button` cue on an accepted `operate` hotspot with a flag ID. Sound Designer should reconcile the source map/handoff with runtime.

### P2 — one-shot mute tail

The shared mute control prevents new cues and mutes the loop, but does not stop a one-shot audio object already playing. An in-progress short cue may finish after mute. Verify and decide whether this needs a future audio-engine change.

## 5. Verification not performed

No local checkout or local `git status` was available. The remote repository was inspected and updated through the GitHub file/commit integration.

No:

- real desktop browser screenshot/session;
- narrow mobile viewport or physical touch-device test;
- screen-reader or keyboard-device session;
- audible playback/mix audition;
- offline cold-start/reload on a real browser profile;
- unfamiliar-player 5–10-minute session.

The owner playtest guide contains the steps. These tests remain pending; automated checks do not certify visual fidelity, input feel, accessibility or player discoverability.

## 6. Owner playtest package

Start from the tested branch and local static server:

- `git checkout game-design`
- `git pull`
- `python -m http.server 8000` from the repository root (Windows alternative: `py -m http.server 8000`)
- Open `http://localhost:8000/`.
- Enter through PHOTO → `photo-02` → FOLLOW RETURN TRACE.

Reset only game state using the in-CRT SAVE / STATUS → RESET GAME SAVE control. The three game-only storage keys are `jihanki.game-engine.save.v1`, `jihanki.game-engine.backup.v1` and `jihanki.game-engine.recovery.v1`. Never use `localStorage.clear()` or broad Clear Site Data.

Prioritize:

1. first entry while the original cabinet remains visible;
2. button bank labels/positions in Forecourt and Return Channel;
3. pointer, touch, keyboard focus and screen-reader names;
4. parity between physical bank actions and CRT hotspots/panels;
5. archive selector/COIN/HOME/MEMORY/service behaviour;
6. HOME, BACK TO TRACE, save/reload and game-only reset;
7. muted Listen progression, actual audio and mute persistence;
8. mobile scaling/scrolling, reduced motion and archive regressions;
9. Field Notebook expectations, including the unsupported visitor-written impression.

## 7. Branch and release state

- Shared branch remains `game-design`.
- PR #18 remains open/draft.
- Branch comparison at report preparation: 164 ahead, 2 behind `main`.
- No merge, deploy, reset, force-push or main history repair was performed by QA.
- The previously disclosed two accidental QA-only commits on `main` remain owner-controlled; QA has not rewritten or reverted them.

**Final QA recommendation:** the automated QA part is ready with known limitations for the owner's independent browser test. Do not treat this as overall game release acceptance.
