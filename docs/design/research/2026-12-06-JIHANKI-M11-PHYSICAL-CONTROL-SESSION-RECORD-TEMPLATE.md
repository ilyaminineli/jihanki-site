# JIHANKI — M11 Physical-Control Session Record

**Template status:** Blank moderator record; duplicate once per participant  
**Study ID:** JH-UX-001  
**Protocol:** [Physical-Control Comprehension Study](2026-12-06-JIHANKI-M11-PHYSICAL-CONTROL-COMPREHENSION.md)

Use anonymous participant IDs only. Do not record names, account identifiers, diagnoses or unrelated personal information. Keep direct quotes accurate and separate from moderator interpretation.

## 1. Session metadata

| Field                                | Record                                                                |
| ------------------------------------ | --------------------------------------------------------------------- |
| Anonymous session ID                 | JH-UX-P__                                                             |
| Date / local time                    |                                                                       |
| Moderator                            |                                                                       |
| Participant familiar with JIHANKI?   | No / some prior exposure                                              |
| Participant involved in development? | No / yes (exclude from novice sample)                                 |
| Branch / build                       |                                                                       |
| Exact commit SHA                     |                                                                       |
| Pull request / candidate             |                                                                       |
| CI run for exact SHA                 |                                                                       |
| Browser / version                    |                                                                       |
| Device / OS                          |                                                                       |
| Viewport / zoom / orientation        |                                                                       |
| Study mode                           | Actual hardware / touch overlay / remote live / first-click prototype |
| Input method                         | Touch / mouse / keyboard / assistive technology / other               |
| Sound state                          | On / muted / unavailable                                              |
| Recording consent                    | Screen: yes/no; audio: yes/no; video: yes/no                          |
| Game save preflight                  | Fresh / issue found / other                                           |
| Actual session duration              |                                                                       |
| Scene setup assisted?                | No / yes; details                                                     |
| Accessibility adjustments requested  |                                                                       |

## 2. Consent and technical preflight

- [ ] Participant was told that the interface is being evaluated, not them.
- [ ] Participant knows they may stop, pause or skip a task.
- [ ] Recording was made only with explicit consent.
- [ ] Original `index.html` cabinet was used; no separate game shell or harness.
- [ ] Exact branch and commit SHA were recorded.
- [ ] Only the game-specific save was reset; archive Collection, receipts, credits, preferences and unrelated site data were preserved.
- [ ] No solved puzzle or pre-confirmed Memory Weave connection was seeded.
- [ ] Sound can be muted; no essential task depends on hearing.
- [ ] Moderator answer material and expected mappings were hidden from the participant.

Preflight notes:

## 3. Opening prompt and cold start

Read:

> Please spend some time with this cabinet as you normally would. Explore whatever catches your attention. Say what you’re noticing and what you expect to happen when you interact. There is no goal to complete, and you may stop whenever you like.

| Observation                                                            | Record                              |
| ---------------------------------------------------------------------- | ----------------------------------- |
| First element noticed                                                  |                                     |
| First action / target                                                  |                                     |
| What participant thought the cabinet was                               |                                     |
| Did they discover a route into a game scene naturally?                 |                                     |
| Did they notice the round bank?                                        |                                     |
| Did they distinguish the round bank from tall selectors?               |                                     |
| Did they distinguish round controls from COIN / HOME / MEMORY-PICK UP? |                                     |
| Did they notice the fixed numbered/verb legend?                        |                                     |
| What did they expect the first round-button action to do?              |                                     |
| Exact participant words                                                |                                     |
| Help code                                                              | U0 / U1 / U2 / U3 / not encountered |

Do not change “not encountered” to “discovered” after a moderator explanation.

## 4. Task observation log

Use one row for each task. Record the prediction **before** activation whenever possible.

| Task ID             | Scene          | Prompt summary                                         | First control / action | Expected result (participant's words) | Actual result | First action correct? | Time to first meaningful action | Total time | Wrong presses / retries | Help code | Recovery / feedback understood? |
| ------------------- | -------------- | ------------------------------------------------------ | ---------------------- | ------------------------------------- | ------------- | --------------------- | ------------------------------: | ---------: | ----------------------: | --------- | ------------------------------- |
| F1 Inspect          | Forecourt      | Learn a specific detail about the cabinet              |                        |                                       |               |                       |                                 |            |                         |           |                                 |
| F2 Follow           | Forecourt      | Continue through the opening / route                   |                        |                                       |               |                       |                                 |            |                         |           |                                 |
| F3 Listen           | Forecourt      | Investigate the associated sound                       |                        |                                       |               |                       |                                 |            |                         |           |                                 |
| R1 Context          | Return Channel | Use material and tools to operate the mechanism        |                        |                                       |               |                       |                                 |            |                         |           |                                 |
| R2 Compare          | Return Channel | Decide whether paper pattern and signal match          |                        |                                       |               |                       |                                 |            |                         |           |                                 |
| M1 Inspect / Follow | Memory Weave   | Open and continue through connected records            |                        |                                       |               |                       |                                 |            |                         |           |                                 |
| M2 Compare          | Memory Weave   | Establish what records support together                |                        |                                       |               |                       |                                 |            |                         |           |                                 |
| S1 Locate           | Shared         | Find the geographic context                            |                        |                                       |               |                       |                                 |            |                         |           |                                 |
| S2 Preserve         | Shared         | Keep the current source for later                      |                        |                                       |               |                       |                                 |            |                         |           |                                 |
| S3 Context          | Shared         | Find carried objects, notes and investigation state    |                        |                                       |               |                       |                                 |            |                         |           |                                 |
| S4a Return          | Nested panel   | Return one level inside the current investigation      |                        |                                       |               |                       |                                 |            |                         |           |                                 |
| S4b HOME            | Active game    | Exit to ordinary cabinet home while retaining progress |                        |                                       |               |                       |                                 |            |                         |           |                                 |

Scene setup by moderator (if needed):  
Setup is excluded from participant action success. Record any assisted scene entry here:

## 5. Per-control comprehension matrix

The scale is 0–4: 0 = not noticed / no plausible inference; 1 = materially wrong prediction; 2 = partly related prediction; 3 = intended action and target predicted; 4 = intended action plus accurate explanation of how it fits the wider cabinet.

| Position | Fixed label | Noticed unaided? | Predicted meaning before use | Actual experience matched? | Forecourt score | Return Channel score | Memory Weave score | Confusion / exact quote |
| -------: | ----------- | ---------------- | ---------------------------- | -------------------------- | --------------: | -------------------: | -----------------: | ----------------------- |
|       01 | INSPECT     |                  |                              |                            |                 |                      |                    |                         |
|       02 | FOLLOW      |                  |                              |                            |                 |                      |                    |                         |
|       03 | LISTEN      |                  |                              |                            |                 |                      |                    |                         |
|       04 | COMPARE     |                  |                              |                            |                 |                      |                    |                         |
|       05 | LOCATE      |                  |                              |                            |                 |                      |                    |                         |
|       06 | PRESERVE    |                  |                              |                            |                 |                      |                    |                         |
|       07 | CONTEXT     |                  |                              |                            |                 |                      |                    |                         |
|       08 | RETURN      |                  |                              |                            |                 |                      |                    |                         |

Unavailable action observations / mistaken disabled-state interpretation:

## 6. Context hub

| Question                                                    | Observation |
| ----------------------------------------------------------- | ----------- |
| Participant found CONTEXT without moderator help?           |             |
| Time to first discover CONTEXT                              |             |
| What did they expect it to contain?                         |             |
| Which utility did they try first?                           |             |
| Did they understand Pocket vs Field Notebook vs Status?     |             |
| Did they discover Return Channel-only tools?                |             |
| Did they understand Carbon Slip / relay / cycle state text? |             |
| Did CONTEXT preserve their previous scene/panel context?    |             |
| Exact words / friction                                      |             |

## 7. Return / HOME / BACK TO TRACE

| Navigation event                           | Participant's chosen action | Expected destination | Actual destination | Correct? | Progress/context retained? | Confusion / exact quote |
| ------------------------------------------ | --------------------------- | -------------------- | ------------------ | -------- | -------------------------- | ----------------------- |
| Close nested panel / previous level        |                             |                      |                    |          |                            |                         |
| Return from Return Channel                 |                             |                      |                    |          |                            |                         |
| Return from Memory Weave                   |                             |                      |                    |          |                            |                         |
| Return from archive record to active trace |                             |                      |                    |          |                            |                         |
| Exit to ordinary JIHANKI home              |                             |                      |                    |          |                            |                         |
| Re-enter and resume                        |                             |                      |                    |          |                            |                         |

## 8. Input and physical ergonomics

Mark **not tested** where the session mode cannot evaluate the property.

| Dimension                                          | Result                                 | Evidence / participant words |
| -------------------------------------------------- | -------------------------------------- | ---------------------------- |
| Button bank visually distinct from tall selectors  | Pass / friction / blocked / not tested |                              |
| Pictograms legible from normal viewing distance    | Pass / friction / blocked / not tested |                              |
| Fixed legend readable                              | Pass / friction / blocked / not tested |                              |
| Touch targets comfortable and do not overlap       | Pass / friction / blocked / not tested |                              |
| Keyboard traversal / activation / visible focus    | Pass / friction / blocked / not tested |                              |
| Screen-reader names and disabled states            | Pass / friction / blocked / not tested |                              |
| RETURN / HOME distinction accessible               | Pass / friction / blocked / not tested |                              |
| LISTEN works with audio muted                      | Pass / friction / blocked / not tested |                              |
| Reduced motion / contrast / zoom                   | Pass / friction / blocked / not tested |                              |
| Actual physical reach / spacing                    | Pass / friction / blocked / not tested |                              |
| Actual button force / travel / tactile distinction | Pass / friction / blocked / not tested |                              |

Device / browser / assistive technology detail:

## 9. Moderator interventions

U0 = unprompted; U1 = neutral prompt; U2 = procedural help; U3 = direct control/destination/answer instruction. Scene setup assistance is recorded separately.

| Time / task | Code | Exact moderator prompt or instruction | Why it was needed | Participant response |
| ----------- | ---- | ------------------------------------- | ----------------- | -------------------- |
|             |      |                                       |                   |                      |
|             |      |                                       |                   |                      |
|             |      |                                       |                   |                      |

## 10. Post-task interview

| Question                                                           | Participant response / exact phrase |
| ------------------------------------------------------------------ | ----------------------------------- |
| What did you think the round controls were for when first noticed? |                                     |
| How do they differ from the tall archive selectors?                |                                     |
| What do you think each of the eight labels means?                  |                                     |
| Which verb or pictogram was hardest to predict?                    |                                     |
| Did a verb mean the same thing across scenes?                      |                                     |
| What did you expect CONTEXT to contain?                            |                                     |
| How did you decide between RETURN and HOME?                        |                                     |
| What did you think happened when an action was unavailable?        |                                     |
| What would make the controls clearer without a long tutorial?      |                                     |

## 11. Findings — keep observation, interpretation and proposal separate

| Finding ID | Session / task | Observable evidence / quote | Classification                                                                                                                           | Severity          | Confidence                   | Likely owner | Smallest proposed change | Retest |
| ---------- | -------------- | --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- | ----------------- | ---------------------------- | ------------ | ------------------------ | ------ |
|            |                |                             | Discoverability / grouping / label / prediction / consistency / feedback / navigation / accessibility / physical ergonomics / preference | P0 / P1 / P2 / P3 | Emerging / repeated / strong |              |                          |        |
|            |                |                             |                                                                                                                                          |                   |                              |              |                          |        |

## 12. Session summary

**What the participant understood independently:**

**What they misunderstood or did not discover:**

**What was only achieved after a hint:**

**Most consequential issue:**

**Evidence limitations / tasks not encountered:**

**What should be changed (if anything):**

**What should be retested next:**
