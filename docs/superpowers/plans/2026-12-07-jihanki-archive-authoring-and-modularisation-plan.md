# M12 — Archive-to-Immersive-Sim Execution Plan

**Status:** Proposed implementation plan  
**Date:** 7 December 2026  
**Branch:** `game-design`  
**Blueprint:** [Archive-to-Immersive-Sim Architecture](../specs/2026-12-07-jihanki-archive-to-immersive-sim-architecture.md)

## Objective

Make existing archive material independently editable, verifiable and composable into systemic in-cabinet experiences while preserving the existing JIHANKI application, its data identities and its production runtime.

This plan begins with inventory and parity, not a mass file migration. No source facts, media names, dates, locations or relationships may be guessed or automatically rewritten.

## Phase 0 — Preserve and establish exact baseline

- Confirm current branch/head and working tree.
- Read current owner-correction briefs, M11 status, frontend ownership map and production runtime map.
- Run current blocking CI and capture exact commit SHA and result.
- Record current archive/document/event/relationship/game registry counts and generated-output checksums.
- Confirm production app, tests and validators load one authoritative runtime; retain legacy ESM/save material until a tested migration decision exists.

**Gate:** reproducible exact-head baseline; no archive mutation.

## Phase 1 — Read-only archive inventory

Build a deterministic report from the current canonical sources:
- archive record IDs and counts by type/category;
- source file paths, media existence, duplicates and orphan candidates;
- capture/event dates and precision;
- location fields and confidence/provenance where present;
- document IDs, event IDs, relationship references and all callsites;
- duplicate IDs, unresolved references, same-file references, unused records;
- current consumers of catalogue fields (map, chronology, search, record viewer, collection, media, game and validators).

Output should be a generated report, not a new competing hand-maintained registry. It should identify candidate duplicates but never merge them.

**Gate:** owner can inspect any record, its source and all known dependencies from one report.

## Phase 2 — Canonical schema and compatibility contract

- Document actual current record fields and their semantics before proposing changes.
- Define a versioned target schema that preserves every current field and stable ID.
- Explicitly distinguish capture timestamp, represented event date, document date and import/ingest date.
- Model date precision and geographical precision without manufacturing missing values.
- Define typed references for archive records, documents, events, places and people.
- Define an adapter that preserves the current public archive API.
- Add parity tests comparing legacy and pilot records field-for-field.
- Generate schema documentation from the actual contract where practical.

**Gate:** contract approved and compatibility tests demonstrate equivalent old/new API output.

## Phase 3 — Pilot a bounded archive cluster

Choose one verified day/event cluster with multiple media types, documents and at least one meaningful relationship. Prefer content already identified and corroborated. Do not select a cluster solely because it looks visually rich.

- Migrate a small bounded set (approximately 10–20 records, or fewer if needed).
- Preserve record IDs, paths, dates, category, credits, document references and metadata.
- Produce a manifest and generated indexes.
- Confirm that every migrated media file exists and every reference resolves.
- Compare old/new objects, including null/absent distinctions.
- Keep existing `data/archive.js` as compatibility input until all callers are migrated.

**Gate:** no user-visible difference in map, chronology, search, selectors, record opening, sound, collection or game links.

## Phase 4 — Expand modular catalogue incrementally

- Migrate by coherent date/event groups, not arbitrary alphabetic chunks.
- For every batch, produce a field-level parity report and dependency update.
- Do not physically duplicate records into event/day folders.
- Keep `data/events/index.json` a projection over canonical event/document entities.
- Update all consumers through the compatibility facade.
- Keep generated files under build/check discipline.
- Retain a rollback path until the full branch passes exact-head CI and browser QA.

**Gate:** all canonical records represented exactly once, or explicitly retained in a documented legacy partition, with no missing references or behaviour regressions.

## Phase 5 — Evidence-aware event and relationship dossiers

- Add event/day documentation only from verified existing material.
- Add explicit source and evidence references to relations where current data supports them.
- Distinguish documentary, attributed recollection, supported inference, uncertain identification, interpretive association and authored fiction.
- Use separate editorial workflow and gameplay readiness statuses.
- Add structured uncertainty and unresolved questions without implying failure.
- Build a validation report for unsupported links and unexplained edges.

**Gate:** every event and relationship can be inspected without confusing fact, recollection and interpretation.

## Phase 6 — Experience profile pilot (M13 dependency)

Only after a canonical pilot passes:
- Add schemas for one or two profile kinds.
- Attach contextual affordances to canonical IDs.
- Implement a small finite handler registry that delegates to existing map, chronology, record, audio and collection owners.
- Add deterministic preconditions, feedback, persistence and return context.
- Keep source truth untouched.
- Reject unknown handlers, references and effects.

**Gate:** adding a supported interaction requires data plus a tested reusable handler, not bespoke renderer branching.

## Phase 7 — Authoring tools and documentation

Create CLI workflows only after schema and adapter stabilise:
- list by ID/type/date/place/status;
- inspect entity and source;
- show incoming/outgoing references and dependencies;
- validate selected entity or all content;
- scaffold a new event, document or profile from template;
- regenerate/check indexes;
- preview in the existing cabinet;
- produce a dry-run diff and impact report.

Do not introduce a GUI editor or CMS until recurring contributor tasks show a CLI is inadequate.

**Gate:** a contributor can find, edit, validate and preview one entity safely with a reviewable Git diff.

## Required acceptance

- No stable ID changes.
- No source media path changes during this milestone.
- No invented dates, times, locations, people, relations or context.
- No visitor-visible regression in the existing archive.
- No parallel game navigation or application shell.
- One authoritative production runtime.
- Document and editorial visibility boundaries remain intact.
- Mute, accessibility and return paths remain correct.
- Automated, browser, human and owner evidence reported separately.

## Explicitly deferred

- Full catalogue deletion of `data/archive.js` before parity and caller migration.
- Automatic EXIF enrichment of records not yet supplied with files.
- Rewriting incomplete archive prose.
- Large-scale new room/quest creation.
- Random/AI-generated lore or factual responses.
- New backend, CMS, database, cloud saves or global shared world.
- Any gameplay expansion that bypasses human evaluation of current investigations.
