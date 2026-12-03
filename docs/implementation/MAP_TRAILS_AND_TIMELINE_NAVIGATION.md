# JIHANKI map, Trails and Timeline navigation

Status: UX direction and first implementation pass  
Target branch: `game-design`  
Scope: existing JIHANKI application; no new standalone game or replacement map.

## Preserve the existing vocabulary

Do not rename the current map, Places, Memory, Trails, or Pins. These are distinct views within the existing map experience.

## Intended responsibilities

### Places
The geographic index of named places and approximate map anchors. It answers: **where are the archive's places?** It may show place markers and counts. It should not draw a general relationship network merely because two places are connected in the archive.

### Memory
The geographic relationship view. It answers: **how are remembered places related?** Show only documented geographic relationships (for example, containment, proximity, outlook, or transit context) with a legible legend. This view may share the same geographic base and place anchors as Places; its difference must be the relationship overlay and explanation, not a duplicate directory with a different title.

### Trails
Journeys and travel sequences, not the entire place index and not the general relationship graph. It answers: **which documented trip or path connects these stops, and in what order?**

A Trail should have:
- a clear route title and short description;
- ordered stops;
- associated dates or date range only when supported;
- linked field photographs and archive records;
- an explicit evidence/status distinction, such as confirmed journey, approximate sequence, or visit sequence;
- an Open on Map action.

Draw a route line only when the sequence supports it. Do not imply a precise road, walking path, GPS track, duration, or transfer where the archive does not establish one. A visit sequence can remain an ordered list without a plotted line. The existing Kawaguchiko — Kyoto — Osaka — Kawaguchiko car journey is an example of a documented multi-stop journey suitable for a route overview; it is not a licence to invent exact road geometry.

## Avoiding duplicated maps

Places and Memory can share the same map artboard, geographic anchors, pan/zoom behaviour, and place index. They must not communicate the same thing:
- Places: markers and place catalogue, no relationship lines.
- Memory: relationship lines with a relationship-specific legend and explanation.
- Trails: selected journey sequence and only its supported route representation.
- Pins: source links retained as source references, including unnamed pins.

The current map renderer already separates these modes at data level. The first implementation pass adds an explanatory sentence below the mode selector so the distinction is visible instead of implicit. This does not rename any view or change the underlying data.

## Trail discovery and route selection

The Trails view should make route selection explicit. Present a compact Trail Index before or alongside route details. Selecting an entry should focus that route's overview and its stop sequence, rather than requiring the visitor to infer that cities in the general place index are route selectors.

A route detail should expose its stops in order and a clear Open on Map action. If several routes share a city, selecting the city must not silently choose one route; the user should choose the intended journey.

## Timeline record return

When a record is opened from Archive Timeline, provide a contextual **BACK TO TIMELINE** action inside the record viewer. It should restore:
- the timeline view rather than the machine home screen;
- the previous scroll position;
- the previously expanded year/month context;
- the selected record's place in the list where practical.

This is distinct from the existing X/close action. X retains its current close semantics. Back is a contextual navigation action.

The return context should be captured only when opening a record from the timeline, and cleared when the user deliberately leaves that navigation flow. It must not interfere with map-to-record or other artifact-opening paths.

## Acceptance criteria

1. No existing map or mode is renamed.
2. Places and Memory share geographic context but have visibly distinct purposes and overlays.
3. Places does not display the Memory relationship network.
4. Memory explains what its lines mean and does not imply that every association is a route.
5. Trails presents journeys as selectable objects, not merely city pins.
6. Route lines are only drawn when supported by the record; unsupported sequences remain ordered stops.
7. Timeline Back restores the prior Timeline position and expanded context.
8. X continues to close the artifact as before.
9. Existing archive records, relationships, and trail IDs remain canonical; no duplicate route or place records are created.
10. All work remains on `game-design`; do not merge to `main` or publish/deploy as part of this task.

## Implementation notes

The first code pass in `js/map.js` adds mode-specific explanatory copy:
- Places describes the geographic index.
- Memory describes the relationship overlay.
- Trails describes ordered documented journeys and warns that lines are not GPS tracks.
- Pins explains the preservation of source links.

The next implementation pass should add a compact Trail Index with direct route selection, then add the Timeline return-context state in the artifact controller. Those changes should be tested in the actual small-screen interface, including scroll restoration and keyboard focus.
