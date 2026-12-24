# JIHANKI — Unified Cabinet Navigation

**Date:** 5 December 2026  
**Status:** Unified navigation implementation is present on `fix/unified-cabinet-navigation` PR #23; automated Archive/Browser CI passed on candidate `c039a1e`. Human comprehension and physical-device acceptance remain pending.

## Diagnosis

The CRT presented several competing interaction systems at once: miniature clickable hotspot cards, a scene-specific round-control instruction, status counters, an orientation disclosure, the evidence/connection table and a second action footer. The round physical controls also changed meaning between scenes. In Memory Weave, buttons 1–5 opened records, 6–7 connected relationships and 8 returned; elsewhere they were mapped to mechanism actions, status, Pocket and Notebook. This is not a discoverable control grammar.

The source data has meaningful actions in each scene, but it does not supply all eight universal verbs in every context. Forcing eight permanently active verbs into every scene would invent mechanics. The implementation therefore keeps existing engine action IDs and makes only the screen presentation more contextual.

## Navigation model

Three layers remain distinct:

1. **Machine:** HOME exits to ordinary JIHANKI home; COIN keeps its transaction owner; MEMORY / PICK UP remains the physical transfer control.
2. **Archive:** the eight tall selectors remain stable archive categories in every machine state.
3. **Context:** the eight round buttons use one fixed verb per position across the three scenes, resolved by `js/game/action-map.mjs`; scene-specific puzzle operations remain in the Context panel. The CRT shows the visible action legend and concise current context. Full records still open in the canonical archive viewer.

The implemented PR candidate settles one stable physical meaning per round-button slot across the whole world. This vocabulary is the current code candidate for first-time visitor evaluation, not a declaration of owner or user acceptance:

| #   | Verb     | Intended meaning                                                  |
| --- | -------- | ----------------------------------------------------------------- |
| 01  | INSPECT  | Inspect current object or record                                  |
| 02  | FOLLOW   | Follow the selected relationship or trace                         |
| 03  | LISTEN   | Listen to a sound / inspect its accessible description            |
| 04  | COMPARE  | Compare selected entities or confirm an authored connection       |
| 05  | LOCATE   | Open geographic or temporal context                               |
| 06  | PRESERVE | Keep an item or route using an existing collection/trace owner    |
| 07  | CONTEXT  | Open Pocket, Field Notebook or status                             |
| 08  | RETURN   | Return one level within the current context; never supersede HOME |

This table describes the current implemented candidate. Where the resolver has no authored action in a scene, the control must be unavailable rather than repurposed. Whether visitors understand and predict this mapping remains an M11.5 human-testing question.

## First implementation slice

- Reordered the existing scene action rows into a focused, deterministic list with a primary next action; kept original `data-game-hotspot` IDs and engine handlers.
- Added a visible one-sentence orientation instead of hiding essential context behind “READ ORIENTATION”.
- Added a concise “NEXT ACTION” block. Three Marks guidance is derived from current engine flags/inventory; Memory Weave guidance reflects the currently unreviewed source endpoints and connection state.
- Removed scene-specific round-control mapping instructions from the CRT footer. The screen no longer tells visitors that controls 1–5 mean one thing in one scene and different things in another.
- Preserved source viewer routing, machine-owned HOME, archive selectors, COIN, MEMORY / PICK UP, save format, authored puzzle conditions, archive records and connection semantics.
- Implemented one permanent eight-verb map shared by all scenes; the original eight round-button hit areas remain in their measured positions.
- Added Context as the shared utility hub. Existing puzzle-only operations remain in the Context panel and still use the engine's authored hotspot handlers.
- Routed LOCATE through the existing Memory Map and PRESERVE through the visitor's personal Museum.
- Added the action-map module to the generated offline-shell dependency list.

## Acceptance still required

- Test the same cabinet at mobile and desktop viewport scales after the full artboard transform.
- Verify primary next-action order and wording for all three scenes.
- Confirm touch targets and keyboard focus; run screen reader checks.
- Confirm source open/return restores the same scene and action focus.
- Conduct an uncoached visitor test. Automated CI does not establish novice discoverability or physical-device legibility.

## Shared action-map implementation

The physical bank now resolves through `js/game/action-map.mjs` and `CABINET_GAME_ACTIONS`. Its eight positions are fixed to INSPECT, FOLLOW, LISTEN, COMPARE, LOCATE, PRESERVE, CONTEXT and RETURN. The host dispatches every physical activation through `resolveCabinetGameAction()`; there is no scene-specific physical mapping table.

The Context panel exposes Pocket, Field Notebook and Save / Status in all scenes, and exposes the existing Carbon Slip / Cooling Relay / Pipe Cycle operations only in Return Channel. RETURN unwinds nested panels and scenes, while the machine-owned HOME transition remains separate.

The Memory Weave resolver enforces the source-first connection order. LOCATE opens the existing Memory Map in a machine-owned game dialog. PRESERVE calls the visitor Museum and does not mutate canonical archive records or machine transactions.

Verification history: the candidate at `c039a1e1899da9e0cdb4df594716bb066a3c81b8` passed Archive/Browser workflow [47569388131](https://github.com/ilyaminineli/jihanki-site/actions/runs/47569388131), including automated regression and desktop/mobile Chromium. The later documentation commit is awaiting its own exact-head workflow. CI is not human comprehension, physical ergonomics or screen-reader acceptance.

## M11.5 — First-time control comprehension

The next acceptance step is the [M11 Physical-Control Comprehension Study](../../design/research/2026-12-06-JIHANKI-M11-PHYSICAL-CONTROL-COMPREHENSION.md), with its blank [participant session record](../../design/research/2026-12-06-JIHANKI-M11-PHYSICAL-CONTROL-SESSION-RECORD-TEMPLATE.md). This study is separate from automated browser QA and the broader M11 cold-start evaluation. It measures whether unfamiliar visitors notice the round bank, distinguish it from tall archive selectors, predict each verb, discover CONTEXT and distinguish RETURN from machine-owned HOME.

The exact candidate \`c039a1e1899da9e0cdb4df594716bb066a3c81b8\` passed Archive/Browser workflow [47569388131](https://github.com/ilyaminineli/jihanki-site/actions/runs/47569388131). This is automated validation only. No participant test, actual physical-hardware test or screen-reader acceptance is claimed. PR #23 remains a draft against \`game-design\`.
