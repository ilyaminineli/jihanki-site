# JIHANKI — Physical-Control Comprehension Design

**Date:** 6 December 2026  
**Status:** Study design prepared; participant acceptance pending  
**Scope:** M11.5 — first-time comprehension of the unified eight-button physical action bank

## Decision

Evaluate the candidate eight-verb map with unfamiliar visitors before making additional interface changes. The study is an extension of the active M11 experience rebaseline, not a new product feature or a reason to expand the game.

The candidate fixed vocabulary is INSPECT, FOLLOW, LISTEN, COMPARE, LOCATE, PRESERVE, CONTEXT and RETURN. The tested surface is the original JIHANKI cabinet in `index.html`. The eight tall archive selectors and machine-owned COIN, HOME and MEMORY / PICK UP remain separate.

## Why this is a separate study module

The existing M11 Uncoached Visitor Evaluation measures the whole cabinet and begins from ordinary home. The new module adds structured, control-neutral tasks so that all eight verbs and the three active scenes can be assessed consistently. It must not replace or contaminate the broad uncoached baseline:

1. First observe a natural, uncoached visit.
2. Only after that segment, run task-based control evaluation.
3. If a participant did not naturally reach a scene, set up that scene using the normal production route and mark scene setup as moderator-assisted; do not count that scene entry as spontaneous discovery.
4. Record task-level actions, expectations, outcomes, help codes and recovery separately.

## Participants and method

- Recruit 6–8 unfamiliar participants for the focused control round.
- Use one anonymous record per session.
- Keep a live `index.html` session as the primary method.
- An in-person physical-hardware session is preferred for reach and tactile evaluation where real hardware exists.
- A touchscreen overlay may assess target size and tap comfort, but not switch force/travel.
- Remote first-click is a limited supplement for visual discovery and prediction, not equivalent to full interaction testing.
- Do not add telemetry, behavioural analytics or remote visitor tracking. Capture only moderator-observed, consented, anonymous session notes.

## Fixed actions and test coverage

| Verb     | Expected resolver coverage                                                                          | Required observation                                                              |
| -------- | --------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| INSPECT  | Forecourt cabinet face; Return Channel relay plate; Memory Weave source endpoint                    | Does the participant know what object/record will be inspected?                   |
| FOLLOW   | Forecourt service seam; Return Channel linked record; selected Memory Weave connection endpoint     | Does the participant understand “continue along a trace” and the target context?  |
| LISTEN   | Forecourt hum; Return Channel pipe; Memory Weave sound interaction                                  | Can they infer listening and continue when muted?                                 |
| COMPARE  | Forecourt archive thread entry; Return Channel Three Marks; Memory Weave evidence-gated connections | Do they understand comparison and why the action may be unavailable?              |
| LOCATE   | Memory Map                                                                                          | Do they expect geographic context and understand how to return?                   |
| PRESERVE | Visitor Museum, with source selection dependent on scene/focus                                      | Do they distinguish personal Museum from archive Collection, Pocket and receipts? |
| CONTEXT  | Pocket, Field Notebook, Status and Return Channel tools                                             | Is the hub discovered without prompting and is its grouping clear?                |
| RETURN   | Unwind nested panel or return to prior scene; unavailable at Forecourt entry                        | Do they understand one-level in-context navigation and distinguish it from HOME?  |

Do not interpret this table as proof that a visitor ought to infer the exact underlying engine target. It is the expected product behaviour to compare against participant prediction and experience.

## Scene-neutral scenarios

The moderator protocol supplies the exact prompts. No task prompt names an action label, button number, location or solution. Tasks cover Forecourt inspect/follow/listen; Return Channel Context tools and Three Marks comparison; Memory Weave inspect/follow/compare; and the shared Locate, Preserve, Context and Return/HOME semantics.

## Measures

For each task: first action, predicted outcome, actual outcome, success, time to first meaningful action, wrong activations, retries, backtracking, feedback comprehension, help code and recovery.

Use U0–U3:

- U0 = unprompted.
- U1 = neutral non-directive question.
- U2 = procedural help.
- U3 = direct instruction or answer.

Keep U1–U3 separate from unprompted discovery. Moderator scene setup is recorded separately and does not score as user action.

## Decision thresholds

This is formative qualitative research (n=6–8), so report raw counts. Initial targets:

- ≥80% completion of each core task without U2/U3.
- ≥75% spontaneous bank discovery among participants who reach a game scene.
- ≥75% find CONTEXT without U2/U3.
- ≥75% explain RETURN vs HOME correctly after use.

Any progress loss, destructive action, inaccessible essential route or trapped visitor is a blocker even once. The same comprehension issue across two or more participants is a repeated design issue. Do not use average scores to conceal critical failure, and do not treat task time as a pass/fail threshold.

## Physical and accessibility boundaries

Keyboard, touch, screen-reader, muted-audio and reduced-motion checks are recorded separately. Actual physical force, tactile distinction and reach are tested only on actual physical hardware. Automated browser emulation and AI walkthroughs are not substitutes for human participant evidence.

## Non-goals

- No new tutorial screen, secondary control bank, in-game telemetry, analytics, remote tracking or new game mechanic.
- No pre-emptive renaming or reordering of the eight verbs.
- No change to cabinet geometry, tall archive selectors, COIN, HOME, MEMORY / PICK UP or machine transaction ownership.
- No claim of first-time usability acceptance until real sessions are complete and reviewed.

## Deliverables

The moderator protocol, anonymous session-record template, updated QA guide, feature registry and M11 milestone record are maintained in the paths linked from `docs/README.md`. After real sessions, add a dated anonymised synthesis and a retest decision; do not overwrite raw session records.
