# JIHANKI — M11 Physical-Control Comprehension Study

**Status:** Study protocol prepared; no participant sessions have been conducted  
**Study ID:** JH-UX-001  
**Milestone:** M11 — Experience rebaseline and runtime truth  
**Focus:** First-time understanding of the eight round game-action controls  
**Runtime under evaluation:** Original JIHANKI cabinet in `index.html`; production game engine in `js/game-engine.js`, CRT adapter in `js/game/cabinet-host.mjs`, and shared action registry in `js/game/action-map.mjs`  
**Last source-alignment check:** 19 December 2026, branch `game-design`, commit [`3792594592b057c35817680987725bbbc9f8e4fc`](https://github.com/ilyaminineli/jihanki-site/commit/3792594592b057c35817680987725bbbc9f8e4fc). Re-check the branch head and record the exact SHA actually opened for each session.  
**Protocol owner:** Integration Coordinator, with Game Designer and QA support

This study evaluates the current stable eight-verb action bank as an interaction candidate. It does not approve the mapping, establish novice comprehension, or authorise a visual redesign. Findings must come from unfamiliar participants using the exact recorded build.

The action bank under test is separate from the eight tall archive selectors and from machine-owned COIN, HOME and MEMORY / PICK UP. See the [current cabinet action design](../CABINET_FORECOURT_GAME_DESIGN.md), [action resolver](../../../js/game/action-map.mjs), and [runtime/visitor map](../../implementation/RUNTIME_AND_VISITOR_EXPERIENCE_MAP.md).

---

## 1. Research objective

Determine whether someone encountering JIHANKI for the first time can notice, interpret, predict and use the eight round controls without being taught their meanings, and whether those meanings remain understandable as the visitor moves through Cabinet Yard, Return Channel and Memory Weave.

The study evaluates the complete interaction, not just the English verbs. A control is understandable when the visitor can find it, infer a plausible action, anticipate its effect, activate it, understand the response and recover or continue without losing context.

### Research questions

1. **Discoverability:** Do visitors notice the round action bank, understand that it is distinct from the eight tall archive-category selectors, and notice the fixed legend?
2. **Semantic comprehension:** What do visitors think INSPECT, FOLLOW, LISTEN, COMPARE, LOCATE, PRESERVE, CONTEXT and RETURN mean before using them?
3. **Prediction:** Can visitors predict the relevant result before activation, and does the actual result match that expectation?
4. **Consistency:** Do the eight verbs retain recognisable meanings across all three scenes, even when the target changes?
5. **Context hub:** Can visitors discover CONTEXT without prompting, understand what it contains, and find the scene-specific machine tools when needed?
6. **Return model:** Do visitors understand RETURN as one-level in-context navigation and distinguish it from machine-owned HOME, which exits to ordinary JIHANKI home?
7. **Feedback and availability:** Can visitors tell when an action is unavailable, why it is unavailable, and what to do next?
8. **Input and accessibility:** Can visitors operate the bank using the input methods they choose, understand focus and disabled states, and complete essential actions with sound muted?
9. **Physical ergonomics:** On an actual physical prototype, can visitors comfortably see, reach and operate the buttons without confusing them with adjacent machine controls?

### Hypotheses to validate, not assume

- A stable verb per position will be easier to learn than scene-specific labels, but this must be demonstrated rather than presumed.
- INSPECT, FOLLOW and LISTEN may be more readily inferred than COMPARE, PRESERVE and CONTEXT.
- Visitors may interpret COMPARE as comparing visual items rather than confirming an authored archive relationship.
- CONTEXT may be overlooked or mistaken for a general information page.
- RETURN may be confused with HOME, especially when a visitor is inside a panel or scene.
- Visitors may mistake the round action bank for the eight tall archive selectors, or assume all physical controls do the same kind of work.
- An unavailable action may be read as broken rather than intentionally unavailable.
- Stable labels may be understood while the scene-specific result remains surprising; capture these as separate problems.

Do not alter wording, geometry, iconography or action targets before the first round merely to make the hypotheses come true.

---

## 2. Exact control model being evaluated

The following table is the production action registry at the last source-alignment check above. It is the moderator's reference, not an explanation to show participants before the uncoached tasks. Verify it against the exact session SHA before use.

| Position | Fixed verb | Candidate intent                                       |
| -------: | ---------- | ------------------------------------------------------ |
|       01 | INSPECT    | Inspect the focused object or record                   |
|       02 | FOLLOW     | Follow the next connected trace or record              |
|       03 | LISTEN     | Listen to the current scene or sound record            |
|       04 | COMPARE    | Compare relevant objects or archive records            |
|       05 | LOCATE     | Open the geographic Memory Map                         |
|       06 | PRESERVE   | Keep a focused record in the visitor's personal Museum |
|       07 | CONTEXT    | Open Pocket, Field Notebook and scene tools            |
|       08 | RETURN     | Go back one level in the current machine context       |

### Scene resolution in the current code

| Verb     | Cabinet Yard                                             | Return Channel                                                          | Memory Weave                                                                  |
| -------- | ------------------------------------------------------------- | ----------------------------------------------------------------------- | ----------------------------------------------------------------------------- |
| INSPECT  | Inspect cabinet face                                          | Inspect relay plate                                                     | Open next unread source / inspect focused source                              |
| FOLLOW   | Continue through the service seam                             | Follow the linked photo-02 record                                       | Continue to the next endpoint in the selected relationship                    |
| LISTEN   | Inspect the Yard hum                                     | Listen at the return pipe                                               | Open the bicycle-bell source interaction                                      |
| COMPARE  | Open the archive-thread entry                                 | Compare the Three Marks evidence                                        | Confirm an available archive connection after its required endpoints are read |
| LOCATE   | Open Memory Map                                               | Open Memory Map                                                         | Open Memory Map                                                               |
| PRESERVE | Save the Yard source anchor in the visitor Museum        | Save the relevant source context in the visitor Museum                  | Save the focused/related canonical source in the visitor Museum               |
| CONTEXT  | Open shared utility hub                                       | Open utility hub plus Carbon Slip / relay / cycle tools                 | Open shared utility hub                                                       |
| RETURN   | Unavailable at the entry scene; HOME remains the machine exit | Return from Return Channel to Yard, or unwind a nested panel first | Return from Memory Weave to Yard, or unwind a nested panel first         |

The action resolver also uses the Context hub to expose existing Return Channel operations: seat the Carbon Slip, operate the Cooling Relay and select the Pipe Cycle. Their current state is represented in text. These are contextual tools in the existing CRT, not additional permanent round-button verbs.

### Ownership boundaries that must remain distinct

- The **eight tall archive selectors** continue to open VIDEO, PHOTO, UTAU, DOCS, MUSIC, SOUND, NOTES and PERF.
- The **eight round controls** are the fixed game-action bank.
- **COIN** remains an archive transaction / credit control.
- **HOME** exits to ordinary JIHANKI home and preserves game progress.
- **MEMORY / PICK UP** remains the machine's physical transfer control; it can retrieve the Carbon Slip or open Pocket in its approved game context.
- **BACK TO TRACE** returns from temporary archive browsing to the active game scene; it is not interchangeable with RETURN or HOME.

A participant misunderstanding one of these ownership boundaries is a meaningful finding. Do not coach them through it during the unprompted phase.

---

## 3. Participants and recruitment

Recruit **6–8 people unfamiliar with JIHANKI** for this focused qualitative round. This is a formative sample for identifying repeated friction, not a statistically representative sample. Report raw counts (for example, 5 of 7) and avoid claims of statistical significance.

Participants should:

- have no role in the development, design or prior testing of JIHANKI;
- not have read the control map, study protocol, source code or expected puzzle solution;
- be able to use the device/input method being tested, with any requested accommodation provided;
- represent a practical range of everyday touch, mouse and keyboard familiarity.

Do not recruit by age, gender or other demographic categories unless a specific accessibility research requirement is approved separately. Do not collect names, account details, diagnoses or unrelated personal information. Use anonymous session labels such as `JH-UX-P01`.

Ask only:

- “Have you used JIHANKI before?”
- “Have you seen this project or its controls during development?”
- “Which input method would you normally prefer for this kind of interface?”
- “Is there an adjustment that would make this session more comfortable or accessible?”

Participation is voluntary. Participants may stop, pause or skip any task. Obtain separate permission before recording screen, audio or video. Do not record unrelated browser tabs, messages, private files or account information.

---

## 4. Study modes and evidence boundaries

Use one of these modes per session and label results accordingly.

| Mode                                           | What it tests                                                                                                                       | What it cannot establish                                                                                              |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| **In-person, actual cabinet hardware**         | Button placement, reach, tactile distinction, force/travel, visual legibility, CRT-to-control attention shifts and task performance | General population acceptance from a small sample                                                                     |
| **In-person, on-screen round-button overlays** | Touch-target visibility, reach, hit-area comfort and on-device interaction                                                          | Mechanical switch feel or physical button travel if no hardware exists                                                |
| **Remote live `index.html`**                   | Real UI behaviour, navigation, action prediction, keyboard/mouse/touch where available                                              | Tactile response or physical reach                                                                                    |
| **Remote first-click / static prototype**      | First click, visual discovery, perceived grouping and label interpretation                                                          | Runtime result, state feedback, actual navigation, focus, screen-reader support, touch ergonomics or tactile response |

Do not call touchscreen overlays “physical hardware”. If the actual buttons have not been fabricated, record tactile mechanics as **not tested**. Remote first-click results must be reported separately from live-task results.

Always use the original JIHANKI application and the original cabinet frame. Do not create a second player-facing shell or fake an alternative button bank for the study. A prototype may represent the existing cabinet for first-click discovery only; label it as a prototype.

---

## 5. Session structure

Plan approximately **35–45 minutes**. This is a preparation target, not a timed performance requirement. A participant who needs more time should not be rushed.

### Phase A — Uncoached first encounter (8–12 minutes)

Start from ordinary JIHANKI home in `index.html`. Read the introduction from the existing [M11 Uncoached Visitor Evaluation](2026-12-05-JIHANKI-M11-UNCOACHED-VISITOR-EVALUATION.md):

> Please spend some time with this cabinet as you normally would. Explore whatever catches your attention. Say what you’re noticing and what you expect to happen when you interact. There is no goal to complete, and you may stop whenever you like.

Do not mention:

- the round action bank or its number of controls;
- any of the eight verb labels;
- the existence or name of the Context hub;
- specific scenes, puzzle solutions or archive connections;
- the difference between RETURN, HOME and BACK TO TRACE.

Observe how the participant first approaches the cabinet. Record whether the round bank is noticed naturally after entering a game scene, whether the participant distinguishes it from the tall archive selectors and machine controls, and what they believe it does.

If a participant does not discover the game route or a particular scene, record **not encountered**. Do not quietly guide them and then count that as spontaneous discovery. The uncoached phase is the evidence for first-visit discoverability.

### Phase B — Control-neutral task evaluation (20–25 minutes)

After Phase A has ended, use short scenario prompts to assess control understanding in all three scenes. Do not say the name, number, location or expected answer of a control. Ask the participant to say what they expect before each consequential activation.

If a scene was not naturally discovered, the moderator may place the participant at that scene using the normal production route after explaining that this next segment is a closer look at another part of the cabinet. Mark the **scene setup** as moderator-assisted. Do not count scene entry as spontaneous discovery; after setup, do not explain the controls or the action map.

Reset or prepare game state only through the documented test procedure. Never clear all site storage. Do not seed a solved puzzle or a pre-confirmed Memory Weave connection.

#### Cabinet Yard tasks

**F1 — Inspect**

> There is something about the cabinet itself that you would like to understand more closely. Find out one specific detail.

Observe whether the participant chooses INSPECT, whether they expect inspection of the cabinet face, and whether the result matches their prediction.

**F2 — Follow**

> The current view seems to suggest an opening or a route onward. Continue along it and tell me what you expect to find.

Observe whether the participant uses FOLLOW, understands the seam/route transition and recognises that the action has moved the CRT into another in-world scene rather than leaving JIHANKI.

**F3 — Listen**

> Find out what sound is associated with this part of the machine. You do not need to turn the sound on to complete the task.

Observe whether LISTEN is discovered and whether the participant can use written/visual feedback while muted. Do not require hearing or claim that selecting LISTEN proves audible playback.

#### Return Channel tasks

**R1 — Understand and operate the mechanism**

> A part of the machine appears to be out of sequence. Explore the available material and controls, make a change you believe is relevant, and see whether the machine gives a coherent response. You may revise your choice.

Observe whether the participant discovers CONTEXT without being told its name, finds the Carbon Slip / Cooling Relay / Pipe Cycle tools, understands their separate roles and uses the feedback to recover from an incorrect state.

The Carbon Slip is supplied through the existing machine-owned MEMORY / PICK UP interaction. Do not conflate that input with the round action bank. Record whether the participant naturally understands the distinction.

**R2 — Compare**

> You have seen a paper pattern and a machine signal. Decide whether the available evidence matches, and explain what makes you think so.

Observe whether COMPARE is interpreted as an evidence comparison and whether the participant distinguishes the cooling relay state from the pipe-cycle selection. Do not reveal the desired setting.

#### Memory Weave tasks

**M1 — Inspect and follow sources**

> There are several archive records that may be connected. Open the material you need and follow the trail from one record to another.

Observe INSPECT and FOLLOW separately. The participant should discover that source records open in the canonical archive viewer and that BACK TO TRACE restores the active in-CRT investigation. Record whether the source-first gate is understood or mistaken for a broken connection.

**M2 — Compare a relationship**

> Decide whether these records belong together. Use the material itself to explain what they establish, and what they do not establish.

Observe whether COMPARE is understood, whether the participant reads the required endpoints before trying the connection, and whether the resulting discovery is described with the correct degree of certainty. Do not reveal the documentary/interpretive answers until debrief.

#### Shared utilities and navigation tasks

**S1 — Locate**

> Find where the place associated with this material is shown.

Observe LOCATE, the Memory Map opening, and whether the participant understands that the map is a geographic view of archive material rather than a separate game page.

**S2 — Preserve**

> Keep this material somewhere in the machine so you can return to it later.

Observe PRESERVE, the chosen record, and whether the participant understands the distinction between their personal Museum, archive Collection, game Pocket and purchase receipts. Note if the current resolver chooses a different target from the participant's expectation.

**S3 — Context**

> Find the place where you can review what you are carrying, what you have written down and the current state of the investigation.

Observe whether CONTEXT is independently found and whether its utility sections make sense. Do not say “open Context”.

**S4 — Return vs HOME**

First, while a nested panel is open:

> Go back to the previous part of this investigation without leaving the investigation itself.

Then, as a separate task:

> Now leave this exploration and return to the cabinet's ordinary home. Your progress should remain available when you return.

Observe the first action separately from the second. The expected first result is RETURN; the expected second result is physical HOME. Also record whether a participant instead tries BACK TO TRACE, closes the machine window, or uses a tall archive selector.

### Phase C — Label prediction and interview (5–10 minutes)

Only after all behavioural tasks, show or read the eight verb labels. Ask the participant to explain each one in their own words and predict an example result in another scene.

Ask:

- “What did you think the round buttons were for when you first noticed them?”
- “How are these different from the tall archive selectors?”
- “What would you expect each of these eight labels to do?”
- “Did a label keep the same meaning when the scene changed?”
- “Which label or pictogram did you hesitate over?”
- “What did you expect CONTEXT to contain?”
- “How did you decide when to use RETURN rather than HOME?”
- “Was there any moment when a button did something different from what you expected?”
- “What would you change to make the controls easier to understand without adding a long tutorial?”

Do not lead with “Did you like the controls?” Ask for concrete examples of what the participant saw, expected and did.

---

## 6. Moderator rules and help codes

The moderator should observe rather than teach. Ask one neutral question at a time only when the participant is genuinely stuck:

- “What do you expect this to do?”
- “What are you looking for?”
- “What makes you choose that?”
- “What changed after that action?”
- “What would you try next?”

Never say “press button 1”, “use CONTEXT”, “try RETURN”, or “the map is on LOCATE” before the behaviour has been recorded.

Record every moderator intervention using these codes:

| Code | Meaning                                                 | How it is counted                        |
| ---- | ------------------------------------------------------- | ---------------------------------------- |
| U0   | Participant acts without moderator prompt               | Unprompted evidence                      |
| U1   | Neutral, non-directive prompt                           | Prompt-assisted; report separately       |
| U2   | Procedural hint about how to operate something          | Assisted; not a discoverability pass     |
| U3   | Direct instruction naming a control, location or answer | Guided; excluded from unprompted success |

Scene placement by the moderator in Phase B should be marked **SETUP**, not scored as a participant control action. All subsequent actions in that scene still receive their own U0–U3 code.

Do not praise correct choices, correct a wrong interpretation mid-task or reveal the answer. Record verbatim predictions before the activation when possible.

---

## 7. Observation rubric and measures

For every task, record:

- task and scene;
- first control selected and any alternative considered;
- participant's expected outcome, in their own words;
- actual result;
- whether the first action was functionally correct;
- time to first meaningful action and total task time;
- incorrect activations, repeats, mis-targets and reversals;
- whether the participant noticed and understood feedback;
- whether they recovered independently;
- help code;
- confidence expressed by the participant (low / medium / high, or their own words).

### Comprehension scale

| Score | Interpretation                                                                             |
| ----: | ------------------------------------------------------------------------------------------ |
|     0 | Did not notice the control or could not identify a plausible action                        |
|     1 | Noticed it but predicted an unrelated or materially incorrect result                       |
|     2 | Predicted a broadly related action, but missed its target or important consequence         |
|     3 | Predicted the intended action and target in the current scene                              |
|     4 | Predicted the intended action and explained how it fits the wider cabinet/navigation model |

Do not average away a critical misunderstanding. Keep the exact quote and classify the issue separately.

### Issue classifications

- **Visibility / discoverability:** control or bank not noticed.
- **Grouping / ownership:** round bank confused with archive selectors or machine controls.
- **Label comprehension:** wording or pictogram not understood.
- **Prediction mismatch:** action expected to do something different from what happened.
- **Cross-scene consistency:** same verb appears to change meaning.
- **Feedback / state:** result, disabled status or machine state is unclear.
- **Navigation / recovery:** RETURN, HOME, BACK TO TRACE or panel close are confused.
- **Accessibility / input:** keyboard, touch, focus, zoom, contrast, screen-reader or audio barrier.
- **Physical ergonomics:** reach, force, travel, spacing, glare or target comfort.
- **Preference:** participant understands the function but does not value or choose it.

Do not classify preference as a usability failure by itself. Do not dismiss a blocker as preference.

---

## 8. Success thresholds and decision rules

Because 6–8 participants is a small qualitative sample, thresholds are **decision aids**, not statistical claims. Always publish the raw numerator and denominator.

| Measure                                                                   | Initial target                                                              | Response if below target                                                                          |
| ------------------------------------------------------------------------- | --------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Core task completed on the first meaningful control attempt without U2/U3 | At least 80% of participants per core task                                  | Inspect task wording, target visibility, label, and action feedback; test the smallest correction |
| Round bank found spontaneously during first visit                         | At least 75% of participants who reach a game scene                         | Improve group distinction / legend hierarchy only after identifying the specific point of failure |
| CONTEXT found without U2/U3                                               | At least 75%                                                                | Rework affordance/discoverability, not the utility content by default                             |
| RETURN vs HOME correctly explained after use                              | At least 75%                                                                | Clarify the one-level return and machine-exit distinction without merging their ownership         |
| Correct prediction for every verb across its tested contexts              | No repeated confusion for the same verb across two or more participants     | Review the specific verb/target pairing and check if the same label is overloaded                 |
| Accessibility / input                                                     | No participant is blocked from an essential task by the tested input method | Treat any blocker as a high-priority investigation; do not average it away                        |

Additional decision rules:

1. Any data loss, accidental irreversible reset, inaccessible essential navigation, or trapped participant is a blocker even if observed once.
2. The same comprehension failure reported by two or more participants is a repeated issue and should receive a prioritised design response.
3. A single low-severity preference is recorded but does not trigger a redesign.
4. Time-to-action is diagnostic, not a release threshold. Never rush a participant to improve a metric.
5. A participant who succeeds after U1–U3 has not demonstrated spontaneous discovery. Keep the help code attached to the result.
6. A low task score may arise from scene content, task wording or unavailable state rather than the action bank; separate these causes before proposing a label change.

Do not change the whole action vocabulary from one participant's preference. Prefer the smallest evidenced correction and a short retest.

---

## 9. Accessibility and physical checks

Run these checks as separate evidence categories. They are not replaced by a good usability score.

### Keyboard and focus

- Navigate to and through all eight controls with keyboard only.
- Confirm visible focus, logical order, activation, disabled-state announcement and return focus after nested panels.
- Confirm the round bank does not trap focus or steal focus from machine/archive controls.
- Test RETURN, HOME, Escape and machine dialog close as distinct operations.

### Touch and visual legibility

- Test on the intended mobile device, not only Chromium emulation.
- Confirm targets are comfortably operable at the actual display scale and do not overlap nearby controls.
- Test portrait, landscape, zoom and a range of screen brightness / glare conditions where practical.
- Ask the participant whether the pictogram and fixed legend are readable from their normal viewing position.

### Screen reader and other assistive technology

- Test with at least one real supported screen reader/browser combination separately from the main task sample where possible.
- Confirm each action has a useful accessible name, role and state; verify the decorative SVG glyph is not announced as a second control.
- Check Context sections, disabled explanations and focus restoration.
- Record actual browser, OS, assistive technology and test path.

### Sound and reduced sensory load

- Repeat LISTEN and the relevant Return Channel task with audio muted.
- Essential task information must remain available in text or visual form.
- Record motion, flashing, contrast and sound issues as observations rather than assuming every participant perceives them equally.

### Physical control hardware

Only when actual physical switches or buttons exist, record:

- button dimensions and spacing;
- reach and hand position from normal standing / seated positions;
- force, travel, tactile distinction and accidental activation;
- whether button identity can be located without looking away from the CRT;
- whether the round bank is distinguishable from tall selectors, COIN, HOME and PICK UP by touch and sight.

If the current implementation is a touchscreen overlay, do not claim tactile, mechanical or reach acceptance. Mark those fields **not tested**.

---

## 10. Analysis and deliverables

Create one [session record](2026-12-06-JIHANKI-M11-PHYSICAL-CONTROL-SESSION-RECORD-TEMPLATE.md) per participant. Keep raw observations and exact wording separate from moderator interpretation.

After the sessions, produce:

1. an anonymised participant summary (P01–P08 only);
2. raw per-task success and help-code counts;
3. an eight-verb comprehension matrix by scene;
4. a Context discovery and RETURN/HOME distinction summary;
5. a separate accessibility / physical-input findings table;
6. a prioritised findings matrix with severity, confidence, evidence and source session IDs;
7. a smallest-change recommendation list;
8. a retest plan for any changed wording, pictogram, legend, target or navigation behaviour.

### Priority order

- **P0 — blocker:** loss of progress, inaccessible essential action, trapped navigation, control activates a destructive or unrelated machine function.
- **P1 — high:** repeated misunderstanding that prevents a core task or confuses machine/round-control ownership.
- **P2 — medium:** recurring hesitation, ambiguous label, weak feedback or difficult Context discovery.
- **P3 — low:** preference, cosmetic detail or isolated non-blocking friction.

For every finding state:

- what happened (observable fact);
- which participants and task IDs show it;
- what the participant expected;
- why it matters;
- what part of the system likely owns it (label, icon, grouping, action target, feedback, task/content or physical layout);
- the smallest proposed change;
- how it will be retested.

### Evidence boundary

At the time this protocol is written, **no first-time participant sessions have taken place**. Repository/source inspection, scripted browser QA, AI walkthroughs, first-click prototype results and real user sessions are separate evidence classes. Do not describe automation or AI review as usability validation. A new implementation should be proposed only after the findings have been reviewed.

---

## 11. Related project records

- [M11 uncoached visitor baseline](2026-12-05-JIHANKI-M11-UNCOACHED-VISITOR-EVALUATION.md) — whole-cabinet discovery, before any control-specific diagnostic.
- [M11 broad visitor session template](2026-12-05-JIHANKI-M11-VISITOR-SESSION-RECORD-TEMPLATE.md) — general visitor observations.
- [Technical cabinet playtest guide](../../qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md) — exact build, save/reset safety and technical device checks.
- [Cabinet control design](../CABINET_FORECOURT_GAME_DESIGN.md) — implemented candidate action grammar.
- [JH-UI-001 owner correction ledger](../../implementation/owner-correction-briefs/JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md) — binding acceptance requirements; do not change its status based on this protocol.
