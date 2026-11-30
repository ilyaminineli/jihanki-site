# Archive data

The visitor archive has two canonical structured content layers:

- `archive.js` defines stable catalogue records, media references, dates, semantic categories, stock state, place assignments and record links.
- `documents.json` stores complete long-form text, project dossiers, creative writing, selected travel narratives, research claims, evidence and citations.

A catalogue record opens long-form JSON content through `documentId`. A `file` reference remains for media and text that has not yet been migrated. Do not delete a Markdown source until every unique detail, citation, uncertainty and relationship is represented in JSON; the viewer renders it; full-text search finds it; and validators pass.

## Structured document model

`documents.json` uses `schemaVersion: 1`. Each document has a stable ID, title, document type, status, source provenance, tags, sections and typed content blocks. Supported blocks include paragraphs, quotations, headings, lists, flows, images, audio, links and references to shared fragments.

Research documents may include:

- `claims`: discrete statements with explicit epistemic status, source record and citation links;
- `citations`: stable citation ID, source type, title, URL, claim support and context;
- `testimony`: source wording retained in its original language with attribution and handling notes.

## Catalogue record shape

A media record normally has a stable `id`, human-readable `title`, `type`, semantic `category`, and a local `file` or `image`. A long-form text or project record can use a `documentId`.

## Categories, stock, relationships and geography

- The eight physical selectors and their aliases are defined in `js/categories.js`. Keep semantic category values in the catalogue.
- Supported stock states are `new`, `available`, `low-stock`, `sold-out`, `restocking`, `archived` and `withdrawn`. Visitor purchases do not update a shared server inventory because the site has no backend.
- Stable record IDs are used by `js/relationships.js` for typed cross-references. Shared geography alone is not a record relationship.
- `js/geography.js` defines place information and `js/map.js` provides the schematic map and archive-network view.
- WGS84 place anchors and their `site`, `locality`, `area` or `prefecture` precision class are editorial map anchors, not photo EXIF coordinates or navigation instructions.

## Runtime and media manifest

The site loads modules in dependency order from `index.html`. Collection, receipts and preferences are browser-local; they are not synced or sent to a backend.
