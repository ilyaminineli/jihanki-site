# JIHANKI — Agent Work Board

**Purpose:** Track specialist ownership, status, dependencies and acceptance evidence.  
**Board owner:** Integration Coordinator. Specialists update their own handoffs, not this board.  
**Locked shared branch:** \`game-design\` only  
**Audited HEAD:** \`904974a15e853c2397c7ab9853884c13f7d28799\`  
**Main HEAD at comparison:** \`f6240a8671d7686c748a72ff97f07adca118bcf1\`  
**Branch comparison:** 261 ahead / 2 behind \`main\`; diverged  
**PR #18:** closed; draft flag retained; unmerged  
**Exact-HEAD QA:** #171 / 46737013359 — 89/89 passed  
**Exact-HEAD archive:** #1411 / 46737013367 — all stages passed; 361 records / 341 assets  
**Snapshot:** 1 December 2026, audited remote source at 904974a.

## Status vocabulary

- \`proposed\` — suggested, not approved.
- \`ready\` — brief and dependencies approved for implementation.
- \`in-progress\` — active work underway.
- \`blocked\` — requires an owner decision or missing dependency.
- \`handoff-refresh-needed\` — current role handoff/report is missing, stale or behind current evidence.
- \`owner-test-needed\` — source work exists; independent owner/browser/device verification remains.
- \`in-review\` — evidence assembled; review/acceptance still open.
- \`accepted\` — task acceptance criteria and evidence are complete for its stated scope.
- \`deferred\` — explicitly postponed by owner; not solved.
- \`rejected\` — explicitly declined or superseded.

## Current integration snapshot

| Task ID | Area | Owner | Status | Evidence / next action |
| --- | --- | --- | --- | --- |
| JH-INT-001 | Cross-agent audit, source inventory, registry and reconciliation | Integration Coordinator | in-review | Current source inventory and exact-HEAD Actions evidence recorded. Owner review remains; do not equate this with browser acceptance. |
| JH-SYS-001 | Systems canonical handoff | Systems Engineer | in-review | Current populated handoff documents engine API, state/save/recovery, Field Impression API and current CI. No longer a placeholder. |
| JH-SYS-002 | Field Impression state/API support | Systems Engineer | blocked | API and host route are implemented. No further scope work until JH-OWN-001 decides include/defer; keep data game-local. |
| JH-SYS-003 | Stale HOME contract text and machine-owned dialog API | Systems Engineer | in-progress | Read JH-UI-001 C1/C4. Clarify §§4/6 in JIHANKI_GAME_ENGINE_INTEGRATION.md where physical HOME is still described as engine.returnToStart(); define the C4 public adapter/return/focus contract or document the accepted compact-CRT alternative. Allowed: Systems-owned integration guide, machine-owned API design/source and Systems handoff. No direct Web access to private openSystemPanel(). |
| JH-DES-001 | Game Designer handoff and implementation checklist | Game Designer | in-review | Current 0.4 handoff and design document are populated and reflect icon-only bank, current HOME semantics, content/truth layers and exact prior CI. |
| JH-DES-002 | Field Impression scope/design | Game Designer | blocked | Wait for JH-OWN-001; update approved design/checklist only after decision. No implied approval. |
| JH-WEB-001 | Cabinet host and game-action controls | Web Developer | owner-test-needed | Source path is integrated; handoff is current. Complete desktop/mobile, control visibility, focus, touch, keyboard, HOME/re-entry, archive return and transaction/service arbitration. |
| JH-QA-001 | Current-head automation and integrated browser/device QA | QA Engineer | owner-test-needed | Exact audited HEAD passes #171/#1411. Real-browser/device, screen-reader and audio checks remain; keep them distinct from CI. |
| JH-QA-002 | QA workflow path filters | QA Engineer | accepted | qa-baseline.yml includes docs/** for push and pull_request. Current docs push triggered exact-HEAD run #171 successfully. Do not reopen absent a new regression. |
| JH-QA-003 | QA evidence refresh and focused audio host assertion | QA Engineer | handoff-refresh-needed | Refresh docs/qa/CABINET_FORECOURT_QA_REPORT.md, docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md and docs/agents/handoffs/qa-engineer.md to #171/#1411; remove stale prior archive failure; add accepted/rejected/unflagged/non-operate button-cue call-count coverage. QA owns all three files. |
| JH-SND-001 | Shared machine-audio integration | Sound Designer | owner-test-needed | Handoff/sound design/data now align on machine-operated/button and Carbon Slip pickup sequence. Audition audible playback/mute on device; assess one-shot mute tail; coordinate QA's focused call-count test. |
| JH-OWN-001 | Field Impression scope decision | Project owner | blocked | Explicitly decide whether existing optional Field Impression composer is part of the frozen slice or is deferred. A route/API already exists; this is a scope decision, not missing implementation. |
| JH-OWN-002 | Independent browser/device acceptance | Project owner | owner-test-needed | Follow the current QA playtest guide. Record browser/version, viewport/device/orientation, screenshots or repro steps, failures and owner decision. |
| JH-OWN-003 | PR/release decision | Project owner | in-review | PR #18 is closed/draft/unmerged and its body is stale. Decide whether any further PR handling is wanted; branch is 261 ahead / 2 behind main. No merge/deploy action taken. |

## Owner-correction tracking — JH-UI-001

The [original JH-UI-001 brief](../implementation/owner-correction-briefs/JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md) is the single detailed resolution ledger. Do not duplicate its individual defect list here.

| Correction roll-up | Current state | Required evidence / linked work |
| --- | --- | --- |
| JH-UI-001 C1 — HOME lifecycle | IN_PROGRESS | JH-WEB-001 / JH-QA-001: real browser HOME/Escape, transaction/maintenance guards, game-save preservation and PHOTO re-entry |
| JH-UI-001 C2 — round pictograms | IN_PROGRESS | JH-WEB-001 / JH-QA-001: visual clarity, keyboard/focus, touch target and screen-reader verification |
| JH-UI-001 C3 — CRT visual parity | IN_PROGRESS | JH-WEB-001 / JH-QA-001: contrast/readability with desktop/mobile viewport evidence |
| JH-UI-001 C4 — compact CRT and machine-window reuse | IN_PROGRESS | JH-SYS-003 / JH-WEB-001 / JH-QA-001: public adapter or owner-accepted compact CRT decision; close/return/focus contract and browser evidence |
| JH-UI-001 C5 — integrated acceptance | BLOCKED | Depends on C1–C4 acceptance and recorded integrated browser/device evidence |

No JH-UI-001 item is SOLVED or DEFERRED. A passing test, code commit or documentation update alone does not solve a visible/UI correction. The accountable implementation lead updates evidence in the original brief; the Integration Coordinator maintains this roll-up.

## Task register and boundaries

| Task ID | Feature IDs / corrections | Accountable owner | Allowed paths / scope | Dependency | Acceptance evidence | Status |
| --- | --- | --- | --- | --- | --- | --- |
| JH-INT-001 | JH-FTR-001–019; JH-UI-001 C1–C5 | Integration Coordinator | Audit, reconciliation report, this Work Board, Feature Registry, owner-correction index and brief coordinator evidence; no specialist handoff edits | Current game-design source and owner brief | Remote tree/commit/PR/source review; exact-head Actions IDs and logs; current correction roll-up; role boundaries retained | in-review |
| JH-SYS-001 | JH-FTR-013–014, JH-FTR-018 | Systems Engineer | Own engine/state/save/schema/tests and docs/agents/handoffs/systems-engineer.md | Current engine contract; JH-OWN-001 for any further visitor-note scope | API/state/save/recovery/test evidence and exact SHAs in Systems handoff | in-review |
| JH-SYS-002 | JH-FTR-018 | Systems Engineer | Existing recordImpression() and game-save domain; no new scope until owner decision | JH-OWN-001 | If approved: bounded game-only validation/persistence isolation tests; if deferred: clearly recorded technical non-scope | blocked |
| JH-SYS-003 | JH-FTR-010, JH-FTR-012; JH-UI-001 C1/C4 | Systems Engineer | JIHANKI_GAME_ENGINE_INTEGRATION.md and Systems-owned machine API/source/handoff only | Public machine-owned API design; coordinate Web before changing machine API | Correct old physical-HOME §§4/6 language; adapter interface documents open/close, prior view return, focus, Tab/Escape and audio suppression; do not bypass private method | in-progress |
| JH-DES-001 | JH-FTR-002–008, JH-FTR-013, JH-FTR-018 | Game Designer | Own canonical handoff and docs/design/CABINET_FORECOURT_GAME_DESIGN.md | Current source inventory and JH-UI-001 | Visitor paths, scene/control mapping, truth-layer classification, bank state and scope caveats match runtime | in-review |
| JH-DES-002 | JH-FTR-018 | Game Designer | Design proposal/checklist only after owner decision | JH-OWN-001 | Explicit implement/defer decision reflected consistently in approved design and handoff | blocked |
| JH-WEB-001 | JH-FTR-001–012, JH-FTR-017; JH-UI-001 C1–C4 | Web Developer | Own active host/HTML/CSS and docs/agents/handoffs/web-developer.md; coordinate before any machine-owned API changes | Current game-design branch; JH-SYS-003 for C4 | Browser evidence for entry, scenes, all 16 button mappings, archive return, HOME/re-entry, focus, keyboard/touch, responsive layout, maintenance and transaction arbitration | owner-test-needed |
| JH-QA-001 | JH-FTR-001–019; JH-UI-001 C1–C5 | QA Engineer | Own tests/workflows, QA report, playtest guide and docs/agents/handoffs/qa-engineer.md | Exact current branch; JH-SYS-003 if C4 API changes | Exact SHA/run IDs; test logs; browser/device/screenshots; accessibility/audio failures reproduced | owner-test-needed |
| JH-QA-002 | JH-FTR-001–019 | QA Engineer | .github/workflows/qa-baseline.yml path filters | None; current docs/** filter confirmed | Current branch push on documentation changed exact-head QA run #171; accepted for current scope | accepted |
| JH-QA-003 | JH-FTR-016; JH-UI-001 C1–C5 | QA Engineer | QA report, playtest guide, QA handoff and focused soundscape host tests only | Current Sound map and Web call sites | Update run #171/#1411, remove stale link failure, retain browser/device boundary; assert cue counts for accepted/rejected/unflagged/non-operate cases | handoff-refresh-needed |
| JH-SND-001 | JH-FTR-016 | Sound Designer | Own soundscape metadata, docs/sound/CABINET_FORECOURT_SOUND_DESIGN.md and docs/agents/handoffs/sound-designer.md | Current host and Systems event vocabulary | Source call sites documented; physical audio/mute audition and one-shot-tail disposition recorded | owner-test-needed |
| JH-OWN-001 | JH-FTR-018 | Project owner | Scope decision | None | Explicit include/defer decision; all docs then align | blocked |
| JH-OWN-002 | JH-FTR-001–017; JH-UI-001 C1–C5 | Project owner | Independent owner playtest; evidence goes in originating brief/QA guide | Latest shared branch; JH-OWN-001 where relevant | Browser/device, viewport, keyboard/touch/accessibility/audio evidence and owner acceptance | owner-test-needed |
| JH-OWN-003 | JH-FTR-019 / PR #18 | Project owner | PR/release decision only | Review branch divergence and closed PR state | Explicit review/merge/release decision; no agent merges/deploys | in-review |

## Specialist coordination rules

1. Specialists refresh only their own canonical handoff; do not edit another role's handoff.
2. The Integration Coordinator alone edits this board and FEATURE_REGISTRY.md.
3. Historical reports under docs/agents/reports/ remain historical; preserve them, label as superseded when referencing, do not overwrite.
4. Every new/resumed task must record applicable correction brief IDs/items, accountable owner, allowed paths, dependencies and acceptance evidence. If no relevant brief applies, say the index was reviewed and no relevant correction was found.
5. Do not create a second task board, feature registry or owner-correction ledger.
6. Record exact base/result HEADs, paths, tests actually run and unavailable verification in the responsible handoff.
7. The owner controls PR, merge, release and deployment decisions.

## Branch and release discipline

All writes remain on \`game-design\`. Fetch/inspect its current tip before each commit and use a fast-forward-only update with an expected-head lease. Never create another branch, write to \`main\`, force-push, reset, rewrite shared history, merge or deploy without owner approval. The branch is diverged from main (261 ahead / 2 behind); do not treat "same branch" as a merge.

## Owner-correction research rule

Before each new or resumed task, read [the owner-correction index](../implementation/owner-correction-briefs/README.md) and all relevant full briefs. Track each correction in its original brief; use OPEN, IN_PROGRESS, BLOCKED, SOLVED or DEFERRED. Only the originating brief can contain the detailed resolution ledger. SOLVED requires actual behaviour/design plus exact-commit acceptance evidence; UI fixes also require browser/device verification. DEFERRED is not SOLVED.
