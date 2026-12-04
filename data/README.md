# Archive data

The visitor archive has two canonical structured content layers:

- `archive.js` defines stable catalogue records, media references, dates, semantic categories, stock state, place assignments and record links.
- `documents.json` stores complete long-form text, project dossiers, creative writing, selected travel narratives, research claims, evidence and citations.

A catalogue record opens long-form JSON content through `documentId`. The current catalogue's `file` and `image` fields point to local media assets; long-form writing does not depend on Markdown or TXT files at runtime. Historical source paths and exact Git blob SHAs can remain in `sourceDocuments` or `sourceProvenance` for traceability without making those files runtime dependencies.

## Structured document model

`documents.json` uses `schemaVersion: 1`. Each document has a stable ID, title, document type, status, source provenance, tags, sections and typed content blocks. Supported blocks include paragraphs, quotations, headings, lists, flows, images, audio, links, and inclusion references to shared sections or fragments.

Research documents may include:

- `claims`: discrete statements with explicit epistemic status, record IDs and citation links;
- `citations`: stable citation ID, source type, title, URL, claim support and context;
- `testimony`: source wording retained in its original language with attribution and handling notes.

## Catalogue record shape

A media record normally has a stable `id`, human-readable `title`, `type`, semantic `category`, and a local `file` or `image`. A long-form text or project record uses `documentId`.

## Categories, stock, relationships and geography

- The eight physical selectors and their aliases are defined in `js/categories.js`. Keep semantic category values in the catalogue.
- Supported stock states are `new`, `available`, `low-stock`, `sold-out`, `restocking`, `archived` and `withdrawn`. Visitor purchases do not update a shared server inventory because the site has no backend.
- Stable record IDs are used by `js/relationships.js` for typed cross-references. Shared geography alone is not a record relationship.
- `js/geography.js` defines place information and `js/map.js` provides the schematic map and archive-network view.
- WGS84 place anchors and their `site`, `locality`, `area` or `prefecture` precision class are editorial map anchors, not photo EXIF coordinates or navigation instructions.

## Japan photo archive layout

Japan travel photographs use calendar folders under `media/photo/photos_from_japan/`: `July/<day>/` and `August/<day>/`. Event-specific collections may sit inside a day folder, as with `August/3/kawaguchiko_automobile_museum/`. Filenames retain their capture-date naming (`d.M.yy.HH.mm` with an optional collision suffix); folders describe the calendar date and do not replace the filename. Images without a reliable day-level date remain in the archive root until they can be identified. Do not assign a day from a broad year-only catalogue date.

## Runtime and media manifest

The site loads modules in dependency order from `index.html`. Collection, receipts and preferences are browser-local; they are not synced or sent to a backend.

`data/media-manifest.json` records every file under `media/` with its byte size and Git blob SHA. After changing media files, regenerate it with `node scripts/build-media-manifest.mjs`. Use `node scripts/build-media-manifest.mjs --check` to verify that the committed manifest matches the current media tree.

## Julia's photo-review handoff

The internal documents `julia-photo-review-entry-127` and `julia-photo-review-entry-129` convert Julia's Russian photo-review notes into English translations and a traceable editorial task. They reference existing `photo-N` catalogue IDs and filenames; they are internal handoffs, not visitor-facing photo captions. Preserve uncertainty and the Russian source wording. Duplicate suggestions were reconciled against the actual media on 4 December 2026. Confirmed redundant entries were consolidated into their retained catalogue records; distinct photographs with coincident timestamps were kept. The handoff documents preserve the source wording and editorial decisions.
