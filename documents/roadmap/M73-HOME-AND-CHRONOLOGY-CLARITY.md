# M73 — Home and Chronology Clarity

**Status:** Implemented; the interface is being refined further in M74. Physical-device review remains manual.

## Goal

Make the home screen's sound control immediately discoverable and keep the Chronology panel focused on the archive index itself. Remove navigation that adds a daily game loop without improving access to the full catalogue.

## Decisions

### Home screen

- Keep Search, Memory Map and Chronology as the primary archive-discovery actions.
- Use a compact square sound tumbler beside the home message, outside the navigation flow.
- Keep the icon's mute state and `aria-pressed` value synchronized. Expose the state through the accessible label and tooltip.
- Keep My Collection and Sound Lab as secondary destinations.
- Remove Daily Rotation from the home screen and retire the feature. The archive remains available through its original categories, search, map and chronology.

### Chronology

- Keep Chronology as a date index of original archive records.
- Remove the redundant oversized `ARCHIVIO` wordmark and moving ticker. The viewer title already identifies the panel.
- Keep compact navigation for Map, Random Record and Jump to Timeline.
- Retain the record count, source-image count, dated and unplaced counts, year/month browsing, the Hourly Echo suggestion, and the unplaced-record section.
- Remove copy that refers to Daily Rotation. Do not rewrite record dates, catalogue content or source descriptions.

### Removal boundary

Daily Rotation is retired as a visitor feature, not merely hidden. Remove its renderer, state transition, script include, service-worker entry and feature-only styles. Do not delete archive records, category contents, chronology records or browser-local Collection data.

## Acceptance criteria

- The sound toggle is a square control and does not push Search, Map or Chronology out of their original layout.
- Its text and accessible pressed state stay synchronized after every toggle.
- Search, Map, Chronology, My Collection and Sound Lab continue to open their existing views.
- No Daily Rotation entry, state transition, renderer, script load or cached asset remains.
- Chronology no longer contains the ARCHIVIO wordmark or animated ticker.
- Map, Random Record and Jump to Timeline remain functional.
- All chronology counts, original dates, year/month groups and unplaced records remain available.
- JavaScript syntax, archive integrity and media-manifest checks pass in CI.
- Desktop, narrow mobile, iOS Safari and Android Chrome still require visual and interaction review.

## Verification notes

The redesign does not change the machine artboard or the coordinates of its physical controls. It changes only CRT home content, the chronology's decorative masthead and the retired Daily Rotation implementation.
