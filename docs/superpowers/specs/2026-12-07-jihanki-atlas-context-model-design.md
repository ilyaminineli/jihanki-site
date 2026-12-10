# JIHANKI — Atlas of Traces / Contextual Archive Navigation

**Status:** Owner-approved implementation direction, 7 December 2026  
**Branch:** `game-design` only  
**Scope:** Reconcile the existing Atlas lenses with the canonical archive and typed relationship source. This is an incremental implementation; it does not approve a new place/event data migration.

## Intent

JIHANKI should behave as one living archive whose different structures become visible according to what a visitor is investigating. The visitor must be able to move between geographical, relational, temporal and journey context without being presented with several interchangeable maps or losing the record that brought them there.

The existing `js/atlas.js` and `css/atlas.css` already define four perspectives. The implementation will strengthen their shared context and make the relationship semantics legible rather than creating another navigation module.

## Goals

- Keep one Atlas shell inside the existing JIHANKI cabinet.
- Preserve four distinct questions: Territory (where), Constellations (what is connected), Chronicle (what date is recorded), and Trajectories (what sequence is authored).
- Show a source-defined relationship as an explicit connection between two canonical record endpoints, with its authored label, kind, direction and data origin.
- Distinguish directed curated links from `metadata.related` associations whose relation type and semantic direction are not specified.
- Preserve a selected record/place/journey context while moving between Atlas perspectives.
- Make date and journey limitations visible: a catalogue `date` field is not automatically an event or capture date; ordered stops are not route geometry.
- Keep place membership separate from record-to-record relationships.

## Non-goals and anti-goals

- No force-directed graph, decorative lines or visually implied connections without source data.
- No relation inferred from shared locations, nearby coordinates, date proximity, subject similarity or co-occurrence.
- No coordinates, places, event dates, route segments, evidence statements or provenance fields fabricated to fill gaps.
- No new canonical place/event registry or bulk edits to `data/relationships/**`.
- No second application, map module, archive catalogue or relationship graph.
- No change to the cabinet geometry, eight archive bays, stable archive IDs or source media paths.

## Existing source boundaries

- `js/geography.js` and `js/map.js` own the geographic index and its map projection.
- `data/relationships/record-links.js` owns curated record-to-record links.
- `data/relationships/place-links.js` owns authored place-to-place relationships.
- `data/relationships/trails.js` owns authored ordered sequences.
- `js/relationships.js` is the read/query facade over those sources and `metadata.related`.
- `js/temporal.js` renders the existing date index from each record's current `date` field and preserves date precision.
- `js/atlas.js` composes these source-owned systems; `js/machine.js` owns cabinet navigation and Back/return context.

These responsibilities remain in place.

## Approaches considered

1. **Replace the map pages independently.** Rejected: it would produce another layer over the same ambiguous data and duplicate the current Atlas.
2. **Build one new graph/map as the master interface.** Rejected: a single spatial metaphor cannot faithfully represent containment, proximity, authored record links, time and ordered visits.
3. **Strengthen the existing multi-lens Atlas with a shared focus and source-oriented relationship threads.** Chosen: it reuses the four existing domains, preserves their owners, makes uncertainty visible and avoids a second data model.

## Interaction decisions

- Lens changes keep the active focus record and relevant place/journey selection when a visitor is already inside the Atlas.
- Constellations displays the exact relationship endpoints. A curated link is labelled as outgoing or incoming relative to the focused record; an untyped `metadata.related` association is shown without a directional arrow and explicitly says that type/direction are unspecified.
- Every connected record remains independently openable. Returning from a source record restores the prior Atlas lens and scroll position.
- Territory remains the only geographic map. A record's place memberships are shown as locational context, not evidence of an event or record relationship.
- Chronicle explicitly identifies the catalogue `date` field and reuses the existing precision-aware timeline. It does not recast that field as capture time or event occurrence.
- Trajectories uses only authored stop order and direct `photoIds` references. It does not draw a route or infer that a record belongs to a journey merely because it shares a place.

## Acceptance

1. The relationship API exposes endpoint IDs, relation direction and origin without changing existing `id`, `item`, `kind` or `label` consumers.
2. Constellations visually distinguishes outgoing, incoming and direction-unspecified relationships; endpoint labels and exact authored relationship labels remain visible.
3. Empty or unresolved relationship data produces an explicit empty state, not generated links.
4. Switching lenses preserves the current Atlas focus; Home/open-from-outside behavior starts without stale focus.
5. Territory shows place membership separately from record connections.
6. Chronicle and Trajectories state exactly what their source data represents and what it does not establish.
7. Desktop and mobile browser QA verifies lens switching, source opening and return navigation.
