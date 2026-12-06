# JIHANKI Physical-Control Comprehension Study Implementation Plan

> **For agentic workers:** Execute this plan task-by-task. The user directed implementation in this session; no participant sessions are implied by documentation preparation. Checkboxes track preparation deliverables and later human acceptance separately.

**Goal:** Prepare and integrate a repeatable first-time visitor study for the fixed eight-verb cabinet action bank across all three JIHANKI game scenes.

**Architecture:** Extend the active M11 visitor evaluation with a separate control-comprehension module. Keep the study moderator-led and anonymous, reuse the existing `index.html` cabinet and QA setup, and avoid runtime telemetry or a parallel test application. Record results in per-participant Markdown templates and a later anonymised synthesis.

**Tech Stack:** Existing JIHANKI static application, Markdown research/design docs, GitHub Actions archive/browser validation, current browser QA and human moderator sessions.

**Spec:** `docs/superpowers/specs/2026-12-06-jihanki-physical-control-comprehension-design.md`

## Global Constraints

- Work on the existing PR candidate branch; keep `game-design` as the PR base and do not merge or deploy.
- Preserve the original `index.html` cabinet as the only player-facing application.
- Keep the eight round action controls separate from the eight tall archive selectors and machine-owned COIN, HOME and MEMORY / PICK UP.
- Preserve HOME / BACK TO TRACE / in-world RETURN semantics.
- Do not rename or reassign the candidate verbs before the first participant round.
- Do not add telemetry, analytics, remote tracking, new services or personal data collection.
- Do not describe moderator setup, AI walkthroughs or automated QA as unprompted participant evidence.
- Keep JH-UI-001 C1–C4 IN_PROGRESS and C5 BLOCKED until their own acceptance requirements are met.

## Review Focus

- Bank discoverability versus distinction from tall archive selectors.
- Stable meaning of each verb and scene-specific target expectations.
- CONTEXT hub discovery and comprehension of its tools.
- RETURN vs HOME vs BACK TO TRACE.
- Keyboard, touch, muted-audio and real-device boundaries.

---

### Task 1: Record the study design and moderator protocol

**Files:**

- Create: `docs/design/research/2026-12-06-JIHANKI-M11-PHYSICAL-CONTROL-COMPREHENSION.md`
- Create: `docs/superpowers/specs/2026-12-06-jihanki-physical-control-comprehension-design.md`

**Interfaces:**

- Consumes: existing M11 uncoached protocol; `js/game/action-map.mjs`; unified navigation design.
- Produces: exact moderator tasks, control coverage, success thresholds and evidence boundaries.

- [x] Define purpose, research questions and hypotheses.
- [x] Record exact eight-verb candidate and scene resolution.
- [x] Separate free exploration from task-based testing.
- [x] Include in-person, remote-live and first-click evidence limits.
- [x] Define measures, help codes, accessibility and decision rules.

### Task 2: Create the anonymous participant capture sheet

**Files:**

- Create: `docs/design/research/2026-12-06-JIHANKI-M11-PHYSICAL-CONTROL-SESSION-RECORD-TEMPLATE.md`

**Interfaces:**

- Consumes: moderator protocol from Task 1.
- Produces: one blank, duplicable session record per participant.

- [x] Add build/device metadata and consent preflight.
- [x] Add per-task timeline, 0–4 comprehension matrix and Context observations.
- [x] Add RETURN/HOME distinction, accessibility and physical ergonomics capture.
- [x] Add intervention log and post-task interview.
- [x] Keep observations separate from interpretations and recommendations.

### Task 3: Reconcile existing project documents and ownership

**Files:**

- Modify: `docs/project/DEVELOPMENT_MILESTONES.md`
- Modify: `docs/README.md`
- Modify: `docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md`
- Modify: `docs/design/CABINET_FORECOURT_GAME_DESIGN.md`
- Modify: `docs/design/JIHANKI_GAMEPLAY_DIRECTION.md`
- Modify: `docs/superpowers/specs/2026-12-05-jihanki-unified-navigation-design.md`
- Modify: `docs/superpowers/plans/2026-12-05-jihanki-shared-action-map.md`
- Modify: `docs/agents/FEATURE_REGISTRY.md`
- Modify: `docs/agents/WORK_BOARD.md`

**Interfaces:**

- Consumes: study protocol and template from Tasks 1–2; current action-map module and PR #23 CI evidence.
- Produces: one canonical study entry in M11, accessible through Docs index and Work Board, with accurate feature status and QA mapping.

- [x] Add M11.5 physical-control comprehension work and acceptance criteria; do not renumber M12–M17.
- [x] Update QA action bank from obsolete scene-specific mapping to the fixed verbs in all three scenes.
- [x] Update JH-FTR-006 to stable verbs and record manual user/physical acceptance as pending.
- [x] Add JH-UX-001 study task to Work Board; preserve the existing JH-UI-001 ledger statuses.
- [x] Update the existing navigation specification and implementation plan with final verification and the next human acceptance gate.
- [x] Add cross-links from gameplay design and README.

### Task 4: Validate the documentation change

**Files:**

- Test: repository Markdown link checker and GitHub archive/browser workflow.

- [x] Confirm every new relative Markdown link resolves.
- [x] Confirm no stale scene-specific action mapping remains in the current QA path.
- [x] Confirm JH-UI-001 remains C1–C4 IN_PROGRESS and C5 BLOCKED.
- [x] Confirm PR base is still `game-design` and the PR is still a draft.
- [x] Run exact-head GitHub Actions validation for the new documentation head: PR Archive/Browser workflow [47589483000](https://github.com/ilyaminineli/jihanki-site/actions/runs/47589483000) passed on `3b8b8c6feaef85ab841982bfdf567395ff748b78` (both archive/reference integrity and desktop/mobile Chromium jobs).

### Task 5: Conduct the human evaluation (future gate)

**Files:**

- Create later: anonymised dated synthesis under `docs/design/research/`.
- Create later: prioritised issue/retest log based on actual observations.

- [ ] Recruit 6–8 unfamiliar participants.
- [ ] Run uncoached first-encounter phase before naming any controls.
- [ ] Run controlled tasks across Forecourt, Return Channel and Memory Weave.
- [ ] Capture raw counts, quotes, help codes, accessibility and device evidence.
- [ ] Decide whether to keep, clarify or revise any label/pictogram/interaction.
- [ ] Re-test any change before marking control comprehension accepted.

---

## Implementation status

**Current session preparation:** study protocol, spec and blank participant template are created; milestone, README, QA guide, feature registry, work board and design records are reconciled. Relative-link audit passed after correcting two paths. Exact-head Archive/Browser workflow 47589483000 passed on documentation commit 3b8b8c6feaef85ab841982bfdf567395ff748b78; both jobs completed successfully.

**Human evaluation:** NOT STARTED. No participant has been recruited or tested. This remains a separate acceptance gate.

**Known candidate baseline:** PR #23, `fix/unified-cabinet-navigation`, commit `c039a1e1899da9e0cdb4df594716bb066a3c81b8`, base `game-design`. Exact-head Archive/Browser workflow [47569388131](https://github.com/ilyaminineli/jihanki-site/actions/runs/47569388131) passed on that prior candidate. It is not usability evidence.

## Execution notes / rulings

- Ruling: keep all product-code changes out of this study-preparation slice — because the purpose is to test the current action map before changing it — cost if wrong: a latent discoverability problem remains until participant evidence identifies it.
- Ruling: use a distinct M11.5 activity rather than call it M12 — because M12 already owns modular catalogue/authoring work — cost if wrong: roadmap numbering ambiguity.
- Ruling: count scene setup by a moderator separately from participant discovery — because participants must be placed in all three scenes to test controls without disguising setup assistance as spontaneous navigation — cost if wrong: some scene-entry findings may not reflect a natural first visit.
