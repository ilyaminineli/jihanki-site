# JIHANKI — Atlas of Traces / Navigation Design

**Status:** Owner-approved direction; first implementation slice  
**Date:** 7 December 2026  
**Working branch:** `game-design` only  
**Application:** Existing JIHANKI cabinet in `index.html`  
**Scope:** A unified, evidence-aware archive navigation surface over the existing archive, geography, relationship, temporal and trail systems.

## 1. Intent

JIHANKI should feel like one living archive whose structure changes with the visitor's question. It should not present several nearly identical maps as though they describe the same kind of relationship.

The Atlas is one machine-owned CRT panel with four complementary perspectives:

- **Territory — Where:** geographic anchors, named places, their archive records and explicitly authored geographic relationships.
- **Constellations — What belongs together:** one selected archive record and its direct, source-defined record relationships. Connections are readable labelled rows, not an unexplained force graph.
- **Chronicle — When:** the existing precision-aware timeline, retaining the distinction between minute/day/month/year/undated records.
- **Trajectories — How a journey or sequence unfolds:** authored trails, descriptions, ordered stops, stages and linked media. This view does not imply exact path geometry.

The visitor can move between perspectives without leaving the Atlas. The canonical archive record remains the thing being explored; the lenses are projections over existing data, not four separate stores.

## 2. Current source model and constraints

The current application already has the relevant owners:

- `JIHANKI_ARCHIVE_CATALOGUE` / `JIHANKI_ARCHIVE` owns canonical archive records and stable record IDs.
- `JIHANKI_GEOGRAPHY` owns the existing place index, record-to-place lookup and place entries.
- `JIHANKI_RELATIONSHIPS.links(record)` exposes curated and metadata record links.
- `JIHANKI_RELATIONSHIPS.placeEdges()` exposes typed place-to-place relationships.
- `JIHANKI_TEMPORAL` owns date parsing, precision and chronology rendering.
- `JIHANKI_RELATIONSHIPS.trails()` provides the existing curated journey/sequence records.
- `JIHANKI_MAP` owns the existing geographic artwork, anchors, pan/zoom and place interactions.

Keep those owners. This first slice is a visitor-facing projection and navigation adapter only. It does not create an alternate coordinate database, duplicate the archive catalogue, move event or document bodies, add inferred relationships, or redefine canonical facts. M11/M12 evidence and schema gates remain authoritative.

## 3. Relationship semantics

The interface must keep different relationship domains visibly separate:

1. Record-to-record relationships appear in Constellations with their existing `label` and `kind`. The interface must not invent direction, chronology, certainty, evidence or a stronger epistemic classification that is absent from the current source.
2. Place-to-place relationships appear only in the selected place's geographic context, with their existing `label` and `kind`. They are not drawn as unexplained edges across the whole map.
3. A record's place memberships are shown as a locational index, not as proof that the record is related to every other record at that place.
4. Trail stops are presented in authored order. The Atlas does not draw route lines, infer travel geometry, distances, durations or transfers.

When a record edge has only the generic `related-record` kind, explain that the source does not specify a more precise relationship. Unknown or missing data remains unknown.

## 4. Experience and layout

- Keep the existing cabinet, CRT, eight physical controls and machine-owned artifact window.
- The Atlas has one compact four-item lens navigation: Territory, Constellations, Chronicle, Trajectories.
- The selected lens remains in the same CRT panel; switching lenses must not navigate the browser or create a second app shell.
- Territory embeds the existing geographic map in geography-only mode, without the legacy Places/Memory/Trails/Pins switcher. The map's place anchors, index, zoom and pan remain owned by `JIHANKI_MAP`.
- Constellations starts with a searchable list of records that have relationships. Selecting a record reveals its direct record relationships as labelled rows and separately lists its known place memberships. Selecting a connected record makes it the new centre.
- A source-record action opens the canonical record viewer and inserts a contextual **BACK TO ATLAS** action. It restores the previous lens and selection; the ordinary close/X action retains its existing semantics.
- Chronicle reuses `JIHANKI_TEMPORAL.render()` and its existing Back-to-Timeline behavior. Its map shortcut returns to Atlas / Territory.
- Trajectories lists the existing trail objects. Each detail shows its authored description, stages, ordered stops and linked media. Stops link to Territory; media opens canonical records with Back to Atlas.

## 5. Non-goals

- No canonical schema migration or new production geography registry.
- No automatic graph inference, force-directed relationship visualisation or shared-place edge generation.
- No route geometry, GPS tracks, distance/duration estimates or new map coordinates.
- No rewrite of the existing event/day/document model.
- No new game engine, second page, separate application or replacement of the physical eight-action control system.
- No broad archive content correction or editorial promotion of uncertain facts.

## 6. Acceptance

1. One Atlas panel exposes all four lenses and switches within the same CRT.
2. Territory shows the existing geographic map without the duplicate legacy mode selector.
3. Constellations shows explicit record relationships with both human-readable label and relationship kind; generic links are identified as generic.
4. Place memberships and place-to-place edges are not presented as record relationships.
5. Chronicle retains the existing date precision treatment and record-opening behavior.
6. Trajectories show ordered stops and their source-authored context, with no speculative lines.
7. Atlas-to-record navigation has a local Back to Atlas path restoring the previous lens and selection; X remains a close action.
8. Empty, partial and unresolved data render safely without fabricating entities or edges.
9. Existing IDs, record data, place data, record relationships, place relationships and trail data remain unchanged.
10. Tests and desktop/mobile browser QA run against the exact `game-design` head. No merge or production deployment is included.
