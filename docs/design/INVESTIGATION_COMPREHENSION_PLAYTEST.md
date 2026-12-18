# JIHANKI — Three Marks and Memory Weave: Uncoached Comprehension Playtest

**Status:** Moderator protocol prepared; no participant session has been conducted  
**Role owner:** Game Designer  
**Registered task:** JH-DES-001 — Game Designer handoff and implementation-checklist reconciliation  
**Feature scope:** JH-FTR-020 (Memory Weave), JH-FTR-021 (evidence-gated archive connections), JH-FTR-022 (source-linked game Field Notebook discoveries)  
**Player-facing surface:** Not player-facing. This document is for the moderator only.  
**Current production runtime:** the classic engine loaded by `index.html`, with `js/game/cabinet-host.mjs` as the CRT adapter. **Last source-alignment check:** 19 December 2026, branch `game-design`, runtime candidate [`3792594592b057c35817680987725bbbc9f8e4fc`](https://github.com/ilyaminineli/jihanki-site/commit/3792594592b057c35817680987725bbbc9f8e4fc). Re-check the branch head and record the exact commit actually opened in each session; this static baseline does not replace the per-session SHA.

This document is a secondary, moderator-only diagnostic for the two existing investigations. The primary M11 whole-cabinet evaluation is the [Uncoached Visitor Evaluation](research/2026-12-05-JIHANKI-M11-UNCOACHED-VISITOR-EVALUATION.md), which starts at ordinary JIHANKI home and does not name or direct a participant to either investigation. Use this diagnostic only after the uncoached segment has ended, or when a participant independently reaches these investigations; keep guided observations separate. The QA-owned [Cabinet Yard Playtest Guide](../qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md) remains authoritative for technical setup, save/reset safety, device/accessibility checks, archive regression and bug recording. The forward implementation order is the [Living Archive M11–M17 plan](../superpowers/plans/2026-12-05-jihanki-living-archive-plan.md).

---

## 1. Purpose and limits

This protocol is not the first or primary exposure to JIHANKI. Do not introduce these two investigation names, the THREADS label or their expected answers during the uncoached whole-cabinet session. If the visitor does not reach them naturally, record that outcome and do not use this diagnostic to overwrite it.

Evaluate the existing experience before changing it. The session asks whether an unfamiliar visitor can:

- notice that the cabinet's fictional Three Marks mechanism is causal rather than a sequence of unrelated checklist actions;
- distinguish the relay's power/vibration function from the cycle selector's rhythm function;
- discover THREADS and understand Memory Weave as an archive-led investigation;
- explain the two existing source-qualified connections and their limits;
- understand what a connection discovery is preserving in the game Field Notebook, and whether they can find the related evidence again.

This is an observation protocol, not a tutorial, a new quest specification, a request for another archive cluster, or permission to expand the game. Do not implement proposed fixes during the session. Record the observed friction first.

The target of approximately 5–10 minutes is an experience-design target, not a timer or a forced session limit. A session that evaluates both investigations may take longer. Record the time actually taken and where attention drops; do not hurry the participant or coach them to meet a duration.

## 2. Materials and preflight

1. Use the current game-design branch and the original JIHANKI application in **index.html**. Begin at ordinary JIHANKI home. The cabinet must remain the player-facing environment; do not launch game.html or a separate shell.
2. Follow the QA guide's local-server, browser-profile and game-save reset instructions. Use a disposable browser profile where possible. Reset only the game save; do not clear all site data or archive collection, receipt, credit or preference storage.
3. Confirm the session begins with no prior game progress that would disclose the route or make the THREADS evidence table appear pre-completed. Preserve the participant's progress after the session unless they have agreed to reset it.
4. Ask permission before recording the screen or audio. Do not record unrelated personal browser data.
5. Keep this document and the moderator-only sections below out of the participant's view. Do not show the expected answers, canonical source IDs, connection names, condition list or solution labels before the relevant observation is complete.
6. Keep the QA guide available for technical checks, but do not use its moderator answer key to coach the participant.

**Preflight record**

| Field                                          | Record                   |
| ---------------------------------------------- | ------------------------ |
| Date / session ID                              |                          |
| Moderator                                      |                          |
| Participant familiarity with JIHANKI / archive |                          |
| Browser and version                            |                          |
| Device / input method                          |                          |
| Viewport / zoom                                |                          |
| Game save state                                | Fresh / existing / other |
| Sound preference / output                      |                          |
| Recording consent                              | Yes / No                 |
| Build / branch HEAD actually tested            |                          |

## 3. Participant introduction

Read only this:

> Please explore JIHANKI as you normally would. You can open things, inspect the machine, listen, and move between its views. There is no score and no required ending. Please say what you are noticing, what you think an interaction might do, and what you expect to happen next. I will not explain the controls unless you become unable to continue.

Do not mention Three Marks, Return Channel, THREADS, Memory Weave, the number of sources, archive connections, Notebook provenance, or the intended distinction between documentary and interpretive material.

Do not tell the participant to open a specific selector, record, hotspot, action, object or Notebook panel. The discoverability of those elements is part of the test.

## 4. Session procedure

### A. First encounter and Three Marks

Start at normal JIHANKI home and let the participant choose their own route. Observe the ordinary archive-to-trace entry without naming it.

Record whether the participant:

- recognises the original cabinet as the environment rather than a launcher to another game;
- finds a meaningful first interaction without a tutorial dump;
- understands that the CRT has changed while the cabinet remains the same machine;
- discovers the Yard-to-Return-Channel transition and can return;
- understands the photo-02 contextual RETURN CHANNEL card, including that the photograph is documentary archive material while the invitation into the machine's Return Channel is fictional; notices the placement and label without being shown where to look;
- finds and retrieves the paper object, and forms an expectation about why it matters;
- notices a relationship between the three marks, the paper cuts and the written pipe pattern;
- understands that the two Return Channel controls have different jobs, rather than treating them as redundant switches;
- interprets an unsuccessful comparison as useful, reversible feedback rather than a broken interaction or irreversible failure.

Do not reveal that one control is power and the other is rhythm. Do not suggest either cycle setting. Do not tell them which evidence to inspect next. Capture the participant's own explanation before they make a consequential change where possible.

The QA guide already contains the moderator's detailed Three Marks test and its neutral question about the marks, cuts and pipe pattern. Use that guide for its existing detailed sequence and technical recovery checks; this document focuses on the design questions and the participant's reasoning. Never use the technical guide to supply a clue.

### B. Discovering Memory Weave

If the participant reaches the Yard, observe whether they notice and understand the THREADS action without being directed to it.

If they do not find it during the uncoached session, record **not discovered** and stop treating the later guided path as evidence of natural discoverability. You may run a separately labelled diagnostic walkthrough after the uncoached session, but do not combine its results with the uncoached findings.

Once Memory Weave is entered, do not enumerate the five sources for the participant. Observe:

- whether the table communicates that it is an investigation of existing archive material;
- whether the participant understands how to open a source in the existing archive viewer and return to the in-CRT investigation;
- whether they notice which source records have been opened;
- whether they understand why a connection is unavailable before all of its endpoints have been viewed;
- whether the progress indication helps them decide what to inspect next, or whether it feels like a checklist with no explanation;
- whether they compare the contents of the sources, rather than simply opening every item to satisfy the gate;
- whether they can explain what each group of sources contributes to a connection.

**Moderator observation about the current source counter:** the Memory Weave scene has five investigation endpoints, while the shared game-world archive register contains six canonical IDs: the Yard entry photograph `photo-02` plus those five Memory Weave endpoints. The CRT evidence-table summary uses the world-wide list. Once the entry record and all five thread endpoints have been opened, the overall progress can read `6 / 6 SOURCES READ`. This does **not** create a sixth Memory Weave connection endpoint; each authored connection still gates only on the five IDs listed in the moderator reference below. Do not explain the distinction to the participant in advance. Record whether they understand the global fraction, whether they mistake it for a sixth hidden Memory Weave record, and whether they can tell the difference between the game-wide source register and the thread's five endpoints. QA's latest exact-candidate browser assertion expects the global `6 / 6` count. Archive/Browser workflow [#50412853903](https://github.com/ilyaminineli/jihanki-site/actions/runs/50412853903) on runtime candidate `3792594` passed desktop/mobile Chromium with 14/14 checks and zero reported errors or warnings; artifact [jihanki-browser-qa-3237](https://github.com/ilyaminineli/jihanki-site/actions/runs/50412853903/artifacts/17278341821). This is automated browser evidence only, not an unfamiliar-player or owner acceptance result.

Do not equate an endpoint being opened with a participant having read or understood it. Record both the action and what the participant says the source contributed.

### C. Understanding the two connections

Do not name the connection types or explain their caveats before the participant has described the result in their own words.

After the participant attempts or confirms a connection, ask only neutral questions such as:

- “What do you think these records establish together?”
- “What did you use as evidence for that?”
- “What would you avoid concluding from these records?”
- “Does this feel like something directly documented, an interpretation made by comparing the material, or something invented for the machine?”

Record the participant's exact phrasing, confidence, and which source they refer to. In particular, distinguish a correct answer reached independently from a guess that happens to use the right words.

If a participant makes an unsupported stronger claim, do not correct them during the observation. Record the claim and its source of uncertainty; discuss the actual limit only in the post-session debrief.

### D. Field Notebook and revisiting

Observe whether the participant finds the game Field Notebook without a prompt and understands that it stores a game discovery, not a new canonical archive record or purchase receipt.

After they have had a chance to inspect the Notebook naturally, ask:

- “What do you think the machine kept from that discovery?”
- “What would you expect to be able to return to from this entry?”
- “Can you find the material you would want to inspect again?”
- “What is still kept in the archive, and what belongs only to this game?”

Recent Notebook entries and the full-history view expose a SOURCE RECORDS list when an entry's stored source IDs resolve to canonical archive records. Each source is a native button labelled with the record title. Observe whether the participant discovers these controls without prompting, understands that they open archive evidence, and can choose the source they intended to revisit. Do not point the controls out before the unprompted observation window has ended.

When a participant activates a source button, the existing machine archive viewer opens the canonical record. Its existing BACK TO FIELD NOTEBOOK action returns to the game Notebook context. Observe recent-entry and full-history routes separately: record which source action they used, whether the correct record opened, whether the expected Notebook view/context was restored, and whether focus returned to the initiating control. Do not assume the participant noticed the return action merely because the record opened. Entries with no resolvable canonical source IDs do not show source-reopen buttons.

If they do not open the Notebook, record that as a discoverability observation. A moderator may invite a Notebook review only after the unprompted observation window has ended; label the resulting evidence **prompted**, not discovered.

### E. Return, interruption and debrief

Observe whether the participant can return to the ordinary machine context or to the investigation they intended to revisit. Do not confuse physical HOME with the in-world return to Yard or BACK TO TRACE after temporary archive browsing.

Observe the Return Trace navigation at each transition without describing it first: the in-flow card at the top of an archive category; the contextual card immediately after source metadata in an archive record; and the Notebook-specific return after opening a source from a saved discovery. Record whether the participant understands which context will reopen, whether they can tell BACK TO TRACE from BACK TO FIELD NOTEBOOK and physical HOME, whether the copy makes temporary archive browsing clear, and whether the panel appears before or after the information they expect. Do not prompt them to use one of the cards; failure to notice or correctly interpret a return action is an observation, not a reason to coach them.

After the exploration is complete, ask:

1. “What do you think the machine was doing?”
2. “Which moment made you most curious to continue?”
3. “What changed when you operated the mechanism?”
4. “How would you explain the two kinds of archive connection?”
5. “What do the records let you say, and what remains uncertain?”
6. “What did the Notebook preserve, and how would you revisit the evidence?”
7. “Which parts seemed to come from the archive, which were made for the machine, and which—if any—were your own interpretation?”
8. “Where did you feel unable to tell what to do next?”
9. “Was any uncertainty interesting? Was any uncertainty simply confusing?”
10. “What would you naturally do next in JIHANKI?”

Do not ask only whether the participant liked the atmosphere. Ask which concrete interaction produced their reaction.

## 5. Moderator-only reference: intended interpretation

**Do not show this section to a participant before their uncoached observations are complete.**

### Three Marks — fictional mechanism

This is an authored fictional game mechanism, not historical machine engineering and not documentary evidence.

- The relay is the power/vibration control. When on, it supplies vibration needed for contact; it is necessary but not itself the solution.
- The cycle selector controls rhythm. STEADY maintains pressure and produces one blurred band, which is a reversible non-completing result. THREE / REST creates three separate contact impressions and releases the paper during the pause.
- The relay plate has three marks, the Carbon Slip has three matching cuts, and the written pipe pattern has three pulses followed by a pause.
- The intended inference is one pulse/contact per mark/cut, followed by a release during the pause. Written and visual evidence is authoritative; audible playback is optional.
- The participant should understand that the objects and mechanism belong to the fictional machine layer, not to the photographed real machine or its archive record.

### Memory Weave — archive investigation

The five canonical endpoints are available through the existing archive viewer:

| Source ID        | Moderator reference                    | Contribution to the investigation                                                                |
| ---------------- | -------------------------------------- | ------------------------------------------------------------------------------------------------ |
| photo-251        | Uno-Misaki portal photograph           | The portal sign names 宇の岬トンネル (Uno-Misaki Tunnel).                                        |
| photo-206        | Illuminated tunnel interior photograph | The interior photograph is catalogued to the same named tunnel and visit.                        |
| daily-2026-07-25 | 25 July 2026 diary                     | Describes the night visit, photographs and sound recording at the tunnel.                        |
| sound-12         | Bicycle-bell recording                 | Identifies the bell rung during the Uno-Misaki visit.                                            |
| tunnel           | TUNNEL audiovisual work                | Links the later work to the field encounter and treats the tunnel as a space of recorded traces. |

The two authored connections have different evidence status and must retain their different limits:

**Two views of one passage — documentary.** The portal photograph names the tunnel; the illuminated interior photograph is catalogued to that same tunnel and the same 25 July 2026 visit. Together they establish two views of one named passage. They do **not** establish the order in which the photographs were taken or a frame-by-frame route through the tunnel.

**A visit becomes a work — interpretive.** The diary describes photography and sound-making during the visit; the sound record identifies the bicycle bell rung there; the TUNNEL audiovisual work is linked to the field encounter. Read together, they form an interpretive relationship between a dated visit, a recording and a later work. This does **not** prove that the bicycle bell is audible in the finished video.

Do not silently upgrade the interpretive relationship to a documentary claim. Do not infer capture order, exact route, or audio presence in the finished work.

### Field Notebook — what is currently saved and shown

The engine records a confirmed connection ID and creates a game-local Notebook entry containing the discovery text, truth-layer label, connection-discovery kind and canonical endpoint IDs (sourceRecordIds). Confirmation is idempotent: repeating the same confirmation should not create a duplicate discovery. Save/export/import and legacy-save handling belong to the Systems/QA verification path.

**Current presentation:** recent entries and the full-history view use the same source-linked entry presentation. When canonical records resolve, a SOURCE RECORDS block contains native buttons with accessible names identifying each canonical archive record. Activating a button opens that record through the existing machine archive viewer; the existing BACK TO FIELD NOTEBOOK action returns to the same Notebook context. The browser regression route covers a recent entry and a full-history entry, including source opening, Notebook-context return and focus restoration. This is implementation/automated-browser evidence, not proof that an unfamiliar visitor will find, understand or value the controls. Observe the full loop unprompted and record any mismatch between the intended source, the opened record, the restored Notebook view and focus. A source button is shown only when its stored ID resolves to a canonical archive record.

The game Field Notebook is separate from canonical Notes, archive Collection and transaction receipts. It is visitor-local game state; it does not rewrite archive records.

## 6. Observation record

For each important moment, record the event before interpreting it. Use the participant's own words where possible.

| Time / phase | What the participant did | Exact words / hypothesis | Confidence          | Prompted? | What remained unclear? |
| ------------ | ------------------------ | ------------------------ | ------------------- | --------- | ---------------------- |
|              |                          |                          | Low / medium / high | No / yes  |                        |
|              |                          |                          | Low / medium / high | No / yes  |                        |
|              |                          |                          | Low / medium / high | No / yes  |                        |
|              |                          |                          | Low / medium / high | No / yes  |                        |
|              |                          |                          | Low / medium / high | No / yes  |                        |

### Comprehension summary

| Question                                                                                       | Observed result                  | Evidence / participant wording |
| ---------------------------------------------------------------------------------------------- | -------------------------------- | ------------------------------ |
| Did the participant discover the trace entry without help?                                     | Yes / No / Not reached           |                                |
| Did they infer that relay and cycle perform different jobs?                                    | Yes / Partial / No / Not reached |                                |
| Did they reason from the marks, cuts and written pulse/pause pattern?                          | Yes / Partial / No / Not reached |                                |
| Did they recover from a non-completing mechanism result without coaching?                      | Yes / Partial / No / Not reached |                                |
| Did they discover THREADS without help?                                                        | Yes / No / Not reached           |                                |
| Did they inspect and explain the relevant source material, not merely open it?                 | Yes / Partial / No / Not reached |                                |
| Did they explain the documentary connection and preserve its limit?                            | Yes / Partial / No / Not reached |                                |
| Did they explain the interpretive connection and preserve its limit?                           | Yes / Partial / No / Not reached |                                |
| Did they understand what the Notebook stores and its separation from canonical Notes/receipts? | Yes / Partial / No / Not reached |                                |
| Could they find the evidence they wanted to revisit?                                           | Yes / Partial / No / Not reached |                                |
| Did they understand which material was fictional, documentary or interpretive?                 | Yes / Partial / No / Not reached |                                |

### Friction record

For every proposed issue, record:

- **Observation ID and severity:** blocker / high / medium / low.
- **Exact step and current branch HEAD:**
- **Expected behaviour from the current design contract:**
- **Observed behaviour and exact participant wording:**
- **Whether the participant had already been prompted:**
- **Frequency:** one occurrence / repeated across participants / reliably reproducible.
- **Classification:** discoverability / comprehension / evidence feedback / truth-layer confusion / revisiting / navigation / technical failure / productive ambiguity.
- **Likely owner:** Game Design / Systems / Web / QA / Sound / Integration Coordinator.
- **Evidence:** screenshot, screen recording timestamp, browser/device and viewport where useful.

Do not turn every hesitation into a defect. Productive uncertainty is part of the work; confusion caused by a missing action, contradictory status, unsupported inference or inaccessible evidence is different. Look for repeated patterns or a clearly reproducible blocker before proposing a change. Make the smallest correction that addresses the observed cause.

## 7. Decision gates after the session

1. **Do not add content first.** No extra room, archive cluster, quest, lore, collectible category, sound-led puzzle or free-form graph mechanic is authorised by this playtest.
2. **Separate observation from diagnosis.** A participant's interpretation is evidence about comprehension, not permission to rewrite canonical archive material.
3. **Preserve truth layers and caveats.** Any correction must keep the documentary two-view relationship distinct from the interpretive field-to-work relationship and retain both explicit limits.
4. **Treat revisitability as a comprehension question, not an existence question.** Recent entries and full history now visibly expose canonical source-reopen buttons. Observe whether visitors discover and understand them; whether the intended canonical record opens; whether BACK TO FIELD NOTEBOOK restores the expected recent/history context and focus; and whether the source actions make a saved discovery genuinely useful to revisit. Any further improvement must be based on observed friction and handed to the owner of the relevant host/engine interface.
5. **Use the correct role boundary.** Game Design records clue/explanation/interaction-design proposals. Web owns the host/rendering/CSS; Systems owns state, persistence and engine APIs; QA owns independent verification; the Integration Coordinator owns shared task and feature tracking.
6. **Do not infer owner approval.** Field Impression remains outside this task's required participant path pending JH-OWN-001. It is optional and must not be made a condition of either investigation.
7. **Keep acceptance honest.** A prepared protocol is not a completed playtest. Record participant count, device, exact build, results and limitations only after a real session has occurred.

## 8. Related source documents

- [Archive-Driven Gameplay Vision](../ARCHIVE_DRIVEN_GAMEPLAY_VISION.md)
- [Archive-Driven Gameplay Execution Plan](../ARCHIVE_DRIVEN_GAMEPLAY_EXECUTION_PLAN.md)
- [Gameplay Direction and Binding Decisions](JIHANKI_GAMEPLAY_DIRECTION.md)
- [Cabinet Yard Game Design](CABINET_FORECOURT_GAME_DESIGN.md)
- [QA-owned technical and collaborator Playtest Guide](../qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md)
- [QA Report](../qa/CABINET_FORECOURT_QA_REPORT.md)
- [Owner-Correction Brief Index](../implementation/owner-correction-briefs/README.md)

---

**Current disposition:** The protocol is prepared for an uncoached session. No player comprehension, physical-device, assistive-technology, audio-playback or owner acceptance is claimed.
