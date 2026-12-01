# QA Engineer — Final Handoff

**Status:** **READY WITH KNOWN LIMITATIONS**  
**Branch:** `docs/art-game-direction-and-milestones`  
**QA-tested commit:** `af3b46a614ac9ac678dbfa15b7cc59f897268c35`  
**Latest branch head before this handoff update:** `d8492f082af1688a09958d0040bd0c57a42ef6a0`  
**Canonical application:** `index.html`  
**CRT host:** `#screen-content`  
**PR #18:** open/draft; not merged or deployed.

## 1. What is ready

The automated machine-host and new physical game-action bank gates pass. The original JIHANKI cabinet is the only player-facing environment; the game is rendered inside the original CRT. The separate `game.html` file is a compatibility redirect, not another game application.

The new game-action bank is integrated in the canonical app:

- Eight native buttons: `#game-action-1` through `#game-action-8`.
- Data identities: `button_1` through `button_8`.
- Separate from the original eight archive selectors.
- Scene-specific Forecourt and Return Channel labels/actions.
- Measured `62.76 × 60.24` button rectangles positioned on the shared 904 × 1656 machine canvas.
- Shared `--scale` viewport transform, dynamic visible labels and accessible names.
- Hidden/disabled outside active game-mode CRT scenes, while maintenance is active or while the archive artifact viewer is open.
- Reuses existing engine hotspot/panel actions, so the new controls do not add quest conditions or duplicate reward state.

## 2. Verification evidence

### QA baseline

GitHub Actions QA baseline **run #93**, ID `46687387310`, on commit `af3b46a614ac9ac678dbfa15b7cc59f897268c35`:

| Measure | Result |
| --- | ---: |
| Total | 82 |
| Passed | 82 |
| Failed | 0 |
| TODO | 0 |
| Skipped | 0 |

Command executed by the workflow: `node --test tests/*.test.mjs`, Node.js 22.

### Archive validator

- Run #1303, ID `46687387123`, commit `af3b46a`: success.
- Run #1304, ID `46687969631`, documentation head `9b898e3`: success.
- Run #1309, ID `46689430326`, latest documentation head `802d106`: success.
- Run #1310, ID `46689654830`, report head `024c1a8`: success.
- Run #1311, ID `46689665817`, QA handoff head `bb8bf62`: success.
- Run #1312, ID `46689805200`, agent-handoff parent `c7a13e6`: success.
- Run #1313, ID `46690141561`, QA report/guide head `677de93`: success.
- Run #1314, ID `46690240345`, QA handoff head `3693ef1`: success.
- Run #1315, ID `46690256620`, report metadata head `d4b55e2`: success.
- Run #1316, ID `46690465442`, QA report/handoff parent `11f12eb`: success.

The validator passed syntax, game-world/game-state validation, interface hierarchy/shell geometry, archive/relationship/local-asset integrity and media-manifest validation. QA test source and runtime did not change after run #93; later commits were QA documentation/handoff updates.

### QA-owned changes

- `tests/cabinet-layout-reference.test.mjs` — verifies cabinet/CRT/physical-control geometry and the live game-action bank coordinates against `css/layout/jihanki_layout.css` and `css/game-action-buttons.css`.
- `tests/game-action-bank-handoff.test.mjs` — verifies the eight physical game-action controls, their design mapping, scene dispatch, dynamic labels/accessibility state, archive isolation, safeguards, stylesheet, reduced-motion and service-worker integration.
- `tests/machine-host-architecture.test.mjs` — verifies the one-app machine-host architecture and original archive control ownership.
- `tests/game-integration.test.mjs` plus helper — retained legacy game-state/save regression coverage, not real-browser rendering proof.
- `tests/soundscape-handoff.test.mjs` — shared audio contract regression.
- `.github/workflows/qa-baseline.yml` — QA triggers cover test files, layout files, the new game-action stylesheet and relevant design/engine/sound contracts.
- `docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md` — owner launch, reset, geometry, action-bank control map and complete manual playtest protocol.
- `docs/qa/CABINET_FORECOURT_QA_REPORT.md` and `docs/agents/reports/qa-engineer/previous-qa-handoff.md` — evidence and role handoff.
- This file.

QA did not edit another agent's runtime, engine, world/quest, CSS or sound-owned paths.

## 3. Known issues and dependencies

### P1 — visitor-authored Field Impression is unsupported

The design table includes a visitor-authored Field Impression as an interpretive, browser-local game notebook entry. The current notebook explicitly says visitor-written impressions are not available in the engine API. Authored discovery entries work; visitor-written free text does not.

Systems Engineer and Game Designer should decide whether this remains required for the frozen vertical slice or is formally deferred. If required, Systems owns a game-save-only mutation API and Web owns its CRT input UI. It must not be merged into canonical Notes or shared archive data.

### P2 — soundscape documentation is stale

The current host emits the existing `button` cue when an accepted `operate` hotspot with a flag ID executes. The Sound Designer's `data/game-soundscape.json` and handoff still state that cooling-switch has no cue. Sound Designer should reconcile the sound map/handoff with the runtime.

### P2 — mute may not cancel an already-playing one-shot

The shared mute control prevents new cues and mutes the loop, but an already-playing one-shot may finish its brief tail. Verify this on a real browser/audio device before deciding whether a future audio-engine change is required.

## 4. Verification not performed

QA did not have a local checkout or real browser/device test environment in this pass. The following remain unverified:

- visual placement and label legibility at desktop/mobile scales;
- real pointer and touch interaction;
- keyboard focus order, visible focus and screen-reader announcements;
- actual audio output and mute persistence;
- offline cold-start/reload behaviour;
- save recovery on real browser storage/quota errors;
- unfamiliar-player 5–10-minute discoverability and pacing.

A green Node/CI run is not a substitute for these checks.

## 5. Owner test instructions

Start from the repo root after checking out the tested shared branch:

1. `git checkout docs/art-game-direction-and-milestones`
2. `git pull`
3. `python -m http.server 8000` (Windows alternative: `py -m http.server 8000`)
4. Open `http://localhost:8000/`.
5. Enter through PHOTO → canonical `photo-02` → FOLLOW RETURN TRACE.

To reset only game progress, use the in-game SAVE / STATUS → RESET GAME SAVE flow. Technical fallback removes only `jihanki.game-engine.save.v1`, `jihanki.game-engine.backup.v1` and `jihanki.game-engine.recovery.v1` from that origin. Never use `localStorage.clear()` or broad Clear Site Data.

The full owner manual test matrix, including the new action-bank controls, is in `docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md`.

## 6. Branch discipline

The shared branch is 164 commits ahead and 2 behind `main` at the latest inspected head used for this handoff. PR #18 remains open/draft. QA has not merged, deployed, reset, force-pushed or rewritten shared history.

The previously disclosed two accidental QA-only commits on `main` remain owner-controlled; QA has not reverted or rewritten them.

**Recommendation:** QA automation is ready. The project owner can now perform the independent browser/device playtest with the documented limitations visible. Do not interpret this role handoff as overall game release approval.
