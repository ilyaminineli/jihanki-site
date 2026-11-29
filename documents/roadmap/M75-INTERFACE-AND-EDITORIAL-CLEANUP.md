# M75: Interface and Editorial Cleanup

**Status:** Complete on `redesign/physical-archive-refinement-2026-11`.

## Delivered

- Moved the 26 × 26 sound switch between My Collection and Sound Lab. Both home rows are 26px high; the switch retains a 44px touch target.
- Restored the Back to Map / Expedition action in location and record views. Closing a record preserves the map snapshot.
- Faded ambient sound to silence during foreground archive audio/video playback. The current panel level returns after pause, end, error, abort, source reset or close.
- Reduced repeated headings, uppercase micro-labels, duplicate captions and decorative separators in Chronology, Collection, Sound Lab and Memory Map.
- Shared metadata, divider and focus styling across related views.
- Simplified the README, design guide, runtime overview, research index and milestone records.
- Removed redundant CSS rules and comments that repeated adjacent code.

## Verification

Archive integrity, media manifest, interface regression checks and JavaScript syntax pass in GitHub Actions. The visitor confirmed the updated site behaviour works.

## Preservation

Archive titles, source descriptions, dates, place certainty, authorship, provenance and original media remain unchanged.
