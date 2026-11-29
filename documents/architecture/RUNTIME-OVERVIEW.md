# Runtime overview

JIHANKI is a static site. `index.html` defines the cabinet, physical hit areas, CRT and archive viewer. Its script tags are the JavaScript dependency order.

## Main files

| Path | Responsibility |
| --- | --- |
| `data/archive.js` | Catalogue records |
| `data/media-manifest.json` | Local media fingerprints |
| `css/machine-shell.css` | Cabinet and CRT geometry |
| `css/archive-system.css` | Shared archive panels and controls |
| `css/jihanki-analog.css` | Shared visual tokens and cross-view rules |
| `css/chronology.css` | Date index |
| `css/memory-map.css` | Map and relationship display |
| `css/collection.css` | Browser-local collection |
| `css/sound-lab.css` | Sound Lab and Listening Room |
| `js/machine.js` | Navigation and archive viewer |
| `js/temporal.js` | Chronology |
| `js/map.js`, `js/geography.js`, `js/relationships.js` | Places and typed links |
| `js/audio.js`, `js/soundscape.js`, `js/listening-room.js` | Audio playback |
| `js/collection.js`, `js/museum.js`, `js/receipts.js` | Local collection and receipts |
| `sw.js` | Offline cache |

## Runtime rules

Keep the script and stylesheet order in `index.html` aligned with the service-worker shell list. Check generated class names and responsive states before moving styles between files.

Collection, shelves, receipts and preferences are stored in the visitor's browser. Archive records and source media remain the public source of truth.

Do not infer dates, coordinates, routes, contributors or relationships that the source material does not establish.
