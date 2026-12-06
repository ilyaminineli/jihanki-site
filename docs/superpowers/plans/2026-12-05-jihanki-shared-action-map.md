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

- [x] Write resolver tests for stable verb order, Forecourt and Return Channel targets, Memory Weave source-before-connection progression, unavailable actions and parent-context return.
- [x] Run the new tests and verify they fail because the module is missing.
- [x] Implement the pure map and resolver.
- [x] Run the new tests to green.

### Task 2: Connect the physical bank and Context surface

**Files:**

- Modify: `js/game/cabinet-host.mjs`
- Modify: `css/crt-game.css`

- [x] Replace scene-specific physical action mappings with the shared eight action descriptors.
- [x] Route descriptors through existing hotspot, panel, machine-dialog and Museum handlers.
- [x] Add a Context panel with Pocket, Field Notebook, Status and the Return Channel-only slip / relay / cycle tools.
- [x] Make physical RETURN navigate one level back, independently from HOME.
- [x] Keep a visible one-line legend for all eight verbs in scenes and compact panels.
- [x] Run host and existing game tests.

### Task 3: Regression and browser acceptance

**Files:**

- Modify: `tests/cabinet-host-interaction.test.mjs`
- Modify: `tests/game-action-bank-handoff.test.mjs`
- Modify: `scripts/browser-qa.mjs`
- Modify: `docs/superpowers/specs/2026-12-05-jihanki-unified-navigation-design.md`

- [x] Assert the same eight accessible names and positions in every scene.
- [x] Assert archive selectors, COIN, HOME and pickup ownership is unchanged.
- [x] Assert Context-only mechanism tools still complete the existing Three Marks puzzle.
- [x] Update desktop/mobile QA to the stable action map and new Context return flow.
- [x] Update the design record and PR description.
- [x] Run the complete GitHub Actions regression and desktop/mobile browser-QA workflows.

## Completion record — 6 December 2026

Implementation tasks 1–3 and automated verification are complete on the PR candidate. PR #23 head \`c039a1e1899da9e0cdb4df594716bb066a3c81b8\` passed Archive/Browser workflow [47569388131](https://github.com/ilyaminineli/jihanki-site/actions/runs/47569388131), including regression and desktop/mobile Chromium. This does not close human comprehension, physical ergonomics, actual screen-reader or owner acceptance.

The follow-up M11.5 human-control study is maintained separately in [the physical-control comprehension plan](2026-12-06-jihanki-physical-control-comprehension-plan.md).
