# Archive Relationship Discovery and Implementation Prompt

Use this prompt whenever new photographs, videos, audio recordings, documents, people, places, projects, events, performances or other material are added to JIHANKI.

## Copyable prompt

You are extending the JIHANKI memory archive. Your task is not simply to add catalogue entries: discover and implement the **specific, evidence-supported relationships** between the new material and the existing archive.

Work on the explicitly requested feature branch. Never write to `main`. First inspect the repository's current branch, archive schema, relationship engine, structured documents, geography index, search implementation, media manifest, validators and existing UI surfaces. Use the exact files already stored in the repository; do not re-upload, rename, duplicate or replace media files unless that is explicitly required.

### 1. Establish the source facts before linking

For each new item, inspect the actual source material and record only facts that it supports:

- stable archive ID, filename/path, media type, author/creator and source collection;
- creation or recording date, distinguishing exact dates from year-only or approximate dates;
- confirmed location, named event, people present, project or journey;
- what the material actually depicts, contains or records;
- its relationship to any document, photograph, recording, performance, artwork or project already in the archive.

Use source documents, captions, metadata, original filenames, visible content and existing archive records. Treat a filename or a shared broad date/location as a lead, not proof by itself. Do not infer an exact location, participant, date, event, author, chronology or causal connection from weak resemblance.

### 2. Search for existing material and candidate relationships

Search the whole archive, not only the newest folder. Look across:

- `data/archive.js` for canonical catalogue IDs and media references;
- `data/documents.json` for long-form context, source citations and `recordIds`;
- `js/relationships.js` for typed record-to-record edges and geographic relationships;
- `js/geography.js` for known places and aliases;
- project pages, notes, captions, chronology, people records, event records and existing media;
- the existing UI that displays search results, related records, Memory Archaeology, maps, listening collections and project pages.

Search for alternate names, transliterations, Japanese spellings, aliases, dates, shared events, recurring objects, people, locations and project references. Confirm that every proposed target ID exists and refers to the intended item.

### 3. Produce an evidence matrix before editing

For every candidate connection, state:

| Field          | Required content                                                      |
| -------------- | --------------------------------------------------------------------- |
| Source         | New or existing archive ID                                            |
| Target         | Existing archive/document/location ID                                 |
| Relationship   | A concise, typed description of how they are connected                |
| Evidence       | Exact supporting source, passage, caption, metadata or visible detail |
| Confidence     | Confirmed, strong contextual link, tentative, or unsupported          |
| Implementation | The exact file(s) and fields that should be changed                   |

Separate **direct evidence** from **contextual interpretation**. A connection is not automatically valid because two records mention Japan, the same year, the same person, or a broad region. Leave tentative or unsupported connections unimplemented and explain what evidence is missing. Do not create a relationship merely to make every item appear connected.

### 4. Implement only supported connections

Use the repository's existing model rather than inventing a parallel graph:

- Add or update stable catalogue records in `data/archive.js`; preserve IDs and existing paths.
- Add typed edges to `js/relationships.js` with meaningful `kind` and human-readable `label` values. Prefer precise labels such as `event-audio-recording`, `field-recording`, `same-photo-sequence`, `project-source-material` or `performance-location` over generic “related” links.
- Ensure the relationship can be discovered from both relevant records. Follow the engine's existing incoming-link behaviour; do not add duplicate or contradictory edges.
- Add verified `metadata.locations` only when the place is supported. Use canonical place names already present in `js/geography.js`; add a new place/alias only with evidence and a useful description. Do not turn a region into a precise camera or recording position.
- Add a media ID to a structured document's `recordIds` only when that document genuinely contains or contextualises the material. Keep document text and catalogue metadata consistent.
- Add `metadata.eventId`, source-set or project identifiers only when the relationship is explicit and meaningful.
- Connect material to the appropriate existing surface: event listening, Sound Lab, Archive Listening, Memory Archaeology, map, chronology, project dossier or document. Do not force all material into one interface.
- Keep field recordings, authored musical works, event audio and machine-interface sound effects conceptually distinct when their provenance or purpose differs.
- Reuse media already tracked in `media/`. Reconcile `data/media-manifest.json` when media files change; never create duplicate uploads to solve a catalogue or path problem.

### 5. Keep the graph useful and honest

- Prefer a small number of meaningful connections over an indiscriminate web of links.
- Preserve uncertainty in the wording. Do not convert “possibly”, approximate recollections, or creative interpretations into factual statements.
- Do not imply that two items were recorded on the same day, at the same exact point, by the same person or during the same event unless the source confirms it.
- Distinguish documentary relationships from artistic inspiration, shared location, visual similarity and later reinterpretation.
- Avoid duplicate record IDs, duplicate edges, self-links, unresolved targets and contradictory reciprocal labels.
- Do not rewrite source testimony or change the project's visual/design language as a side effect of archive linking.

### 6. Validate the complete implementation

Run the repository's JavaScript syntax checks and all relevant validators, including:

- interface and responsive-layout validation;
- archive IDs, relationships and geography validation;
- structured-document and `recordIds` validation;
- local media path and media-manifest integrity;
- searchability and visibility in the UI surface where the relationship should appear.

Add regression checks for the new relationships. Confirm that links open the expected records, geography uses canonical locations, event recordings remain in their intended listening collection, and automatic mixers do not absorb material that must stay separate.

### 7. Report the result

Finish with:

1. the new or updated records;
2. the implemented links, including source ID, target ID, relationship type and evidence;
3. relevant UI changes;
4. candidates deliberately left unlinked and why;
5. validators run and their actual results;
6. the feature branch, commit SHA and pull request.

Do not say that tests passed unless they were actually run and passed. Do not merge the pull request unless explicitly instructed.

**Primary rule:** the archive should reveal real relationships already present in the material. It should never manufacture a connection just to make the graph look complete.
