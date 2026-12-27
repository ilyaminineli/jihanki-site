# M12 — Event, Day, Place and Route Acceptance Review

**Status:** ARCHITECTURAL CONTRACT APPROVED — 20 December 2026. Owner approval and read-only geography projection parity for the bounded `photo-251` pilot are recorded on 21 December 2026; other target domains and M12 acceptance remain open.  
**Branch:** `game-design` only.  
**Reviewed source HEAD:** `d384ad92400d5698f5a3065c5bbd15a2ef13370a` (current event, place-link, trail, geography and relationship-validator structures inspected; no M12 canonical data changed).  
**Scope:** acceptance audit of the existing archive/event/geography/trail systems. This document does not create a new schema or promote unconfirmed places, dates or routes.

## 1. Decision

M12 is **not accepted yet**. The repository already has a useful typed evidence layer, but it does not yet satisfy the complete event/day/place/route contract. The target architecture is now settled in the [M12 Event, Day, Place and Route Architecture Contract](M12_EVENT_DAY_PLACE_ROUTE_CONTRACT.md). Keep the current data and projections intact while the outstanding M11 owner confirmations are collected. Do not create new place IDs, add route geometry, infer day links or rewrite archive dates to make the checklist appear complete.

The exact-head [Archive/Browser workflow #48405687553](https://github.com/ilyaminineli/jihanki-site/actions/runs/48405687553) and [QA baseline #48405687828](https://github.com/ilyaminineli/jihanki-site/actions/runs/48405687828) both passed at the review source HEAD. These are repository regression results, not M12-specific acceptance, owner confirmation or proof of historical truth.

## 2. Existing source boundaries

| Domain                           | Current canonical owner                                | Current contract                                                                                                                                                                                                                                                                                          |
| -------------------------------- | ------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Day/event document index         | `data/events/index.json`                               | A document manifest. `documentType: "travel-diary"` identifies day/journey chapters; `documentType: "event-memory"` identifies event-memory documents. The manifest is not itself the event relationship graph.                                                                                           |
| Event occurrences                | `data/relationships/events.js`                         | Schema version 2. Events have stable event IDs, structured dates (`value`, `precision`, `semantics`, `basis`, `status`), place names, daily chapter IDs, source record IDs, document IDs, source documents, exclusions, optional filename/date conflict and explicit uncertainty.                         |
| Place entities and relationships | `js/geography.js`, `data/relationships/place-links.js` | The geography API projects place names from canonical record metadata and authored mappings. Place links are typed edges with labels and optional source/evidence limitations.                                                                                                                            |
| Ordered journeys / routes        | `data/relationships/trails.js`                         | Stable trail IDs, ordered place-name stops, mode, description, evidence references, uncertainty and an explicit `mapLine` flag. A trail may describe a visit or transfer sequence without asserting road geometry.                                                                                        |
| Relationship validation          | `js/relationships.js`                                  | `validateEvidenceReferences()` resolves event sources, exclusions, place names, document IDs, daily chapters, trail sources/documents/stops and place-edge evidence against the current archive, document and geography indexes. It checks referential resolution, not the truth or precision of a claim. |
| Chronology rendering             | `js/temporal.js`                                       | Preserves year, month, day and minute precision; entries without dates remain undated and year-only records are not given invented within-year order.                                                                                                                                                     |

The day chapters and event occurrences remain separate records. The `dailyChapterIds` field is a typed event-to-day association, while `sourceIds` points to canonical media/archive records; neither should be substituted for the other.

## 3. Current evidence against the M12 acceptance criteria

| Criterion                                                                  | Existing evidence                                                                                                                                                                                                           | Status                                                                                                                                                                                                      |
| -------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Day chapters and event occurrences are distinguishable                     | The event index uses `travel-diary` and `event-memory` document types. The 15 and 16 August event records are event-memory documents, not fabricated daily chapters.                                                        | **PASS for current records**                                                                                                                                                                                |
| Stable typed references resolve                                            | The event relationship model separates archive source IDs, document IDs, daily chapter IDs and place references. `validateEvidenceReferences()` checks that references resolve.                                             | **PARTIAL** — place references and trail stops remain names, not stable place IDs.                                                                                                                          |
| One day can contain multiple events; one event can reference multiple days | Event records expose arrays for `dailyChapterIds`, `sourceIds` and `documentIds`.                                                                                                                                           | **NOT DEMONSTRATED** — the current two event records both have empty `dailyChapterIds`; there is no canonical acceptance fixture for multiple events on one day or one event spanning several day chapters. |
| Multi-day dates retain honest precision                                    | The two-day Kawaguchiko–Kyoto–Osaka journey remains a travel-diary/journey document with month precision (`2026-08`) and an ordered trail.                                                                                  | **PARTIAL** — this is not a first-class multi-day event date range; no approved range representation exists in the current event date contract.                                                             |
| Event, capture, inscription and import dates remain distinct               | Event dates carry `semantics: "event-date"`; the Nagahama source-date conflict records the source filename timestamp separately from the event association. Archive capture dates and written dates remain source-specific. | **PARTIAL** — the pattern is present, but there is no shared, validated date-semantics contract for every date-bearing field.                                                                               |
| Place precision and evidence status are explicit                           | Event/source records carry source documents, provenance, limitations and event-level uncertainty. Route/edge evidence distinguishes direct/contextual/corroborating sources.                                                | **PARTIAL** — spatial precision and evidence status are not yet uniform per place assignment.                                                                                                               |
| Route segments do not imply unsupported geometry                           | Trails retain ordered stops, source evidence, limitations and `mapLine: false` where only a remembered/documented sequence is supported.                                                                                    | **PARTIAL** — ordered journey sequences exist; a first-class route-segment/geometry contract is not defined.                                                                                                |
| Existing chronology, map, event reader and archive remain intact           | Existing chronology and archive/relationship checks are part of the current regression/browser workflows.                                                                                                                   | **PASS for current regression baseline; not a new M12 acceptance run**                                                                                                                                      |

## 4. Source-grounded pilot candidates already in the repository

### 15 August — Nagahama Furusato Festival

- Event date: `2026-08-15`, day precision, source-derived.
- Place references: Nagahama and Lake Kawaguchi.
- `photo-180` is supported as the event photograph by the internal identification review.
- The source basename timestamp (`2026-08-02T16:44`) is retained separately from the event association; the record is not moved to the 2 August fireworks gathering.
- The event record explicitly states that the camera position is not established and that there is no dedicated daily chapter for 15 August.

### 16 August — Mt. Fuji Lantern Floating

- Event date: `2026-08-16`, day precision, source-derived.
- Place references: Oishi Park and Lake Kawaguchi.
- Sources: the five canonical photographs `photo-24` through `photo-28`.
- The event document attributes the Obon explanation to Julia's recollection.
- Venue-level context is retained; no camera coordinates or more precise shore position are assigned. There is no dedicated daily chapter for 16 August.

### August road journey — Kawaguchiko / Kyoto / Osaka

- The canonical journey document describes a two-day car journey and retains month precision (`2026-08`) rather than assigning unsupported individual day dates.
- The `kansai-road-loop` trail records the ordered city sequence Kawaguchiko → Kyoto → Osaka → Kawaguchiko, with source document evidence and explicit limitations.
- Its `mapLine` remains false: the source supports a lived city sequence, not exact motorways, intermediate stops, timings or continuous route geometry.

### 25 July — Uno-Misaki Tunnel

- The owner confirmed the day-level tunnel encounter association with `daily-2026-07-25`.
- The exact photo-to-coordinate match and exact camera point remain unconfirmed. Keep the event-level association separate from a precise spatial assignment.

These are existing reviewed sources, not permission to create extra events, daily chapters or place assignments.

## 5. Owner-confirmation gate carried forward from M11

The active unanswered questions remain in [EXIF Geolocation Export Review, Section 6](../PHOTO_GEOLOCATION_EXPORT_REVIEW_2026-12-07.md):

1. **Saikoneon → Gokodai forest route:** confirm the route date and whether either `photo-117` or `photo-118` belongs to it. Their July 28 filenames/EXIF and GPS positions near Yamakita conflict with the Aokigahara/Gokodai geography; do not attach them without confirmation.
2. **Former Aum-related park:** determine whether Koba-san's description refers to the former Kamikuishiki / Satyam 1 clearing or a different site. Do not conflate the site with Satyam No. 7.
3. **Tainai cave / `photo-125`:** Funatsu Tainai remains a strong candidate, not a confirmed identification. The owner may leave the exact site unknown.
4. Additional clusters still need owner review: `photo-47` shop; 24 July Tokyo; 11 August Kyoto; 12 August Osaka/transit; 14 August stop; and 20 August departure/airborne sequence.

A response of “I don't remember” is an accepted evidence outcome. Record owner recollection as recollection, not documentary proof. No canonical data changes should be made until the specific source, affected IDs and appropriate precision are reviewed.

## 6. Acceptance work remaining

Before M12 can be accepted:

1. Resolve the M11 owner questions relevant to the chosen pilot, or record an explicit attributed unknown/no-memory outcome. Unresolved photos and clusters stay out of canonical place assignments.
2. [x] Implement pure validators, synthetic positive/negative fixtures, regression coverage and an archive-workflow validation command for the approved target structures. This validates the target contract only; it does not migrate production data.
3. Select one bounded source-reviewed pilot and record explicit owner approval of its factual claims and precision. Architectural approval is not factual approval.
4. Build a read-only compatibility adapter and field-for-field parity checks for the existing geography, event, place-link and trail projections before changing a caller.
5. Migrate only the approved pilot; retain legacy fields until every caller and generated projection has parity evidence.
6. Re-run exact-head archive, chronology, Memory Map, event-reader and desktop/mobile acceptance at the migration candidate.
7. Retire legacy name-based stores only in a separate reviewed change after all callers have migrated.

**Current disposition:** M12 remains **IN PROGRESS / NOT ACCEPTED**. The existing v2 event evidence and trail systems are a foundation, not a reason to skip the M11 owner gate or introduce a premature schema version.

## 7. Schema-only implementation checkpoint — 21 December 2026

**Latest validator/test implementation:** [`3657a35a092d1248f3bd1f7c75bebb45368e7641`](https://github.com/ilyaminineli/jihanki-site/commit/3657a35a092d1248f3bd1f7c75bebb45368e7641), incorporating date-bound, timezone, distinct-observation and legacy-mapLine guards.

- `scripts/m12-schema.mjs` provides pure validators for target place entities, evidence-bearing assignments, raw observations, typed dates, day/event references, place links, route stops/segments and measured geometry.
- `tests/fixtures/m12-contract-fixtures.mjs` supplies one valid synthetic world and five negative scenarios: invalid place assignments, fabricated/reversed date claims, unsupported route geometry, and invalid day/event links.
- `tests/m12-schema.test.mjs` covers the target model, alias ambiguity, factual-projection eligibility, many-to-many day/event projection, sequence-only routes, raw fixture immutability, inclusive date endpoints and timezone comparison.
- `scripts/validate-m12-contract.mjs` runs the valid/negative fixture suite as a dedicated command; `.github/workflows/validate-archive.yml` now runs it as an explicit integrity step.
- Synthetic positive and negative validation passed. Exact-head QA baseline [run #50691223521](https://github.com/ilyaminineli/jihanki-site/actions/runs/50691223521) on `3657a35` passed **350/350** regression tests, zero failures. Archive/reference [run #50691223533](https://github.com/ilyaminineli/jihanki-site/actions/runs/50691223533) passed the full Archive and reference integrity job, including the M12 fixture command and full 350/350 regression suite. Its separate desktop/mobile Chromium job was still running when this checkpoint was written.

The valid fixture includes two events sharing a day chapter, one event spanning two day chapters, an unknown/candidate location, a sequence-only route with no line, and a measured route whose coordinates are backed by track observations. Negative fixtures prove the validator rejects invalid claims before any production archive data is loaded.

**Scope check:** owner approval is recorded for the single `photo-251` site-depiction assignment. The read-only compatibility adapter and all-archive location/count parity test are isolated under `scripts/` and `tests/`; they do not edit canonical archive metadata, `js/geography.js`, event rows, place links, trails, generated indexes, runtime or visitor-facing behavior.

## 8. Approved architectural contract

The former non-canonical proposal is superseded by the [M12 Event, Day, Place and Route Architecture Contract](M12_EVENT_DAY_PLACE_ROUTE_CONTRACT.md), approved as the target architecture on 20 December 2026.

The contract fixes the place-ID namespace and assignment model, raw GPS observation boundary, typed date union, day/journey discriminator, many-to-many event/day references, route stop/segment/geometry model, compatibility strategy and validation requirements. It is now the normative implementation authority for M12.

**Implementation status:** the pure M12 validators, synthetic fixtures, regression tests and archive-workflow check are implemented. The bounded `photo-251` place pilot is owner-approved: `place-uno-misaki-tunnel` has one confirmed documentary `depicts` assignment at `site` precision. Owner approval records the preferred name, Japanese name, transliteration alias and approved scope. Its observation store is intentionally empty; no GPS observation or spatial anchor has been invented. The geography compatibility preview passes field-for-field parity across the current archive.

The target place stores are not loaded by the production runtime. Current v2 event rows, name-based place links, name-based trail stops, archive `metadata.locations`, `js/geography.js`, EXIF exports and visitor-facing projections remain authoritative. The read-only geography compatibility adapter exists and passes the current archive location/count parity test. No event v3 or day/journey migration, target place-link/route migration, generated projection or production runtime consumer has been switched. The 25 July first encounter and `photo-251`'s 3 August capture remain separate claims.

**M12 remains IN PROGRESS / NOT ACCEPTED.** The bounded place pilot and geography parity are complete. Event, place-link and route coverage, source-backed identity expansion, downstream consumer parity and exact-head runtime acceptance remain outstanding.

## 9. Bounded place pilot — 21 December 2026

See [M12 Uno-Misaki Tunnel place pilot](M12_PLACE_PILOT_UNO_MISAKI.md) for the source ledger and exact limits.

- One place entity: `place-uno-misaki-tunnel`, named from the portal inscription `宇の岬トンネル`; the existing `Unamisaki Tunnel` spelling is retained as a transliteration alias.
- One owner-approved assignment: `photo-251` → `place-uno-misaki-tunnel`, role `depicts`, precision `site`, documentary truth layer, review status `confirmed`.
- The archive record dates this photograph to **3 August 2026 at 20:15**. The 25 July tunnel encounter is a separate earlier visit documented by `daily-2026-07-25`; the pilot does not re-date or attach this photograph to that day.
- No spatial anchor, GPS observation, photo-to-coordinate association, route segment, map line, event row or day-chapter assignment is added.
- The confirmed assignment is eligible for factual named-site projection. The read-only adapter reproduces the existing location sequence for all archive records and place counts without changing the live runtime authority.

**Owner approval recorded:** 21 December 2026. The owner approved the preferred name, Japanese name, transliteration alias, `depicts` role and `site` precision. The assignment status is `confirmed`; the explicit no-coordinate/no-route limitations remain unchanged.

**Read-only geography parity:** `scripts/m12-compatibility.mjs` now reproduces every current archive record's legacy geography location array and aggregate place counts after applying the approved target assignment. `tests/m12-compatibility.test.mjs` checks field-for-field equality, immutability, candidate exclusion and ambiguous-alias rejection. This is place-projection parity for the current archive baseline, not runtime migration or consumer acceptance. Event v2/v3, place links, route stops, chronology, Memory Map and event-reader compatibility remain outstanding.

## 10. Owner-approved August event-place cluster — 24 December 2026

The project owner approved the four existing event-place assignments for promotion to **confirmed** status. The canonical assignments are recorded in `data/relationships/place-assignments.js` with an explicit `ownerApproval` record dated 24 December 2026:

| Event                                  | Place          | Role        | Retained precision |
| -------------------------------------- | -------------- | ----------- | ------------------ |
| 15 August — Nagahama Furusato Festival | Nagahama       | event-area  | district           |
| 15 August — Nagahama Furusato Festival | Lake Kawaguchi | event-area  | site               |
| 16 August — Mt. Fuji Lantern Floating  | Oishi Park     | event-venue | venue              |
| 16 August — Mt. Fuji Lantern Floating  | Lake Kawaguchi | event-area  | site               |

This is an owner-approved documentary association at the stated event-area / venue level. It does **not** identify the exact festival or lantern-release position, individual camera positions, a shoreline point, GPS coordinates, or route geometry. All four place entities retain `spatialAnchor: null`; the raw observation store remains empty. The 15 August `photo-180` filename/date conflict remains preserved as source provenance, and Julia's explanation of the lantern observance remains attributed recollection.

The event-place regression requires the four assignments to be confirmed, owner-attributed and limitation-preserving; it also checks that no coordinates are introduced. This closes the four assignment decisions only. It does not accept M12 as a whole, migrate the legacy v2 event model, resolve the remaining M11 owner queue, or authorize M13.

## 11. Read-only place and event-place parity checkpoint — 24 December 2026

The project owner also approved the `photo-251` depiction claim at site precision. Its source date remains 3 August 2026 at 20:15.

The read-only adapter in `scripts/m12-compatibility.mjs` overlays confirmed documentary M12 place assignments on the current legacy geography projection. It retains legacy locations for non-migrated claims and records, rewrites a matching preferred/alternate label to the target preferred name, refuses ambiguous matches, and does not mutate source rows.

The same module now exposes `buildLegacyEventPlaceProjection`: it derives the legacy event `placeIds` projection from confirmed target assignments, checks exact ordered label parity, reports unresolved event/place references and leaves the legacy and target stores unchanged. `tests/m12-compatibility.test.mjs` verifies the four approved event-place assignment IDs, ordered parity for the legacy event rows and no input mutation.

The parity tests compare every current archive record's location array and aggregate place-name counts field-for-field, and compare the confirmed target event-place assignments against the legacy v2 event labels. The adapters do not load in `index.html`; no production caller has switched. The v2 event model, place-link store and route-stop store remain legacy authorities.

**Current result:** the bounded place and event-place read-only parity checks pass. M12 remains **IN PROGRESS / NOT ACCEPTED** until the remaining place-link/route adapter coverage, downstream consumer parity and exact-head consumer acceptance are demonstrated, and M11 dependencies relevant to further pilots are addressed.

## 12. Legacy-name coverage census — 24 December 2026

`scripts/m12-legacy-coverage.mjs` and `tests/m12-legacy-coverage.test.mjs` provide a read-only census across v2 event place labels, name-based place-link endpoints, route stops and route-evidence place names. The current four-place registry covers **13 of 163 occurrences**; **150 remain unresolved** and none are ambiguous:

| Domain      |   Total | Resolved | Unresolved |
| ----------- | ------: | -------: | ---------: |
| Events      |       4 |        4 |          0 |
| Place links |      90 |        9 |         81 |
| Routes      |      69 |        0 |         69 |
| **Total**   | **163** |   **13** |    **150** |

Resolved labels are Lake Kawaguchi, Nagahama, Oishi Park and Uno-Misaki Tunnel. Unresolved labels receive no generated IDs. The census is preparatory evidence, not a migration or place-identification decision; similar labels are not merged by spelling and ordered route stops do not establish geometry.

## 13. Owner-confirmed Kashima Jingū visit — 24 December 2026

The project owner confirms that the travellers visited **Kashima Jingū** during the 19 August 2026 final-day sequence, before proceeding to the railway station and taking the local train to Katori. This is consistent with the first-person account's sentence that they had time to stop at Kashima Jingū before heading to the station. The earlier editorial interpretation that Kashima Jingū was context-only is superseded.

The route now distinguishes the ordered stops:

1. Kawaguchiko → Tokyo
2. Kashima (bus / transit interchange)
3. Kashima Jingū (visited shrine)
4. Katori Station (local-rail arrival)
5. Katori Jingū (visited shrine)
6. Katori Station → Kashima (return)
7. Tokyo (taxi / airport destination not named in the account)

A stable target place identity, `place-kashima-jingu`, is now registered with the preferred name Kashima Jingū, transliteration alias Kashima Jingu and Japanese name 鹿島神宮. It is a site-level identity with `spatialAnchor: null`. It is explicitly distinct from Kashima as the transit interchange and from Katori Jingū. The coverage test confirms that both the legacy Kashima Jingū place-link label and the new ordered route stop resolve to this entity.

The existing photo IDs attached to the route remain unchanged; this update does not attach any specific photograph to Kashima Jingū without an individually verified archive-record ID. The owner's confirmation and the first-person account establish the visit. No exact shrine entrance, camera position, coordinate, walking track, bus line, train service or taxi route is inferred. Ikisu Jinja remains historical pilgrimage context only, not a visited stop. `mapLine: false` remains unchanged.

## 14. Next M12 source-review work — unresolved place and route labels

The current read-only census now covers **164 occurrences: 15 resolved, 149 unresolved, zero ambiguous**. Events are 4/4 resolved, place links 10/90, and routes 1/70. The confirmed Kashima Jingū identity resolves one existing place-link label and the newly recorded route stop. All other unresolved labels remain without generated IDs.

The next owner/participant review is a structured memory survey. It must collect first-hand status (visited, transfer, passed nearby, context only, planned, or unknown), exact name/identity distinctions, source/photo references and confidence separately. Responses are evidence leads, not automatic approvals. Do not merge similar labels, promote a route line, or mint a place ID from a poll response alone. The review sheet is prepared for the project owner to distribute; M12 remains **IN PROGRESS / NOT ACCEPTED** pending the remaining source review, place-link and route compatibility coverage, downstream parity and exact-head acceptance.

## 15. Owner travel clarification ledger — 25 December 2026

The project owner completed four batches of first-person travel clarification. The documentation-only source ledger is [M12 Owner Travel Clarification Ledger](M12_OWNER_TRAVEL_CLARIFICATION_LEDGER.md). It records confirmed visits, five distinct Fuji-area shrine identities, the all-five-lakes scope, repeated Aokigahara exploration, the same-outing cave visit, separate Mount Ashiwada occasions, the broader Odawara excursion, the former Kamikuishiki site/memorial recollection, and the Tagonoura park/harbour relationship.

The ledger preserves unresolved groupings, order, exact sublocations, dates, and photo matches. In particular, it does not equate the Kamikuishiki memorial footprint with Satyam 1 without visual confirmation, and it leaves “Jiokudani” unidentified. The owner requested that the survey be paused after Batch 4; do not prepare Batch 5 until explicitly resumed.

This is owner-source documentation only. It does not mint place IDs, promote place assignments, edit canonical archive or route data, assign photos, introduce coordinates/geometry, change runtime behavior, or reopen frozen soundscape work. M12 remains **IN PROGRESS / NOT ACCEPTED**.


## 16. Read-only place-link and route projection foundation — 27 December 2026

The compatibility layer now includes stable-ID place-link and route projections alongside the existing archive-geography and event-place projections. Place-link endpoints resolve only through registered place IDs; unresolved endpoints are diagnostic and are not guessed. Route stops resolve through their own confirmed route-stop assignments. The legacy `mapLine` flag is derived only from segment geometry carrying source-observation references; ordered stops without measured geometry remain sequence-only.

The implementation is deliberately adapter-only: no legacy place-link or trail rows were rewritten, no new place identities or assignments were minted, and no runtime consumer was switched. Synthetic fixtures exercise a sequence-only route, a measured route, endpoint conversion, unresolved-stop withholding and source immutability. This advances the M12 migration foundation without claiming M12 acceptance or bypassing the paused owner-clarification survey.

## 17. Read-only event/day compatibility projection — 27 December 2026

The compatibility layer now projects target dayChapterIds into the legacy dailyChapterIds field without replacing any other legacy event fields. A target membership is applied only when every referenced document resolves to a valid day-scoped travel-diary chapter with a day-precision date. Journey documents, unresolved IDs, duplicate references and malformed memberships are withheld with diagnostics; the adapter does not infer a day from an event date or convert a journey into a day.

Synthetic coverage exercises one event spanning two day chapters and two events sharing one day chapter, plus rejection of a journey document used as a day. Legacy event fields and target stores remain immutable. No target event/day production store exists yet, no legacy event row was changed, and no runtime consumer was switched. This completes another compatibility surface, not M12 acceptance or permission to bypass the paused owner-review gate.
## 18. Public relationship-consumer contract fixture — 27 December 2026

A synthetic integration test now passes the event/day, place-link and route compatibility projections through the existing `js/relationships.js` public API. It asserts that `eventEvidence()`, `placeEdges()` and `trails()` preserve stable IDs, many-to-many day membership, ordered stop labels and the measured-geometry-only map-line flag. The test uses isolated synthetic stores and does not alter live archive data or switch production callers.

This closes a missing adapter-to-public-API contract test, not the full downstream parity gate. Chronology, Memory Map, event reader, Atlas, archive views and production runtime consumers still require explicit field-for-field parity on a reviewed migration candidate. The unresolved place-name census and paused owner survey remain factual blockers; no unresolved labels have been promoted.

## 19. Owner-directed milestone-gate change — 27 December 2026

The project owner has directed that the remaining M12 acceptance items no longer act as a hard stop for later implementation milestones. M13 catalogue inventory, authoring and validation work may proceed against the existing nine canonical groups and their compatibility API while M12 remains open.

This is a sequencing decision, not an acceptance claim. The M12 target stores remain staged; unresolved place names remain unresolved; the paused Batch 4 travel survey stays paused; and no unsupported place IDs, assignments, event/day links, route geometry or coordinates are created. The legacy production stores remain authoritative until each affected consumer has exact parity evidence. Runtime migration, canonical factual promotion, release and final acceptance still require their own evidence.

The exact branch head before this decision, `ce9b05a04c503ecb3b56f3d31752ed247c72941b`, passed QA baseline run [#52111343811](https://github.com/ilyaminineli/jihanki-site/actions/runs/52111343811) and Archive/Browser run [#52111343708](https://github.com/ilyaminineli/jihanki-site/actions/runs/52111343708). Those workflows validate that head only; they do not convert outstanding owner or consumer-parity criteria into passed acceptance.
