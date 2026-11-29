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
| `css/archive-system.css` | Shared archive, search, service and common panels |
| `css/jihanki-analog.css` | Shared palette, typography roles and cross-module presentation |
| `css/chronology.css` | Chronology index, original dates and unplaced records |
| `css/sound-lab.css` | Sound Lab and sequential Listening Room presentation |
| `css/memory-map.css` | Geographic map, pins, typed connections and mobile pan/zoom |
| `css/collection.css` | Visitor collection, saved works, shelves and visit trail |
| `index.html` | Cabinet composition, physical hit areas and artifact overlay |
| `js/categories.js` | Category mapping and catalogue selection |
| `js/inventory.js` | Published stock states and dispense eligibility |
| `js/relationships.js` | Typed links between archive records |
| `js/geography.js`, `js/map.js` | Place metadata, map rendering and interactions |
| `js/temporal.js` | Chronology and date-based archive browsing |
| `js/collection.js`, `js/museum.js`, `js/receipts.js` | Browser-local collection, shelves and receipts |
| `js/audio.js`, `js/soundscape.js`, `js/listening-room.js` | Audio playback, live mixing and sequential listening |
| `js/machine.js` | Cabinet controller, navigation and artifact presentation |
| `sw.js` | Offline shell and runtime caching |

The JavaScript files are loaded in dependency order. Daily Rotation was retired from the visitor interface and its runtime module removed. Do not reorder or remove other modules based only on their filename or on the fact that their original roadmap milestone is complete.

Stylesheets are loaded after the machine shell in this order: shared archive rules, shared analog tokens, chronology, Sound Lab, memory map and Collection. Later module styles may refine shared controls, so keep the order explicit in `index.html` and the service-worker shell list.

## Visitor data and preservation

Collection, shelves, receipts, visit state and preferences are stored locally in the visitor's browser. They are not synced or sent to a server.

Archive records and media are the source of truth. Do not infer exact dates, GPS coordinates, routes, contributors or relationships when the source does not support them.

## Stylesheet responsibilities

The machine artboard and physical hit-area coordinates live in the shell stylesheet. Shared palette and typography roles live in the analog stylesheet. Archive core, chronology, sound, geography and Collection styles live in their corresponding modules. Keep each module focused on its own presentation while preserving intentional cross-module overrides.

Before splitting or moving a large group of rules, check the cascade, media queries, script-generated class names and service-worker asset list. A stylesheet refactor must preserve existing loading order and visible states.
