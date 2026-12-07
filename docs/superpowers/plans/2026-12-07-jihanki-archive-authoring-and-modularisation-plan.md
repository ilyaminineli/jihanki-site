# JIHANKI — Archive-first Event and Catalogue Execution Plan

**Status:** Active implementation plan v1; strategy comparison pending the owner's forthcoming Deep Learning Mode report  
**Date:** 7 December 2026  
**Branch:** game-design only  
**Main milestones:** docs/project/DEVELOPMENT_MILESTONES.md  
**Architecture:** ../specs/2026-12-07-jihanki-archive-to-immersive-sim-architecture.md  
**Evidence review:** ../PHOTO_GEOLOCATION_EXPORT_REVIEW_2026-12-07.md

## Objective

Turn the existing archive into a clear, evidence-backed event/day/place model that can later support an immersive-sim experience. Keep the existing JIHANKI application and source records working throughout. The immediate work is not a mass catalogue migration or new gameplay; it is to reconcile what the material actually documents, define its relationships and make source maintenance safer.

This plan implements M11–M17 in the main milestone roadmap. Where the roadmap defines outcomes, this file defines the work order and gates.

## Phase M11 — Evidence and event reconciliation

### 11.1 Establish the exact baseline

- Confirm the latest game-design HEAD and inspect the affected files at that exact commit.
- Read owner-correction briefs, Work Board, Feature Registry, current runtime map and machine integration contract.
- Record current counts/paths for archive records, documents, event bodies, relationships, media and unresolved review items.
- Run repository validation only when a working checkout/toolchain is available; record exact command and output.
- Keep automated tests, browser checks, device tests, human sessions and owner acceptance as separate evidence.

### 11.2 Reconcile geolocation exports

Use all five supplied photo_locations exports and the dedicated export review document.

- Match each export row by filename and, where possible, by canonical record ID and path.
- Preserve exact filename, DateTimeOriginal, latitude, longitude, altitude and horizontal accuracy.
- Mark coordinate anomalies and low-confidence values without discarding raw evidence.
- Compare the exports with current location assignments, the image, dated event account, companion recollection and existing reconciliation report.
- Do not infer a named place from a cluster alone. Do not treat an in-flight point as a visited location.
- Do not create empty location records for every file without GPS.

**Gate:** a review table identifies each candidate correction, exact supporting source, precision, confidence/status and whether owner confirmation is required. No unsupported canonical mutation.

### 11.3 Build and resolve the event confirmation queue

For each day or candidate event, identify:

- what is directly documented;
- which records/media/docs support it;
- who supplied any recollection or identification;
- known time/place precision;
- contradictions between filename, EXIF, written date and event account;
- possible but unconfirmed links;
- the exact owner question that would resolve the ambiguity.

Ask the owner in small, specific batches. A "don't remember" response is accepted and should leave the field unresolved. Do not replace uncertainty with a plausible-sounding venue or story.

### 11.4 Preserve current game/runtime evaluation

Continue the open M11 work on production runtime truth, the retained legacy ESM/save decision and unfamiliar-player/physical-control evaluation. Do not expand the existing investigations before their current routes are evaluated.

**M11 acceptance:** provenance and uncertainty are explicit; high-impact questions are recorded; no dates, locations, relationships or event facts are guessed; existing archive/game behavior remains intact.

## Phase M12 — Event, day, place and route model

### 12.1 Define the concepts before changing source data

Specify the difference between:

- **Day/chapter:** an editorial temporal grouping.
- **Event:** an identifiable occurrence, possibly spanning more than one day.
- **Place:** a named or bounded geographical entity with stated precision.
- **Route/segment:** an ordered, evidence-supported movement between places.
- **Archive record:** the canonical media/source record.
- **Document/account:** an authored or transcribed body with provenance.
- **Capture moment, event date, inscription date, import date:** separate temporal facts.

One day may contain several events; one event may span days; a record may point to multiple events only where the evidence supports it. Events must not duplicate their images or document bodies.

### 12.2 Design the event/day dossier contract

A dossier should be able to include:

- stable ID, title and lifecycle/review state;
- date or date range, precision and source;
- concise factual description and attributed recollections;
- places and route segments with geographical precision;
- participants, roles and credits where supported;
- references to archive records, media, documents and companion accounts;
- known sequence and temporal contradictions;
- relationship edges and the evidence behind them;
- open questions, owner decision status and what would resolve them;
- editorial completeness separately from experience/game readiness.

Do not add every proposed field to production JSON automatically. First map each field to current content, define optional/unknown behavior and agree the generated-index contract.

### 12.3 Pilot

Choose one bounded, well-documented event/day cluster after its key owner questions are answered. Create a dossier/index projection or schema proof in a reviewable, non-destructive way. Validate multi-day events, multiple occurrences on a day, incomplete place precision and linked media without copying records.

**M12 acceptance:** stable event/place IDs and documented references; precise temporal/geographical semantics; a valid pilot; existing chronology, map, search and archive viewer remain compatible. No bulk move of current document/event bodies without a separate migration plan.

## Phase M13 — Modular archive catalogue and authoring foundation

### Current execution checkpoint — 7 December 2026

The first source-group pilot has moved the original nine catalogue groups into `data/archive/collections/` and retained `data/archive.js` as a compatibility adapter for existing consumers. The original 383-record catalogue is stored as a test fixture; the field-for-field comparison, stable-ID checks and migration-ledger coverage pass. The current app/test evidence includes 191/191 regression tests, production game validation, sitemap/SEO, document index and reader checks, generated offline shell (81 dependencies), interface validation and desktop/mobile Chromium.

**Hold point:** `scripts/validate-archive.mjs` still reports 16 content/reference inconsistencies spanning descriptive photo IDs, a capture-time/date conflict, structured-document list/reference/media links and a missing photograph render/search expectation. Those findings must be resolved or explicitly dispositioned against the underlying source evidence. No further catalogue splitting, runtime-module extraction or compatibility-adapter retirement is permitted in this pass. M12 remains the upstream event/day/place/route gate. See [the catalogue parity and stability report](2026-12-07-jihanki-catalogue-parity-and-stability-report.md).


### 13.1 Inventory and dependency analysis

Build a deterministic read-only report from the current archive catalogue and its consumers:

- record IDs and counts by type/category;
- actual fields and value shapes;
- file paths, media existence, duplicates and orphan candidates;
- date/location fields and precision;
- event, day, document, person/place and relationship references;
- all callers that read each field;
- generated output dependencies.

Report potential duplicate records but never merge them automatically.

### 13.2 Schema and compatibility contract

- Document actual catalogue semantics before designing a target shape.
- Preserve every stable ID and every field consumed by current visitor/runtime systems.
- Define typed ID references and optional/unknown values.
- Keep capture metadata separate from event, document and import dates.
- Create a compatibility adapter that preserves the existing public catalogue API.
- Add exact field-level parity tests and error reporting.

### 13.3 Bounded migration pilot

- Select a small source-backed cluster after M12 has defined the event/day associations.
- Migrate a bounded set of records; preserve exact media paths and metadata.
- Generate any manifest/index deterministically.
- Compare legacy and modular values field-for-field, including absent versus null semantics.
- Verify photo/video/audio, map, chronology, search, category, record viewer, collection and game references.

Expand by coherent event/day groups only after the pilot passes. Keep data/archive.js until all consumers have moved and exact-head parity, automated tests and browser QA pass. Remove the legacy catalogue only in a separate reviewed change.

### 13.4 Authoring workflow

Stabilise schema and validators before building the tools. Begin with CLI/file-based workflows for listing, inspecting, referencing, validating, scaffolding a dossier/entity, regenerating indexes, previewing in the cabinet and producing dry-run dependency reports. Consider a local GUI only if repeated contributor work demonstrates that the CLI is insufficient.

**M13 acceptance:** canonical record parity; stable IDs/paths; complete call-site migration proof before removal; safe contributor workflow; no visitor-facing regression. M10's modular document system remains complete and is not repeated.

## Phase M14 — Entity affordances and shared interaction runtime

- Define optional, versioned experience profiles that reference canonical record/event/place IDs.
- Specify a finite handler registry based on real subsystem APIs, not imagined function names.
- Each affordance declares its user-facing verb/target, availability, preconditions, feedback, effects, persistence scope, accessible alternative and return context.
- Keep archive facts read-only from game systems.
- Reject unknown handlers, broken references, arbitrary scripts/expressions and runtime LLM prompts in data.
- Start with one or two meaningful interaction types; don't require every entity to have an affordance.

**Gate:** a profile can be validated, previewed in the existing cabinet and exercised without duplicating archive data or introducing a second navigation owner.

## Phase M15 — Deterministic machine and environmental systems

- Audit each current system's owner, triggers, state, storage, call sites, reset, accessibility and visitor value.
- Reuse the machine, audio, inventory, receipt, relationship, chronology and geography owners; do not add parallel systems.
- Use authored deterministic rules grounded in actual visitor action, supported archive relations or declared machine state.
- Define feedback, cooldown, persistence, recovery and reset before adding responses.
- Preserve silence, inactivity, mute and non-audio alternatives.
- Do not imply global/shared activity or online memory when state is browser-local.

**Gate:** every response is causally legible, reversible or recoverable, testable and accessible.

## Phase M16 — Integrated archive-first immersive-sim slice

- Select one source-rich event cluster that passed M11/M12 review.
- Begin from the existing map, chronology, categories, search, typed relationships, sound and visitor history.
- Design multiple evidence-supported paths through that material rather than a single mandatory quest.
- Add physical mechanisms, spatial compositions or inventory only when they deepen interaction with actual records or machine rules.
- Let each record remain a valuable independent encounter.
- Test whether the same mechanic could be transplanted unchanged into an unrelated game; if so, reconsider whether it is specific enough to JIHANKI.
- Keep all game scenes inside the existing cabinet and use canonical IDs.

**Gate:** one fully functioning slice demonstrates the archive, machine and space as one world, with more than one valid approach and a clear return path.

## Phase M17 — Human acceptance and careful expansion

- Conduct uncoached playtests with unfamiliar visitors; capture discovery, comprehension, interest, points of confusion, recall and voluntary revisits.
- Test mobile first, then desktop parity, keyboard-only, screen-reader, mute and reduced-motion paths.
- Separate deliberate wandering from disorientation and sensory/accessibility barriers from lack of interest.
- Remove or revise mechanics that visitors cannot discover, understand or connect to the material.
- Only after acceptance, expand the event clusters, profiles and systemic interactions.
- Maintain role handoffs, feature registry, work board, owner-correction ledgers and exact-head verification.

**Gate:** the owner can review a complete evidence package and decide whether to expand, revise or stop. Automated, browser, device, assistive-tech, human and owner evidence remain distinct.

## Required global acceptance

- No invented dates, times, locations, participants, routes, relations, media contents or event context.
- No stable ID, source filename or media path change without explicit migration evidence.
- No duplicate source records or second relationship graph.
- Existing M10 documents and generated indexes remain valid.
- Editorial sidecars remain excluded from visitor rendering/search.
- One player-facing application and one production runtime.
- Existing archive navigation, eight category selectors, game controls, sound/mute and HOME/BACK TO TRACE semantics remain intact.
- All derived indexes/manifests are generated and checked by their existing scripts.
- Every handoff records exact changed paths, base/result commit, commands actually run, exact results and unresolved decisions.

## Explicitly deferred

- Wholesale migration or deletion of data/archive.js before M13 parity.
- New canonical place/event registries before M12 contract approval.
- Production experience-profile files before M14 schema/validator/reader/handler proof.
- Automatic EXIF enrichment or inferred reverse-geocoding promoted to fact.
- Generic 3D engine, random/AI-generated lore or unreviewed canon.
- More rooms, quests, collectibles or game systems before the current loop and the M16 pilot are evaluated.
- Backend, CMS, account system, shared cloud save or multiplayer simulation without a separate owner-approved architecture decision.
