# JIHANKI — Stabilization, Validation and World Expansion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking. Each implementation task uses test-first verification and a separate commit. Do not switch branches or integrate to main.

**Goal:** Stabilize the current machine-hosted JIHANKI game, evaluate the existing three-scene experience with unfamiliar visitors, improve only demonstrated problems, and then implement only individually approved new mechanics.

**Architecture:** Preserve the existing index.html cabinet as the only player-facing host. Repair the generated offline-shell parser/validator contract first, then reconcile project evidence and runtime ownership without speculative refactoring. Use a human-observation gate to drive bounded gameplay changes; handle every new mechanic through its own source-grounded design and approval.

**Tech Stack:** Vanilla JavaScript and ES modules, Node.js 22 built-in test runner, JSON game/archive data, service worker/PWA shell, Playwright Chromium QA, GitHub Actions.

**Spec:** docs/superpowers/specs/2026-12-04-jihanki-game-stabilization-validation-expansion-design.md

## Global Constraints

- Work on the locked game-design branch only.
- JIHANKI itself is the game. The existing index.html cabinet application remains the sole player-facing host.
- game.html remains a redirect-only compatibility endpoint. Do not restore a standalone game page, second application shell, iframe, independent game homepage or full-page game destination.
- Do not introduce Phaser, Three.js, React Three Fiber or another competing runtime as part of this work.
- Keep simulation/state, rendering/host integration, archive data and visitor-local state responsibilities explicit. Canonical archive records remain in their existing archive files; game discoveries and fictional objects remain game-local.
- Preserve stable archive IDs, source provenance, relationship truth layers and caveats.
- Keep game inventory separate from archive Collection, stock, credit, receipts and machine transactions.
- Use the existing machine-owned artifact dialog and shared audio owner. Do not create a second modal, reader, player or mute preference.
- Preserve mobile-first interaction, desktop parity, readable CRT content, physical control geometry and accessible native control names.
- Do not add XP, levels, leaderboards, streaks, arbitrary timers, forced scarcity, compulsory collection or a compulsory main plot.
- Do not mark an owner-correction item SOLVED from a source change, documentation edit or automated test alone.
- Keep JH-UI-001 at C1–C4 IN_PROGRESS and C5 BLOCKED until the required evidence and owner acceptance exist. Keep JH-OWN-001 unresolved until the owner explicitly decides.
- A → B → C is ordered. Approval of milestone C is not blanket approval of an unspecified mechanic, room, quest, narrative claim or archive relationship.
- Preserve all approved off-main work; do not assume main contains the latest accepted material.
- Keep one accountable owner per function and reuse the current archive, map, chronology, media, collection, receipt, listening, audio and maintenance systems.
- No backend by implication. Local state is not an account or cloud save.
- Quietness is deliberate. Do not add motion, sound or a machine response to every event.
- Do not merge, create a PR, release or deploy without explicit owner direction.

## Execution Preflight

Before the first source change, re-read the controlling project documents and the owner-correction ledger at the current branch head:

- docs/project/JIHANKI_ART_GAME_DESIGN_BIBLE.md
- docs/project/ART_GAME_DIRECTION.md
- docs/project/MACHINE_WORLD_MODEL.md
- docs/project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md
- docs/project/DEVELOPMENT_MILESTONES.md
- docs/design/JIHANKI_GAMEPLAY_DIRECTION.md
- docs/implementation/FRONTEND_OWNERSHIP_MAP.md
- docs/implementation/owner-correction-briefs/README.md and every brief relevant to the files or visitor flow being changed

Confirm the target ref is game-design before every write. Check for newer commits before updating a file and use its latest content SHA. Keep implementation commits separate from generated-output and documentation reconciliations.

## Review Focus

1. **Legacy JavaScript array formatting:** a syntactically valid JIHANKI_SHELL array with a trailing comma must parse and validate its real URL entries, rather than reporting every dependency as missing. Test in Task 1.
2. **Malformed manifest structure:** absent, unparseable or non-string array entries must produce a direct validation error, not silently degrade into an empty URL list. Test in Task 1.
3. **Transitive dependency discovery:** local CSS imports/URLs, audio references and world ambient audio must remain in the generated dependency set. Test in Task 1.
4. **Deterministic generation and content fingerprinting:** repeated --write must not drift; changing a dependency's content must change the shell version even when its path stays the same. Test in Task 1.
5. **Evidence boundary and visitor context:** automated browser success must not be reported as unfamiliar-player comprehension, and opening a Notebook source must return to the same Notebook context. Cover with the evaluation protocol and report in Tasks 3–5.

---

## Task 1: Repair the offline-shell parser/validator contract

**Files:**

- Modify: scripts/build-service-worker-shell.mjs
- Create: tests/service-worker-shell.test.mjs
- Generated output: sw-shell.js (only after the generator is fixed and --write is run)

**Interfaces:**

- Consumes: existing generated shell assignments self.JIHANKI_SHELL_VERSION and self.JIHANKI_SHELL.
- Produces: a validator that reads the generated JavaScript array without executing it, accepts legal trailing-comma formatting, validates that the value is an array of strings, and reports malformed output specifically.

- [x] **Step 1: Add a temporary-project integration fixture in tests/service-worker-shell.test.mjs.**
  - Use Node's built-in node:test, node:assert/strict, node:fs, node:os, node:path and node:child_process.
  - Build a disposable project root with a copied scripts/build-service-worker-shell.mjs, minimal index.html, the script's fixed core files, js/audio.js, data/game/world.json, and a small CSS import/URL dependency chain. Create all referenced files so content fingerprinting can run.
  - Test the actual child-process CLI, not a duplicated parser in the test.
  - Scenario 1: run node scripts/build-service-worker-shell.mjs --write; assert exit code 0 and a generated list containing root, index, core, audio and transitive CSS dependencies.
  - Scenario 2: add a JavaScript-valid trailing comma before the generated array's closing bracket; run --check; assert exit code 0.
  - Scenario 3: run --write, capture the generated bytes, run --write a second time and assert byte-for-byte identity, then run --check twice and assert both exit codes are 0.
  - Scenario 4: change the contents of an existing dependency without changing its path; run --write; assert the version token changes.
  - Scenario 5: insert an invalid non-string entry or malformed array; run --check; assert a non-zero exit and a focused parse/manifest diagnostic.
- [x] **Step 2: Run the new regression test before changing production code.**
  - Run: node --test tests/service-worker-shell.test.mjs
  - Expected: the trailing-comma case fails because the current validator silently catches JSON.parse failure, treats the URL list as empty and reports all dependencies missing. Other fixture setup failures must be corrected before proceeding.
- [x] **Step 3: Implement safe array parsing in scripts/build-service-worker-shell.mjs.**
  - Keep extraction from the generated assignment; do not use eval, Function or execute repository source.
  - Normalize only a legal trailing comma immediately before the array's closing bracket before passing the captured array to JSON.parse.
  - Validate the parsed value is an array containing only strings. Retain a parse/shape error so --check can report the malformed manifest directly instead of swallowing the error and printing a misleading list of missing dependencies.
  - Preserve deterministic URL ordering, existing local-file existence checks, FNV version token calculation and Git-blob-style content fingerprinting.
  - Keep --write output canonical (JSON-formatted array without a trailing comma).
- [x] **Step 4: Re-run the focused regression test.**
  - Run: node --test tests/service-worker-shell.test.mjs
  - Expected: all five scenarios pass, including the legacy trailing-comma shell.
- [x] **Step 5: Run the full test suite.**
  - Run: node --test tests/*.test.mjs
  - Expected: every test passes with zero failures, skips or TODOs; record the exact count.
- [x] **Step 6: Commit the parser fix and regression test.**
  ```bash
  git add scripts/build-service-worker-shell.mjs tests/service-worker-shell.test.mjs
  git commit -m "fix: parse generated offline shell safely"
  ```

## Task 2: Regenerate the shell and prove exact-head technical validation

**Files:**

- Modify generated: sw-shell.js
- Read-only verification: .github/workflows/qa-baseline.yml, .github/workflows/validate-archive.yml
- Do not change workflow scope merely to make a failure disappear.

**Interfaces:**

- Consumes: the tested parser/generator from Task 1.
- Produces: one exact candidate SHA with matching QA and archive/browser workflow evidence.

- [x] **Step 1: Generate the shell from current inputs.**
  - Run: node scripts/build-service-worker-shell.mjs --write
  - Expected: the command writes a deterministic shell file and reports the discovered dependency count.
- [x] **Step 2: Verify clean and repeat checks.**
  - Run in order: node scripts/build-service-worker-shell.mjs --check; node scripts/build-service-worker-shell.mjs --check
  - Expected: both exit 0 and report complete coverage. The generated array is canonical and its version reflects dependency contents.
- [x] **Step 3: Run all repository-local acceptance commands.**
  - Run: node --test tests/*.test.mjs
  - Run: node scripts/validate-game.mjs
  - Run: node --test tests/game-core.test.mjs
  - Run: node scripts/generate-sitemap.mjs
  - Run: node scripts/generate-sitemap.mjs --check
  - Run: node scripts/validate-seo.mjs
  - Run: node scripts/build-service-worker-shell.mjs --check
  - Run: node scripts/validate-interface.mjs
  - Run: node scripts/validate-archive.mjs
  - Run: node scripts/build-media-manifest.mjs --check
  - Expected: every command exits 0; capture exact outputs and test counts. If a command exposes a separate pre-existing defect, investigate it independently rather than hiding it in the shell change.
- [x] **Step 4: Commit the generated shell.**
  ```bash
  git add sw-shell.js
  git commit -m "build: refresh offline shell manifest"
  ```
- [x] **Step 5: Verify both workflows on the same exact SHA.**
  - Confirm the QA baseline and Validate JIHANKI archive runs have the same head_sha as the candidate branch ref.
  - Inspect job-level results and logs. Required: QA regression passes; archive/reference integrity passes; desktop/mobile Chromium passes at both configured viewports with zero reported page errors and warnings; browser artifact is retained.
  - A parent-commit run, a green browser job paired with a failed archive job, or a green QA-only run does not satisfy this step.
- [x] **Step 6: Commit no status claim until exact-head evidence is available.**
  - Keep A2 open if either workflow is missing, still running, or failed. Do not substitute the prior 134/134 QA run or browser success at e123598f for the new candidate's evidence.

## Task 3: Reconcile the canonical implementation records

**Execution note:** the coordinator-owned Work Board, Feature Registry, Integration Audit and Reconciliation Report are refreshed in this coordinator update. Specialist handoffs remain owned by their named specialists.

**Files:**

- Modify: docs/agents/WORK_BOARD.md
- Modify: docs/agents/FEATURE_REGISTRY.md
- Modify: docs/implementation/INTEGRATION_AUDIT.md
- Modify: docs/implementation/INTEGRATION_RECONCILIATION_REPORT.md
- Read relevant briefs: docs/implementation/owner-correction-briefs/README.md and JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md

**Interfaces:**

- Consumes: verified exact-head SHA and workflow evidence from Task 2 plus current branch comparison metadata.
- Produces: one consistent coordinator-owned source of truth; stable task/feature IDs remain unchanged.

- [x] **Step 1: Capture exact branch and CI metadata.**
  - Record current game-design HEAD, current main HEAD, ahead/behind comparison, workflow run IDs, job conclusions, test totals, browser viewports and artifact URL.
  - Do not infer ahead/behind from the previous Work Board snapshot.
- [x] **Step 2: Refresh WORK_BOARD metadata and evidence.**
  - Update the exact branch/source candidate and tested SHA fields.
  - Replace stale run IDs, test counts, commit comparisons and statuses with current evidence.
  - Preserve task ownership, stable IDs, unresolved owner acceptance, and specialist-owned handoff ownership.
  - Mark stale specialist reports as handoff-refresh-needed; do not rewrite their handoffs as the coordinator.
- [x] **Step 3: Reconcile FEATURE_REGISTRY entries.**
  - Preserve all existing JH-FTR IDs and their distinctions between implemented, automated-browser-verified, manual/device-pending and owner-accepted states.
  - Do not overstate a browser test as physical-control or assistive-technology acceptance.
- [x] **Step 4: Update INTEGRATION_AUDIT and INTEGRATION_RECONCILIATION_REPORT.**
  - Recheck the actual current source, not only the old report.
  - Make the tested SHA, verified workflows and outstanding manual/owner acceptance consistent with the Work Board and Feature Registry.
  - Preserve historical run information only when explicitly labelled historical.
- [x] **Step 5: Verify cross-document consistency.**
  - Compare exact SHA, workflow IDs, counts, branch status, C1–C5 states, Field Impression decision and handoff statuses across all four files.
  - Expected: no contradictory "current" candidate or unlabelled stale CI claim remains.
- [x] **Step 6: Commit the coordinator-record refresh.**
  ```bash
  git add docs/agents/WORK_BOARD.md docs/agents/FEATURE_REGISTRY.md docs/implementation/INTEGRATION_AUDIT.md docs/implementation/INTEGRATION_RECONCILIATION_REPORT.md
  git commit -m "docs: reconcile JIHANKI implementation evidence"
  ```

## Task 4: Refresh the moderator protocol and complete the runtime ownership inventory

**Execution note:** the protocol now describes the visible source buttons in recent entries and full history, canonical archive opening and the Notebook return/focus loop. The active script chain, machine/archive/game ownership and service-worker shell path are documented in the Integration Audit. No specialist-owned handoff or owner-correction brief was changed.

**Files:**

- Modify: docs/design/INVESTIGATION_COMPREHENSION_PLAYTEST.md
- Update as needed: docs/implementation/INTEGRATION_AUDIT.md (from Task 3)
- Inspect: index.html, game.html, js/game/cabinet-host.mjs, js/game-engine.js, js/game-state.js, js/game-save.js, js/game-conditions.js, js/machine.js, js/audio.js, sw.js, sw-shell.js, data/game/world.json, actual static imports and script references.

**Interfaces:**

- Consumes: verified current source and binding owner-correction decisions.
- Produces: a moderator-safe protocol consistent with live Notebook behaviour and a documented active-runtime/ownership map.

- [x] **Step 1: Trace the actual player-facing runtime graph.**
  - Start from scripts and module entries loaded by index.html; follow static imports and dynamically loaded paths.
  - Identify active runtime modules separately from historical, compatibility, source-only and test-only modules.
  - Trace owners for game state, host presentation, machine dialog lifecycle, archive viewing, game persistence, shared audio and generated offline shell.
  - Verify game.html remains redirect-only. Do not delete or refactor a module based on a partial search.
- [x] **Step 2: Read JH-UI-001 and identify affected acceptance items.**
  - Preserve C1–C4 IN_PROGRESS and C5 BLOCKED.
  - Keep physical-device, visual, screen-reader and owner acceptance explicitly outside automated proof.
- [x] **Step 3: Correct the Notebook protocol.**
  - Document that source-linked Notebook entries expose canonical source-reopen controls in recent entries and full history.
  - The moderator observes whether participants discover and understand these actions without prompting.
  - Record whether activating a source opens the canonical archive viewer, then returns to the originating Notebook panel/history and restores context/focus.
  - Remove the superseded instruction that entries do not expose direct source-reopen actions and the obsolete expectation that a visitor must go back through the scene/thread to revisit the source.
  - Keep the six-source global counter explanation moderator-only: one Forecourt entry record plus five Memory Weave endpoints; do not present it as a sixth Memory Weave endpoint.
  - Keep participant copy neutral and spoiler-free; moderator answers and expected source/connection mappings remain outside participant view.
- [x] **Step 4: Recheck the full observation sequence.**
  - Preserve unprompted observation before any diagnostic walkthrough.
  - Keep actual visitor language separate from moderator interpretation and distinguish documentary, interpretive, recollected and fictional content.
  - Record source opening separately from evidence that the participant read or understood it.
- [x] **Step 5: Commit the protocol and inventory update.**
  ```bash
  git add docs/design/INVESTIGATION_COMPREHENSION_PLAYTEST.md docs/implementation/INTEGRATION_AUDIT.md
  git commit -m "docs: align JIHANKI evaluation with current runtime"
  ```

## Task 5: Close Milestone A with one exact-head gate

**Current evidence:** application/source candidate 3a4fb6de passes both exact-candidate workflows. The coordinator-documentation commit that completes Tasks 3–4 is docs/protocol-only; run the workflows on that updated branch head before closing A's final gate.

**Files:**

- Read all Task 1–4 outputs; update only coordinator-owned evidence records if a final metadata correction is required.

**Interfaces:**

- Consumes: passing parser regression, clean generated shell, exact-head CI evidence, reconciled coordinator records and current moderator protocol.
- Produces: an auditable A-completion decision and explicit remaining human-acceptance gaps.

- [x] **Step 1: Re-read the A acceptance and gate criteria in the spec.**
- [x] **Step 2: Build a line-by-line evidence checklist.**
  - Verify generator determinism; shell coverage; workflow exact-SHA identity; browser artifact; reconciled tracking documents; current Notebook protocol; runtime graph and ownership inventory.
- [x] **Step 3: Confirm no prohibited scope slipped in.**
  - Expected: no new game content, no new engine, no separate shell, no unapproved owner-correction closure, no merge, no PR and no deployment.
- [x] **Step 4: Record A's status.**
  - Milestone A's technical and coordinator-evidence gates are complete on the recorded evidence.
  - JH-UI-001 C1–C4 remain IN_PROGRESS and C5 remains BLOCKED. No human/device/audio/owner acceptance is implied.
  - The final A gate note is committed with this plan update.

## Task 6: Conduct the existing-game uncoached evaluation (Milestone B1)

**Execution status — 4 December 2026:** B1 is now the active next milestone. The current moderator protocol and QA playtest guide have been reviewed. The exact `game-design` branch head `4131d7e1da1f936b299866d6379d327e9de6f1dd` passes QA baseline run 47220743954 and Archive/Browser run 47220743932; the application/source candidate is 4a6ec9dcd1dc67728358e1988a24e72567d36967. This confirms the technical baseline only. No unfamiliar participant or owner-led session environment is available in this execution context, so no session was conducted. B1 remains blocked at the human-session dependency: owner/moderator must provide an unfamiliar participant, device/browser/input context, clean game-save context and consent. Do not create or describe participant findings, quotations, recording, or an evaluation report until a real session occurs. All Task 6 steps below remain unchecked.

**Files:**

- Use: docs/design/INVESTIGATION_COMPREHENSION_PLAYTEST.md
- Use: docs/qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md
- Create after real sessions: docs/qa/EXISTING_GAME_EVALUATION_REPORT.md

**Interfaces:**

- Consumes: A-complete technical baseline, current moderator protocol, the existing three-scene implementation.
- Produces: anonymised observations from actual unfamiliar visitors, with unprompted and prompted evidence kept separate.

- [ ] **Step 1: Prepare the owner/moderator session environment.**
  - Start at ordinary JIHANKI home in a disposable/clean game-save context.
  - Never launch game.html or show the moderator-only reference to participants.
  - Confirm device, browser, input method, screen size, sound-output availability and accessibility settings.
  - Obtain consent before any audio/video recording. Do not collect unnecessary identifying information.
- [ ] **Step 2: Run the uncoached observation.**
  - Do not introduce Three Marks, Return Channel, THREADS, Memory Weave, source endpoints, connection types or Notebook actions before unprompted observation.
  - Observe entry, Forecourt/Return Channel transition, Carbon Slip, distinct relay/cycle-selector roles, reversible feedback, natural THREADS discovery, source viewing/return, two relationship interpretations and caveats, global 6/6 counter, Notebook discovery/source reopening and HOME/BACK TO TRACE semantics.
  - Capture exact actions, participant wording, confidence, actual elapsed time, pauses/abandonment, and their documentary/interpretive/fictional distinctions.
  - Do not fix or coach during the observation.
- [ ] **Step 3: Keep any guided diagnostic path separate.**
  - Only after the uncoached window ends, use neutral prompts from the protocol.
  - Label every guided result prompted; never count it as natural discovery.
- [ ] **Step 4: Produce the factual evaluation report.**
  - Separate observations, participant quotations, moderator interpretations, technical issues and unresolved questions.
  - Include sample/device limitations. Do not invent participants, session results, consent or recordings.
  - If no unfamiliar participant session can be arranged in this environment, record B1 as blocked by the missing human session; do not substitute CI or self-review and call it a playtest.

## Task 7: Turn B1 observations into an owner-reviewed improvement scope (Milestone B2)

**Files:**

- Create: docs/qa/EXISTING_GAME_IMPROVEMENT_PROPOSAL.md
- Read: current evaluation report and original owner-correction briefs.

**Interfaces:**

- Consumes: the actual Task 6 observation report and current technical/QA evidence.
- Produces: a bounded, prioritised, evidence-linked change proposal.

- [ ] **Step 1: Classify findings.**
  - Use discoverability, comprehension, feedback/state, navigation/return, content/provenance, accessibility/device and audio categories.
  - Label each finding as observed, technically reproduced, inferred, deliberate ambiguity or unverified.
- [ ] **Step 2: Rank by demonstrated impact and frequency.**
  - For every proposed change include participant evidence or reproducible technical/accessibility evidence, steps to reproduce, affected files/owner and expected acceptance evidence.
- [ ] **Step 3: Propose the smallest corrections.**
  - Prefer clearer affordance, copy, feedback, return behaviour or existing-system reuse over a new mechanic.
  - Do not alter documentary facts or use archive content to imply unsupported chronology/relationships.
  - Do not turn quiet wandering or optional discovery into compulsory progression.
- [ ] **Step 4: Submit the bounded scope for owner review.**
  - Do not implement substantive new gameplay behaviour before the specific B improvement scope is approved.
  - If the evaluation found no supported change, document that result rather than inventing work.
- [ ] **Step 5: Commit the proposal and its evidence links.**
  ```bash
  git add docs/qa/EXISTING_GAME_IMPROVEMENT_PROPOSAL.md
  git commit -m "docs: propose evidence-led JIHANKI improvements"
  ```

## Task 8: Implement only approved B improvements (Milestone B3)

**Files:**

- Exact source/test paths depend on the approved Task 7 findings; no speculative file list is authorized here.
- Each approved change must name its owning source file, regression test and manual/browser acceptance evidence in a short task brief before implementation.

**Interfaces:**

- Consumes: owner-approved B proposal and the exact relevant subsystem owner from the front-end ownership map.
- Produces: bounded existing-game improvements with no new rooms or investigations.

- [ ] **Step 1: For each approved finding, write its failing regression test first.**
  - Test the reported visitor-facing behaviour, state transition, return path, persistence or accessibility condition rather than merely asserting implementation structure.
- [ ] **Step 2: Run the focused test and verify it fails for the documented reason.**
- [ ] **Step 3: Implement the minimum change in the owning subsystem.**
  - Preserve save compatibility, archive/game data separation, source provenance, existing dialog/audio owner, mobile/desktop behaviour and native accessible controls.
- [ ] **Step 4: Run the focused test, full node --test tests/\*.test.mjs suite and relevant validators.**
- [ ] **Step 5: Run exact-head QA baseline and archive/browser workflows.**
  - Confirm all required jobs refer to the same exact candidate SHA and preserve screenshots/artifacts.
- [ ] **Step 6: Repeat the relevant uncoached observation after any substantial interaction redesign.**
  - Distinguish observed improvement from a passing automated test.
- [ ] **Step 7: Commit each bounded improvement separately.**
      Commit each bounded change separately, staging only the exact source and regression-test paths named in its owner-approved implementation brief. Include the approved finding ID in the commit message.

## Task 9: Propose each new mechanic separately (Milestone C design gate)

**Files:**

- Use: docs/design/templates/ART_GAME_MECHANIC_DESIGN_TEMPLATE.md
- Create one distinct brief per proposed mechanic under docs/design/mechanics/ only after B's gate is satisfied.
- Reference: canonical archive records, relationship evidence, current machine systems and Task 6–8 evaluation.

**Interfaces:**

- Consumes: accepted B outcomes and a specific source-grounded artistic/machine need.
- Produces: one owner-reviewable mechanic design; milestone C approval alone does not authorize implementation.

- [ ] **Step 1: Identify a genuine experiential gap.**
  - State what a visitor could notice, understand, preserve, revisit or do that the accepted three-scene experience cannot already provide.
- [ ] **Step 2: Verify the canonical source/machine basis.**
  - Confirm record IDs, dates, provenance, relationship truth layer and caveats. Do not invent a factual cluster or use a proposed room name as evidence.
- [ ] **Step 3: Complete the mechanic template.**
  - Specify artistic purpose, visitor action, host surface, system response, trigger/conditions, state ownership, persistence/reset, evidence dependencies, return route, interruption, mobile/touch, keyboard/assistive technology, reduced motion/muted path, risks and acceptance tests.
  - Explain why the mechanic is better than a simple archive link, caption or existing machine interaction.
- [ ] **Step 4: Submit this one mechanic for explicit owner approval.**
  - Record the exact approval and approved scope in that brief. No implementation before that approval.
  - If the owner declines or defers it, preserve the decision and do not silently reintroduce it under another name.
- [ ] **Step 5: Commit the individual design brief.**
      Commit the individual design brief at the exact path selected for that mechanic. Use its stable mechanic ID in the commit message.

## Task 10: Implement individually approved C mechanics

**Files:**

- Exact source, data and test paths are defined in the individually approved Task 9 brief.
- No parallel player-facing shell or subsystem is authorized.

**Interfaces:**

- Consumes: one approved mechanic brief, verified canonical source records and current machine/host subsystem contracts.
- Produces: one integrated, revisitable mechanic within the existing JIHANKI cabinet.

- [ ] **Step 1: Create a mechanic-specific implementation checklist from the approved design.**
- [ ] **Step 2: Write failing tests for state transitions, evidence gates, repeats/reversal, save/reload, exit/resume and invalid/unavailable inputs.**
- [ ] **Step 3: Implement using the current machine host and existing owners wherever possible.**
- [ ] **Step 4: Validate save migration and keep game-only actions away from archive Collection, receipts, credit and canonical records.**
- [ ] **Step 5: Verify keyboard, touch, focus, accessible names, reduced motion, muted/non-audio path, interruption, HOME and return behaviour.**
- [ ] **Step 6: Run the full automated suite plus exact-head archive and desktop/mobile browser workflows.**
- [ ] **Step 7: Record manual/device/audio/owner acceptance separately and commit the mechanic as its own bounded change.**

## Task 11: Rework the contextual Return Trace UI

**Status:** Implemented and exact-head browser-verified on `4a6ec9dcd1dc67728358e1988a24e72567d36967`. This is a focused user-requested follow-up to the original A → B → C plan; it does not mark JH-UI-001 accepted.

**Files:**

- Modify: `js/game/cabinet-host.mjs`, `css/crt-game.css`.
- Modify tests: `scripts/browser-qa.mjs`, `tests/game-action-bank-handoff.test.mjs`.
- Refresh generated output: `sw-shell.js`.

**Interfaces and invariants:**

- The cabinet `index.html` remains the only player-facing host.
- The machine keeps ownership of canonical archive record rendering, generic transaction/collection actions and its existing `#artifact` window.
- The game host adds contextual navigation panels at existing host integration boundaries. No second dialog, floating bottom return strip or generic artifact-action injection is permitted.
- HOME remains the machine exit to ordinary JIHANKI home; BACK TO TRACE restores the saved in-machine scene; BACK TO FIELD NOTEBOOK restores the originating Notebook context.

- [x] **Step 1: Specify the desired UI with failing browser and architecture assertions.**
  - Require a dedicated photo-02 entry panel separate from `.artifact-actions`.
  - Require the entry panel to explain the documentary photograph / fictional Return Channel distinction.
  - Require the entry panel immediately after `.artifact-meta` and before `#artifact-body`.
  - Require a separate in-flow archive-list return panel and reject the old floating `.crt-game-context-actions` strip.
  - Require distinct archive-record and Notebook-specific return panels.
  - Preserve the machine-owned `openItem` record markup order and generic actions.
- [x] **Step 2: Implement the shared contextual panel in the existing cabinet host.**
  - Add variants for `entry`, `archive-list-return`, `archive-return` and `notebook-return`.
  - Insert the photo-02 and archive-record panels after source metadata; place the category return panel before archive rows.
  - Preserve current scene context and explicit return target in panel copy; use native buttons and accessible names.
- [x] **Step 3: Apply dedicated CRT/artifact styling.**
  - Use the existing monochrome palette, fit the CRT's narrower viewport, keep controls usable on mobile, provide focus-visible treatment and reduced-motion handling.
- [x] **Step 4: Refresh the generated offline shell fingerprint.**
  - The archive workflow regenerates `sw-shell.js` and confirms no diff before `--check`.
- [x] **Step 5: Verify exact-head tests and browser routes.**
  - QA baseline `47219299341`: 139/139, 0 failed/skipped/TODO.
  - Archive/Browser `47219299410`: 14/14 game-core; 361 archive records/relationships/paths; 69 dependency shell; interface validation; 341 media assets.
  - Chromium: desktop 1440 × 960 and mobile/touch 390 × 844; two viewports, zero reported errors and warnings.
  - Browser artifact: [jihanki-browser-qa-1850](https://github.com/ilyaminineli/jihanki-site/actions/runs/47219299410/artifacts/15781530840).
- [x] **Step 6: Preserve the remaining acceptance boundary.**
  - Implementation and automated/browser evidence are complete. Uncoached first-discovery, owner visual review, physical-device touch/readability, real assistive technology and owner acceptance remain open.
  - JH-UI-001 C1–C4 remain `IN_PROGRESS`, C5 remains `BLOCKED`; no item is closed by this change or CI alone.

## Completion Definition

- Milestone A is complete only when Tasks 1–5 pass their exact acceptance gates.
- Milestone B is complete only when an actual uncoached evaluation exists, the resulting scope is owner-reviewed, approved improvements are implemented and validated, and relevant human re-observation is recorded where needed.
- Milestone C advances one mechanic at a time. Every mechanic has its own source-grounded design, explicit owner approval, implementation/tests and acceptance evidence.
- The post-plan Return Trace UI follow-up is implemented and automated/browser-verified under Task 11; this does not close owner visual/device/assistive-technology acceptance or B1 human evaluation.
- If a human session, owner decision, device or required evidence is unavailable, the relevant task remains honestly blocked. Automated evidence is never relabelled as human acceptance.
- All changes remain on game-design. No merge, release or deployment is implied by completing a milestone.
