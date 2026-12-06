# JIHANKI — M11 Uncoached Visitor Evaluation

**Status:** Moderator protocol prepared; no participant session has been conducted  
**Purpose:** Evaluate JIHANKI as one continuous, living archive-machine before deciding what to refactor or expand  
**Application:** The original `index.html` cabinet only  
**Branch under evaluation:** `game-design`  
**Protocol owner:** Integration Coordinator, with Game Designer and QA support

This is the primary M11 qualitative evaluation. It starts with ordinary JIHANKI home and asks a visitor to explore freely. It does **not** begin in a named game mode, a puzzle, Three Marks, Memory Weave or a prescribed archive route. The existing [Three Marks and Memory Weave moderator protocol](../INVESTIGATION_COMPREHENSION_PLAYTEST.md) is a secondary diagnostic reference only, and only after the participant independently reaches those experiences or after the uncoached segment has ended.

## 1. What this evaluation is for

The evaluation asks whether an unfamiliar visitor can make sense of JIHANKI as an interconnected environment rather than a collection of unrelated features.

Observe whether the visitor can:

- recognise the cabinet as the environment in which the experience happens;
- discover meaningful ways to enter the archive and move among its records, places, dates, sounds and other material;
- infer what controls and contextual actions do without being given a tutorial or a route;
- understand when the machine changes state and what caused the change;
- experience continuity when moving between the CRT, archive viewer, map, chronology, search, sound surfaces, Collection and other cabinet views;
- find a sensible way back to a previous context and revisit something they encountered;
- distinguish source material from authored machine fiction or their own interpretation when that distinction becomes relevant;
- continue exploring without treating a quest, score or completion counter as the only purpose of the visit.

This is a formative research activity, not a statistical usability study or a release sign-off by itself. A first round of **three to five unfamiliar visitors** is a practical starting point for finding repeated friction, not a statistically representative sample. One clear blocker is worth investigating even if it occurs only once. Do not claim validation or broad user consensus from a small sample.

## 2. Recruitment and participant boundaries

Invite people who have not helped build JIHANKI and have not recently reviewed its design or implementation. A participant may have used websites, archives, vending machines or interactive art, but should not already know this project’s intended routes or puzzle answers.

Do not collect names, account identifiers, demographic profiles or unrelated personal information. Use anonymous session labels such as `M11-P01`. Ask only the context questions needed to interpret the interaction:

- Have you seen or used this JIHANKI project before?
- Have you used an interactive archive or art experience with a similar interface before?

Record the answers briefly as “new to JIHANKI” or “some prior familiarity”; do not build a personal profile.

Participation is voluntary. Explain that this is a test of the experience, not of the participant. They may stop, skip anything or ask to pause. Obtain explicit permission before making any screen or audio recording. A refusal to record must not prevent participation. Do not capture unrelated browser tabs, messages, personal files or account information.

## 3. Moderator preparation

### Build and environment

Before the session, record the exact commit SHA and branch actually opened. Use the original `index.html` application and begin at ordinary JIHANKI home. Do not use `game.html`, a separate game shell, an iframe or a test harness.

Use a disposable browser profile where practical. Reset only the game-specific save through the intended reset path or the dedicated game-save keys. **Never call `localStorage.clear()` and never clear the whole site profile.** Do not remove or reset archive Collection, receipts, credit, mute preference, machine state or unrelated browser data. Preserve participant progress at the end unless they explicitly agree to a reset.

Do not manufacture a pre-completed trace or a seeded investigation state. Check that the session begins from ordinary home with a fresh game state. If a legacy save warning appears, stop and resolve the preflight before inviting the participant; do not let an unexpected migration notice become an accidental task prompt.

Verify that the cabinet, CRT, machine-owned artifact window, HOME control, archive selectors and the ordinary return routes are available. Confirm sound is in a known state, but do not require audible playback. Have a muted path available. Use the technical [Cabinet Forecourt QA Guide](../../qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md) for browser, save, recovery, keyboard, touch and accessibility preflight—not as a script to guide the visitor.

### Moderator stance

Keep this protocol, the solution references, internal source IDs, expected answers and implementation notes out of the participant’s view. Do not name or point out controls. Avoid explaining the project’s architecture or saying that a feature is “the game” or “the archive” before the participant has described what they think it is.

Do not praise a correct action, correct an unsupported interpretation during the exploration, or suggest what to inspect next. Neutral acknowledgements such as “Thank you” are fine. If the participant asks what to do, first ask what they would expect to happen or what they would try next. Only intervene when they are genuinely unable to continue, and record the exact help given.

## 4. Participant introduction

Read this and nothing more before the exploration:

> Please spend some time with this cabinet as you normally would. Explore whatever catches your attention. Say what you’re noticing and what you expect to happen when you interact. There is no goal to complete, and you may stop whenever you like.

Do not follow this with a list of possible destinations, mechanics or intended discoveries. Let the cabinet communicate its own possibilities.

## 5. Uncoached session

Allow a natural first visit of roughly 10–15 minutes, but do not impose a timer or rush the participant. The session may be shorter if they feel finished, or longer if they remain engaged. Record the actual duration and why the participant stopped or continued.

### A. Cold start and first interpretation

Begin at ordinary JIHANKI home. Say the introduction once, then observe quietly.

Record:

- what attracts the visitor’s attention first;
- which element they try first and why, in their own words;
- what they believe the cabinet is and what they believe they can do;
- whether they notice the selectors, CRT, machine controls and other entry points;
- whether the first action gives feedback that they can understand;
- whether the visitor believes they have left the original experience or entered a separate application.

Do not ask the participant to find any particular selector or screen. If they do not find something, record “not encountered” rather than introducing it.

### B. Free exploration and navigation

Allow the visitor to choose where to go. Follow their lead without proposing a route. Record each distinct encounter in chronological order:

- the entry point they chose (selector, record, map, date, search, sound, Collection, or another visible feature);
- what they expected to happen before activating it;
- what actually happened;
- whether the relationship between the new view and the previous context was clear;
- whether they understood how to return or continue elsewhere;
- whether they revisited earlier material or followed a relationship to a new item.

Do not make them visit all categories. Variety of routes is useful, but natural preference is itself evidence. Distinguish between an affordance they did not see, one they saw but did not understand, and one they understood but chose not to use.

### C. Continuity and cause/effect

Observe whether the experience feels like one machine with connected systems, or like a set of separate mini-applications. Pay particular attention to transitions between the CRT and expanded archive viewer, map and chronology, records and relationships, sound surfaces, Collection, and any game-like or maintenance view they happen to discover.

When the machine changes, note whether the visitor can explain:

- what they did;
- what changed;
- what stayed the same;
- how they could undo, leave or revisit the change.

Do not ask these questions during the exploration unless the participant is already explaining their reasoning. Save them for the debrief.

### D. Interpretation and evidence

When the participant opens source material or follows a relationship, record whether they distinguish what the record itself says from what they infer. Do not teach truth-layer terms. If the participant makes a stronger claim than the material supports, record the exact claim and which source they appeared to rely on. Do not correct it until the debrief.

Listen for signs that uncertainty is productive curiosity (“I wonder whether…”) versus uncertainty about operation (“I don’t know what this button will do”). These are different problems and should be coded separately.

### E. Return, preservation and leaving

Observe whether the visitor can leave a view and return to a meaningful prior context without losing their place. Do not tell them which return control to use. Notice whether they understand the difference between returning to a prior CRT trace, returning from a source record to its calling context, going to ordinary machine home, and leaving a local note or saved item.

If they revisit something, note whether the correct material and context return. Do not force a reload or reset during the participant’s first visit; those are separate technical tests in the QA guide.

## 6. Neutral prompts—only when needed

Prefer silence. When the visitor pauses and appears unsure, use one neutral prompt at a time:

- “What are you expecting to happen?”
- “What caught your attention there?”
- “What do you think changed?”
- “What would you try next?”
- “What makes you think those two things are connected?”
- “What would you expect to happen if you went back?”

Do not say “Have you tried the map?”, “Open the Notebook”, “Look for THREADS”, “Try the other setting” or any other hint that names an undiscovered feature or solution.

Record every intervention. Use these help codes:

| Code | Meaning                                                                |
| ---- | ---------------------------------------------------------------------- |
| U0   | Unprompted: visitor found and used it independently                    |
| U1   | Neutral prompt: visitor continued after a non-directive question       |
| U2   | Procedural help: moderator explained how to operate a control          |
| U3   | Direct instruction: moderator named the control, destination or action |

Only U0 counts as spontaneous discovery. U1–U3 are useful observations, but report them separately. If a visitor fails to discover a feature organically, do not later describe it as “discovered” merely because they used it after prompting.

## 7. Post-exploration debrief

Ask these after the participant has finished exploring, not as a quiz during the visit. Use the participant’s language and follow their answers rather than forcing every question.

1. “What do you think this cabinet is for?”
2. “What did you find yourself wanting to do next?”
3. “Which moment made the most sense to you? What made it clear?”
4. “Where did you hesitate or feel unsure what an action would do?”
5. “Did the different parts feel connected? What connected them?”
6. “Was there anything you wanted to return to? How would you find it again?”
7. “What did you understand as information from a source, and what felt like an interpretation or an invented machine element?”
8. “Was any uncertainty interesting? Was any uncertainty simply confusing?”
9. “What, if anything, felt unnecessary or got in your way?”
10. “What would you naturally do if you visited this cabinet again?”

Do not ask only whether they liked the atmosphere. Ask what specific interaction produced their reaction.

## 8. Separate diagnostic segment (optional)

Only after the uncoached segment and debrief are complete may the moderator run a separate, explicitly labelled diagnostic walkthrough of a feature the visitor did not encounter. The Three Marks / Return Channel and Memory Weave moderator protocol is available at [Investigation Comprehension Playtest](../INVESTIGATION_COMPREHENSION_PLAYTEST.md).

Before starting, record that the participant has agreed to continue with a guided diagnostic. Explain that this next part is a closer look at one part of the cabinet. Any direct instruction, named destination, clue or walkthrough must be recorded as U2 or U3. Never merge this material into the uncoached discovery result.

The diagnostic segment is optional. Do not run it merely to fill a checklist or force completion.

## 9. Observation and interpretation

Use one [Visitor Session Record](2026-12-05-JIHANKI-M11-VISITOR-SESSION-RECORD-TEMPLATE.md) per participant. Record events before assigning causes. Capture exact words where possible and distinguish the participant’s statement from the moderator’s interpretation.

Classify each issue in one or more of these ways:

- **Discoverability:** the visitor did not notice a possible action or entry point.
- **Affordance/comprehension:** the visitor noticed it but could not infer what it would do.
- **Feedback/state:** the action occurred but its result or current state was unclear.
- **Continuity/navigation:** the visitor could not understand where they were or how to return.
- **Content/evidence:** the visitor could not interpret the source or distinguish fact, interpretation and fiction.
- **Accessibility/input:** a physical, visual, keyboard, touch, sound or assistive-technology barrier prevented an action.
- **Expectation mismatch:** the system behaved differently from a reasonable expectation it had created.
- **Preference:** the visitor understood the interaction but chose not to use or value it.

Do not automatically label a visitor’s preference as a usability failure. Do not dismiss a blocker as preference. Keep the observation, interpretation and proposed fix in separate fields.

## 10. Synthesis and acceptance

After the first round, compare sessions by recurring friction and consequential blockers—not by a simple average score. Include negative and contradictory observations. A single participant may reveal a severe accessibility or data-integrity issue. For each proposed change, cite the session IDs and exact observations that motivated it.

A useful M11 output is a short findings table:

| Finding | Sessions / evidence | Severity                      | Confidence                      | Product implication | Suggested next test |
| ------- | ------------------- | ----------------------------- | ------------------------------- | ------------------- | ------------------- |
|         |                     | Blocker / high / medium / low | Emerging / repeated / confirmed |                     |                     |

Do not move directly from one comment to a feature request. First state what happened, why it matters and whether the issue is in the interface, content, machine response, architecture or simply the visitor’s preference.

**M11 remains open until** the owner can review the uncoached findings, the principal comprehension/navigation blockers have dispositions, and the session evidence is separated from automated CI and AI-assisted walkthroughs. This protocol being prepared is not evidence that sessions have occurred.

## 11. Technical and evidence boundaries

- Automated browser testing is not a human participant session.
- A source walkthrough or AI-generated cognitive walkthrough is not participant evidence.
- Chromium mobile emulation is not a physical phone or tablet test.
- Axe-core output is not a complete screen-reader or assistive-technology assessment.
- A scripted test that proves a record opens does not prove a visitor understands it.
- A successful game save migration does not prove the overall experience is understandable.

Record the actual branch and commit tested, and link any relevant CI run. Do not copy a previous run’s result forward to a new build.
