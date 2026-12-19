# M12 — Event, Day, Place and Route Acceptance Review

**Status:** PARTIAL — current evidence model reviewed; full contract and owner gate remain open.  
**Branch:** `game-design` only.  
**Review source HEAD:** `217fe743d8ffc10729f821c05398a1975420ed15` (current production source and audio correction verified on this head; M12 canonical data unchanged).  
**Scope:** acceptance audit of the existing archive/event/geography/trail systems. This document does not create a new schema or promote unconfirmed places, dates or routes.

## 1. Decision

M12 is **not accepted yet**. The repository already has a useful typed evidence layer, but it does not yet satisfy the complete event/day/place/route contract. Keep the current data and projections intact while the outstanding M11 owner confirmations are collected. Do not create new place IDs, add route geometry, infer day links or rewrite archive dates to make the checklist appear complete.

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

1. Complete the relevant M11 owner-confirmation questions or explicitly record the unknowns as deferred; keep unresolved photos/clusters out of canonical place assignments.
2. Approve a schema contract for stable place identity rather than display-name-as-ID; define how day chapters, event occurrences and source records relate many-to-many.
3. Define a date shape that supports one-day and multi-day occurrences without collapsing event, capture, inscription or import dates; preserve precision, semantics, basis and status.
4. Define per-place spatial precision/provenance and distinguish raw GPS observations from a reviewed place assignment.
5. Decide whether a route is an ordered visit/transfer sequence, a set of typed segments, or a measured geometry. Only emit a map line for evidence-backed geometry; keep current unplotted trails unchanged until then.
6. Add contract tests for cardinality, typed references, date semantics, spatial precision and route evidence before changing canonical data. Pilot the accepted contract against one already-reviewed cluster; regenerate projections only from canonical sources.
7. Re-run exact-head archive, chronology, Memory Map, event-reader and desktop/mobile acceptance.

**Current disposition:** M12 remains **IN PROGRESS / NOT ACCEPTED**. The existing v2 event evidence and trail systems are a foundation, not a reason to skip the M11 owner gate or introduce a premature schema version.

## 7. Non-canonical contract proposal — owner review required

**Status: DRAFT / NOT APPROVED.** This section proposes a shape for the missing M12 contract using the current v2 event, geography and trail boundaries above. It is an architecture discussion only: no canonical IDs, records, source metadata, routes, projections, renderers or validators are changed by this proposal. Do not implement or migrate until the project owner approves the identity, date, spatial and route decisions and the relevant M11 source questions are resolved or explicitly deferred.

### 7.1 Separate identity from labels and observations

Introduce a stable place entity registry as the identity authority. A place entity should have an immutable ID, canonical display name, aliases, entity kind and optional parent-place reference. Display names and aliases are labels/search keys, not primary keys. Existing place-name strings in events, trails and place links remain a compatibility projection until parity and caller migration are proven; do not mint IDs merely by slugifying every current string.

A place assignment should be a separate evidence-bearing statement, not a field on the place entity itself. The proposed assignment record carries:

- a stable `placeId` and a role such as venue, locality, region, origin, destination or remembered stop;
- spatial precision, independently classified as coordinate, site/building, venue, district, city, region or unknown;
- an explicit review status such as confirmed, candidate, unresolved or rejected;
- evidence references, provenance and limitations supporting that particular assignment.

The assignment is the claim that a record/event/trail stop relates to a place at a stated precision. The place entity is only the thing being named. This allows two records to refer to the same place at different supported precisions without pretending that the weaker record has the stronger location evidence.

Raw GPS/EXIF observations must remain distinct from reviewed place assignments. Preserve source values and their extraction provenance as observations; never automatically convert a camera coordinate into a venue identity, nor use a venue-level recollection to fill a missing camera point. A missing or disputed observation remains missing/disputed.

### 7.2 Preserve the many-to-many day, event and source graph

Keep three reference domains distinct:

- day/journey chapter IDs resolve to `travel-diary` documents in `data/events/index.json`;
- event occurrence IDs resolve to the event entities in the event relationship model;
- source record IDs resolve to canonical archive/media records.

The current event-side `dailyChapterIds`, `sourceIds` and `documentIds` already point in the right conceptual direction. The contract should prove that one day can reference multiple event occurrences and one event can reference multiple day chapters, while one event can cite multiple source records/documents. Any reverse day-to-event lookup should be a generated projection from the canonical relationship graph, not a separately edited second truth. Contract fixtures must demonstrate both cardinality directions; the current two event records with empty `dailyChapterIds` do not prove this acceptance criterion.

### 7.3 Use a tagged date value, not an overloaded string

Retain the existing date dimensions — precision, semantics, basis and status — but define a tagged value shape that distinguishes:

- a single point date/time (`value`);
- a bounded interval (`start` and `end`, each retaining its own precision);
- a month/year period when that is all the source establishes;
- an unknown or deliberately unresolved date.

The exact property names and endpoint convention still require owner approval. An interval must state whether its endpoints are inclusive and whether the source supports both endpoints. Do not expand a month-only journey into guessed day dates, or turn an event association into a capture timestamp. Event date, camera capture time, inscription/written date, source filename time and import/ingestion time must remain separately typed by semantics and provenance; a conflict should be retained as a conflict, not silently resolved by precedence.

### 7.4 Make route meaning explicit before representing geometry

Keep an ordered visit/transfer sequence as a valid route object even when there is no measured line. Distinguish at least these route meanings:

1. **Sequence:** ordered named stops or places supported by a diary, ticket or recollection. It does not imply a road, footpath or transit geometry.
2. **Segment set:** individually evidenced transitions between two named endpoints, each with its own mode, ordering, evidence and limitations. A segment may still have no geometry.
3. **Measured geometry:** an actual GPS track or other source-backed line with coordinate provenance, precision and coverage limits.

Each stop/segment should retain its own evidence and spatial precision. Map-line rendering should require a qualifying geometry object with source provenance; a sequence alone must remain unplotted. Existing trails with `mapLine: false`, including `kansai-road-loop`, remain unchanged. The legacy boolean can be retained as a derived compatibility field during a future migration, not used as evidence that geometry exists.

### 7.5 Contract tests and migration order

Before touching canonical data, add tests for:

- stable place-ID uniqueness, alias resolution and rejection of unresolved IDs;
- one-day/many-events and one-event/many-days cardinality, with day IDs distinct from source record IDs;
- date value variants, partial precision, semantic separation and preservation of source conflicts;
- raw GPS observation versus reviewed place assignment, including unknown/candidate states;
- sequence/segment/geometry distinctions, stop order, evidence requirements and the rule that unmeasured sequences cannot draw a map line;
- compatibility projection parity for the existing event/place/trail data and unchanged archive/chronology/event-reader behavior.

Only after owner approval should a bounded pilot be chosen from an already reviewed source cluster. Build the read-only adapter and parity checks first; migrate no canonical data until every existing caller can consume the stable IDs and the old projections match. Re-run archive/reference, chronology, Memory Map, event-reader and desktop/mobile checks at the exact migration head.

### 7.6 Owner decisions required before implementation

1. Approve or revise the stable place-entity and evidence-bearing place-assignment separation, including the ID namespace and alias policy.
2. Approve the tagged date variants and the endpoint convention for bounded intervals.
3. Approve the spatial-precision vocabulary and the distinction between raw GPS observations and reviewed assignments.
4. Choose whether the route contract needs sequences only, typed segments, measured geometry, or all three as separate forms.
5. Select the first already-reviewed pilot only after the related M11 owner questions are answered or explicitly deferred.

Until these decisions are recorded, this draft is a review aid only. M12 remains **IN PROGRESS / NOT ACCEPTED** and the existing v2 data stays authoritative.
