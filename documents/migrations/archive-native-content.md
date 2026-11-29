# Archive-native content migration

## Goal

Make the visitor archive complete and searchable without requiring Markdown files at runtime. Catalogue metadata, long-form text, creative work, research claims, evidence and citations must have one canonical structured representation. The record reader and full-text search must consume the same data.

This is not a blind file-format conversion. The purpose is to preserve the source, its distinctions and its provenance, not merely to copy Markdown syntax into JSON.

## Canonical architecture

- `data/archive.js` — stable visitor-facing catalogue records, IDs, media references, dates, categories, stock state, locations and links.
- `data/documents.json` — canonical long-form text, project dossiers, creative work, selected travel narratives, research claims, evidence and citations.
- `js/archive-documents.js` — JSON loader, safe renderer and full-text extraction.
- `js/discovery.js` — searches catalogue metadata and the full text/citations extracted from JSON.
- `js/relationships.js` and `js/geography.js` — typed record links and place indexing remain separate responsibilities.

A catalogue record opens a long-form document via `documentId`. After migration it must not depend on a Markdown `file` path.

## Document model

Each document in `data/documents.json` should contain:

- `id`: stable, unique ID, not derived from a mutable title.
- `title`, `documentType`, `date`, `status`, optional languages and tags.
- `recordIds`, `projectId` or `entityIds` to connect it to existing archive records.
- `sourceDocuments`: original file path, Git blob SHA and role. This is provenance, not a runtime file dependency.
- `sections`: ordered sections with typed blocks such as paragraph, quote, heading, list, flow, image, audio, link or shared-fragment reference.
- `claims`: individual assertions with clear epistemic status, e.g. traveller-confirmed, externally-listed, uncertain, inferred or fictional.
- `citations`: stable citation ID, source type, title, URL, contextual note and the claim IDs the source supports.
- `testimony`: original wording, speaker, language and handling notes where exact wording matters.

Creative work must retain its authorial structure, credits, language, and explicit distinction between invention, homage and factual folklore. Research must distinguish recollection from independent corroboration. Do not silently correct an uncertain date, place, route, name reading, attribution or translation.

## Step-by-step workflow

### 1. Inventory and classify

Inspect the complete source file and identify:
- all matching archive record IDs, relationship edges, incoming links and navigation references;
- unique prose, repeated passages, variants, credits, dates, claims, uncertainty and citation sources;
- images, audio, video and external links;
- whether this is a visitor archive item, project dossier, source testimony, research document, internal instruction, temporary work log or editorial index.

Do not move every internal instruction into the visitor-facing catalogue. Classify first.

### 2. Group genuine duplicates

Combine files only when they are demonstrably versions of the same project/document. Identify exact repeated passages. Store shared text once and reference it from other sections with a shared-fragment block. Preserve genuinely different versions as separately labelled variants. Do not discard differences merely because two documents have the same opening.

### 3. Convert the full source into structured JSON

Create/update the document object. Preserve the complete original language and order. Represent section headings, quotations, lists, links and media as typed blocks. Store local media paths relative to the repository root. Put research citations in citation objects and attach them to specific claims. Keep the exact source path and Git blob SHA in `sourceDocuments`.

Do not invent missing text or expand sparse notes with general knowledge. If a source contains uncertainty, preserve that uncertainty. If the source is creative, explicitly mark it as fiction where required.

### 4. Connect archive entities and records

Add or update the catalogue record with `documentId`. Keep existing stable archive IDs wherever possible. Connect existing photo, video, person, place and project records using typed relationships. Do not duplicate an existing entity or infer a relationship only because two records share a location.

### 5. Implement the reader and full-text search

The document reader must render the JSON blocks. Search must index all section text, quotations, list entries, claims, citation titles, source context and testimony. A search result must open the same canonical JSON document. Do not keep a second hand-maintained search corpus.

### 6. Validate before deleting the Markdown source

Before deletion:
- compare the source with the JSON and confirm every unique paragraph, heading, list, quote, credit, source URL and uncertainty has been represented;
- ensure every document has stable provenance (source path + Git blob SHA);
- verify all `documentId`, citation, claim, archive record and relationship references resolve;
- verify local image/audio paths and external citation URLs;
- search distinctive phrases, Japanese names, place names, claim wording and source titles;
- open the record in the live website and inspect its rendering;
- run manifest, archive, interface and JavaScript syntax checks.

Only after all checks pass may the source Markdown be deleted. Remove its old path from the catalogue and indexes; keep the path and Git blob SHA in the JSON provenance entry.

### 7. Migrate incrementally

Migrate coherent groups in separate commits. Keep CI green after each batch. Do not delete a document merely because a catalogue summary or another file links to it. Keep `main` untouched and work only on the current redesign branch.

## First migrated batch

- `documents/yokai/fuji-six-yokai.md` + `documents/scripts/fuji-six-yokai-script.md` → `fuji-six-yokai` (single creative document; shared opening and six-being list, credits, fiction notices).
- `documents/projects/aokigahara.md` + `documents/projects/fuji-sonicpi.md` → `aokigahara-pentalogy` (full project dossier plus provenance for the pointer file).
- `documents/research/concepts/archive-rotation.md` → `archive-rotation` (creative concept; retired prototype, not active instruction).
- `documents/notes/contacts/kadoya-shoten-miura.md` → `kadoya-shoten-miura` (person/place memory, original Japanese self-introduction, existing photo/performance links and tourism citation).
- `documents/notes/photo-identification-register.md` → `photo-identification-evidence` (251-record batch audit, location precision rules, 17 claims and 18 external research citations).

## Second migrated batch — Japan expedition and Aokigahara statement

The following sources are now represented in `data/documents.json`, with original paths and exact Git blob SHAs in `sourceDocuments`:

- Date-specific expedition chapters from 20–29 July, 31 July, 1–3 August and 18 August, plus the August road-trip chapter. There is no 30 July chapter and no inferred daily chapter for 4–17 August.
- `documents/notes/expedition-2026-07-22.md` is preserved as a distinct supplemental section in `daily-2026-07-22`; `documents/notes/daily/2026-07-31-map-pins.md` is preserved as a distinct map-pin register in `daily-2026-07-23`.
- `documents/notes/first-jihanki.md` → `first-jihanki-note` (separate project-origin field note).
- Takismana's complete first-person accounts → `takismana-fujisan` and `takismana-katori` (separate original voices; Katori remains year-only).
- `documents/notes/dynakyris-japan-corroborations-2026-11-27.md` → `dynakyris-japan-corroborations` (two distinct edited English diary summaries, not verbatim quotations).
- `documents/notes/events/2026-08-15-nagahama-furusato-festival.md` → `event-2026-08-15-nagahama-furusato-festival`, connected with `photo-179` and `photo-180`.
- `info.md` is merged into the existing `aokigahara-pentalogy` document; it is not a separate Aokigahara document. Its unique process categories, inter-track architecture, runtime constraints, dissolution interface and memory model are labelled as earlier-statement material.

The source Markdown files are intentionally retained as provenance copies. They are no longer referenced as catalogue runtime files, but deletion is deferred until the full repository validators and live-site/browser rendering can be run and inspected.

## Remaining migration candidates

Review any other visitor-facing project statements or research documents still referenced by `data/archive.js`. Keep operational and navigation Markdown, including READMEs and this migration guide, as Markdown.

## Reusable implementation prompt

> Continue the JIHANKI archive-native content migration on the existing redesign branch. Inspect the complete Markdown source, matching archive record, relationships and all references. Migrate the full content into `data/documents.json` using the established schema. Preserve section structure, exact wording, credits, language, provenance (original path and Git blob SHA), uncertainty, claims, citations and media links. Connect it through a stable `documentId`; make the reader and full-text search consume the same JSON. Keep recollection, independent evidence, inference and fiction distinct. Merge only genuine duplicates and label distinct variants. Run all validators and inspect the live rendering. Delete the Markdown source only after every unique detail is represented, distinctive phrases and citations are searchable, the record opens correctly, and no obsolete references remain. Keep `main` untouched; commit only to the current redesign branch.
