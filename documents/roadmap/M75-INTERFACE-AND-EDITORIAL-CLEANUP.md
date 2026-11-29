# M75: Interface and Editorial Cleanup

**Status:** In progress on `redesign/physical-archive-refinement-2026-11`.

## Goal

Make the existing archive feel authored and coherent. Remove generic interface patterns and repeated explanation without replacing the machine, changing archive material or adding features.

## Work

- **Home sound:** Keep one 34 by 34 square toggle between My Collection and Sound Lab. Preserve a 44 CSS-pixel touch target. Do not place it over primary navigation.
- **Map return:** Preserve the map snapshot when opening a location. Keep Back to Map / Expedition visible in location and record views. X closes the current record; it must not destroy the return path.
- **Hierarchy:** Give each view one clear primary element. Reduce competing headings, duplicate captions, uppercase technical labels and decorative separators. Keep metadata short and show values without redundant prefixes.
- **Shared patterns:** Reuse the same type, spacing, border and focus rules for similar controls and metadata. Keep distinctive layouts where the content needs them.
- **Sound Lab and Memory Map:** Use sentence case for interface controls and short instructions. Keep relationship and location-precision distinctions visible. Remove duplicate explanations around the map and listening controls.
- **Documentation and code:** Keep the README, design guide, runtime overview and milestone index focused on their separate jobs. Comments explain non-obvious behaviour or constraints; they do not repeat the next line of code or narrate routine changes.

## Preservation

These changes apply to generated interface copy and presentation only. Do not rewrite archive titles, first-person notes, dates, locations, authorship, provenance, source descriptions or original media. Keep technical comments where they explain geometry, browser behaviour, accessibility or data integrity.

## Acceptance

- Sound is centred between the two secondary home actions and never overlays the primary row.
- Memory Map to a location to a record to X retains the map-return action; the action restores the saved map mode and viewport.
- Chronology, Collection, Sound Lab and Memory Map use concise labels, one clear hierarchy and only useful explanatory copy.
- Similar controls and metadata use shared visual rules without flattening every view into the same template.
- Documentation has one clear source for each topic; code comments add information rather than repetition.
- Archive, media-manifest, interface and JavaScript syntax checks pass.

## Manual review

Check desktop Chrome and Firefox, iOS Safari, Android Chrome, keyboard focus, sound playback, map pan and zoom, location and record return paths, and small-screen overflow. Do not mark these checks complete based on CI alone.
