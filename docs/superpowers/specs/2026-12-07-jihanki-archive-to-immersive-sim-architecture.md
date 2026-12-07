# JIHANKI — Archive-to-Immersive-Sim Architecture Blueprint

**Status:** Proposed architecture and execution specification  
**Date:** 7 December 2026  
**Working branch:** `game-design`  
**Canonical application:** Existing JIHANKI cabinet in `index.html`  
**Scope:** Archive data ownership, modular authoring, event/day organisation, evidence-aware relationships, experience definitions and implementation sequence.

## 1. Product and architecture decision

JIHANKI is a living archive-machine. The archive is the material and source of truth; the cabinet is its operating environment; experience definitions make records and machine systems interact; the visitor's local state preserves a personal route.

Do not build a separate game application, second navigation model, duplicate archive catalogue or a general-purpose simulation engine. Apply immersive-sim principles through a bounded set of coherent rules, contextual affordances, deterministic responses and multiple ways to explore the same evidence.

Preserve the existing cabinet, eight physical selectors, CRT, Memory Map, Chronology, Search, record viewer, Collection, receipts, Sound Lab, Archive Listening, Maintenance and current return semantics.

## 2. Repository baseline inspected

The `game-design` tree inspected on 7 December 2026 contains 1,011 entries. Relevant established domains include:

- `data/archive.js`: approximately 243 KB canonical catalogue.
- `data/documents/`: M10 modular document bodies, manifest and generated search index.
- `data/events/`: date-oriented event and diary bodies plus index.
- `data/editorial/`: editorial/provenance material and review data.
- `data/relationships/`: place links, record links and trails.
- `data/game/world.json` and `data/game/schemas.json`: game world definitions and schema vocabulary.
- `js/`: archive, chronology, geography, discovery, audio, collection, machine and game runtime modules.
- `scripts/` and `tests/`: archive/game validation, generation and regression tests.

M10 has already established a good pattern: the execution ledger records 29 independent document bodies, 28 editorial sidecars, 26 public documents, 9,040 public search terms and 17 event-index entries. Its exact-head historical CI evidence is recorded in the M10 progress ledger. Do not redo M10 or casually alter its format.

The current roadmap identifies M11 runtime/human validation, M12 catalogue modularisation, M13 entity affordances, M14 machine/environment systems, M15 integrated systemic prototype, M16 authoring workflow and M17 human acceptance. This blueprint elaborates M12–M16 and the archive/content preparation needed to support them.

## 3. Core architectural rule: one canonical owner per fact

Every entity has one canonical source. Other systems reference its stable ID and store only their own domain-specific information.

| Domain | Owns | Must not own |
|---|---|---|
| Archive record | Media identity, source path, type/category, capture metadata and canonical source metadata | Quest progression, visitor history |
| Document | Long-form body and content blocks | Duplicate media catalogue |
| Event/day | Temporal chapter, occurrence identity, documented summary and links to participants/material | Copies of every referenced record |
| Place | Place identity, coordinates/geometry where supported, naming and geographical precision | Unverified photo interpretations |
| Person/role | Attributed entity and participation/credit context | Unattributed assumptions |
| Relationship | Typed edge, endpoints, evidence, confidence and epistemic status | Duplicated record facts |
| Experience profile | Contextual affordances, compositions and authored framing | Documentary facts |
| Mechanism | Declared states, inputs, preconditions, transitions and feedback | Arbitrary scripting |
| Visitor state | Local encounters, saved path, notes, collection and game state | Shared archive truth |

Folders organise authoring. IDs and typed edges describe the world. One photograph must not be copied into several event folders to make it appear in several contexts.

## 4. Target logical structure

This is a target, not an instruction to create placeholder directories immediately.

```text
data/
  archive/                 # Future modular catalogue
    index.json
    records/<record-id>.json
    schemas/
  documents/               # Existing M10 system; retain
  events/                  # Existing date-organised bodies; extend carefully
  editorial/               # Existing evidence/provenance sidecars
  relationships/           # Canonical typed graph; retain
  geography/               # Future place and route registry, if justified
    index.json
    places/
    routes/
  experience/              # New declarative interaction layer
    index.json
    records/
    events/
    places/
    spaces/
    mechanisms/
    ambience/
  game/                    # Existing production game world/runtime definitions
    world.json
    schemas.json
```

Do not physically migrate `data/archive.js` until an inventory, generated parity report, adapter and migration tests exist. Keep the current public archive API stable during migration. Avoid one-file-per-record explosion if the repository's proven module size and editing workflows favour bounded groups; the requirement is independent editability and canonical ownership, not maximal file count.

## 5. Archive record contract (target)

A record should retain stable ID, media type/category, exact asset path, source/creator attribution, date with precision, location references, event/document references, credits, rights/visibility where known, technical media metadata and existing presentation metadata.

Do not infer unknown EXIF or locations. Keep capture timestamp separate from event date and from date of upload/import. Preserve timezone/precision and original filename provenance where available.

Suggested data fields (adapt to actual current catalogue semantics before implementation):

- `schemaVersion`
- `id`
- `type`, `category`
- `file`
- `date` and `datePrecision`
- `capturedAt` and `capturedAtPrecision` when verified
- `placeIds[]`
- `eventIds[]`
- `documentIds[]`
- `creator/credit`
- `source/provenance`
- `metadata`
- `visibility`

Do not introduce empty or misleading fields simply to satisfy a template. Unknown values should remain absent or explicitly marked unknown, not guessed.

## 6. Temporal/event model

Distinguish:
1. Capture moment: when the media was made, with source and precision.
2. Event occurrence: when the represented event happened.
3. Day/chapter: an editorial grouping for a documented date.
4. Document creation/import: when a record entered the archive.

An event can span multiple days; a day can contain many occurrences; a record can reference more than one supported event. Keep current `data/events/index.json` as a projection over canonical documents/events rather than a second body store.

Event dossier sections should cover:
- identity/title and date range/precision;
- short factual summary and source attribution;
- places and route segments;
- participants/credited collaborators;
- linked records and documents;
- event sequence where known;
- unresolved questions and confidence/evidence;
- editorial completeness;
- optional experience opportunities.

Keep editorial completion separate from game readiness. An event can be archival-quality and have no game mechanic. A game-ready event can remain uncertain in explicitly identified areas.

## 7. Event and day directory policy

Retain current M10 conventions:
- Exact dated diary/event bodies remain date-addressed under `data/events/YYYY/MM/`.
- Month-level and multi-day material remains at the actual supported precision; never invent a day.
- Functional documents remain under `data/documents/`.
- Editorial evidence stays in sidecars and never enters visitor search/rendering.
- Event index entries reference stable document IDs and body paths; no duplicate prose.
- Do not relocate existing files without a reference migration report and exact regression verification.

For new event types, use a stable event ID independent of its display title and path. The path may change through a controlled migration; the ID should not.

## 8. Relationships and evidence

Extend the existing relationship model rather than introducing competing relationship lists.

Candidate relationship vocabulary (reconcile with current code and schema before adding):
- `same-event`
- `same-place`
- `depicts`
- `participates-in`
- `created-by` / `credited-to`
- `companion-account`
- `chronological`
- `route-segment`
- `derived-from`
- `same-subject`
- `audio-correspondence`
- `interpretive-association`

Each edge should carry stable ID, source and target typed references, relation type, epistemic class, evidence references, explanation, source/author and review state. Do not treat shared geography or approximate timestamps as proof of a stronger relationship.

Epistemic classes should distinguish documentary, attributed recollection, supported inference, uncertain identification, interpretive association and authored fiction. Never silently promote an interpretive edge into a historical fact.

## 9. Experience layer: make data playable without corrupting it

An experience profile references an existing entity and declares optional contextual affordances. Keep source data neutral and reusable.

Potential profile kinds:
- record profiles;
- event profiles;
- place profiles;
- space compositions;
- mechanism definitions;
- ambience/response profiles.

An affordance should have stable ID, human-readable verb/target, finite handler ID, optional target reference, availability conditions, deterministic effects, immediate feedback, persistence scope, accessible alternative and return context.

The finite initial handler registry should map to existing subsystem owners:
- open canonical record;
- follow typed relationship;
- open place on Memory Map;
- open event in Chronology;
- compare selected records;
- listen to canonical audio;
- open source in Sound Lab;
- add record to Collection;
- add current encounter to visitor-local path;
- operate declared machine mechanism;
- open maintenance/status context.

These are design capabilities, not assumed existing function names. M13 must map each approved handler to an actual API or explicitly scoped adapter. Unknown handlers fail validation. JSON must not contain executable JavaScript, eval-like expressions, unbounded scripts or runtime prompt instructions.

## 10. Immersive-sim design constraints

The visitor should be able to:
- inspect source material;
- approach it through map, chronology, category, search, relationship, collection or receipt;
- compare sources;
- listen or work with sound where relevant;
- use an object or machine mechanism where there is a coherent rule;
- preserve a path or personal interpretation;
- return without losing orientation.

A mechanic is justified only if the source material or machine system gives it a reason. Every mechanic brief must specify:
- source entities and evidence;
- visitor need and observable action;
- available affordance and target;
- preconditions and possible outcomes;
- state owner and persistence;
- reset/recovery;
- return/navigation context;
- accessibility and muted equivalent;
- documentary/interpretive/fictional truth layer;
- why this is better than a simple link or caption.

Prefer multiple valid routes to a conclusion. Do not force all visitors through a quest, timer, collection checklist or abstract button sequence. A one-record visit is a complete experience.

## 11. Completeness, review and readiness

Track separate dimensions rather than one global percentage:
- media integrity;
- source/identity confidence;
- temporal confidence;
- geographical confidence;
- attribution;
- event/document links;
- relationship evidence;
- editorial review;
- experience design;
- implementation/test status.

Suggested editorial workflow:
- `unreviewed`
- `identified`
- `corroborated`
- `developed`

Suggested interaction readiness:
- `not-considered`
- `candidate`
- `designed`
- `implemented`
- `tested`
- `accepted`

These are proposed controlled vocabularies. Do not overload current fields until schema migration and UI implications are reviewed. Incompleteness is not a quality judgement: unknown data can be preserved as unknown.

## 12. Authoring workflow and generated tools

M16 should build on schemas and validators before a graphical editor:
- list entity by type/date/place/status;
- inspect one entity and its incoming/outgoing references;
- show dependent entities and affected subsystems;
- validate one entity or whole archive;
- create from a domain-specific template;
- generate indexes and check for staleness;
- preview entity/context in the existing cabinet;
- audit media existence, duplicate IDs, dangling references, duplicate edges and unsupported relationships;
- produce deterministic reports without silently rewriting source facts.

Generated indexes/registries must have deterministic build and check modes. Keep source files as Git canonical content. CLI first; only evaluate a local editing workbench after repeated authoring tasks demonstrate a need.

## 13. Migration strategy

### M12-A — inventory and parity (no data movement)
1. Extract a report of all record IDs, fields, media paths, dates/precision, locations, document links, relationship references and callsites.
2. Detect duplicate IDs, near-duplicates, orphan media, missing files, broken document IDs and conflicting metadata without automatic merging.
3. Identify which callers read which fields.
4. Define target record schema and legacy-to-target mapping.
5. Add a compatibility adapter and parity tests.

### M12-B — pilot modular catalogue
1. Choose a small, well-understood event cluster spanning multiple media types and records.
2. Migrate a sample of 10–20 records (or a smaller bounded cluster where that is safer).
3. Generate manifest and compare every public field against the legacy catalogue.
4. Run site/game tests plus map, chronology, search, category and media browser checks.
5. Verify exact IDs, paths, dates and return flows.

### M12-C — incremental expansion
1. Migrate records by coherent event/day groups.
2. Keep old API backed by new manifest during transition.
3. Use generated dependency reports to update references.
4. Do not delete `archive.js` until every caller, test and generated output uses the compatibility facade and parity is proven.
5. Delete old source only in a separate reviewed commit after exact-head CI and desktop/mobile browser QA.

### M13 — interaction profile pilot
1. Select one proven event cluster and one or two record types.
2. Add schema, strict validator and finite handler map.
3. Implement only actions with valid subsystem owners.
4. Test multiple entry routes and return context.
5. Observe uncoached visitors before broad expansion.

### M14–M16
Audit system ownership and state; integrate deterministic machine/environment responses; prove one systemic archive experience; build CLI authoring/report/preview workflow.

## 14. QA gates

Every migration or experience-profile update must validate:
- canonical record count and unique stable IDs;
- legacy/new parity for all retained fields;
- all local media paths exist;
- all document/event/place/person references resolve;
- date precision preserved;
- no invented dates/locations;
- relationships are typed, non-duplicate and evidence-linked;
- internal editorial content excluded from visitor rendering/search;
- generated indexes are fresh and deterministic;
- map/chronology/search/category/media record opening remain equivalent;
- game save compatibility and canonical archive links remain intact;
- one production runtime is used by host, tests and validator;
- keyboard/touch, screen-reader labels, muted audio and mobile/desktop behaviour verified;
- HOME, BACK TO TRACE and archive-view return context remain distinct.

Automated tests, browser tests, physical-device tests, assistive-technology tests, unfamiliar human playtests and owner acceptance must be reported as separate evidence classes.

## 15. Execution order

Follow the current roadmap: finish M11 runtime truth and human baseline; begin M12 inventory/parity without moving data; pilot modular catalogue; then M13 declarative affordances; M14 deterministic environment systems; M15 integrated systemic prototype; M16 authoring workflow; M17 acceptance and expansion.

Do not start by creating more rooms, mechanics, new file trees or a new engine. First make the information model unambiguous, the source editable and the active runtime trustworthy.

## 16. Out of scope

- A second application/game shell or replacement navigation.
- A server/backend/CMS or global multiplayer simulation.
- A database migration without a separate architecture case.
- Wholesale archive rewrite or auto-correction.
- Automatic relationship inference treated as fact.
- AI-generated factual explanations, hidden reasoning or unreviewed canon.
- Generic XP, levels, streaks, forced quests, timers or artificial scarcity.
- Full 3D world simulation as a prerequisite for immersive-sim quality.
- Immediate physical relocation of the archive catalogue before parity tooling.
