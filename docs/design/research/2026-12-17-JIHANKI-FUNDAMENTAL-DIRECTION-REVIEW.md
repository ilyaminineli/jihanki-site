# JIHANKI — Fundamental Experience and Direction Review

**Status:** Proposed research and design direction; not approved for implementation.
**Prepared:** 17 December 2026; corrected against the 18 December branch snapshot.
**Branch:** game-design only.
**Exact source baseline:** 4400f2fdc457107d0dc1c48b6defdb8c4dc12156
**Decision authority:** Project Owner. This review does not supersede binding gameplay or cabinet decisions.

## 1. Recommendation

Investigate, but do not build yet, a relationship-led discovery action in which the machine offers two canonical archive records with an authored relationship claim. A visitor inspects the source material and may keep the association as a personal Field Record or send it back.

Working concept: **The Machine Answers in Pairs**.

Current recommendation: a strong candidate for a **secondary archive-led action**, not yet supported as the primary repeatable interaction. No runtime, UI, save, relationship-data, or Feature Registry change is authorised by this review.

## 2. Corrected relationship-graph evidence

The recheck distinguishes edges, unordered record pairs, authored observations and label strings:

| Measure                                                    |       Rechecked value |
| ---------------------------------------------------------- | --------------------: |
| Directed typed edges                                       |                   385 |
| Unordered record pairs after reciprocal collapse           |                   310 |
| Label-connected authored observation groups                |                   235 |
| Distinct authored label strings                            |                   234 |
| Edges sharing a label with at least one other edge         |             195 (51%) |
| Edges in repeated same-source / same-label stars           |             133 (35%) |
| Observation groups spanning more than two records          | 41 groups / 188 edges |
| Edges with diary, trip-overview or event endpoint          |                   140 |
| Canonical records used as an endpoint                      |            216 of 383 |
| Reciprocal unordered pairs                                 |                    75 |
| Reciprocal pairs whose reverse labels disagree             |                    47 |
| Duplicate directed edges / self-loops / dangling endpoints |             0 / 0 / 0 |

Therefore, 385 is not a count of distinct encounters. A defensible working range is roughly 230–310 observations, with 234 distinct authored claim strings. Repeated stars and cliques must be collapsed as whole observations, not served as unrelated pair cards.

Examples recorded in the recheck:

- photo-219 / photo-220 / photo-221 / photo-223 form a 12-edge clique sharing the label FIRST SUMMIT NEAR SAIKO.
- daily-2026-07-25 has ten outgoing edges labelled UNO-MISAKI / SOUND RECORDED ON THE VISIT.
- daily-2026-07-24 has ten outgoing edges labelled AOKIGAHARA / RECORDER LEFT IN THE FOREST.

## 3. Missing editorial contract

Every typed edge currently has only three fields: target record ID, kind and label. There are:

- no stable edge IDs;
- no graph truth layer;
- no limitation text;
- no evidence-basis or provenance field.

A derived edge identity must therefore be explicit in any research stimulus, for example source ID + target ID + kind + direction. An unordered key collapses reciprocal pairs; a directed key permits the same two records to be offered in reverse.

The graph's 128 kind values include 60 used exactly once. A family-wide truth/limitation taxonomy cannot be inferred from those names. The two authored game exemplars are not a sufficient general precedent: uno-misaki-two-views is a two-endpoint documentary connection, while uno-misaki-field-to-work is a three-endpoint interpretive synthesis across three typed edges. Neither archiveConnection relationKind value appears to be a graph kind.

Other findings to retain:

- 140 edges have a diary, trip-overview or event endpoint; these may be navigational rather than two-item observations.
- 47 reciprocal pairs disagree in their authored labels. A card must declare which direction it shows.
- photo-02, the current Three Marks entrance record, has no typed relationship edge.
- The repository contains two different eight-verb action sets. COMPARE and RETURN cannot be assigned keep/send-back meanings without an explicit owner decision.

## 4. Mobile reading-surface correction

The original audit's 3.0 px figure is incorrect. A later stylesheet overrides the earlier 7 px declaration to 8.5–10.5 px, and the CRT content is magnified by scale(2.307, 2.436) before the artboard scale. The recheck estimates approximately 8.9–11.0 CSS px at 390 × 844.

The reading-surface concerns remain worth reviewing: a full-viewport artifact overlay, a 282-record text list without thumbnails, and the CRT occupying approximately 15.8% of the artboard. This is not a claim that browser/device acceptance has been performed.

## 5. Governance and dependencies

- M16-A09 already owns the whole-cabinet uncoached question: can a first-time visitor find a source, understand its relationship to the machine, make or reject an interpretation, and return without step-by-step coaching?
- M11 already includes the uncoached evaluation.
- M17 says not to create a parallel study or duplicate the technical checklist.
- M17 freezes the experience scope while M16 acceptance is open; no new mechanism or UI surface is authorised.
- M11.5 physical-control comprehension remains a separate 6–8 participant study.

M11.6 therefore depends on one unchanged cold-start round under the existing M11 protocol (initial target 3–5 unfamiliar participants). That round serves M11 and M16-A09 as well. M11.6 owns only an optional, separately coded static concept probe after exploration and debrief, with explicit participant agreement, followed by an owner decision.

## 6. Open design decisions

1. Which eight-verb set is authoritative: the approved direction reference or the current implemented action map?
2. Can COMPARE and RETURN carry keep/send-back semantics without overloading existing meanings?
3. What is the derived edge identity and reciprocal-direction policy?
4. How are cliques and repeated stars collapsed into single observations?
5. Who authors and reviews truth layers, evidence bases and limitations for each relationship family?
6. Which relationship kinds support a two-record claim, and which are navigational, multi-record or interpretive?
7. Does a visitor understand why a pair was offered without being coached?

## 7. Decision criteria

A later bounded slice should be considered only if real visitors:

- explain the relationship in their own words without a prior explanation;
- inspect source material rather than treating cards as disposable;
- distinguish documentary support from interpretation and understand the limitation;
- experience keep/send-back as a meaningful judgement rather than button compliance;
- voluntarily request another relationship or follow a source thread.

Revise or reject the concept if labels read as generic noise, visitors overstate claims, the limitation is ignored, or interest disappears once novelty/compliance is removed.

**No participant, owner, device, screen-reader or audible-output result is recorded by this document.** Automated source analysis and AI review are not human acceptance.

## Independent effective-graph recount — 18 December 2026

A second source-level recount applied JavaScript object-literal semantics to `data/relationships/record-links.js` and compared all endpoints with the nine canonical collection files. This supersedes the preliminary counts in §2 above where they differ. There are 124 literal source-key definitions but only 122 effective keys because `daily-2026-08-01` and `takismana-fujisan` are each defined twice and the earlier one-edge array is overwritten. The effective graph has 385 edge rows, 381 unique directed source/target pairs, **4 redundant duplicate rows across 3 exact directed pairs**, 75 reciprocal pairs (47 with different labels), and **306 unique unordered record pairs**. The four repeated rows are three `endless-road` → voicebank links with the exact same `shared-voice / UTAU VOICE` entries. There are 234 exact-label connected components, 195 repeated-label rows, 41 exact-label groups spanning more than two records (189 directed rows), 140 diary/overview/event endpoint rows, and 215 distinct canonical endpoint records. See [M11.6 Graph Recount and Candidate Preflight](2026-12-18-JIHANKI-M11.6-GRAPH-RECOUNT-AND-CANDIDATE-001.md) for definitions, evidence and a source-verified but not participant-cleared candidate.

The original package's 310-pair figure subtracts 75 reciprocal pairs from 385 edge rows but does not remove four duplicate directed rows. Its 235 observation count is not reproduced under exact-label connected-component grouping; this review now avoids using “observation” without an explicit grouping definition. The graph itself still has no edge ID, truth layer, limitation or evidence-basis field.
