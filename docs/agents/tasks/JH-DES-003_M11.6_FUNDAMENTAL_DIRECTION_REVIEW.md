# JH-DES-003 — M11.6 Pair-Direction Validation

**Status:** PROPOSED / NOT RUN
**Owner:** Game Designer / Integration Coordinator
**Branch:** game-design only
**Milestone:** M11.6 within M11
**Task type:** Research and documentation; no runtime implementation
**Rechecked baseline:** 4400f2fdc457107d0dc1c48b6defdb8c4dc12156

## Purpose

Test whether relationship-led pair encounters are a meaningful candidate for JIHANKI, separate from the already-open whole-cabinet uncoached evaluation. Record an explicit owner decision without treating an AI audit as human evidence or replacing the current owner-approved gameplay direction.

## Scope correction

Do not create an M11.6 Stage A study. M16-A09 already asks the overlapping uncoached question, M11 already owns the uncoached evaluation, and the M17 runbook forbids parallel studies.

M11.6 depends on one cold-start round using the existing M11 protocol unchanged (initial target 3–5 unfamiliar participants). That round serves M11 and M16-A09. M11.5 physical-control comprehension remains separate (target 6–8).

M11.6 owns only:
1. preparation and source verification of optional static pair stimuli;
2. a separately coded concept probe, only after exploration and debrief and with explicit participant agreement;
3. a synthesis and explicit Project Owner decision.

## Allowed work

- This task and its milestone/work-board references.
- Static pair stimuli using the approved research template.
- Anonymous concept-probe records under docs/design/research/.
- A short evidence synthesis report.
- Read-only source inspection for candidate examples.

## Not allowed

No runtime JavaScript, CSS, HTML, tests or build configuration; no archive or relationship-data edits; no generated-index edits; no media changes; no saves/localStorage/visitor-data changes; no control remapping or visual redesign; no deletion of existing systems; no Feature Registry entry; no new room, quest, mechanism, UI surface or backend.

## Method and dependencies

1. Verify the exact game-design branch SHA and record it for every session.
2. Run the existing M11 uncoached protocol from ordinary index.html HOME before revealing any pair concept. Do not coach the participant.
3. File uncoached findings under M11 / M16-A09, not in the M11.6 probe record.
4. Only after the complete debrief, offer the optional static probe and obtain explicit agreement.
5. Exclude unsupported examples. The graph has no edge IDs, truth layers, limitation text or evidence-basis fields. Derived identity and direction must be stated. Check reciprocal labels, stars/cliques and diary/event/overview endpoints.
6. Keep observations, interpretations, proposed dispositions, severity and confidence separate.
7. The Project Owner records one outcome: primary loop, secondary action, revise and retest, or defer/reject.

## Acceptance

- Exact commit and session conditions recorded.
- Existing 3–5 uncoached protocol reused unchanged and not conflated with M11.5.
- Probe findings separately coded.
- Every stimulus source-verified and structurally valid.
- No unsupported or repeated star/clique arm presented as a standalone observation.
- No fabricated participant, device or acceptance result.
- No runtime, archive, relationship, media, save or visitor-facing changes.
- Explicit owner decision recorded.

**Current status: NOT RUN.** There are no participant records in this task. The package's automated checks and audit are not participant evidence.


## Source-preflight checkpoint — PAIR-001

A static candidate (`photo-23` → `photo-22`, `same-shop-and-exchange`) is documented in [M11.6 Graph Recount and Candidate Preflight](../../design/research/2026-12-18-JIHANKI-M11.6-GRAPH-RECOUNT-AND-CANDIDATE-001.md). Repository metadata confirms both canonical endpoints, a unique one-way label and no star/clique duplication. Visual media review, editorial truth-layer/limitation approval and participant testing remain NOT RUN. Do not use it in a session before those checks and the existing M11 uncoached round are complete.


## PAIR-001 visual-preflight checkpoint

The two media assets have been inspected at `5458a4c0ea178096ac6d1b8069c0e84b732da44a`. The static pair is coherent enough to retain, but the images do not show the exchange taking place and the interior's shop identity relies on archive caption/metadata. The stimulus and staged moderator sequence are documented in [PAIR-001 Static Concept Stimulus](../../design/research/2026-12-18-JIHANKI-M11.6-PAIR-001-STIMULUS.md). Truth-layer approval, owner approval and participant display remain NOT RUN. No runtime or canonical source-data changes are authorised.
