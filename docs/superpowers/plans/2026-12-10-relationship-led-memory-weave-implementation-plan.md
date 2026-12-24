# JIHANKI — Relationship-led Memory Weave Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox syntax for tracking.

**Goal:** Replace Memory Weave's five-record checklist framing with two independently explorable, clearly qualified relationship encounters while retaining the existing five source shortcuts, connection IDs, engine gates and Notebook provenance.

**Architecture:** Keep the classic production game engine and the machine-owned CRT host. Add authored claim/limitation copy to the two existing world connection records; render each relationship with its canonical endpoint titles and its own availability/preservation state. No new state owner, save migration, route, quest or modal is introduced.

**Tech Stack:** JSON world definition, JavaScript ES modules, Node.js test runner, existing Playwright/Chromium browser QA.

**Spec:** `docs/superpowers/specs/2026-12-10-relationship-led-memory-weave-design.md`

## Global Constraints

- Work only on `game-design`; never switch branches, modify `main`, merge or deploy.
- Keep the existing `index.html` cabinet, CRT scene, eight physical trace-action slots and machine-owned artifact window.
- Keep the five canonical source IDs and both existing connection IDs/endpoints unchanged.
- The two-photo documentary connection requires only `photo-251` and `photo-206`; the interpretive field-to-work connection requires only `daily-2026-07-25`, `sound-12` and `tunnel`.
- Preserve explicit visitor confirmation, existing engine save v1, source-linked Notebook entries, caveats and idempotency.
- Do not add a visitor-history store, comparison tray, new action handler, source graph, scene, quest, reward or save namespace.
- Keep source record shortcuts independently usable in any order; do not treat `traceOrder` as a progression requirement.
- Escape all authored or catalogue-derived text at the HTML rendering boundary.
- Keep archive records read-only and preserve machine, HOME, Escape, Atlas, focus and shared-audio ownership.
- M16 human acceptance remains open until uncoached visitor and external device/accessibility evidence exists.

## Review Focus

1. **Partial evidence for either relationship:** one opened endpoint must leave only that relationship unavailable; the other relationship must remain independently usable. Test both endpoint sets.
2. **All sources viewed, no explicit confirmation:** browsing every source must create neither confirmed connection IDs nor connection-discovery Notebook entries.
3. **Already-preserved relationship:** revisiting and repeating the preserve action must retain one Notebook entry and the preserved status.
4. **Canonical endpoint presentation:** relationship rows must resolve endpoint titles from the archive catalogue and fall back safely to the stable ID if metadata is unavailable.
5. **Content safety and accessible reading:** claim, source and limitation copy must be escaped and remain readable as text without relying on colour, sound or motion.

---

### Task 1: Add failing acceptance coverage

**Files:**

- Modify: `scripts/browser-qa.mjs`
- Modify: `tests/game-archive-connections.test.mjs`
- Modify: `tests/game-action-map.test.mjs`

**Interfaces:**

- Consumes: current `world.archiveConnections`, `engine.viewArchiveRecord()`, `engine.connectArchiveRecords()`, the existing `.crt-game-thread-row` CRT structure and canonical archive records.
- Produces: regression coverage for explicit preservation and the relationship-led CRT content contract; no production interface changes.

- [x] **Step 1: Add the engine invariant test** `reviewing_all_five_memory_weave_sources_does_not_preserve_either_relationship`. Open all five canonical IDs in a fresh engine, then assert `confirmedArchiveConnectionIds` is empty and no `connection-discovery` Notebook entry exists.
- [x] **Step 2: Add browser assertions before the first preserve action.** The Memory Weave CRT must show two titled relationship propositions, their claim text, canonical endpoint titles, and their limitation text. It must not display the former five-record instruction or a global source counter.
- [x] **Step 3: Assert independent connection status.** Before opening endpoints, each row is independently labelled `AVAILABLE TO EXPLORE`; after its own endpoint set is opened, it is `READY TO PRESERVE`; after the explicit action, it is `PRESERVED IN NOTEBOOK`. Opening one relationship's endpoints must not ready or preserve the other.
- [x] **Step 4: Assert the two authored caveats verbatim enough to prevent claim inflation:** the photos do not prove a continuous passage, capture order or route; the field-to-work relation does not prove the bicycle bell is audible in the finished work.
- [x] **Step 5: Run the focused regression and full QA workflows.** The old renderer produced the expected desktop/mobile CRT failure; the old action-map resolver also produced the expected single declaration-order failure (287/288 full-suite tests passed). The engine no-auto-confirm invariant passed.
- [x] **Step 6: Commit the test-first changes** as `test: specify relationship-led Memory Weave presentation`.

**Verification:** GitHub Actions QA baseline and Validate JIHANKI archive workflows must run against the test commit. Record the intended CRT assertion failure; do not proceed if failures come from unrelated syntax or fixture errors.

### Task 2: Implement relationship-led CRT presentation

**Files:**

- Modify: `data/game/world.json`
- Modify: `js/game/cabinet-host.mjs`
- Modify: `js/game/action-map.mjs`
- Modify: `css/crt-game.css`
- Test: coverage added in Task 1

**Interfaces:**

- Consumes: the existing `archiveConnections` fields `id`, `title`, `endpointRecordIds`, `response`, `discoveryText` and `truthLayer`; `recordById(id)` for canonical endpoint titles; current snapshot arrays and `focusedRecordId`.
- Produces: richer read-only Memory Weave rows and focused-source-aware round-control routing. Engine state and connection/save APIs remain unchanged.

- [x] **Step 1: Add authored `claimText` and `limitationText` to each of the two existing `world.archiveConnections` records.** Keep `endpointRecordIds`, `discoveryText`, `response`, `truthLayer` and IDs unchanged.
- [x] **Step 2: Rewrite the Memory Weave scene description and orientation.** Explain that either relationship may be followed first, each has its own source evidence, and the archive remains unchanged. Remove the instruction to open all five records. Retain the same entry, exit and return path.
- [x] **Step 3: Replace the host's generic status-only rows.** Render each relation as title, authored claim, canonical endpoint titles, authored limitation and an independent status. Resolve endpoint titles through `recordById`; use the stable ID only as a fallback. Apply `escapeHTML` to every rendered value.
- [x] **Step 3a: Route COMPARE by focused source in `js/game/action-map.mjs`.** Prefer the unconfirmed authored connection containing `focusedRecordId`; when no connection is focused, select an endpoint-ready connection. A focused but incomplete relationship must not silently switch to the other relation. Keep the engine's endpoint check authoritative and add no persistent state.
- [x] **Step 4: Use connection-specific status language:** `AVAILABLE TO EXPLORE`, `READY TO PRESERVE`, and `PRESERVED IN NOTEBOOK`. Remove `SOURCE RECORDS TO REVIEW` and the global instruction to open source records before connecting. Do not show missing-endpoint names as a global to-do list.
- [x] **Step 5: Replace each hotspot's enumerated `incompleteText` with a short relationship-specific explanation.** Keep the engine's exact per-connection endpoint gate and existing response/Notebook content.
- [x] **Step 6: Run the focused resolver/engine tests and full Node regression suite through CI.** Expected: source-focused COMPARE selects either relationship independently; existing endpoint-gate, valid-order, save/reload, Notebook provenance and idempotency tests remain green.
- [x] **Step 7: Commit** as `feat: make Memory Weave relationship-led`.

### Task 3: Reconcile milestone and runtime documentation

**Files:**

- Modify: `docs/implementation/RUNTIME_AND_VISITOR_EXPERIENCE_MAP.md`
- Modify: `docs/implementation/M16_INTEGRATED_EXPERIENCE_ACCEPTANCE.md`
- Modify: `docs/project/DEVELOPMENT_MILESTONES.md` only if its current M14–M16 wording describes the old checklist interaction

**Interfaces:**

- Consumes: the implemented scene copy, CRT row/status behavior and exact-head workflow results from Task 2.
- Produces: documentation that distinguishes automated mechanics acceptance from still-open uncoached visitor/device acceptance.

- [x] **Step 1: Update the runtime map.** Describe the five source buttons as independent archive entry shortcuts and the two CRT relationship rows as independent evidence/preservation encounters. Keep the existing control and state-owner table intact.
- [x] **Step 2: Update M16-A05.** Record the two relationship-led propositions, exact source sets, claims/limitations, explicit preservation and no-auto-confirm behavior. Preserve the current open human-comprehension status.
- [x] **Step 3: Update the milestone tracker only where required.** Record this as a mechanics implementation checkpoint, not M16 acceptance or completion.
- [x] **Step 4: Run final verification on the resulting exact branch head:** `node --test tests/*.test.mjs`, `node scripts/validate-game.mjs`, `node scripts/validate-archive.mjs`, `node scripts/validate-interface.mjs`, `node scripts/build-service-worker-shell.mjs --check`, and the existing desktop/mobile `scripts/browser-qa.mjs` workflow.
- [x] **Step 5: Commit** as `docs: record relationship-led Memory Weave acceptance`.
- [x] **Step 6: Inspect the final commit range and both workflows at the exact final SHA.** Report any remaining human/device gates separately; do not mark M16 accepted.

---

## Execution record — 10 December 2026

- **Task 1 complete:** added the no-auto-confirm engine regression and desktop/mobile CRT acceptance coverage. The old renderer produced the expected browser RED on both viewports; the existing engine invariant passed without changing engine code.
- **Task 2 complete:** added relationship claim/limitation copy, canonical endpoint-title rendering, independent per-relationship state labels, relationship-specific unavailable feedback and readable CRT layout. Extended `js/game/action-map.mjs` so COMPARE resolves against the focused source's own relationship (or an endpoint-ready connection when no relation is focused), allowing either relationship to be preserved first. Preserved the five stable source IDs, two connection IDs and endpoint arrays, compact B1–B8 labels, documentary/interpretive truth layers, explicit COMPARE action, save v1 and Notebook provenance.
- **Execution ruling:** the original plan omitted `js/game/action-map.mjs`. Self-review found that its `connections[0]` selection blocked the second relationship until the first was confirmed, contradicting the approved independent-order requirement. The plan was extended and the focused-source resolver was updated. Cost if this ruling is wrong: round-control behavior could select a relation unrelated to the visitor's current source.
- **Compatibility corrections:** retained the established `LINK VIEWS` / `FIELD LINK` short slot labels and the 25 July / 3 August date distinction; retained the existing “two dated captures” relationship wording. Updated the offline-shell version fingerprint without changing its 87 dependency URLs.
- **Task 3 complete:** runtime map, M16-A05 acceptance text and milestone checkpoint now describe the implemented encounter and distinguish automated acceptance from still-open human/device gates.
- **Automated evidence:** the resolver-focused red commit `828b1ee0eceaffb1a9a324117426a80872fc7379` produced the intended 287/288 result. The resolver fix on `63ce0c447aa26c0f356e227006c7b1955c726ddd` passed QA baseline with 288/288. The field-first browser route on `cf8d2f5caead9c507e72b8630e1b9d0583f34851` passed desktop/mobile Chromium; the archive job's only failure there was the stale generated offline-shell fingerprint, regenerated at `58641735c2f883202794ca263d0cc339211731b4`. The final documentation commit is checked by its own exact-HEAD workflows.
- **Acceptance boundary:** automated verification does not close M16-A09 or external M15/M16 gates. Uncoached visitor comprehension, physical handset/cabinet behavior, real screen-reader use, full muted playthrough and audible-output audition remain OPEN.
- **Final review:** self-review (no subagent tool available); an independent reviewer did not run. No merge, deployment or branch change is part of this work.

## Completion Contract

This plan is complete only when the new test-first presentation contract passes, the full Node regression suite passes, world/experience/archive/interface/offline-shell validators pass, desktop/mobile browser QA passes at the exact final SHA, and the M16 documentation continues to identify uncoached human/device acceptance as open. No merge, deployment or branch change is part of this plan.
