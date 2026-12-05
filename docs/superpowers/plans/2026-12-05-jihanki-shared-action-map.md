# JIHANKI Shared Cabinet Action Map — Implementation Plan

> **For agentic workers:** Implement inline, task by task. Use test-driven development and verify each task before proceeding. The owner explicitly requested implementation of the stable eight-button vocabulary.

**Goal:** Give the eight physical round buttons one stable meaning across every JIHANKI game scene while preserving contextual puzzle operations and machine/archive ownership.

**Architecture:** A pure action-map module defines the fixed eight verbs and resolves each verb against the active scene, current panel, selected record and engine snapshot. The cabinet host executes the returned descriptor through existing engine hotspot handlers, existing museum storage, or machine-owned game dialogs. Scene-specific operations that are not part of the stable vocabulary live in a Context panel.

**Tech Stack:** Browser ES modules, vanilla JavaScript, DOM/CSS, Node built-in test runner, existing JIHANKI game engine and machine APIs.

**Spec:** `docs/superpowers/specs/2026-12-05-jihanki-unified-navigation-design.md`

## Global Constraints

- The eight tall archive selectors remain owned by the archive machine.
- COIN, physical HOME and MEMORY / PICK UP remain machine-owned.
- Preserve game engine state, save schema, authored puzzle conditions and canonical archive facts.
- All eight round controls keep fixed meanings; an unavailable action is disabled rather than reassigned.
- Context-specific tools remain inside the original CRT and use the existing engine handlers.
- Map and Museum actions use existing machine-owned map and visitor-specific Museum APIs.
- Do not add a second game shell or new dependencies.

## Review Focus

- An unavailable verb must be disabled and never dispatch a different action.
- Three Marks must remain completable using Context tools without changing engine conditions.
- Memory Weave must not expose connection completion before its required archive endpoints are read.
- Return from Pocket / Notebook / Status must restore Context, and Return from Context must restore the prior scene.
- Locate and Preserve must respect pending transactions, machine maintenance and unavailable local APIs.

---

### Task 1: Pure shared action map

**Files:**
- Create: `js/game/action-map.mjs`
- Create: `tests/game-action-map.test.mjs`

**Interface:**
- `CABINET_GAME_ACTIONS`: ordered immutable descriptors for INSPECT, FOLLOW, LISTEN, COMPARE, LOCATE, PRESERVE, CONTEXT, RETURN.
- `resolveCabinetGameAction(actionId, context)`: returns a stable action descriptor with `kind`, `target`, `label` and `reason` when unavailable; it does not mutate game state.

- [ ] Write resolver tests for stable verb order, Forecourt and Return Channel targets, Memory Weave source-before-connection progression, unavailable actions and parent-context return.
- [ ] Run the new tests and verify they fail because the module is missing.
- [ ] Implement the pure map and resolver.
- [ ] Run the new tests to green.

### Task 2: Connect the physical bank and Context surface

**Files:**
- Modify: `js/game/cabinet-host.mjs`
- Modify: `css/crt-game.css`

- [ ] Replace scene-specific physical action mappings with the shared eight action descriptors.
- [ ] Route descriptors through existing hotspot, panel, machine-dialog and Museum handlers.
- [ ] Add a Context panel with Pocket, Field Notebook, Status and the Return Channel-only slip / relay / cycle tools.
- [ ] Make physical RETURN navigate one level back, independently from HOME.
- [ ] Keep a visible one-line legend for all eight verbs in scenes and compact panels.
- [ ] Run host and existing game tests.

### Task 3: Regression and browser acceptance

**Files:**
- Modify: `tests/cabinet-host-interaction.test.mjs`
- Modify: `tests/game-action-bank-handoff.test.mjs`
- Modify: `scripts/browser-qa.mjs`
- Modify: `docs/superpowers/specs/2026-12-05-jihanki-unified-navigation-design.md`

- [ ] Assert the same eight accessible names and positions in every scene.
- [ ] Assert archive selectors, COIN, HOME and pickup ownership is unchanged.
- [ ] Assert Context-only mechanism tools still complete the existing Three Marks puzzle.
- [ ] Update desktop/mobile QA to the stable action map and new Context return flow.
- [ ] Update the design record and PR description.
- [ ] Run the complete GitHub Actions regression and desktop/mobile browser-QA workflows.
