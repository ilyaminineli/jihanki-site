# JIHANKI — Integration Reconciliation Report

**Date:** 1 December 2026  
**Repository:** \`ilyaminineli/jihanki-site\`  
**Locked branch:** \`game-design\` only  
**Audited HEAD before this coordinator update:** \`904974a15e853c2397c7ab9853884c13f7d28799\`  
**Main HEAD at comparison:** \`f6240a8671d7686c748a72ff97f07adca118bcf1\`  
**Branch comparison:** 261 ahead / 2 behind \`main\`  
**PR #18:** closed, draft flag retained, unmerged  
**Canonical host:** \`index.html\`

## 1. Outcome

The cross-agent source integration is present in the original JIHANKI cabinet. The active application does not use a second player-facing game shell. The original cabinet, selectors, COIN, HOME, MEMORY / PICK UP and CRT remain the persistent frame and operating interface; the two authored game scenes render within the existing CRT.

The coordinator documents were behind the current implementation. They still described a previous HOME-to-Forecourt behaviour, visible microtext on the round controls, an unavailable Field Impression API, a mismatched sound cue map, stale specialist placeholders and obsolete CI results. Those contradictions are corrected in the canonical audit, Feature Registry, Work Board and owner-correction index/summary.

The latest QA and archive checks both pass on the exact audited source HEAD. This provides a valid owner-test handoff, not browser/device acceptance or release approval.

## 2. Reconciled implementation facts

| Area                 | Current fact                                                                                                                                                                 | Evidence / disposition                                                                                             |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Architecture         | \`index.html\` is the canonical application; game scenes occupy \`#screen-content\`.                                                                                         | Current HTML and cabinet host; architecture tests; \`game.html\` is redirect-only.                                 |
| Entry                | Optional game mode is entered through PHOTO → canonical \`photo-02\` → FOLLOW RETURN TRACE.                                                                                  | Current host trace action and approved design.                                                                     |
| Archive selectors    | Eight tall selectors retain VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERF.                                                                                          | Current HTML and machine handlers; distinct from game-action buttons.                                              |
| Additional controls  | Eight small native physical buttons exist; each maps to a scene-specific hotspot or CRT panel. SVG faces are decorative and button names are in aria-label/title.            | Current HTML/CSS/host and QA assertions. Browser/focus/touch still pending.                                        |
| Geometry             | \`css/layout/jihanki_layout.css\` is a measurement export; live controls are in markup and \`css/game-action-buttons.css\`.                                                  | Source inspection. No second coordinate system.                                                                    |
| HOME                 | During game mode, host calls machine-owned \`JIHANKI_MACHINE.exitGameMode()\`; machine applies \`EXIT_GAME_MODE\` and renders normal JIHANKI home. Game save remains intact. | Current host/machine source and JH-UI-001. Old \`returnToStart()\` wording is superseded.                          |
| BACK TO TRACE        | Returns from temporary archive browsing to the prior game CRT view.                                                                                                          | Separate host route; not HOME and not engine scene reset.                                                          |
| COIN                 | Remains the original archive-credit input; it is not quest currency.                                                                                                         | Existing machine transaction/credit handler.                                                                       |
| MEMORY / PICK UP     | Forecourt accepts a pending Carbon Slip once; Return Channel opens Pocket. Archive purchase and maintenance retain priority.                                                 | Host capture guards, engine action and machine state.                                                              |
| Game/save isolation  | Game inventory, notebook and save keys are separate from archive Notes, Collection, credits, stock and receipts.                                                             | Engine/save source and regression coverage.                                                                        |
| Field Impression     | Active host has a collapsed 500-character interpretive composer; engine stores entries in the game-local save.                                                               | Current host form, \`recordImpression()\`, Systems and Game Designer handoffs. Owner scope remains undecided.      |
| Three Marks          | Optional-to-enter, five-condition causal mechanism; slip must be seated and relay active at COMPARE.                                                                            | World and engine recheck all conditions live; written Listen clue remains sufficient without audio.                  |
| Sound                | Accepted flagged \`operate\` and Carbon Slip pickup paths use the shared \`JIHANKI_AUDIO\` API.                                                                              | Current host, Systems event vocabulary, soundscape metadata and Sound handoff. Actual playback/mute is unverified. |
| CRT layout           | Monochrome JIHANKI tokens, 78px scene stage and compact disclosures are in current CSS.                                                                                      | \`css/crt-game.css\`; browser contrast/readability still pending.                                                  |
| Large machine dialog | Public `JIHANKI_MACHINE.openGameDialog/closeGameDialog` adapter wraps the existing shared artifact window.                                                                    | Per-object Pocket details and heading-based accessible name are implemented; C4 still needs browser/AT verification. |

## 3. Exact audited-HEAD verification

### QA baseline

[GitHub Actions #171 / 46737013359](https://github.com/ilyaminineli/jihanki-site/actions/runs/46737013359) ran on \`904974a15e853c2397c7ab9853884c13f7d28799\`. The Browser-state and archive regression job succeeded. Log summary: **89 tests, 89 passed, 0 failed, 0 cancelled, 0 skipped, 0 TODO**. Runtime: Node.js 22; command: \`node --test tests/*.test.mjs\`.

### Archive/reference validator

[GitHub Actions #1411 / 46737013367](https://github.com/ilyaminineli/jihanki-site/actions/runs/46737013367) ran on the same exact HEAD. All workflow steps succeeded: JavaScript syntax, game-world/game-state validation, interface hierarchy and shell geometry, archive/reference/local-path validation and media-manifest check. Logs report **361 runtime archive records** and **341 media assets**; Markdown relative links/anchors, HTML IDs and script references passed.

These are remote Actions results, not local test execution, browser interaction, accessibility or audible-playback evidence.

## 4. Coordinator-owned records updated

The following are the Integration Coordinator's canonical files and are included in this reconciliation:

- \`docs/implementation/INTEGRATION_AUDIT.md\` — refreshed against current source/branch; includes feature inventory, physical-control geometry/accessibility, contradiction matrix, verification limits and owner test sequence.
- \`docs/implementation/INTEGRATION_RECONCILIATION_REPORT.md\` — this current change record.
- \`docs/agents/FEATURE_REGISTRY.md\` — canonical visitor-facing inventory corrected to current routes/statuses, including HOME, icon-only controls, Field Impression and shared audio.
- \`docs/agents/WORK_BOARD.md\` — task owners, current status, brief references, allowed paths, dependencies and acceptance evidence reconciled.
- \`docs/implementation/owner-correction-briefs/README.md\` — aligned the JH-UI-001 index summary to its live item ledger.
- \`docs/implementation/owner-correction-briefs/JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md\` — appended exact-head coordinator CI evidence; C1–C5 states were not changed.
- \`docs/implementation/README.md\` — changed the audit and reconciliation report references into canonical links.

\`docs/README.md\` already links to the audit and report and remains the sole documentation-root index. No duplicate Feature Registry, Work Board or correction tracker was created.

## 5. Specialist handoffs and ownership

No specialist canonical handoff or specialist-owned runtime/test file was edited by the Integration Coordinator.

| Role             | Current canonical handoff state                                                                                                                                 | Reconciliation / next action                                                                                                          |
| ---------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| Systems Engineer | Populated current handoff; engine/API, state/save/recovery and Field Impression implementation documented; READY WITH KNOWN LIMITATIONS.                        | Correct stale physical-HOME wording in \`JIHANKI_GAME_ENGINE_INTEGRATION.md\`; own the public machine-dialog adapter contract for C4. |
| Game Designer    | Current 0.4 handoff and design spec reflect the two scenes, action mapping, icon-only controls and owner correction.                                            | JH-OWN-001 remains an owner decision; no extra content scope.                                                                         |
| Web Developer    | Current stabilization handoff describes canonical cabinet host, icon-only controls, HOME exit, compact CRT and C4 dependency.                                   | Complete real desktop/mobile/touch/keyboard/focus verification.                                                                       |
| Sound Designer   | Current handoff and sound design/data describe the shared audio API and accepted-result cue mapping.                                                            | Audition actual output/mute; assess one-shot tail; coordinate focused QA test.                                                        |
| QA Engineer      | Automated tests are current and exact-HEAD workflow passes, but canonical QA handoff/report/guide still show older run references and previous archive failure. | QA refreshes its own three canonical files with #171/#1411 and performs browser/device/accessibility/audio tests.                     |

Older round-specific files under \`docs/agents/reports/\` remain preserved as historical records. Statements in those reports that physical HOME calls \`engine.returnToStart()\`, that the extra button bank is absent, or that Field Impression is unavailable are superseded by current owner direction and source. They are not deleted or silently rewritten.

## 6. Contradictions and accountable follow-up

| Contradiction                                                                                                        | Current authoritative resolution                                                                                                                                                                      | Accountable owner                                                                                                          |
| -------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| Earlier sections of \`JIHANKI_GAME_ENGINE_INTEGRATION.md\` still say physical HOME calls \`engine.returnToStart()\`. | Physical HOME exits game mode via machine-owned \`exitGameMode()\`; \`returnToStart()\` is an in-world engine action. Later owner-correction prose in the same guide already acknowledges the change. | Systems Engineer: mark the old §§4/6 description superseded or rewrite to remove ambiguity.                                |
| Earlier Feature Registry says Field Impression is absent.                                                            | Active host + engine implement the optional game-local composer.                                                                                                                                      | Coordinator registry updated; owner JH-OWN-001 decision still needed; QA updates its report.                               |
| Earlier audio mismatch says accepted cooling operation lacks a cue.                                                  | Host emits one shared button cue after accepted flagged operate; sound map now names \`machine-operated\`.                                                                                            | Sound docs reconciled; QA to add call-count test; Sound audition pending.                                                  |
| Existing machine-window reuse is described as a requirement, but public adapter does not exist.                      | Keep compact CRT disclosures as current fallback; do not access private \`openSystemPanel()\` or create a duplicate modal.                                                                            | Systems defines API/contract or owner explicitly accepts current compact CRT scope; Web consumes only approved public API. |
| QA documents cite older run #151/#154 and an earlier broken-link result.                                             | Exact audited HEAD passes #171 and #1411; Design repaired the two links in commits \`fb3501c\` and \`f7ef9ce\`.                                                                                       | QA updates its own report, guide and handoff.                                                                              |
| Owner-correction index said “ready for specialist assignment.”                                                       | Its originating brief is active: C1–C4 IN_PROGRESS, C5 BLOCKED.                                                                                                                                       | Coordinator index summary updated; original brief remains ledger.                                                          |
| PR #18 description says runtime migration is still pending.                                                          | PR #18 is closed/draft/unmerged; current branch uses the cabinet host and redirect-only \`game.html\`.                                                                                                | No PR change made; owner decides any further action.                                                                       |

## 7. Open work and decisions

1. **Project owner — JH-OWN-001:** decide whether visitor-authored Field Impression belongs in this frozen slice or must be deferred. Until then, leave it optional and non-blocking.
2. **Systems Engineer — JH-UI-001 C4 / JH-SYS-003:** resolve the public machine-dialog adapter contract or document the accepted compact CRT allocation; clarify stale physical-HOME prose in the Systems integration guide.
3. **Web Developer / QA / project owner — JH-UI-001 C1–C5:** real-browser and representative desktop/mobile checks, screenshots/reproducible evidence, keyboard/touch/focus/screen-reader checks, HOME/re-entry, archive return, transaction/maintenance arbitration and save isolation.
4. **QA Engineer — JH-QA-003:** refresh QA report, playtest guide and handoff with #171/#1411; add focused accepted/rejected/unflagged/non-operate cue call-count assertion.
5. **Sound Designer / project owner:** audition output and mute behaviour on a real audio device; decide whether the in-flight one-shot tail is acceptable.
6. **Project owner:** decide if/how closed PR #18 should be used for any future review; make merge/deployment decisions only after acceptance evidence.

## 8. Git and release boundary

- The only written branch for this reconciliation is \`game-design\`.
- At audit snapshot it was 261 commits ahead and 2 behind \`main\`; divergence requires explicit review before any future merge.
- PR #18 remains closed, draft, unmerged. Its stale description was not edited or reopened.
- No merge, deployment, force-push, reset, rebase, history rewrite or write to \`main\`/another branch was performed.
- A local clone was unavailable; no local \`git status\`/clean-tree claim is made.
- No specialist handoff was changed.

**Final recommendation: READY FOR OWNER TESTING, WITH KNOWN LIMITATIONS.** This is a manual testing handoff, not merge or deployment approval.


## 4. Owner-approved gameplay and architecture update — 2 December 2026

The current implementation supersedes the older three-condition Three Marks row above. The optional investigation now requires: Carbon Slip collected; relay plate inspected; pipe Listen interaction recorded; slip seated; cooling relay active at the moment of comparison. The engine rechecks this live condition set, so relay-off blocks a ready comparison. The CRT presents current mechanism state and missing-step guidance. Audible playback is not required; the Listen interaction records the written three-pulse / pause clue.

Additional source changes: Pocket details are scoped to one selected object; the shared machine dialog has an accessible name tied to its visible heading; dialog content has a separate CSS owner; relationship definitions are separated by theme without changing the public API; responsive artboard scaling has been extracted from `machine.js`; service-worker shell dependencies are generated and content-fingerprinted, with a bounded release-scoped runtime cache.

**Verification boundary:** these source and regression-test changes are committed, but a fresh CI run and real browser/device, keyboard/screen-reader and unfamiliar-player acceptance have not yet reported on the current branch HEAD. The original QA results above remain historical and do not test this changed mechanism.
