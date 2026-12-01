# QA Engineer — Current Handoff

**Current status:** JH-QA-002 implemented and committed; JH-QA-001 remains **owner-test-needed / environment-blocked**. This is not a release sign-off.
**Repository:** `ilyaminineli/jihanki-site`
**Locked branch:** `game-design` only
**Starting HEAD for this QA work:** `17d68c26de2f6939cee038913d96bfb8a6d4dc58`
**JH-QA-002 commits:** `3c4fe3f3d9de8a99c083e0b18485d96c7a1a6905` (replace legacy paths) and `005d6724c2e3d243a48192b6630d35d6ba3bc7c8` (deduplicate to one glob per event)
**Latest inspected HEAD before this handoff update:** `dd73c76bd3fe4e9d7c854f5eac008f4ab2a61c0c`
**Canonical player-facing application:** `index.html`; gameplay CRT: `#screen-content`
**Local checkout:** unavailable; only remote GitHub inspection and explicitly branch-targeted file updates were possible.
**PR context:** PR #18 is reported by the current repository connector as closed and unmerged, with a head branch other than `game-design`. The older Work Board and previous handoff still say open/draft; that shared-board discrepancy belongs to the Integration Coordinator.

## Current session — 1 December 2026

### Assigned work and outcome

- **JH-QA-002 — workflow documentation path filters: IMPLEMENTED.** Updated `.github/workflows/qa-baseline.yml` on `game-design`. Replaced the three obsolete flat paths (`docs/CABINET_FORECOURT_GAME_DESIGN.md`, `docs/JIHANKI_GAME_ENGINE_INTEGRATION.md`, `docs/CABINET_FORECOURT_SOUND_DESIGN.md`) with one `docs/**` glob for the `push` event and one for `pull_request`. Existing branch filters and non-documentation paths were preserved. The workflow still runs `node --test tests/*.test.mjs` on Node.js 22.
- Remote re-fetch verification at commit `005d6724c2e3d243a48192b6630d35d6ba3bc7c8`: exactly two `docs/**` entries (one per event), no obsolete flat paths, and the branch ref equalled that commit before subsequent Sound Designer updates.
- **JH-QA-001 — current-head automation and integrated browser/device QA: NOT COMPLETE.** The previous 82/82 result belongs to run #93 on `af3b46a614ac9ac678dbfa15b7cc59f897268c35`, not the current head. No test command was executable in this environment because there is no local checkout. The GitHub connector returned no combined status checks and no push-triggered workflow-run details for the QA workflow commit; therefore the workflow's execution/result is unverified. No browser, mobile device, screen-reader or audio-playback session was available.

### Current-head changes reviewed

- `1bcb2883d379c47645654a1a378e323ce30c474b` — Web Developer changed game-mode HOME/Escape handling to call the machine-owned `JIHANKI_MACHINE.exitGameMode()`, keep the game save, respect transaction rejection and hand normal-home rendering back to the machine.
- `a16c40d77d9a5bd3a430b1be40f3c30af8094675` — added QA interaction-harness cases for maintenance ownership, pending-transaction rejection, accepted HOME exit, action-bank hiding, preserved save, contextual re-entry and Escape.
- `17d68c26de2f6939cee038913d96bfb8a6d4dc58` — corrected regular-expression assertions in `tests/machine-host-architecture.test.mjs`.
- `0eda845286b255b5f7c38c7bdc7cc29168cf9f28` and `9a44601dbe87ef79fdb131be41d7e90dd236ff04` — Sound Designer mapped accepted flagged machine-operation and updated the sound-design handoff to the machine-owned HOME lifecycle. This closes the previously reported source/document mismatch at the sound-map and handoff level; audible playback remains unverified.
- `dd73c76bd3fe4e9d7c854f5eac008f4ab2a61c0c` — Web Developer updated the originating owner-correction brief to record C1 as IN_PROGRESS and preserve C2–C4 OPEN / C5 BLOCKED.
- These commits were inspected remotely. Their tests were **not run** during this session.

### Owner-correction research

Reviewed `docs/implementation/owner-correction-briefs/README.md` and the only indexed relevant brief: **JH-UI-001 — Machine Mode, HOME Lifecycle and CRT Integration**.

- Applicable corrections for the integrated HOME/CRT regression scope: C1–C5.
- The latest brief ledger at `dd73c76bd3fe4e9d7c854f5eac008f4ab2a61c0c` records **C1 IN_PROGRESS**, **C2–C4 OPEN**, and **C5 BLOCKED**. C1's source change and regression assertions are recorded, but tests have not been executed and browser/device evidence is absent. Do not mark C1 or the brief SOLVED from source inspection alone.
- JH-QA-002 is workflow-only; no owner-correction brief applies to that file-path trigger change.
- No other relevant owner-correction brief was listed in the index at this snapshot.

### Branch and ownership record

- All remote writes in this session explicitly targeted `game-design`. No write was made to `main` or another branch; no branch was created; no force-push, reset, merge, deployment or history rewrite was performed.
- QA-owned paths changed in this session: `.github/workflows/qa-baseline.yml` and this handoff only.
- Work Board, Feature Registry, owner-correction ledger, Web runtime, Systems engine, Game Designer content, Sound files, archive records and media were not edited.
- Remote branch state was checked immediately before the workflow and handoff updates. A local `git status` was impossible, so no claim is made about a local working tree.
- The repository default branch remains `main`; the locked write branch remains `game-design`. The branch is divergent from `main`; do not merge or retarget as part of QA.

### Commands and verification

- **Commands run locally:** none; no local repository checkout was available.
- **Remote checks:** fetched the exact branch files and commits; compared the branch ref before writes; verified the workflow file after commit; confirmed the branch ref equalled `005d6724c2e3d243a48192b6630d35d6ba3bc7c8` before the subsequent Sound Designer updates.
- **Tests actually run in this session:** none.
- **CI result:** unavailable/unverified. An empty connector status response is not a passing result.
- **Browser/device evidence:** none.

### Dependencies and next work

1. Re-run `node --test tests/*.test.mjs` and the repository's game/archive validators on a checkout of the latest `game-design` HEAD; record exact run URL, SHA and counts.
2. Complete the JH-UI-005 integrated QA task only after Web Developer tasks JH-UI-001–004 are integrated; test HOME vs BACK TO TRACE, transaction and maintenance guards, save preservation/re-entry, the CRT, both physical button banks, archive regressions, keyboard, touch, representative desktop/mobile viewports and audio.
3. Obtain real browser/device and screen-reader evidence. Do not infer visual or physical usability from static assertions.
4. Preserve the existing JIHANKI machine as the sole player-facing application. All game views remain in the original cabinet/CRT.
5. Leave the stale Work Board / PR #18 reconciliation to the Integration Coordinator; do not edit the shared board or registry.
6. Retain Field Impression scope as a cross-role question for the Systems Engineer, Game Designer and project owner. The prior machine-operated sound cue mismatch was reconciled in `0eda845...` / `9a44601...`; audible playback and mute-tail behaviour remain unverified.

**Continuation rule:** Use this current section as the active snapshot. The previous handoff is retained below as historical evidence only; its branch-head and PR-state metadata are superseded.

---

## Previous handoff snapshot — historical reference (superseded by this current status)

**Status:** **READY WITH KNOWN LIMITATIONS**  
**Branch:** `game-design`  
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

1. `git checkout game-design`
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
