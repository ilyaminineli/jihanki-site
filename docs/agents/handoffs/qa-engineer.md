# QA Engineer — Live Handoff

**Updated:** 19 December 2026  
**Repository:** ilyaminineli/jihanki-site  
**Locked write branch:** game-design only  
**Role:** QA Engineer  
**Task IDs:** JH-QA-001 (exact-head regression and integrated browser QA) and JH-QA-003 (QA evidence/report/handoff refresh). JH-QA-002 remains accepted; workflow path filters were not changed.  
**Latest source-verified runtime candidate:** [`3792594592b057c35817680987725bbbc9f8e4fc`](https://github.com/ilyaminineli/jihanki-site/commit/3792594592b057c35817680987725bbbc9f8e4fc)  
**QA baseline:** [run #50412853926](https://github.com/ilyaminineli/jihanki-site/actions/runs/50412853926) — 336/336 tests passed.  
**Archive/Browser:** [run #50412853903](https://github.com/ilyaminineli/jihanki-site/actions/runs/50412853903) — 72/72 production game tests, 10/10 additional validation tests, 336/336 regression tests, 384 runtime archive records, 365 media assets and desktop/mobile Chromium 14/14 passed; zero browser errors/warnings. Artifact [jihanki-browser-qa-3237](https://github.com/ilyaminineli/jihanki-site/actions/runs/50412853903/artifacts/17278341821).  
**Feature coverage:** broad game/machine regression; focused Memory Weave, evidence-gated connections, source-linked Notebook, save/reload, machine navigation and responsive browser flows.  
**Current QA documentation:** the QA report, playtest guide and this handoff are aligned to the source-verified runtime candidate. Commits after the candidate in this refresh are documentation-only.  
**Local checkout:** unavailable. No local working-tree cleanliness, git status or local Node execution is claimed.  
**PR/release:** no PR creation/merge, deployment, release or write to main/another branch was performed.

## Current QA responsibility and status — 19 December 2026

The current tested baseline is ready for the project's human/device acceptance stages, not a declaration of overall acceptance. The only player-facing application remains `index.html`; the active game engine and cabinet host retain their existing ownership boundaries. This refresh changed QA documentation only; it did not modify runtime modules, tests or browser automation.

### Verified source-level interaction facts

- The cabinet round-action registry has the fixed labels INSPECT, FOLLOW, LISTEN, COMPARE, LOCATE, PRESERVE, CONTEXT and RETURN. Scene and panel context determine targets and availability; labels are not remapped scene by scene.
- CONTEXT opens PERSONAL TOOLS, including POCKET, FIELD NOTEBOOK and SAVE / STATUS. The Field Notebook can be opened from this context without first returning to Yard.
- The implementation labels differ from the preferred verb table in Gameplay Direction. QA does not choose or silently apply a remapping; that remains an owner/design decision and a real-cabinet evaluation question.
- The current-source reconciliation is recorded in the [AI-assisted cognitive walkthrough](../../design/research/2026-12-04-AI-COGNITIVE-WALKTHROUGH.md). Its AI-WALK-02 and AI-WALK-06 source premises are superseded; visitor comprehension and discoverability remain untested.

### Remaining external acceptance

1. **M11-HUM-001 / M16-A09:** complete the primary uncoached whole-cabinet evaluation from ordinary home using the M11 protocol unchanged; initial target 3–5 unfamiliar participants. Do not expose investigation names, expected answers, the action matrix or AI walkthrough during the uncoached window.
2. **M11.5 / JH-UX-001:** separately conduct the 6–8 participant physical-control comprehension study. Its control-neutral tasks and findings must remain distinct from the primary M11 cold-start result.
3. **M11-DEV-001:** test actual physical desktop/mobile devices and, only if available, real cabinet hardware. Chromium emulation is not physical ergonomics.
4. **M11-A11Y-001:** run real keyboard-only and screen-reader sessions; axe and Playwright focus checks are not substitutes.
5. **M11-SND-001:** audition real audio output and mute/transition behavior on speakers/headphones.
6. **M11-OWN-001:** obtain the explicit owner decision on Field Impression scope. Do not infer approval from the implementation.

M11 and M16 remain in progress. M11.6 pair probing remains proposed/not run and must wait until the M11 cold-start round, post-session debrief, editorial truth-layer/limitation approval and explicit participant agreement. M17 remains blocked by the frozen M16 acceptance gate.

### QA-owned files refreshed

- `docs/qa/CABINET_FORECOURT_QA_REPORT.md` — exact-head evidence and acceptance boundaries.
- `docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md` — latest verified runtime candidate, preflight and session flow.
- `docs/agents/handoffs/qa-engineer.md` — this handoff and current external gates.

No QA test/script or production runtime code changed in this documentation refresh.

---

## Historical QA handoff snapshot — 3 December 2026 (superseded; retained for traceability)

## Historical responsibility and status — 3 December 2026

Independent QA for the existing cabinet route from photo-02 through Cabinet Yard, Three Marks / Return Channel and Memory Weave, including its five canonical source records, two gated relationships, game Field Notebook, persistence, BACK TO TRACE, HOME and re-entry. QA also maintains independent browser regression and verifies Web-owned keyboard navigation. No new game system or player-facing UI control was created. No production runtime file was modified by QA.

**Exact-head result:** archive/reference validation and desktop/mobile Chromium pass on 1c3afc5. The archive job reports 133/133 full regression tests and 14/14 game-core tests; all validation steps pass. Chromium reports two viewports, zero errors and zero warnings.

## Ownership and allowed paths

QA-owned paths changed:

- scripts/browser-qa.mjs — integrated Playwright coverage for Memory Weave, Notebook/re-entry and ArrowLeft/ArrowRight focus navigation between CRT hotspots.
- tests/cabinet-layout-reference.test.mjs — corrected a brittle source matcher to accept the valid multiline setAttribute call.
- docs/qa/CABINET_YARD_QA_REPORT.md — exact-head evidence, results and limitations.
- docs/qa/CABINET_YARD_PLAYTEST_GUIDE.md — technical preflight and link to the moderator-only participant protocol.
- docs/agents/handoffs/qa-engineer.md — this current handoff.

Not edited by QA: runtime engine/state/save, js/machine.js, js/game/cabinet-host.mjs, world/scene/archive data, HTML, CSS, audio, scripts/build-service-worker-shell.mjs, sw-shell.js, Work Board, Feature Registry, owner-correction index or originating owner-correction ledger. Shared boards and cross-agent integration reports remain Integration-Coordinator-owned.

## Owner-correction research

Reviewed docs/implementation/owner-correction-briefs/README.md and the full applicable JH-UI-001 brief. Its C1–C4 items remain IN_PROGRESS; C5 remains BLOCKED. No item was marked SOLVED or DEFERRED and no originating ledger was edited. The index lists JH-UI-001 as the only detailed correction brief; no other indexed brief applies to this QA task.

## Actual visitor route and state-dependent controls

The only player-facing environment remains index.html and the existing machine-owned surfaces:

1. Ordinary JIHANKI home → #photo → canonical archive record photo-02 → existing data-game-trace-action="follow".
2. Yard is rendered inside #screen-content. Yard action #game-action-5 opens THREADS / Memory Weave.
3. Memory Weave actions #game-action-1 through #game-action-5 open photo-251, photo-206, daily-2026-07-25, sound-12 and tunnel. Each opens the existing #artifact archive viewer; data-game-trace-action="back" returns through BACK TO TRACE.
4. Memory Weave action #game-action-6 attempts documentary connection uno-misaki-two-views; confirmation is gated until both photo records are viewed.
5. Memory Weave action #game-action-7 attempts interpretive connection uno-misaki-field-to-work; confirmation is gated until the diary, sound record and TUNNEL record are viewed.
6. Memory Weave action #game-action-8 returns to Yard. Yard action #game-action-8 opens the Field Notebook. data-game-dialog="notebook-history" opens history through the existing JIHANKI_MACHINE.openGameDialog adapter in the machine-owned #artifact window; closing returns focus to the opener.
7. Physical HOME #home-button exits game mode to ordinary JIHANKI home. #game-action-buttons becomes hidden, aria-hidden="true" and its action buttons are disabled; the game save remains.
8. Reload then PHOTO → photo-02 → FOLLOW RETURN TRACE resumes the saved investigation.

No new control was added by QA. The Web Developer's keyboard behavior applies to .crt-game-stage .crt-game-hotspot[data-game-hotspot]: document keydown handler moveHotspotFocus(event) moves focus to the next/previous visible enabled hotspot in deterministic rendered order on ArrowRight/ArrowLeft and wraps at either end. QA tests focus only; this does not activate hotspots.

## Exact verification evidence

### Archive/reference workflow

- Actions run #47125530253, job 144320751745, exact HEAD 1c3afc5: **PASS all steps**.
- JavaScript syntax, public sitemap, SEO routes/metadata: PASS.
- Game-core/world validation: 14/14 passed.
- Full legacy regression diagnostic: 133/133 passed, zero failures/skips/TODO.
- Generated offline shell, interface hierarchy/shell geometry, archive/relationships/local assets and media manifest: PASS.

### Integrated desktop/mobile Chromium

- Actions run #47125530253, job 144320752198, exact HEAD 1c3afc5: **PASS**.
- Desktop 1440 × 960; mobile/touch emulation 390 × 844.
- Browser artifact jihanki-browser-qa-1788, ID 15732740454: https://github.com/ilyaminineli/jihanki-site/actions/runs/47125530253/artifacts/15732740454
- Artifact report: two viewports, errors empty, warnings empty.
- Memory Weave source opening and BACK TO TRACE; documentary/interpretive gating; idempotency; persisted connection IDs; exactly two Notebook entries, sourceRecordIds, truth layers and caveats; Notebook history first visit and after reload; HOME hidden/aria-hidden/disabled state; PHOTO re-entry; RETURN to Yard.
- ArrowLeft/ArrowRight focus navigation tests all four transitions on both viewports: next, previous, first-to-last wrap, last-to-first wrap. This is browser keyboard-focus evidence, not a physical keyboard or assistive-technology session.
- No horizontal overflow; axe-core zero violations in tested Memory Weave, Notebook and Notebook-history contexts. Automated axe is not a full WCAG or screen-reader acceptance.
- Round action targets measured 36.38 × 34.92 CSS px desktop and 27.07 × 25.99 CSS px mobile emulation. Physical touch comfort remains unverified.

### Memory Weave source semantics

- Documentary connection uno-misaki-two-views: source IDs photo-251 and photo-206; caveat: records do not establish exact route/order.
- Interpretive connection uno-misaki-field-to-work: source IDs daily-2026-07-25, sound-12 and tunnel; caveat: does not prove that the bicycle bell is audible in the finished video.
- Global world.archiveRecordIds contains six IDs: Yard entry photo-02 and five Memory Weave endpoints. Global status becomes 6 / 6; the thread itself still has five endpoints. QA asserts the five exact endpoint IDs separately. Do not explain the fraction to an unfamiliar participant before observing their interpretation.

## Dependencies on other agents

- **Game Designer:** run the moderator-led, uncoached evaluation using docs/design/INVESTIGATION_COMPREHENSION_PLAYTEST.md; it covers Three Marks and Memory Weave. No unfamiliar participant session has happened yet.
- **Web Developer:** keyboard focus cycling is covered by QA. The previous offline-shell mismatch was resolved by Web; current archive steps pass. Continue JH-UI-001 desktop reading/visual review, physical touch, wide artifact window, screen-reader and responsive-device acceptance.
- **Systems Engineer:** no current runtime dependency blocks this QA route. Preserve engine/save provenance and machine-dialog contracts.
- **Sound Designer:** latest source-boundary/mute documentation was preserved. QA has not performed audible playback or device mute acceptance.
- **Integration Coordinator:** reconcile QA task/feature evidence in WORK_BOARD.md and FEATURE_REGISTRY.md. QA intentionally did not edit either shared file.

## Remaining work in priority order

1. Complete an uncoached participant evaluation of Three Marks and Memory Weave on the latest exact candidate. Record THREADS discovery, five-source comprehension, global 6 / 6 interpretation, both relationship explanations/caveats, Notebook revisit value and spontaneous route behavior. Record browser/device/input, viewport, timing and verbatim responses. Do not expose moderator reference answers.
2. Complete physical-device checks: touch comfort, reading, responsive layout and machine-owned dialog behavior.
3. Complete real screen-reader/assistive-technology and manual keyboard/focus/reading checks; automated axe and Playwright focus do not prove these.
4. Verify actual archive audio playback, global mute versus record-local mute, and audio transitions on an output device.
5. Keep JH-UI-001 C1–C4 IN_PROGRESS and C5 BLOCKED until the originating brief's evidence and owner acceptance requirements are met.

## Important continuation instructions

- Write only to game-design. Fetch latest remote HEAD and owned paths before each write; expected-HEAD guard every update. Abort and refresh if another agent advances the branch.
- Preserve all other agents' work. No force push, reset, commit rewrite, PR branch, main write or separate game page.
- Preserve three scenes, five Memory Weave endpoints, both authored links and their provenance caveats. Do not add another thread or room before the uncoached evaluation.
- Preserve global counter semantics: 6 / 6 includes photo-02 and the five thread records.
- Keep tests within QA-owned scripts/tests; do not edit runtime, world/record, CSS, audio or service-worker files.
- Do not edit another agent's handoff, Work Board, Feature Registry, integration report or owner-correction ledger.
- No local checkout was available. Do not claim local command execution or a clean local working tree.
- Automated desktop/mobile emulation, axe-core, CI and the moderator protocol are not substitutes for unfamiliar-player, physical-device, real screen-reader or audible-output acceptance.

---

## Historical implementation reconciliation — 3 December 2026 (superseded by the current QA handoff above)

> This snapshot supersedes older handoff passages below wherever they say only two CRT scenes exist, photo-02 is the only archive anchor, or the first archive-led connection thread remains unimplemented.

- Reviewed branch HEAD: 3bf9d7203d68b009e094d5cab5f69e799808533d (game-design).
- The active world has three in-CRT scenes: cabinet-yard, machine-interior / Return Channel, and memory-weave.
- Three Marks is implemented as a fictional mechanism investigation.
- Memory Weave is implemented as an archive-led Uno-Misaki investigation using photo-251, photo-206, daily-2026-07-25, sound-12 and tunnel.
- Two authored connections exist: uno-misaki-two-views (documentary) and uno-misaki-field-to-work (interpretive). Their evidence caveats are binding.
- The active engine gates confirmation on all canonical endpoint records being viewed; successful confirmation is idempotent, persists and creates a source-linked game Field Notebook entry. Focused tests cover prerequisites, persistence/export-import, provenance, repeated confirmation and old-save compatibility.
- Exact-head QA workflow 47025417854 and Archive/Browser workflow 47025417915 passed; the latter includes desktop/mobile Chromium and archive/reference validation.
- These automated results do not establish unfamiliar-player comprehension, physical-device ergonomics, actual screen-reader behaviour, or audible-playback acceptance.

**Next project gate:** conduct an uncoached evaluation of Three Marks and Memory Weave, then correct only demonstrated friction. Follow docs/ARCHIVE_DRIVEN_GAMEPLAY_EXECUTION_PLAN.md and current owner-correction briefs. Do not add another archive cluster or room before this gate.

**QA Engineer:** verify the full three-scene path and both archive connections; distinguish CI/browser evidence from player, physical-device, screen-reader and audible-output acceptance. The current green workflows are not sign-off for those gates.

## Earlier QA handoff snapshot — retained as history

**Current status:** **READY WITH KNOWN LIMITATIONS** for a focused, uncoached player session. Exact-head automated regression, archive/integrity and desktop/mobile Chromium checks pass on `a73e51100bc29dc9e071e24ec30618351299b7f2`; 121/121 tests passed. The new Three Marks CYCLE sequence is browser-tested, including wrong-result recovery, Pocket reward and HOME/reload/re-entry. This is not player-experience acceptance or release sign-off. Physical device, screen reader, manual axe incomplete-check review, audible playback and unfamiliar-player acceptance remain pending.
**Repository:** `ilyaminineli/jihanki-site`
**Locked branch:** `game-design` only
**Role:** QA Engineer only; tasks JH-QA-001 (integrated verification) and JH-QA-003 (sound-host evidence)
**Starting branch HEAD for this final stabilization continuation:** `7586607f58885b04a1937909956f6dc2caea4fc0`
**Latest exact-head source/test candidate:** `a73e51100bc29dc9e071e24ec30618351299b7f2`
**Latest QA source commits:** `4490dd2c16428d22219fd49443de72cdfa9acdd4` (replace stale legacy factory TODO with canonical host source contract) and `4e34e8c546e486ab3550ce00ae74153d6a6a5c77` (correct regex escaping).
**QA paths updated in this handoff:** `tests/game-integration.test.mjs`, `docs/qa/CABINET_YARD_QA_REPORT.md`, `docs/qa/CABINET_YARD_PLAYTEST_GUIDE.md`, and `docs/agents/handoffs/qa-engineer.md` only.
**Canonical player-facing application:** `index.html`; game CRT host: `#screen-content`.
**Local checkout:** unavailable; no local `git status`, local Node command or clean-working-tree claim is made.
**PR / release:** no merge, deployment or release action taken; Integration Coordinator owns PR/release reconciliation.

## Historical rescue verification — 3 December 2026 (superseded by current QA handoff above)

This block supersedes the earlier QA-run status in the historical continuation below.

- **Candidate:** `a73e51100bc29dc9e071e24ec30618351299b7f2`, branch `game-design`.
- **QA baseline #389 / Actions `46983691955`:** 121 tests; 121 passed; 0 failed.
- **Archive workflow #1668 / Actions `46983691808`:** job `143831477920` passed schema/game validation, full regressions, generated offline shell, interface hierarchy, archive/reference/local-asset and media-manifest validation.
- **Desktop/mobile Chromium:** job `143831477384` passed. It exercised initial wrong STEADY comparison, CYCLE selection, successful completion, Pocket reward and HOME/reload/PHOTO re-entry. The workflow reported two viewports, no page errors/warnings and uploaded artifact `jihanki-browser-qa-1668` / `15658559190`.
- **M2 test contract:** incomplete prerequisites remain distinct from a ready-but-misaligned configuration. The wrong result is accepted as a test without quest completion/reward; the selector can be toggled back; cooling OFF invalidates readiness; save export/import preserves mechanism flags; correct comparison grants the game-local rubbing once.
- **Not tested/accepted:** unfamiliar-player explanation or curiosity; physical handset/control comfort; real assistive-technology/screen-reader behavior; manual review of axe incomplete checks; actual speaker output/mute-tail audition. Browser emulation does not close these gates.
- **QA disposition:** READY WITH KNOWN LIMITATIONS for the owner/collaborator playtest. Do not mark M2 VERIFIED or the game rescued until the participant can explain the three marks/cuts/pulse-pause relationship and why their final state works without coaching.

## Historical QA continuation — 2 December 2026 (superseded by current verification above)

### 1. Role and final status

QA Engineer — **READY WITH KNOWN LIMITATIONS** for owner playtesting. It is not overall game acceptance or release approval.

### 2. Repository state

- Locked remote branch: `game-design` only.
- Branch starting HEAD: `7586607f58885b04a1937909956f6dc2caea4fc0`.
- Latest inspected tip before this documentation update: `4e34e8c546e486ab3550ce00ae74153d6a6a5c77`.
- QA commits: `4490dd2c16428d22219fd49443de72cdfa9acdd4`; `4e34e8c546e486ab3550ce00ae74153d6a6a5c77`.
- No local checkout was available. No local working-tree cleanliness or local test execution is claimed.

### 3. Work completed

- `tests/game-integration.test.mjs`: replaced the false legacy fake-browser TODO about a missing `JIHANKI_GAME_ENGINE` factory with assertions that the canonical `index.html` loads the engine before `cabinet-host.mjs`, the engine exports its versioned `create()` API, and the active CRT host instantiates the world through that API. The obsolete factory TODO is removed; matcher escaping was corrected in the follow-up QA commit.
- `docs/qa/CABINET_YARD_QA_REPORT.md`: refreshed current evidence, unresolved defects, ownership and validation boundaries.
- `docs/qa/CABINET_YARD_PLAYTEST_GUIDE.md`: refreshed the latest tested run/known defects and made the no-autoplay-before-gesture check explicit; retained the non-spoiler 5–10-minute owner protocol.
- `docs/agents/handoffs/qa-engineer.md`: records role/status, branch/commits, tests, findings, owner instructions and dependencies.
- The focused `tests/soundscape-handoff.test.mjs` accepted/rejected/unflagged/non-operate cue-count test already exists and passed in #317; QA did not duplicate it.

### 4. Integration

- Current host remains `index.html` / `#screen-content`, consumes the Systems `window.JIHANKI_GAME_ENGINE.create()` API, and uses the machine-owned `#artifact` adapter for long-form content. The current test now validates that public factory contract instead of the retired standalone fake-browser renderer.
- Sound cues still use the shared `JIHANKI_AUDIO` owner; the accepted flagged operate button-cue count test remains QA-owned and covered.
- All five role handoffs were reviewed. Systems and Sound refreshed their stabilization evidence while this QA pass ran; Game Design remains feature-frozen; Web needs to refresh its stale top-level C4 statement that incorrectly says the machine-owned dialog adapter is unavailable.
- Shared Work Board, Feature Registry, integration reports and owner-correction records remain coordinator-owned and were not modified.

### 5. Verification

- QA baseline #317 / Actions `46919358894`: exact HEAD `7586607f58885b04a1937909956f6dc2caea4fc0`, `node --test tests/*.test.mjs`, Node 22 — **112 tests, 110 passed, 0 failed, 0 skipped, 2 TODO**.
- Archive/browser workflow #1588 / Actions `46919358872`, same HEAD: world/game-core 14/14; full suite diagnostic 110 pass, 0 fail, 2 TODO; syntax, sitemap, SEO/public-route and interface checks passed; archive integrity failed at `media/video/README.txt`, media-manifest check skipped.
- Browser job `143596179549`, artifact `jihanki-browser-qa-1588` / `15625469366`: desktop 1440×960 and mobile/touch emulation 390×844 completed the central entry → Yard → pickup → Pocket/details → Return Channel → HOME/reload/re-entry flow. Tab order/focus, Enter, target dimensions, reduced motion, dialog focus return, HOME hidden/aria-hidden/disabled state, no overflow and no page/request errors passed.
- axe browser job found one serious Pocket-dialog `FICTIONAL` contrast failure at both viewports: 4.49:1 (#777777 over #070707). The browser job is **FAILED**, not passed.
- New source-contract test in `4e34e8c...` has **no post-change CI result yet**. It is not represented as passed. No local test execution was possible.

### 6. Defects

- **P0:** none found in QA-owned paths or the exercised central browser path.
- **P1 — Web:** Pocket-dialog `FICTIONAL` label contrast is 4.49:1; Web must adjust existing CSS and rerun desktop/mobile axe.
- **P2 — Integration Coordinator / archive-content owner:** `media/video/README.txt` checksum mismatch remains a separate archive integrity failure.
- **P2 — Web:** ArrowLeft/ArrowRight focus cycling between visible hotspots remains one tracked TODO. The physical action bank's desktop Tab sequence is separately verified.
- **Owner-only gates:** physical handset/touch, screen-reader, complete keyboard-only and dialog focus/escape cases, audible playback/mute, offline/storage recovery, unfamiliar-player discovery session.

### 7. Owner testing

- Start from `game-design`, update the branch, serve the repository root with `python -m http.server 8000` (`py -m http.server 8000` on Windows), and open `http://localhost:8000/`.
- Enter only through PHOTO → canonical `photo-02` → FOLLOW RETURN TRACE. Do not launch `game.html` as a separate game.
- Reset only with SAVE / STATUS → RESET GAME SAVE. Never use `localStorage.clear()` or broad Clear Site Data.
- Run the non-spoiler 5–10-minute participant session and then complete keyboard/touch, save recovery, mute/no-autoplay, screen-reader, reduced-motion and archive regression checklists in `CABINET_YARD_PLAYTEST_GUIDE.md`.
- Record branch SHA, browser/device/version, viewport/orientation, save state, input mode, reproduction steps, expected/actual result and evidence.

### 8. Dependencies

- **Web Developer:** correct Pocket contrast, rerun browser QA and update the stale C4/machine-dialog text in its own handoff; decide/fix the remaining hotspot arrow-navigation TODO.
- **Integration Coordinator / archive owner:** reconcile the `media/video/README.txt` checksum without altering original archive text or media; update the stale Work Board, Feature Registry and coordinator reports.
- **Project owner:** decide JH-OWN-001 Field Impression scope; complete independent JH-OWN-002 playtest/device/accessibility/audio acceptance.

### 9. Persistent handoff

`docs/agents/handoffs/qa-engineer.md` updated alongside the QA report and owner guide. Only QA-owned test/docs paths were changed.

### 10. Final recommendation

**READY WITH KNOWN LIMITATIONS** for the project owner's independent manual playtest. The main integrated loop has browser evidence, but the contrast issue, archive checksum failure, remaining keyboard hotspot TODO, pending post-change test CI and physical/assistive/audio checks remain visible. No JH-UI-001 item or owner playtest is marked complete.

## Previous coordinated parallel-round QA continuation — retained as history

### 1. Scope and synchronization

- **Role:** QA Engineer only. Tasks remain JH-QA-001 (current-head browser/device and integrated QA) and JH-QA-003 (QA evidence and focused audio-host regression).
- **Feature scope:** JH-FTR-001–019 evidence for JH-QA-001; JH-FTR-016 sound dispatch coverage for JH-QA-003. Related owner correction JH-UI-001 C1–C5.
- **Required research:** re-read the parallel-round instructions; current Machine Integration Contract; `docs/README.md`; Work Board; Feature Registry; owner-correction index and full JH-UI-001 brief; current QA report, playtest guide and QA handoff; current Systems, Sound and Game Designer handoffs; browser script, tests and relevant runtime sources.
- **Owner correction state:** C1–C4 remain IN_PROGRESS; C5 remains BLOCKED. No correction status was edited or marked SOLVED/DEFERRED. Field Impression scope decision JH-OWN-001 remains owner-pending.
- **Shared branch:** `game-design` only. Parallel-round starting head `031870c23d19afb576e8c344deeb3e3071c5c448`; latest inspected/pushed QA head `f17ef7dac34fa0eddce3688df36be26e0e8adc15`. Concurrent Systems, Sound and Game Designer commits were inspected and preserved.
- **No local checkout:** no local `git status`, local Node test or clean working-tree claim.

### 2. QA-owned browser coverage

- `e41deb51a5a7d2bfa2e0d2dfaba120c2fb349040` — extends `scripts/browser-qa.mjs` with desktop Tab traversal of all 8 physical controls, visible focus-ring checks, Enter activation of Return Channel, rendered target-size measurement at both viewports, reduced-motion preference capture and strict HOME hidden/aria-hidden/disabled state verification.
- `f17ef7dac34fa0eddce3688df36be26e0e8adc15` — adjusts the reduced-motion duration threshold to allow the site's computed `0.00001s` (0.01 ms) near-zero duration, while failing any transition longer than 1 ms.
- These commits changed `scripts/browser-qa.mjs` only. No Web CSS, HTML, host runtime, Systems engine/save, Sound metadata, design content, archive file, shared Work Board, Feature Registry or owner-correction ledger was edited by QA.

### 3. Browser evidence and current run state

**Completed predecessor browser run #1580**, Actions ID `46916217594`, at parent HEAD `e41deb51a5a7d2bfa2e0d2dfaba120c2fb349040`, artifact `jihanki-browser-qa-1580` / ID `15624043305`:

- Desktop Tab order reached all eight controls in sequence; each control remained visible and displayed a 2px solid focus outline.
- Desktop keyboard Enter activated the mapped Return Channel action.
- Rendered hit/focus target sizes: desktop **36.38×34.92 CSS px**; mobile **27.07×25.99 CSS px** (all eight controls, above the 24px check).
- After HOME, the action bank was hidden, `aria-hidden="true"`, and all eight controls disabled.
- Reduced-motion preference was enabled; computed control transition duration was `0.00001s` (0.01 ms). The original strict `> 0` check produced a false-positive. That threshold was corrected in `f17ef7da...` to fail only above 1 ms.
- The run still found the serious Pocket-details `FICTIONAL` label color-contrast failure (4.49:1) on desktop and mobile. The browser job failed for the false-positive reduced-motion assertion and this real contrast finding; it is not an all-green browser result.

**Final browser run #1587**, Actions ID `46918077416`, job `143591550939`, artifact ID `15626840972`, ran on docs HEAD `3811526909d100cbddb6f4ede89a227d5b0ce232` (implementation code HEAD `f17ef7dac34fa0eddce3688df36be26e0e8adc15`). It completed desktop 1440×960 and mobile/touch emulation 390×844. All eight desktop Tab stops and 2px focus rings passed; Enter activated Return Channel; mobile targets measured 27.07×25.99 CSS px; reduced-motion was active with computed 0.01ms duration, below the 1ms threshold; dialog focus return and HOME bank hidden/aria-hidden/disabled passed. No horizontal overflow, page errors or failed local requests. The browser job failed only on the known Pocket-dialog axe contrast violation (4.49:1).

### 4. Automated regression and archive result

Archive workflow #1587 / Actions ID `46918077416`, archive job `143591551948`, on docs HEAD `3811526909d100cbddb6f4ede89a227d5b0ce232` (implementation code `f17ef7da...`):

- Game validation and game-core tests: **14/14 passed**.
- `node --test tests/*.test.mjs`: **112 tests, 110 passed, 0 failed, 0 skipped, 2 TODO**.
- Tracked TODOs remain hotspot arrow-key navigation (Web) and the `JIHANKI_GAME_ENGINE` factory API expectation (Systems/integration).
- Archive validation failed at `Media checksum mismatch: media/video/README.txt`; earlier syntax, sitemap, SEO, game/core and interface validation passed. Media-manifest validation was skipped after the integrity failure.
- No QA correction was made to the archive file or its manifest.

### 5. Open ownership and boundaries

- **Web Developer:** owns Pocket-dialog truth-layer label styling. Prior browser evidence: `#777777` on `#070707`, 11px normal text, measured 4.49:1 vs required 4.5:1; selector `section > ul > li > .crt-game-list-heading > span`. Fix in Web-owned CSS and rerun desktop/mobile axe; QA did not change CSS.
- **Archive/content owner via Integration Coordinator:** resolve `media/video/README.txt` checksum.
- **Project owner:** physical-device/touch, screen-reader, audible-playback/mute-tail and unfamiliar-player acceptance. CI mobile is touch emulation, not physical hardware.
- **Systems / Web:** maintain existing machine dialog and save recovery contracts. QA read the latest Systems/Sound/Design handoffs and preserved their current commits. No other-role work was duplicated.
- **Integration Coordinator:** Work Board and Feature Registry remain stale (still reference QA #171/#1411, handoff-refresh-needed, and outdated dialog/adapter evidence); reconcile them. QA did not edit those coordinator-owned files.

### 6. Next action

1. Ask Web to correct Pocket `FICTIONAL` label contrast and rerun desktop/mobile axe after the CSS fix.
2. Route `media/video/README.txt` checksum reconciliation through the Integration Coordinator to the archive/content owner.
3. The project owner still needs physical-device touch, full screen-reader, audible playback/mute-tail and unfamiliar-player acceptance.
4. Do not change the Work Board, Feature Registry, owner-correction ledger, CSS, runtime, archive content or another agent's handoff from QA.

## Historical continuation — integrated current-head browser QA (superseded by the coordinated parallel-round update above)

### 1. Assignment, scope, branch and owner-correction review

- **Role:** QA Engineer; assignment unchanged.
- **Registered tasks:** JH-QA-001 (current-head automation and integrated browser/device QA) and JH-QA-003 (QA evidence refresh and focused sound-host regression).
- **Feature scope:** JH-QA-001 covers JH-FTR-001–019 with QA evidence; JH-QA-003 covers JH-FTR-016. Related owner correction: JH-UI-001 C1–C5.
- **Owner-correction research:** reviewed `docs/implementation/owner-correction-briefs/README.md` and the full relevant JH-UI-001 brief. C1 HOME lifecycle, C2 round pictograms, C3 CRT parity and C4 compact CRT/dialog reuse remain **IN_PROGRESS**; C5 integrated acceptance remains **BLOCKED**. QA did not edit the original brief or mark any item SOLVED/DEFERRED.
- **Locked branch:** `game-design` only. Initial reconstructed remote HEAD `f2a66da96aa9f2bf0c3e4fc5651abe234853b540`; first QA write base `434553524c4974fefb6ac6fdadb75b42262f6aa8`; latest tested implementation HEAD `3235661b474747cd7b25adfaa184f1e1ad32a078`. This docs refresh is based on that exact HEAD. No other branch was written.
- **Local checkout:** unavailable. No local working-tree cleanliness or local test execution is claimed.
- **Allowed/changed paths:** QA-only `tests/cabinet-layout-reference.test.mjs`, `tests/game-action-bank-handoff.test.mjs`, `tests/machine-host-architecture.test.mjs`, `tests/satyam-trace-source.test.mjs`, `scripts/browser-qa.mjs`, this QA handoff, QA report and owner playtest guide. No shared Work Board, Feature Registry, owner-correction ledger or another agent's handoff was edited.

### 2. QA implementation commits

All commits below were pushed to locked remote `game-design` with normal fast-forward updates and no force-push:

- `18eeda4c685b70cab0d6efca75757501ed0ac2fc` — source-aligned regression assertions in four QA test files.
- `3790589e928d01282e665c6d5b8cd003fc0e32e7` — multiline action-bank, Pocket, scale and dialog assertions.
- `1c24a080c0fe096d3b72dbbabfbb919ed256db45` — current Notebook-dialog wording and wide-view markup.
- `7f4275c0188e2e64dcffe29f029b76ba9e83262c` — multiline host render guard and live game-dialog typography.
- `15e7ad282ac35fcc624cfbc41ad67feede8331b5` — multiline mobile wide-control CSS assertion.
- `3235661b474747cd7b25adfaa184f1e1ad32a078` — exercise integrated Yard, Pocket, Return Channel, HOME and save-preserving re-entry in desktop/mobile Chromium.

Regression updates remove brittle line-format assumptions; they do not weaken intended behaviour assertions. The two tracked integration TODOs were preserved.

### 3. Exact verification evidence on current implementation HEAD

**GitHub Actions archive run #1568 / ID `46906973653`, job `143551702938`:**

- Game validator and game-core tests: 14/14 passed.
- `node --test tests/*.test.mjs`: 111 tests, 109 passed, 0 failed, 0 skipped, 2 TODO.
- Archive/reference integrity failed: `Media checksum mismatch: media/video/README.txt`. Media-manifest validation was skipped. This file is outside QA ownership and was not changed.

**Browser job `143551703689` in run #1568, artifact `jihanki-browser-qa-1568` / ID `15617472934`:**

- Chromium desktop 1440×960 and mobile/touch emulation 390×844.
- **Passed in both:** original cabinet route retained; PHOTO → `photo-02` → FOLLOW RETURN TRACE; Yard inside `#screen-content`; existing eight-button `#game-action-buttons` group visible with `role="group"`, `aria-label="Cabinet game actions"`, eight enabled and named controls; Carbon Slip pickup via `#memory-button`; Pocket panel and details dialog opened; close restored focus to the initiating control; action 4 entered Return Channel and its accessible name changed to “Operate the cooling relay”; HOME returned to machine home; reload/re-entry through PHOTO preserved the Carbon Slip in game-local Pocket.
- **Passed in both:** no horizontal overflow, no page/JavaScript errors and no failed local requests. axe reported zero violations on home, Yard, Pocket panel, Return Channel and Aokigahara.
- **Failed in both:** one serious axe `color-contrast` violation in Pocket details dialog. Target `section > ul > li > .crt-game-list-heading > span`, the `FICTIONAL` truth-layer label; foreground `#777777`, background `#070707`, 11px normal text; measured ratio **4.49:1** (minimum 4.5:1). Evidence: `desktop-game-pocket-dialog.png`, `mobile-game-pocket-dialog.png`, `axe-desktop-pocket-details-dialog.json`, `axe-mobile-pocket-details-dialog.json`.
- The browser job correctly failed on this serious accessibility violation; do not suppress or downgrade axe to obtain a green CI status.

### 4. Visitor path and state-dependent visibility tested

- **Application:** `index.html` only; gameplay never navigates away from the cabinet. No separate `game.html`, shell, iframe or game route.
- **Entry:** original PHOTO selector `#photo` → canonical record `photo-02` → existing artifact action `[data-game-trace-action="follow"]`.
- **Scene surface:** active game view is rendered in `#screen-content`; Yard enters Return Channel using `#game-action-4`.
- **Object pickup:** existing physical `#memory-button` retrieves Carbon Slip at Yard pickup tray.
- **Pocket:** existing `#game-action-7` opens Pocket; `[data-game-dialog="pocket-details"]` opens the machine-owned artifact window; `#artifact-close` closes it.
- **HOME:** existing `#home-button` exits to machine home without clearing the game save. Browser reload and same PHOTO re-entry retained Carbon Slip.
- **Action bank visibility:** `#game-action-buttons` is hidden/aria-hidden/disabled outside an active game CRT scene, while maintenance is active, or when an artifact dialog is open. In Yard and Return Channel its eight native controls are visible, enabled and have scene-specific accessible names/title text. QA created no visitor-facing DOM IDs, controls, labels or runtime handlers.

### 5. Dependencies, findings and limitations

- **Web Developer:** owns active CSS/markup and Pocket truth-layer label. Increase the existing label contrast above 4.5:1 without changing truth-layer meaning or adding a new palette; rerun desktop/mobile Pocket-dialog axe checks. Complete visual clarity, touch, focus and screen-reader checks for the action bank.
- **Web Developer / Systems Engineer:** JH-UI-001 C1–C4 still require owner implementation/acceptance evidence. Coordinate any public machine-dialog API changes; QA must not bypass machine-owned dialog lifecycle.
- **Sound Designer:** audible playback, shared mute preference and in-progress one-shot tail need real browser/audio-device audition. Existing `tests/soundscape-handoff.test.mjs` passed accepted flagged `operate` (one cue), rejected `operate` (no cue), accepted unflagged `operate` (no operation cue), and accepted flagged non-`operate` (no operation cue) call-count cases. No duplicate test was added.
- **Project owner:** perform physical-device/touch, full keyboard, screen-reader and audible playtest, then record JH-OWN-002 acceptance. JH-OWN-001 still owns the Field Impression scope decision.
- **Archive/content owner (route via Integration Coordinator):** reconcile `media/video/README.txt` checksum; QA must not change canonical content or manifest.
- **TODOs retained:** keyboard arrow navigation across visible hotspots (Web task) and `JIHANKI_GAME_ENGINE` factory API exposure (Systems/integration task).
- **Not verified:** physical handset/tablet, physical touch-target ergonomics, full keyboard sequence, screen-reader announcements, actual audible playback/mute-tail, offline service-worker reload/recovery, unfamiliar-player pacing. CI mobile is viewport/touch emulation, not physical hardware.
- **Release boundary:** no PR merge, deployment or release approval. PR/release decisions remain owner/Integration Coordinator work.

### 7. Pull-request review (read-only)

- **PR #18** `JIHANKI — Art Game Bible, Direction and Agent Implementation Plan`: closed, unmerged, still marked draft; base `main`, head branch `docs/art-game-direction-and-milestones`, head SHA `902f66a8ef3a7b7607106f9d304f84dc355f50a8`, 94 changed files. This head is not the locked `game-design` branch and is not the current integration PR.
- **PR #20** `Delete .idea directory`: open, base `game-design`, head `main` at `2c008acb2471800258e2e8f1457eee942d4ea558`; changed paths are the seven `.idea/**` files only (0 additions, 48 deletions). It does not have `game-design` as its head and must not be treated as the current integration PR or a reason to write to `main`.
- No PR examined here was merged or modified by QA. The integration coordinator/project owner must decide PR reconciliation; the fixed write target remains `game-design` only.

### 8. Documentation refresh and latest exact-branch rerun

- QA report and playtest guide were refreshed in documentation commit `f63fa130227bb45d0574dd1d0bd33cf1584207d7`; that commit also contains the initial current-state update to this handoff.
- On that exact branch HEAD `f63fa130227bb45d0574dd1d0bd33cf1584207d7`, QA baseline run #300 / Actions ID `46909031633` passed; log totals: **111 tests, 109 passed, 0 failed, 0 skipped, 2 TODO**.
- Archive/browser run #1569 / Actions ID `46909031735` reran on the same exact HEAD. The browser flow again completed at both viewports and reported the same serious Pocket-dialog contrast failure; archive validation again failed on `media/video/README.txt`. Browser job ID `143559084598`, archive-integrity job ID `143559083974`.
- The latest handoff-only commit records PR context and this exact rerun. See the resulting branch commit containing this update in the branch history; the session closeout records its resulting SHA.

### 6. Continuation instructions

1. Start from the latest remote `game-design` branch and inspect current HEAD before edits.
2. Do not recreate existing accepted/rejected sound dispatch tests or original QA baseline repairs.
3. Wait for the Web-owned contrast fix, then rerun desktop and mobile Pocket-dialog axe scans. Preserve failing evidence until the source correction is verified.
4. Route the archive checksum issue through the Integration Coordinator.
5. Do not modify `media/video/README.txt`, game runtime, CSS, archive records, another agent's handoff, Work Board, Feature Registry or JH-UI-001 ledger from QA.
6. Do not mark any JH-UI-001 item SOLVED from this CI run alone.

## Historical continuation — final stabilization and owner playtest package (superseded by current evidence above)

### 1. Role, tasks, features and owner-correction review

- **Role:** QA Engineer; assignment unchanged.
- **Tasks:** JH-QA-001 — current-head automation and independent integration verification; JH-QA-003 — focused sound/audio-host regression and QA evidence refresh.
- **Features:** JH-FTR-006 (physical game-action bank), JH-FTR-012 (Pocket / Field Notebook / Save Status), JH-FTR-016 (shared machine audio), plus JH-UI-001 C1–C5 acceptance coverage.
- **Owner correction research:** read `docs/implementation/owner-correction-briefs/README.md` and the full JH-UI-001 brief. C1–C4 remain IN_PROGRESS; C5 remains BLOCKED. No item was marked SOLVED or DEFERRED.
- **Allowed paths used:** QA tests in `tests/`, `docs/qa/CABINET_YARD_QA_REPORT.md`, `docs/qa/CABINET_YARD_PLAYTEST_GUIDE.md`, and this QA handoff. `.github/workflows/qa-baseline.yml` required no change. No runtime, Web, Systems, Game Designer, Sound, owner-correction, Work Board or Feature Registry files were edited by QA.

### 2. Shared branch and preserved contributions

- **First shared HEAD inspected:** `402c8f9a3528c0f89bc7655df377810115d359b7`.
- **Latest shared HEAD inspected before this handoff write:** `7475ebcde37c1c9c37b587eb4169e8d1caac67d9`.
- All source and test writes targeted only `game-design`. No other branch was created or written; no force-push, reset, history rewrite, merge, PR creation or deployment was performed.
- Systems' public `JIHANKI_MACHINE.openGameDialog/closeGameDialog` adapter and Web's host adoption were preserved. The Web implementation keeps the original `#artifact` machine dialog as the single window, maintains the CRT scene underneath, returns focus to the opener, suppresses/restores the game audio profile, and re-renders/focuses the Save / Status opener after successful import/reset.
- Web's shared mute implementation was preserved. It tracks active one-shots, pauses/rewinds them on shared mute, and invalidates the rest of an interrupted sequence. The service-worker shell/runtime cache version is v72.
- The Game Designer, Systems, Sound and Web agents' work and the original JH-UI-001 ledger were read and preserved. The owner-correction brief is the canonical resolution ledger.

### 3. QA-owned test additions and coverage

**Machine-owned game dialog / compact CRT**

- QA updated `tests/game-action-bank-handoff.test.mjs` to match the final integrated implementation rather than the superseded inline-disclosure version.
- The test checks that Pocket uses a compact description preview and opens the complete object description in the machine-owned dialog; Notebook shows the two latest entries and opens full game-local history in that dialog; Save / Status routes its tools through the same dialog.
- A VM harness executes the production machine dialog functions and verifies accepted open; invalid content, maintenance, transaction, non-game and existing-overlay rejections; close by matching ID; mismatched-ID rejection; connected opener focus return; game view preservation; audio panel suppression/profile restoration; and the existing machine close/backdrop/Escape/Tab routes.
- A separate assertion covers successful reset/import closing the dialog, re-rendering Save / Status, and focusing the replacement Save Tools opener.
- **Visitor paths:** original `index.html` → PHOTO → canonical `photo-02` → FOLLOW RETURN TRACE → Cabinet Yard in `#screen-content`; Pocket, Notebook and Save Tools are opened from their existing in-CRT/physical controls. No second application, page, modal, button bank or game-engine implementation was added by QA.

**Sound and shared mute**

- QA retained the `performHotspot()` call-count check: accepted flagged `operate` → exactly one `button` cue; rejected `operate`, accepted unflagged `operate`, and accepted flagged non-`operate` → no cue; action dispatch precedes the cue.
- QA added a shared-audio harness regression. It starts a button SFX, event cue and Carbon Slip pickup sequence, enables mute, verifies active instances pause/rewind, then unmutes before the original pickup cue's normal end and confirms `pickupClose` does not resume. New cue instances also remain blocked while muted.

**Action-bank accessibility**

- The existing QA assertion for the eight-control `#game-action-buttons` `role="group"` and label remains. The bank is distinct from the eight archive selectors, hidden/aria-hidden/disabled outside valid game CRT scenes, and uses scene-specific native button names with decorative SVGs.

### 4. Exact verification evidence

| Check                                             | Exact tested HEAD                          | Result                                                                                  |
| ------------------------------------------------- | ------------------------------------------ | --------------------------------------------------------------------------------------- |
| GitHub Actions QA #235 / `46756085490`            | `837f9c345a8da82506d0d384e3981a220bbf6586` | **94 passed, 0 failed, 0 skipped, 0 TODO.** Node.js 22; `node --test tests/*.test.mjs`. |
| Archive/reference validator #1478 / `46756085423` | `837f9c345a8da82506d0d384e3981a220bbf6586` | **All stages passed.** 361 runtime archive records, 341 manifest assets.                |

The job logs show checkout of `game-design`, 94/94 QA totals, a successful full archive integrity check, and a current 341-asset media manifest. These checks cover source/VM/harness behaviour, not a live browser/device session.

No local checkout was available. QA did not run a local Node command, inspect a local `git status`, capture a browser screenshot, use a physical touch device, run a screen reader or audition real audio.

### 5. Current integrated state — designed / implemented / integrated / verified boundaries

- **Original cabinet host:** implemented and integration-source verified; actual browser visibility and visual parity still require owner browser/device testing.
- **Eight game-action buttons:** implemented and source/automated verified for role, names, scene mapping, hidden/disabled state and SVG semantics; actual glyph clarity, focus traversal, touch hit area and screen-reader announcements are not verified.
- **Machine-owned Pocket / Notebook / Save dialogs:** Systems adapter and Web host routing implemented; QA VM tests cover open/reject/close/focus/audio and the post-import/reset Save panel refresh. Live dialog layout, keyboard/focus, screen-reader and mobile size remain unverified.
- **Shared machine audio:** Web runtime source implements active-mute interruption and queued-sequence cancellation; QA harness covers this control flow. Audible output, levels, activation gesture, preference persistence, dialog audio restoration and ambient-loop non-overlap remain unverified on a real browser/audio device.
- **Optional Field Impression:** implemented in game-local state as an interpretive note, but owner scope remains unresolved under JH-OWN-001. Do not make it mandatory or imply project-owner approval.

### 6. Owner-correction resolution state

| Item                                      | Status      | Remaining QA evidence                                                                                                                                       |
| ----------------------------------------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| JH-UI-001 C1 — HOME lifecycle             | IN_PROGRESS | Real-browser HOME/Escape, pending transaction/maintenance guard, save preservation and PHOTO re-entry.                                                      |
| C2 — round-control pictograms             | IN_PROGRESS | Visual clarity, keyboard focus order, touch target response, both scenes and screen-reader group/button announcement.                                       |
| C3 — CRT visual parity                    | IN_PROGRESS | Native CRT desktop/mobile contrast/readability, clipping and representative screenshots.                                                                    |
| C4 — compact CRT and machine-window reuse | IN_PROGRESS | Public machine dialog and host use are implemented and automated; live desktop/mobile fit, long-form content, focus return and assistive technology remain. |
| C5 — integrated acceptance                | BLOCKED     | Depends on C1–C4 and recorded integrated browser/device evidence.                                                                                           |

No correction item was marked SOLVED or DEFERRED. The project owner retains final acceptance authority.

### 7. Remaining defects, risks and dependencies

- **P0:** no P0 failure was exposed by the automated QA and archive jobs on the tested HEAD. This is not a claim that the live integrated application has no P0 defect; no browser acceptance was performed.
- **P1 / owner-test blocking evidence:** first entry and navigation; HOME/return/re-entry; dialog usability and focus; desktop/mobile clipping; keyboard/touch operation; screen-reader behaviour; save recovery on real browser storage; audio activation/mute/scene transitions. These are currently unverified rather than demonstrated failures.
- **P2 / non-blocking:** audible levels and subjective balance; small visual spacing/typography refinements if found during owner playtest.
- **JH-OWN-001 remains BLOCKED:** project owner must decide whether optional Field Impression is in scope for the frozen vertical slice or deferred.
- The Work Board and Feature Registry are coordinator-owned and remain stale: the Work Board still cites QA #171/#1411 and JH-QA-003 `handoff-refresh-needed`; the registry still describes JH-FTR-012 machine-window reuse and JH-FTR-016 active-mute coverage as pending. The Integration Coordinator should reconcile JH-QA-001/JH-QA-003 and JH-FTR-006/JH-FTR-012/JH-FTR-016 to QA #235/#1478 and these QA commits. QA did not edit these shared tracking files.

### 8. Owner playtest — recommended order

1. Follow `docs/qa/CABINET_YARD_PLAYTEST_GUIDE.md` from a clean game save on the locked branch. Enter through PHOTO → `photo-02` → FOLLOW RETURN TRACE.
2. Verify both scenes, the eight round controls, original archive selectors, COIN, HOME, MEMORY / PICK UP and maintenance/purchase arbitration.
3. Open Pocket details, Notebook history and Save Tools; test close, backdrop, Escape, Tab, focus return, underlying CRT preservation, and save import/reset panel refresh. Use a disposable test profile for reset/import trials.
4. Run the screen-reader and desktop/mobile/touch checks in the playtest guide. Capture browser/version, device, viewport/orientation, screenshots and repro steps for every failure.
5. Test mute after a user gesture; interrupt a live one-shot and the Carbon Slip pickup sequence with shared mute, unmute, and verify the cancelled cue does not return. Listen for selector, relay, pickup and HOME feedback.

The guide is a test protocol, not a spoiler walkthrough. The project owner has not completed this playtest; do not mark owner acceptance done.

### 9. Branch and change boundary

- Latest branch inspected: `1ccd8b5b723a3291694832515c79dd8ce2a8c49b` (`game-design`).
- Latest exact QA/archive evidence: #235 / `46756085490`; #1478 / `46756085423`.
- QA-owned paths changed this round: `tests/game-action-bank-handoff.test.mjs`, `tests/soundscape-handoff.test.mjs`, `docs/qa/CABINET_YARD_QA_REPORT.md`, `docs/qa/CABINET_YARD_PLAYTEST_GUIDE.md`, and this handoff. Workflow unchanged.
- No other role-owned paths, Work Board, Feature Registry, owner-correction ledger or app runtime were edited by QA.

**Final QA recommendation:** the automated QA contribution and owner playtest package are **READY WITH KNOWN LIMITATIONS**. The project is ready for its creator's independent manual exploration as a candidate build, not release-approved or fully verified. Browser/device, accessibility and real-audio acceptance remain open.

---

## Previous continuation — 2 December 2026 (historical snapshot; superseded by latest evidence below)

### Assigned task and scope

- **Task:** JH-QA-003 — QA evidence refresh and focused audio-host assertion.
- **Feature:** JH-FTR-016 — Shared machine audio.
- **Related owner-correction brief:** JH-UI-001 — Machine Mode, HOME Lifecycle and CRT Integration; QA reviewed the index and the complete originating brief. C1–C4 remain IN_PROGRESS; C5 remains BLOCKED. No correction item was marked SOLVED.
- **Allowed paths:** `tests/soundscape-handoff.test.mjs`, `.github/workflows/qa-baseline.yml` only if a new workflow defect is found, `docs/qa/CABINET_YARD_QA_REPORT.md`, `docs/qa/CABINET_YARD_PLAYTEST_GUIDE.md`, and this role handoff. Only the test and the two QA documents plus this handoff were changed. The workflow required no change.
- The Integration Coordinator alone owns `docs/agents/WORK_BOARD.md` and `docs/agents/FEATURE_REGISTRY.md`; neither was edited. The original JH-UI-001 ledger and its index were not edited.

### Current production path and QA implementation

The tested visitor path is the existing machine-hosted route: `index.html` → original cabinet → `#screen-content` → Return Channel → authored `cooling-switch` hotspot. The active production handler is `performHotspot(spotId)` in `js/game/cabinet-host.mjs`:

1. It locates the hotspot in the current engine snapshot.
2. It calls `engine.performAction(spotId)`.
3. It returns without sound if the action is rejected.
4. It dispatches exactly one `window.JIHANKI_AUDIO.sfx("button")` only after acceptance and only when `spot.action === "operate"` and `spot.flagId` is truthy.

The QA regression in `tests/soundscape-handoff.test.mjs` extracts and executes that production function using isolated engine/audio stubs. It verifies: accepted flagged `operate` → one button cue; rejected `operate` → zero; accepted unflagged `operate` → zero; accepted flagged non-`operate` → zero; and the cue occurs after the engine command. The extraction is guarded by stable function-boundary markers so a refactor that changes the boundary fails visibly rather than silently testing a substitute implementation.

**Visitor accessibility and control declaration:** QA added no player-facing control, DOM ID, selector, action name, accessible label, handler, API, coordinate or responsive rule. The existing `cooling-switch` hotspot is authored in the Return Channel world data, is available only while that scene is rendered in the CRT, and uses its authored label “Operate the cooling relay”. The new automated test is **not player-facing**. No runtime implementation was changed.

### QA-owned commits

- `47c19329d2b7c0976212183c38f7f2c841409b2d` — `qa: assert accepted operation cue dispatch`; added the focused call-count regression.
- `162ae890eee72050f83bbe4b02109b3012df3047` — `qa: fix host test function boundary`; corrected the newline delimiter used to extract production `performHotspot()`. This is the exact source/test commit verified by the Actions runs below.
- `111c919133468152ddf74c427d493a8af05cd88a` — refreshed `docs/qa/CABINET_YARD_QA_REPORT.md` with current automated/archive evidence and the regression details.
- `2086a41039a8279b9a0249109c72255bac51dfcb` — refreshed `docs/qa/CABINET_YARD_PLAYTEST_GUIDE.md` with verified run IDs, archive status and manual audio checks.

Other agents' concurrent work was preserved. Web handoff commits `cb8fb4f81a3b07e1770747a699be1a897bf98eaa` and `453f9ffa4d654e49b645a01691b12945cccf874b` changed only Web-owned handoff material between QA commits; QA did not modify those files.

### Verification performed

| Check                       | Exact evidence                                                                         | Result                                                                                                                                                                                    |
| --------------------------- | -------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| QA regression baseline      | Actions run ID `46746210207`, tested commit `162ae890eee72050f83bbe4b02109b3012df3047` | **90 tests passed; 0 failed, 0 cancelled, 0 skipped, 0 TODO.** New sound-dispatch test is subtest 90.                                                                                     |
| Archive/reference validator | Actions run ID `46746210181`, same tested commit                                       | **Success.** JavaScript syntax, world/game-state tests, interface hierarchy/shell geometry, archive/relationships/local assets and media manifest all passed; 361 records and 341 assets. |
| Workflow command            | QA job log                                                                             | `node --test tests/*.test.mjs`, Node.js 22; executed by GitHub Actions.                                                                                                                   |
| Branch/source inspection    | GitHub remote compare and commit inspection                                            | `game-design` existed and was the only write target; test commit and later documentation-only commits were preserved.                                                                     |

The QA run and archive validator are tied to `162ae...`. The then-current shared branch tip before this handoff update was `2086a...`; intervening changes were handoff/documentation-only. No local checkout was available, so no local `git status` or local test execution is claimed.

### Remaining acceptance and dependencies

- **JH-UI-001 C1 — IN_PROGRESS:** real-browser HOME/Escape guards, game-save preservation and PHOTO re-entry remain untested.
- **C2 — IN_PROGRESS:** visual pictogram clarity, keyboard traversal, touch response and screen-reader announcement remain untested.
- **C3 — IN_PROGRESS:** desktop/mobile CRT contrast and readability screenshots remain untested.
- **C4 — IN_PROGRESS:** compact CRT exists, but the public machine-owned dialog adapter/close/return/focus contract from Systems JH-SYS-003 and browser verification remain outstanding.
- **C5 — BLOCKED:** integrated acceptance depends on C1–C4 and recorded browser/device evidence.
- **JH-OWN-001 remains BLOCKED:** project-owner decision required on whether the implemented optional Field Impression composer is included in the frozen slice or deferred. Its presence in source is not scope approval.
- **JH-OWN-002 remains owner-test-needed:** project owner must perform and record integrated browser/device acceptance using the refreshed playtest guide.
- **Sound acceptance remains incomplete:** Sound Designer / owner must audition actual playback, balance, shared mute persistence and the already-playing one-shot mute tail on a real browser/audio device. The regression verifies call counts and ordering, not audible output.

### Next concrete QA work

1. Re-check new commits and Actions on `game-design` before claiming any subsequent exact-HEAD baseline. The refreshed report/guide/handoff are documentation changes and must not be mistaken for a new runtime acceptance.
2. When the Systems-owned dialog adapter decision is integrated, add or update only QA-owned assertions for its agreed public contract; do not edit machine/System/Web runtime.
3. Join the independent desktop/mobile, keyboard/touch and screen-reader regression pass after a browser/device environment and evidence are available.
4. Keep JH-UI-001 correction statuses unchanged until the original brief has exact implementation, automated and applicable browser/device evidence. Do not update the Work Board or Feature Registry; send coordinator the completed evidence for alignment.

**Continuation rule:** JH-QA-003's focused test and QA evidence refresh are committed and CI-verified. The overall integrated game is not signed off; browser/device, accessibility and physical-audio checks remain open.

---

## Previous continuation — 1 December 2026 (historical snapshot)

### Assigned QA work and outcome

- **JH-QA-001 — current-head automation:** the automated portion is complete through the current inspected source/test snapshot. GitHub Actions run #149 / `46732001479` at `f4df04a0cb84f0d21264531835a75be416b62f02` passed; run #151 / `46732213246` at `7a19f9c0b005f15d8105bed8f918fdadaedf4575` passed **89/89**. The latter includes the updated report and validates the updated Systems sound-event assertions as well as prior UI assertions.
- **JH-QA-001 — integrated browser/device acceptance:** still **NOT COMPLETE**. No browser, mobile device, screen-reader, physical pointer/touch, audible playback or unfamiliar-player session was performed in this environment. The current task cannot be accepted from source inspection/Node tests alone.
- **JH-QA-002 — workflow path filters:** implemented. `.github/workflows/qa-baseline.yml` now watches `docs/**` and `css/crt-game.css` under both `push` and `pull_request`, alongside existing code/test paths. The obsolete flat documentation paths were removed. The baseline still runs `node --test tests/*.test.mjs` on Node.js 22.

### QA-owned commits and changed files

- `tests/cabinet-host-interaction.test.mjs`
  - `2629337cb5c84a4b538cda6481c485f699158a37`: replaced the stale generic NOTEBOOK accessible-name assertion with all eight Yard and Return Channel names; checks title parity, decorative non-focusable SVGs and no visible microtext.
- `tests/game-action-bank-handoff.test.mjs`
  - `b79d3cf771b9b40d6a5519172c391b9de2280452`: verifies eight icon slots, 13 SVG glyph definitions, 16 scene-specific action names and glyph references.
  - `04bdab2c70009bb80099974e4aa22a41aa82f045`: verifies the compact 78px CRT scene, collapsed orientation, Pocket/Notebook/Save-Status disclosures, Field Impression composer, focus and sticky return affordances.
- `tests/soundscape-handoff.test.mjs`
  - `f4df04a0cb84f0d21264531835a75be416b62f02`: now distinguishes the old proposed transaction-event compatibility metadata from the live Systems engine contract; asserts `object-collected` / `obj-carbon-slip` and `machine-operated` / `cooling-switch`, the corresponding sound-map cue bindings, direct host-result dispatch rule, and actual engine source emissions.
- `.github/workflows/qa-baseline.yml`
  - `005d6724c2e3d243a48192b6630d35d6ba3bc7c8`: replace stale flat documentation paths with `docs/**` under push and pull-request events.
  - `38698bc1e78be6f02122eb7f72fb795c706145aa`: add `css/crt-game.css` to both path-filter groups.
- `docs/qa/CABINET_YARD_QA_REPORT.md`
  - `7a19f9c0b005f15d8105bed8f918fdadaedf4575`: add the current QA report and retain the former report as a labelled historical snapshot.
- `docs/qa/CABINET_YARD_PLAYTEST_GUIDE.md`
  - `b60a10d923eb6d3843e2f92a4b1c8ea29e94361b`: correct HOME/BACK TO TRACE/channel-return semantics; add pictogram/accessibility wording, compact CRT disclosure checks and current Field Impression implementation/scope boundary.
- This current handoff update.

### Automated evidence

| Run                  | Commit     | Result                                                      |
| -------------------- | ---------- | ----------------------------------------------------------- |
| #143 / `46731350801` | `04bdab2c` | 89 passed, 0 failed, 0 skipped, 0 TODO                      |
| #144 / `46731377174` | `38698bc1` | 89 passed, 0 failed, 0 skipped, 0 TODO                      |
| #149 / `46732001479` | `f4df04a0` | Success; includes Systems sound-event vocabulary assertions |
| #151 / `46732213246` | `7a19f9c0` | 89 passed, 0 failed, 0 skipped, 0 TODO                      |

These are GitHub Actions runs, not tests executed locally. They do not prove browser/device usability.

### Archive/reference validation blocker — outside QA ownership

Archive validator run #1391 / ID `46732213201` at `7a19f9c0...` failed during archive/reference integrity. The preceding JavaScript syntax, game-world/game-state and interface hierarchy/shell geometry steps passed; media-manifest validation was skipped after the archive/reference failure.

The validator reports:

- `docs/design/research/LIMINAL_ART_GAME_REFERENCE_STUDY.md:279` → `../implementation/owner-correction-briefs/README.md`; target does not exist relative to `docs/design/research/`.
- `docs/design/templates/ART_GAME_MECHANIC_DESIGN_TEMPLATE.md:71` → the same unresolved relative path from `docs/design/templates/`.

These are Game Designer-owned documents. QA did not edit them. The Game Designer / Integration Coordinator should resolve the links, then rerun archive/reference validation. Do not record archive validation as passing until this is repaired.

### Owner-correction brief and scope boundaries

Reviewed `docs/implementation/owner-correction-briefs/README.md` and the full indexed brief **JH-UI-001 — Machine Mode, HOME Lifecycle and CRT Integration**.

The latest original correction ledger reads:

- **C1 — IN_PROGRESS:** machine-owned physical HOME exit to ordinary JIHANKI home; BACK TO TRACE remains the in-mode archive return; saved game state is preserved. Automated assertions exist; real-browser/re-entry evidence pending.
- **C2 — IN_PROGRESS:** icon-only pictograms with 16 scene-specific accessible names. Source and QA assertions exist; real pointer/touch, keyboard, screen-reader and visual verification pending.
- **C3 — IN_PROGRESS:** JIHANKI monochrome token parity. Source checks exist; contrast and side-by-side browser screenshots pending.
- **C4 — IN_PROGRESS:** compact CRT content and disclosure layout. The public machine-owned dialog adapter for reusing the existing machine window remains outstanding; browser/device acceptance pending.
- **C5 — BLOCKED:** integrated acceptance depends on C1–C4 and recorded browser/device evidence.

QA did not edit the original brief, its index, Work Board or Feature Registry. The owner-correction ledger remains authoritative; automated success does not solve visible/UI corrections.

### Field Impression and sound

Field Impression is present in source as a collapsed, game-local, interpretive Field Notebook composer with a 500-character limit. It does not write to canonical Notes or archive records/collection/credits/receipts/stock. Its implementation does **not** resolve **JH-OWN-001**: the project owner still needs to choose implement-in-slice or defer. Do not treat this feature as owner-approved scope.

Sound map and source now agree on `object-collected` and `machine-operated`; QA asserts those mappings. Actual audible playback, mix, mute persistence and the existing one-shot mute tail remain unverified on a browser/audio device.

### Coordination, branch and ownership record

- All QA writes explicitly targeted `game-design`; no other branch was created or written. No merge, deployment, force-push, reset or history rewrite was performed.
- QA-owned changes in this continuation are confined to `tests/`, `.github/workflows/qa-baseline.yml`, `docs/qa/` and this QA handoff.
- The Work Board still has stale QA task descriptions for the former flat docs filters and former 82/82 result. JH-QA-001 automated work is complete at 89/89; its browser/device component remains owner-test-needed. JH-QA-002 is implemented. The Integration Coordinator owns Board/Registry updates.
- PR #18 is reported as closed/unmerged by the current repository connector; old Board/handoff metadata conflict. This is coordinator-owned.
- No local checkout was available. No local `git status`, local test run, browser/device or screen-reader session is claimed.

### Next work

1. Once the Game Designer fixes the two documentation links, rerun the archive/reference validator and verify the media-manifest stage completes.
2. Obtain a real browser on the latest branch and record desktop/mobile viewport evidence for C1–C4: HOME vs BACK TO TRACE vs `channel-return`, save/re-entry, all 16 icon actions, focus/keyboard/touch, compact CRT disclosures, archive controls, maintenance and transactions.
3. Complete keyboard/screen-reader/audible playback checks; verify mute persistence and the already-playing one-shot tail.
4. Keep JH-UI-001-C1–C4 IN_PROGRESS and C5 BLOCKED until evidence is recorded in the original brief.
5. Keep JH-OWN-001 / Field Impression scope blocked until the project owner makes an explicit implement/defer decision.

**Historical note:** this 1 December handoff is retained as historical evidence. Its branch SHAs and test run IDs are superseded by the 2 December continuation above.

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
- Scene-specific Yard and Return Channel labels/actions.
- Measured `62.76 × 60.24` button rectangles positioned on the shared 904 × 1656 machine canvas.
- Shared `--scale` viewport transform, dynamic visible labels and accessible names.
- Hidden/disabled outside active game-mode CRT scenes, while maintenance is active or while the archive artifact viewer is open.
- Reuses existing engine hotspot/panel actions, so the new controls do not add quest conditions or duplicate reward state.

## 2. Verification evidence

### QA baseline

GitHub Actions QA baseline **run #93**, ID `46687387310`, on commit `af3b46a614ac9ac678dbfa15b7cc59f897268c35`:

| Measure | Result |
| ------- | -----: |
| Total   |     82 |
| Passed  |     82 |
| Failed  |      0 |
| TODO    |      0 |
| Skipped |      0 |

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
- `docs/qa/CABINET_YARD_PLAYTEST_GUIDE.md` — owner launch, reset, geometry, action-bank control map and complete manual playtest protocol.
- `docs/qa/CABINET_YARD_QA_REPORT.md` and `docs/agents/reports/qa-engineer/previous-qa-handoff.md` — evidence and role handoff.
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

The full owner manual test matrix, including the new action-bank controls, is in `docs/qa/CABINET_YARD_PLAYTEST_GUIDE.md`.

## 6. Branch discipline

The shared branch is 164 commits ahead and 2 behind `main` at the latest inspected head used for this handoff. PR #18 remains open/draft. QA has not merged, deployed, reset, force-pushed or rewritten shared history.

The previously disclosed two accidental QA-only commits on `main` remain owner-controlled; QA has not reverted or rewritten them.

**Recommendation:** QA automation is ready. The project owner can now perform the independent browser/device playtest with the documented limitations visible. Do not interpret this role handoff as overall game release approval.
