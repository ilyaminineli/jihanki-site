# M12 — Event, Day, Place and Route Architecture Contract

**Status:** APPROVED ARCHITECTURAL BASELINE — 20 December 2026. Canonical-data migration and M12 acceptance remain gated.  
**Repository:** `ilyaminineli/jihanki-site`  
**Locked branch:** `game-design` only  
**Authority:** Project-owner direction to settle the architecture before migration; Integration Coordinator records this contract.  
**Scope:** Target model, invariants, compatibility boundary, validation and migration order. This document does not migrate data or authorize factual promotion.

## 1. Decision and non-goals

Adopt the model in this document as the target M12 contract. It resolves the previous proposal's open choices:

1. Places have manually assigned, immutable IDs. Names and aliases are labels, never identity.
2. A place assignment is a separate evidence-bearing claim connecting a record, event, day chapter or route stop to a place. It carries its own role, spatial precision, truth layer and review status.
3. Raw GPS/EXIF observations are preserved independently from place assignments. A coordinate is not proof of a venue, event or camera position.
4. Event dates use a tagged point / period / interval / unknown union. Intervals have inclusive, source-supported endpoints. Month-only and year-only values remain periods, not fabricated ranges.
5. Day chapters remain canonical documents. Events reference day-chapter document IDs many-to-many; reverse day-to-event lookup is generated from the event graph.
6. Routes are ordered stops, optional individually evidenced segments, and optional measured geometry on each segment. A stop sequence never implies a line.

This is an architecture decision, not M12 acceptance. The existing data stays authoritative until a separately reviewed migration has parity evidence. It does not authorize new place identities, date corrections, inferred day links, route geometry, visitor-facing features or changes to the archive's truth layer.

**Out of scope:** changing canonical archive facts; resolving the outstanding M11 owner-confirmation queue; bulk slugging existing place names; editing runtime geography or chronology; creating a CMS/backend; changing game mechanics; or replacing existing IDs.

## 2. Canonical ownership and target source files

Keep the existing archive/document ownership boundaries. The target relationship layer is:

Target module exports and schema versions are fixed as follows:

| File                                          | Target export                                                                             | Target version |
| --------------------------------------------- | ----------------------------------------------------------------------------------------- | -------------- |
| `data/relationships/places.js`                | `JIHANKI_RELATIONSHIP_DATA.placeEntities = { schemaVersion: 1, places: [] }`              | 1              |
| `data/relationships/place-assignments.js`     | `JIHANKI_RELATIONSHIP_DATA.placeAssignments = { schemaVersion: 1, assignments: [] }`      | 1              |
| `data/relationships/location-observations.js` | `JIHANKI_RELATIONSHIP_DATA.locationObservations = { schemaVersion: 1, observations: [] }` | 1              |
| `data/relationships/events.js`                | `JIHANKI_EVENT_DATA = { schemaVersion: 3, events: [] }`                                   | 3              |
| `data/relationships/place-links.js`           | `JIHANKI_RELATIONSHIP_DATA.placeLinkGraph = { schemaVersion: 2, links: [] }`              | 2              |
| `data/relationships/trails.js`                | `JIHANKI_RELATIONSHIP_DATA.routeGraph = { schemaVersion: 2, routes: [] }`                 | 2              |

During transition, the compatibility adapter may continue publishing the existing `JIHANKI_RELATIONSHIP_DATA.placeLinks` and `JIHANKI_RELATIONSHIP_DATA.trails` arrays and legacy `JIHANKI_EVENT_DATA` projections for unchanged consumers. Canonical target stores and generated compatibility projections must have one-way ownership; never edit both sides.

| Concern                             | Canonical owner after the staged migration                         | Rule                                                                                                       |
| ----------------------------------- | ------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------- |
| Archive/media records               | `data/archive/collections/*.js`                                    | Stable record IDs and media provenance remain authoritative.                                               |
| Day, journey and event-memory prose | `data/events/`, `data/documents/`, `data/events/index.json`        | Bodies/manifests remain canonical; indexes remain generated projections.                                   |
| Event occurrences                   | `data/relationships/events.js`                                     | Event IDs, event dates, source/document references and day-chapter links. Target event contract version 3. |
| Place entities                      | `data/relationships/places.js`                                     | Stable identity, canonical names, aliases, entity kind and optional supported map anchor.                  |
| Place assignments                   | `data/relationships/place-assignments.js`                          | The only target source for reviewed subject-to-place claims.                                               |
| Raw location observations           | `data/relationships/location-observations.js`                      | Immutable source observations, never silently promoted to place assignments.                               |
| Place-to-place edges                | `data/relationships/place-links.js`                                | Target endpoints are stable place IDs; edges remain typed and evidence-bearing where needed.               |
| Routes and route stops              | `data/relationships/trails.js`                                     | Target stop/segment model; existing trail IDs are retained.                                                |
| Public geography / chronology       | Existing `js/geography.js`, `js/temporal.js` and their public APIs | Read models/adapters, not new factual stores.                                                              |

The new relationship files use the repository's existing `window.JIHANKI_RELATIONSHIP_DATA` namespace and explicit `schemaVersion` values. They are not created in this architecture-only step.

The target is one canonical graph, not a collection of mirrored stores. Any reverse index, display-name list, map projection, date index or legacy shape is generated from the canonical owners above.

## 3. Place identity

### 3.1 Place entity

A place entity names a geographical or built-world entity; it does not assert that a particular record or event occurred there.

Target shape:

```js
{
  id: "place-oishi-park",
  name: "Oishi Park",
  names: [
    { value: "大石公園", language: "ja", role: "alternate" }
  ],
  kind: "venue",
  disambiguation: "Park on the north shore of Lake Kawaguchi",
  status: "active",
  spatialAnchor: null
}
```

Normative rules:

- IDs use the manually assigned `place-<ascii-kebab-id>` namespace. They are immutable, unique and never reused. They are not generated from a display name during migration.
- `name` is the preferred visitor-facing label. `names` contains alternate, localized or historical labels with BCP 47 language tags where known. A label change does not change identity.
- `kind` is one of `country`, `region`, `administrative-area`, `city`, `locality`, `district`, `venue`, `site`, `natural-feature`, `transport-node` or `corridor`. Add a new kind only through a reviewed schema change.
- `disambiguation` distinguishes same-name entities; it is not a substitute for evidence.
- Entity `status` is `active`, `superseded` or `withdrawn`. A superseded entity retains its ID and declares `replacedByPlaceId`; it is not silently deleted or reused.
- `spatialAnchor`, when present, has `type: "Point"`, `coordinates: [longitude, latitude]`, `anchorKind: "representative" | "entrance" | "surveyed-point"` and resolvable evidence. It contains no guessed coordinate.
- Hierarchy and other place relationships belong in typed place links, not a second `parentId` hierarchy field.
- An alias may resolve to more than one place. Ambiguous alias resolution must return all candidates or ask for disambiguation; it must never select an arbitrary first match.
- Unidentified or merely suspected places do not receive a canonical place entity. A candidate assignment may reference a place entity only when the identity of that entity itself is established.

An optional `spatialAnchor` may be added only when the named entity's own position is supported. It is a GeoJSON `Point` using WGS 84 longitude/latitude order and includes `anchorKind` (`representative`, `entrance` or `surveyed-point`) and evidence references. A representative point must be labelled as representative; it is not a camera position or a surveyed boundary. No anchor is required to create a place entity.

## 4. Evidence-bearing place assignments

A place assignment is the claim that a subject relates to a place at a stated role and spatial precision. It is separate from both the place entity and raw GPS evidence.

Target shape:

```js
{
  id: "place-assignment-photo-example",
  subject: { type: "archive-record", id: "photo-example" },
  placeId: "place-oishi-park",
  role: "depicts",
  spatialPrecision: "venue",
  truthLayer: "documentary",
  status: "confirmed",
  evidence: [
    {
      source: { type: "document", id: "source-document-id" },
      supports: ["venue-identification"],
      provenance: "What this source establishes.",
      limitations: ["What it does not establish."]
    }
  ]
}
```

Allowed subject types:

- `archive-record`: `id` resolves to a canonical archive record.
- `event`: `id` resolves to an event occurrence.
- `day-chapter`: `id` resolves to a day-scoped travel-diary document.
- `route-stop`: subject contains both `routeId` and route-local `stopId`.

Allowed roles are `captured-at`, `depicts`, `event-venue`, `event-area`, `context-only`, `origin`, `destination` and `visited-stop`. Role describes the relationship; it does not determine precision.

`spatialPrecision` is one of `coordinate`, `site`, `venue`, `district`, `locality`, `city`, `region`, `country` or `unknown`. It is the granularity of the place claim, not GPS accuracy. Numerical GPS accuracy belongs to the observation.

`truthLayer` uses the repository vocabulary: `documentary`, `recollection`, `supported-inference`, `uncertain` or `interpretive`. `status` is independently one of `confirmed`, `candidate`, `unresolved` or `rejected`. Confirmed means reviewed at the stated scope; it does not erase a recollection or inference truth layer. Only assignments with both `status: "confirmed"` and `truthLayer: "documentary"` enter factual visitor map/search projections. Confirmed recollection and supported-inference assignments may appear only in explicitly attributed/qualified contextual surfaces; they are never silently relabelled documentary. Candidate and unresolved assignments do not enter factual projections. Rejected assignments remain review evidence only and are never projected as current locations. Interpretive assignments are never mixed into factual geography projections, even when their review status is confirmed; they may appear only in an explicitly interpretive context.

Each evidence item must point to a canonical record, document or location-observation ID and state what it supports. Evidence limitations are first-class, not optional editorial decoration. Free-text provenance without a resolvable source is insufficient for a confirmed assignment.

A subject may have several assignments to distinct places or roles. Do not collapse a venue, district and region into one broad string or infer a stronger assignment from a weaker one.

## 5. Raw location observations

A location observation preserves what a source actually recorded. It is not a place assignment.

Target shape:

```js
{
  id: "location-observation-photo-example-exif",
  subject: { type: "archive-record", id: "photo-example" },
  kind: "exif-gps",
  latitude: 35.0,
  longitude: 138.0,
  altitudeMeters: null,
  horizontalAccuracyMeters: null,
  captureTime: null,
  source: {
    artifactId: "reviewed-export-id",
    rowKey: "photo-example",
    path: "source/export/path.csv",
    extractor: "tool-and-version"
  },
  rawValues: {
    latitude: "original source representation",
    longitude: "original source representation"
  }
}
```

- `subject` is typed as `archive-record`, `route-segment` (with `routeId` and `segmentId`) or `source-artifact`; it identifies what the observation measures without assuming every track point came from a photograph. Supported observation kinds are `exif-gps`, `track-point` and `surveyed-point`.
- Preserve original values and units, including null/missing values. Numeric values are stored without rounding; `rawValues.latitude` and `rawValues.longitude` are required and preserve the source representation when available. When a source genuinely omits either value, retain an explicit `null` rather than dropping the key.
- Latitude and longitude are separate named fields in observations. GeoJSON geometry uses the required `[longitude, latitude]` order.
- `altitudeMeters` and `horizontalAccuracyMeters` are optional observations; do not synthesize them.
- `captureTime` is a typed date claim with `media-capture` semantics, not an event date.
- `source` identifies the export/media/source artifact, a non-empty `rowKey` (or equivalent stable locator), and its repository/source `path`. `extractor` records the extraction tool/version. These provenance fields are required by the schema validator.
- Reconciliation may flag an observation as suspect or conflicting in review documentation, but must not overwrite the source observation. Corrections require an explicit source-backed replacement record and an audit trail.

A GPS observation can support a candidate assignment but does not alone prove venue identity, event membership, the photographer's exact position or a route. Camera location and depicted location are different roles.

## 6. Date claim union

All event, capture, filename, inscription, document and import dates are typed claims. The target event schema version 3 uses a tagged `date` object:

### Point

```js
{
  kind: "point",
  value: "2026-08-15",
  precision: "day",
  semantics: "event-occurrence",
  truthLayer: "documentary",
  status: "confirmed",
  evidence: [{ source: { type: "document", id: "event-source-id" }, supports: ["event-date"] }]
}
```

### Period

```js
{
  kind: "period",
  value: "2026-08",
  precision: "month",
  semantics: "event-occurrence",
  truthLayer: "recollection",
  status: "confirmed",
  evidence: [{ source: { type: "document", id: "journey-source-id" }, supports: ["month-of-journey"] }]
}
```

### Interval

```js
{
  kind: "interval",
  start: { value: "2026-08-15", precision: "day" },
  end: { value: "2026-08-16", precision: "day" },
  endpoints: "inclusive",
  semantics: "event-occurrence",
  truthLayer: "documentary",
  status: "confirmed",
  evidence: [{ source: { type: "document", id: "event-source-id" }, supports: ["event-span"] }]
}
```

### Unknown

```js
{
  kind: "unknown",
  reason: "The available sources do not establish a date.",
  semantics: "event-occurrence",
  truthLayer: "uncertain",
  status: "unresolved",
  evidence: []
}
```

Normative rules:

- `precision` is `minute`, `day`, `month` or `year`. A point value must match its precision: `YYYY-MM-DDTHH:mm`, `YYYY-MM-DD`, `YYYY-MM` or `YYYY`. A timezone offset is included only when the source establishes it. Never default to UTC, midnight or a blanket offset.
- A period is used when the source supports a calendar month or year but not exact endpoints. A month/year period must not be expanded into a fabricated interval.
- An interval is used only when both endpoints are source-supported. Both endpoints carry their own precision; `endpoints: "inclusive"` is mandatory. A day-precision end includes the entire named day. Minute-precision endpoints with explicit offsets are compared as instants; if only one minute endpoint has an offset, validation rejects the mixed timezone basis rather than guessing. If only one bound is known, retain a point/period or unknown claim with an explicit limitation; do not invent the other bound.
- `semantics` is one of `event-occurrence`, `media-capture`, `filename-label`, `inscription`, `document-authored` or `imported`. A source value keeps its original semantic role even when it conflicts with another date claim.
- `truthLayer`, `status` and `evidence` follow the place-assignment rules. An unknown claim has no `value`, `start` or `end`.
- Event date means when the occurrence happened. It is not a proxy for media capture, file naming, inscription or import. Conflicts remain separate claims with their own semantics and source references; do not choose a winner by precedence or silently rewrite a filename.
- Existing `sourceDateConflict` data remains intact during transition. A later migration may normalize it into explicit competing claims only with parity tests preserving both original values.

## 7. Day chapters and many-to-many event relationships

A day chapter is a canonical `travel-diary` source document explicitly scoped to one calendar day. During migration, each source body gains `temporalScope: "day"` or `temporalScope: "journey"`; a day-scoped body must have a day-precision date and keep its existing stable document ID. The document-index builder projects this field into `data/events/index.json`, whose generated schema advances from version 1 to version 2. Never hand-edit the generated event index. A journey-scoped travel-diary may have month precision or a source-supported interval and is not a day chapter. `event-memory` documents describe event occurrences and are not day chapters.

- Events retain stable event IDs and can reference zero or more day-chapter document IDs through the target `dayChapterIds` field in event schema version 3. A transitional adapter maps this to the current `dailyChapterIds` property.
- A day chapter may be referenced by many event occurrences. An event may reference multiple day chapters. Neither side is limited to one-to-one.
- Event `sourceIds` continue to reference canonical archive records. Event `documentIds` continue to reference supporting event, journey and other documents. Neither field is repurposed as day membership.
- Day-to-event lookup is generated from the canonical event relationships. Do not maintain a second manually edited event list on day documents or create duplicate prose.
- A day with no dedicated chapter remains without one. Do not synthesize a day document merely to satisfy a relationship.
- A journey document can support an event without being listed as a day chapter. For example, the existing month-level August road-journey account remains journey context, not a pair of invented daily chapters.

## 8. Route model: stops, segments and measured geometry

Existing trail IDs are retained. The target trail schema uses an ordered stop list, optional segments and optional measured geometry per segment:

```js
{
  id: "kansai-road-loop",
  title: "KAWAGUCHIKO — KYOTO — OSAKA — KAWAGUCHIKO",
  date: { /* typed date claim */ },
  mode: "car",
  evidence: [ /* route-sequence evidence */ ],
  stops: [
    { id: "stop-01", order: 1, placeAssignmentId: "assignment-origin", role: "origin" },
    { id: "stop-02", order: 2, placeAssignmentId: "assignment-kyoto", role: "visit" },
    { id: "stop-03", order: 3, placeAssignmentId: "assignment-osaka", role: "visit" },
    { id: "stop-04", order: 4, placeAssignmentId: "assignment-return", role: "destination" }
  ],
  segments: []
}
```

- Every stop has a route-local stable `id`, unique integer `order`, role (`origin`, `visit`, `transfer` or `destination`) and a `placeAssignmentId`. Repeated visits to the same physical place use distinct stop IDs.
- A sequence-only route has ordered stops plus route-level evidence and no segments. This is a valid route and may describe an itinerary, recollection or transfer sequence. It does not imply road, path, timetable, distance or geometry.
- A segment has its own stable ID, order, `fromStopId`, `toStopId`, mode, evidence and limitations. Segments are optional and independently supported; do not infer a continuous route from adjacent stops.
- A segment may include a measured geometry only when supported by a GPS track or other source that actually establishes that line. The geometry shape is `{ type: "LineString", coordinates: [[longitude, latitude], ...], sourceObservationIds: [...], coverage: "complete" | "partial", limitations: [...] }`. `coverage` and `limitations` are required. Coordinates follow RFC 7946 WGS 84 order `[longitude, latitude]`; every referenced observation must resolve, and each geometry coordinate must match a referenced source observation. Unsupported intermediate points cannot be interpolated into the stored line. Use separate ordered segments for discontinuous or partially observed paths; do not bridge gaps.
- Route map lines are derived only from valid segment geometry. Stop pins may be shown without a line. A sequence or pair of place pins is never enough to draw a connecting line. The legacy `mapLine` boolean is a compatibility projection, not source evidence; after migration it is derived from the presence of qualifying geometry and never authored as an independent truth.
- Evidence on a stop assignment establishes that the route includes that named stop; evidence on a segment establishes the transition between its endpoints. Evidence at route level may establish order, but does not automatically establish every segment's path.

## 9. Place links

Place-to-place edges use `fromPlaceId` and `toPlaceId` in the target schema. Keep `kind`, visitor label, evidence, provenance and limitations. The meaning of an edge is directional unless its kind is explicitly defined as symmetric; never infer an inverse edge merely because a relation seems reciprocal. Place links express relationships between place entities, while place assignments express a subject's association with a place. Do not use one to substitute for the other.

## 10. Compatibility and migration boundary

The following current structures remain authoritative until a migration is separately approved and accepted:

- event `schemaVersion: 2`, including `placeIds`, `dailyChapterIds`, `sourceIds`, `documentIds` and `sourceDateConflict`;
- name-based place endpoints in `data/relationships/place-links.js`;
- name-based route `stops`, evidence `placeIds` and legacy `mapLine` in `data/relationships/trails.js`;
- archive `metadata.locations` and the supplemental name mapping in `js/geography.js`.

During migration, these become compatibility inputs/outputs only. The new place registry, assignment and observation records become the target authority. A read-only adapter resolves stable IDs to display labels and emits the exact legacy geography/event/trail projection expected by existing callers. Do not run two independently authored canonical location stores.

No change in this architecture step is made to `metadata.locations`, the geography mapping, place links, event rows, trails, EXIF exports, generated indexes, media files or runtime behavior.

## 11. Required contract validation

Before the first canonical migration, add automated schema and relationship tests for:

1. Unique immutable place IDs, name/alias normalization, ambiguity reporting, parent/edge cycles where relevant and invalid place references.
2. Place-assignment subject resolution, role and spatial-precision enums, evidence-source resolution, truth-layer/status separation and exclusion of candidate/unresolved/rejected assignments from factual projections.
3. Observation bounds/units, raw-value preservation, coordinate order at GeoJSON boundaries, and no implicit observation-to-assignment promotion.
4. Point/period/interval/unknown date variants, precision/value agreement, inclusive interval endpoints, semantic separation, timezone preservation and retention of conflicting source values.
5. Day-chapter discriminator and precision, one-day/many-events, one-event/many-day-chapters, and generated reverse lookup without duplicated ownership.
6. Route stop uniqueness/order, place-assignment references, segment endpoint/order validity, segment evidence, geometry coordinates/source observations and the rule that sequence-only routes never render a line.
7. Legacy projection parity for current geography, event evidence, place links, trails, chronology, Memory Map, event reader and all existing consumers.

Fixtures must include both positive and negative cases. In particular, the tests must prove that an unsupported location stays unknown, an unresolved alias is not selected automatically, an interval is not inferred from a period, and a sequence-only route does not draw a line.

## 12. Implementation order and acceptance gates

1. **M11 evidence gate:** finish or explicitly leave unknown the owner questions relevant to the chosen pilot. The full M11 human/device/assistive/audio/owner gates remain separate.
2. **Schema-only implementation:** add versioned schemas/validators and synthetic fixtures. Do not change production source data or visitor behavior in this step.
3. **Place registry pilot:** choose one fully source-reviewed cluster; manually assign IDs; add entities, assignments, observation references and place links. No automatic slug migration.
4. **Read-only compatibility adapter:** project the pilot back to the exact current name-based geography/events/trails interface. Compare field-for-field output and existing visitor projections.
5. **Bounded data migration:** move only the approved pilot after parity passes; keep legacy fields until every consumer and generated index has parity evidence.
6. **Expansion:** migrate additional clusters incrementally only after source review, owner decision and exact-head validation.
7. **Retirement:** remove legacy names/maps only in a separate reviewed milestone after all callers have migrated. No adapter removal is implied by M12.

M12 may be accepted only when the approved schemas and tests exist, one bounded pilot has source/owner approval and parity evidence, existing chronology/map/event/archive behavior remains intact, and the M11 dependencies relevant to that pilot are satisfied. This contract alone does not satisfy those gates.

## 13. Explicit decisions now settled

| Decision              | Contract                                                                                                   |
| --------------------- | ---------------------------------------------------------------------------------------------------------- |
| Place identity        | Manual immutable `place-<slug>` IDs; names/aliases are labels.                                             |
| Place associations    | Separate evidence-bearing assignment records with subject, role, precision, truth layer and review status. |
| GPS and place claims  | Immutable observations are distinct from assignments; no automatic promotion.                              |
| Date shape            | Tagged point, period, interval or unknown; inclusive supported interval bounds.                            |
| Date meaning          | Required semantic role and evidence; conflicting source values remain separate.                            |
| Day/event cardinality | Many-to-many through event-to-day-chapter document references; reverse lookup generated.                   |
| Day vs journey        | Day-scoped travel diaries and journey-scoped documents are explicitly distinguished.                       |
| Route shape           | Ordered stops; optional evidenced segments; optional measured geometry per segment.                        |
| Map lines             | Drawn only from qualifying measured segment geometry; never from stop order alone.                         |
| Compatibility         | Existing v2/name-based structures remain until adapter parity and staged migration.                        |
| Data migration        | Separate approval and acceptance after M11 source review; not part of this architecture decision.          |
