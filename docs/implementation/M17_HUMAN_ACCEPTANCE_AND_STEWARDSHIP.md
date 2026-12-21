# M17 — Human Acceptance, Stewardship and Careful Expansion

**Status:** PREPARATION ONLY — BLOCKED BY M16. No M17 acceptance, content expansion or new runtime work is authorised by this brief.  
**Branch:** `game-design` only.  
**Role owner:** Integration Coordinator, with evidence supplied by the Project Owner, Game Designer, QA and archive contributors.  
**Purpose:** Turn the existing human/device protocols into one evidence-led acceptance and stewardship sequence without creating a second test process or changing the player-facing experience.

## 1. Gate and scope

M17 is the next roadmap milestone, but it is explicitly gated by M16. M16 remains **IN PROGRESS**: A01–A08 have automated evidence; A09 still requires an actual uncoached visitor, and physical-device, real assistive-technology, audible-output and owner acceptance remain open.

M17 preparation may proceed as documentation only. M17 execution and any expansion remain blocked until:

1. M11–M15 prerequisite gates are accepted as required by the main milestone table.
2. M16 A01–A09 have evidence on the exact candidate.
3. The external human, device, assistive-technology, audible-output and owner gates have dated outcomes and evidence references.
4. The Project Owner records an explicit M16 acceptance decision.

A green CI run, a scripted browser route, an AI walkthrough, this runbook or a prepared protocol cannot substitute for a human/device session. A missing or unavailable device is **NOT RUN / BLOCKED**, never PASS.

**Frozen experience scope:** the current JIHANKI cabinet and the existing Chronicle/Atlas, Yard, Return Channel, Three Marks, five-source Memory Weave and Field Notebook material. Do not add a room, quest, record, collectible, mechanism, control, UI surface, save field, backend or CMS to make an acceptance result easier to obtain.

## 2. Reuse the existing protocols

Do not create a parallel study or duplicate the technical checklist. Use each existing document for its defined purpose:

| Evidence need                                                   | Authoritative protocol                                                                                        | Boundary                                                                                                               |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Whole-cabinet first encounter and natural discovery             | [M11 Uncoached Visitor Evaluation](../design/research/2026-12-05-JIHANKI-M11-UNCOACHED-VISITOR-EVALUATION.md) | Start at ordinary JIHANKI HOME; no named route, scene or puzzle prompt.                                                |
| Three Marks / Memory Weave comprehension                        | [Investigation Comprehension Playtest](../design/INVESTIGATION_COMPREHENSION_PLAYTEST.md)                     | Secondary diagnostic only after the uncoached segment, or when the visitor independently reaches those investigations. |
| Integrated M16 route and A01–A09 evidence                       | [M16 Integrated Experience Acceptance](M16_INTEGRATED_EXPERIENCE_ACCEPTANCE.md)                               | The route protocol and acceptance table control; do not reinterpret browser checks as human evidence.                  |
| Real device, keyboard, recovery, screen-reader and audio checks | [M15 Physical Device, Recovery and Assistive Acceptance](M15_HUMAN_DEVICE_ACCEPTANCE.md)                      | Report its H01–H07 results separately. Repeat or extend a case where M16's integrated route requires it.               |
| Browser setup, safe save handling and technical reproduction    | [Cabinet Yard QA Guide](../qa/CABINET_FORECOURT_PLAYTEST_GUIDE.md)                                            | Technical moderator reference only; never expose its answer key during uncoached observation.                          |

The whole-cabinet protocol's participant target and consent rules remain authoritative for that study. Do not invent a smaller sample or combine guided observations with spontaneous discovery. Where a focused M16 session uses a different approved sample, record that scope and rationale explicitly.

## 3. Execution sequence

### Stage A — Close the M16 human gate

Run the uncoached first-encounter session from ordinary JIHANKI HOME in the original `index.html` application.

- Recruit people unfamiliar with the project; use anonymous session labels and the consent/privacy rules in the M11 protocol.
- Record the exact branch HEAD, device, browser, viewport, input method, audio/mute and reduced-motion settings before the session.
- Do not mention the game, Three Marks, Memory Weave, Return Trace, Notebook or intended route before the participant encounters them.
- Observe the route they actually choose. Record an unvisited scene or undiscovered affordance as **NOT ENCOUNTERED**; do not coach and then count it as spontaneous discovery.
- Capture the participant's own prediction before consequential actions where practical. Record exact moderator interventions and distinguish unprompted, neutral-prompted and directly guided behavior.
- Evaluate source comprehension, what the machine appears to do, documentary versus interpretive claims, uncertainty, reversible failure, Notebook authorship, contextual return and recovery.
- Only after the uncoached portion may the moderator use the focused Three Marks / Memory Weave diagnostic. Keep prompted findings in a separate evidence column.

M16-A09 passes only when the actual observations support its acceptance statement: a first-time visitor can find a source, understand its relationship to the machine, make or reject an interpretation, and return to the same context without step-by-step coaching. Record confusion and non-discovery as findings; do not reframe them as participant failure.

### Stage B — Close the real device and access gates

Run the relevant M15-H01–H07 cases on real target devices and assistive technology. At minimum, the evidence record must make clear whether the following have actually been tested:

- Real iOS Safari and Android Chrome handset use, including portrait/landscape, browser chrome, zoom, touch-only operation and reload/recovery.
- Keyboard-only operation and real desktop screen-reader output (NVDA on Windows or VoiceOver on macOS).
- Real mobile screen-reader output (VoiceOver on iOS or TalkBack on Android).
- Reduced-motion behavior using the operating-system preference, not only browser emulation.
- Muted operation from entry through Memory Weave, Notebook and Three Marks, and audible output on actual speakers/headphones. Verify that essential information and progression remain available without hearing.
- Physical cabinet controls and their reach/recognition only when actual hardware exists. An on-screen overlay is not physical-hardware acceptance.

Use the M15 protocol's case-level pass criteria. Do not collapse handset ergonomics, screen-reader announcements, mute behavior, audible quality and visitor comprehension into one generic “accessibility pass”. Record each separately. If a platform or device is unavailable, leave the case NOT RUN and state the blocker.

### Stage C — Owner review and decision

The Project Owner reviews one exact candidate after the evidence pack is assembled. The review must cover:

- Whether the integrated experience still feels like one archive-machine rather than a website plus detached game.
- Visual hierarchy, text legibility, controls, cabinet/CRT composition, contextual returns and the quiet/muted path.
- Documentary wording, source claims, uncertainty labels and the boundary between archive, interpretation and fictional machine content.
- The actual participant findings and device/accessibility findings, including unresolved disagreements.
- The scope of optional Field Impression behavior. The existing implementation is not owner approval; preserve the separate `JH-OWN-001` decision and do not make the composer compulsory.

Record ACCEPT, ACCEPT WITH BOUNDED CONDITIONS, or REJECT / RETURN FOR CORRECTION, with the exact commit, cited evidence, required changes and owner decision date. Silence, an automated pass or an assistant's review is not owner acceptance.

### Stage D — Establish the stewardship workflow

Only after the M16 gate is accepted may M17 authorize a bounded expansion candidate. Each candidate event/cluster must have an editorial packet before runtime work:

1. **Canonical inventory:** existing record IDs, source paths, media paths and current public fields. New IDs are proposed only through the established archive process; never duplicate or silently replace an existing record.
2. **Evidence ledger:** each proposed statement marked documentary, recollection/testimony, supported inference, uncertain, interpretive or fictional, with its source and reviewer.
3. **Time contract:** media capture, event occurrence, day chapter, document/import time and depicted inscription date remain separate. Preserve the source's actual precision.
4. **Place contract:** raw GPS, accuracy and human-reviewed place assignment remain distinct. Unknown or approximate positions stay unknown/approximate until evidence and owner review support a change.
5. **Relationship review:** typed links point to canonical IDs, include the basis and limitation of the relationship, and do not infer an event from shared proximity alone.
6. **Experience opportunity:** optional interactions reference existing canonical records and the established finite affordance/mechanism contracts. The archive encounter must remain worthwhile without the interaction.
7. **Validation and parity:** generated indexes are rebuilt by their builders; archive/reference/media validators and existing consumers are checked. Generated projections are not edited by hand.
8. **Visitor separation:** Notebook impressions, game discoveries, collection, receipts and machine/game progress remain in their established storage domains, distinct from canonical archive facts.

Use a single well-documented cluster as the first M17 expansion candidate. Reject or defer a candidate whose evidence, ownership, date precision, place assignment or relationship semantics are not ready. Do not introduce a hosted CMS/backend without a separate owner decision.

## 4. Evidence register

Create one row per session/case. Link consented recordings or redacted notes only where permitted. Do not store participant names, account identifiers, diagnoses or unrelated personal data in the repository.

| Evidence ID   | Evidence class                            | Exact commit | Device / browser / assistive tech | Result  | Findings / issue IDs | Evidence reference | Tester / date |
| ------------- | ----------------------------------------- | ------------ | --------------------------------- | ------- | -------------------- | ------------------ | ------------- |
| M16-A09-01    | Uncoached integrated visitor              | NOT RUN      | —                                 | NOT RUN | —                    | —                  | —             |
| M16-DEVICE-01 | iOS Safari handset                        | NOT RUN      | —                                 | NOT RUN | —                    | —                  | —             |
| M16-DEVICE-02 | Android Chrome handset                    | NOT RUN      | —                                 | NOT RUN | —                    | —                  | —             |
| M16-ACCESS-01 | Desktop keyboard + screen reader          | NOT RUN      | —                                 | NOT RUN | —                    | —                  | —             |
| M16-ACCESS-02 | Mobile screen reader                      | NOT RUN      | —                                 | NOT RUN | —                    | —                  | —             |
| M16-AUDIO-01  | Physical mute + audible-output audition   | NOT RUN      | —                                 | NOT RUN | —                    | —                  | —             |
| M16-MOTION-01 | Real OS reduced-motion session            | NOT RUN      | —                                 | NOT RUN | —                    | —                  | —             |
| M16-OWNER-01  | Owner visual / interaction / scope review | NOT RUN      | —                                 | NOT RUN | —                    | —                  | —             |

Add rows rather than overwriting earlier sessions. A failed or blocked result remains in the record after a correction; rerun it under a new evidence ID against the new exact commit.

### Session record template

```text
Evidence ID:
Date / moderator:
Exact branch and commit:
Participant label (anonymous):
Consent / recording permission:
Device model / OS / browser:
Viewport / orientation / zoom:
Input method:
Assistive technology:
Audio output / mute state:
OS reduced-motion state:
Fresh or existing game-save profile:
Exact route and actions:
Participant predictions / verbatim observations:
Moderator interventions (U0/U1/U2/U3 or SETUP):
Sources and claims the participant understood:
Uncertainty or unsupported conclusions:
Return / recovery result:
Accessibility or device findings:
Unexpected audio / focus / persistence behavior:
Issue IDs and reproduction notes:
Evidence links (redacted / consented):
Result: PASS / FAIL / BLOCKED / NOT RUN
```

## 5. Findings, corrections and re-test discipline

- One observation is not automatically a universal design rule. Preserve the route, context, participant wording and frequency; compare repeated findings before changing the experience.
- Do not coach a participant into a pass. Prompted or guided success remains labelled as such.
- Do not silently correct the archive to fit a participant's interpretation. Documentary corrections require source evidence and the existing owner-confirmation process.
- Convert a reproducible issue into a bounded task with an owner, severity, exact source/context, expected behavior and regression test where appropriate.
- Fix the smallest demonstrated problem in the existing cabinet. Do not answer confusion with another room, quest, control, tutorial layer or subsystem by default.
- Re-run the affected automated suite and the relevant human/device case on the corrected exact commit. Keep previous failures in the evidence history.
- A participant's preference may inform a design decision, but it cannot authorize factual metadata changes or replace the Project Owner's scope decision.

## 6. M17 acceptance and exit decision

M17 may be marked accepted only when all of the following are evidenced:

- M16 is formally accepted at an exact commit and its prerequisite gates are satisfied.
- The uncoached whole-cabinet and integrated-slice observations demonstrate the intended archive-first experience without hiding non-discovery or guided behavior.
- Real handset, keyboard, assistive-technology, muted/reduced-motion and audible-output results are reported separately, with unavailable cases left visibly blocked.
- The Project Owner has recorded an explicit visual, interaction, editorial and scope decision.
- The contributor/stewardship workflow has been exercised on one bounded, source-supported candidate with stable IDs, provenance, date/place precision, relationship review and successful validation.
- Any proposed expansion remains small, reversible and consistent with the existing one-cabinet architecture and quiet archive path.

**Stop rule:** until M16 is accepted, keep M17 at **BLOCKED BY M16** and do not add archive/game content. Preparation of this document does not satisfy any M16 or M17 acceptance criterion.
