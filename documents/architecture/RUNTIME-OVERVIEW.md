# Runtime overview

JIHANKI is a static website. It does not require a framework, build process, visitor account or backend.

## Entry point

`index.html` contains the physical cabinet shell, coordinate-based hit areas, CRT viewport and archive viewer. Its script tags define the runtime dependency order.

## Main source areas

| Path | Responsibility |
| --- | --- |
| `data/archive.js` | Curated catalogue records and metadata |
| `data/media-manifest.json` | Local media size and Git blob fingerprint checks |
| `css/machine-shell.css` | Fixed cabinet shell, Figma geometry and physical hit targets |
| `css/jihanki-analog.css` | Shared palette, typography roles and cross-module presentation |
| `css/archive-system.css` | Archive panels, viewers and feature-specific styles |
| `index.html` | Cabinet composition, physical hit areas and artifact overlay |
| `js/categories.js` | Category mapping and catalogue selection |
| `js/inventory.js` | Published stock states and dispense eligibility |
| `js/relationships.js` | Typed links between archive records |
| `js/geography.js`, `js/map.js` | Place metadata, map rendering and interactions |
| `js/temporal.js`, `js/rotation.js` | Chronology and archive rotation |
| `js/collection.js`, `js/museum.js`, `js/receipts.js` | Browser-local collection, shelves and receipts |
| `js/audio.js`, `js/soundscape.js`, `js/listening-room.js` | Audio playback, live mixing and sequential listening |
| `js/machine.js` | Cabinet controller, navigation and artifact presentation |
| `sw.js` | Offline shell and runtime caching |

The JavaScript files are loaded in dependency order. Do not reorder or remove a module based only on its filename or on the fact that its original roadmap milestone is complete.

## Visitor data and preservation

Collection, shelves, receipts, visit state and preferences are stored locally in the visitor's browser. They are not synced or sent to a server.

Archive records and media are the source of truth. Do not infer exact dates, GPS coordinates, routes, contributors or relationships when the source does not support them.

## Stylesheet responsibilities

The machine artboard and physical hit-area coordinates live with the cabinet shell. Shared palette and typography roles live in the analog stylesheet. Archive viewers and optional experiences use the archive-system stylesheet.

Before splitting or moving a large group of rules, check the cascade, media queries, script-generated class names and service-worker asset list. A stylesheet refactor must preserve existing loading order and visible states.
