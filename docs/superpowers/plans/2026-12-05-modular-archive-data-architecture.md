# Modular Archive Data Architecture Implementation Plan

> For agentic workers: use superpowers:executing-plans and follow the tasks in order. Each task has a test-first gate.

**Goal:** Move the 29 long-form archive documents out of the monolithic JSON file into date- and function-organised files, with editorial sidecars, compact search data and lazy loading.

**Architecture:** Keep the existing typed JSON body model and stable document IDs. A small manifest locates each body; a generated term index powers synchronous discovery; the reader fetches a body only when opened. A validation-only editorial sidecar preserves provenance, claims and citations.

**Tech Stack:** Existing static HTML/JavaScript, Node.js 22 scripts, Node built-in test runner, GitHub Actions, GitHub Pages and the existing service worker.

**Spec:** docs/superpowers/specs/2026-12-05-modular-archive-data-architecture-design.md

## Global Constraints

- Work only on the locked game-design branch; do not change main, merge, deploy or publish.
- Preserve the 29 document IDs and all visitor-facing content and order.
- Do not invent exact dates from year/month precision or infer new events and relationships.
- Keep the original renderer's typed block contract and current JIHANKI cabinet host.
- Editorial sidecars are validation/maintenance data and must not enter visitor rendering or search.
- Keep the legacy source only through first exact-head validation; remove it in Task 5, then repeat all checks on the deletion commit.
- No new dependency or backend.

## Review Focus

- Missing or duplicate manifest entry: the validator must fail with the offending ID/path.
- Year-only or month-only date: folder mapping must retain the source precision.
- Internal document: load/search must not make it available to the visitor API.
- Concurrent loads of one ID: one fetch is issued and both callers receive the same document.
- Failed body fetch or malformed JSON: render must remain safe and report an unavailable document, not use stale content.

---

### Task 1: Lock the modular reader contract with failing tests

**Files:**

- Create: tests/modular-archive-documents.test.mjs
- Modify: .github/workflows/validate-archive.yml

**Interfaces:**

- Consumes: the existing JIHANKI_DOCUMENTS_READY and render interface.
- Produces: a runnable contract test for index-first boot, load-on-demand, cached repeat loads, editorial exclusion and internal visibility.

- [x] Add a VM-backed integration test using the real local JSON files and a fetch adapter that records requested paths.
- [x] Assert boot fetches only data/documents/index.json and data/documents/search-index.json.
- [x] Assert a public load fetches only that document's manifest path and a second load does not fetch again.
- [x] Assert editorial citations remain in a sidecar but are absent from visitor renderer/search; internal documents cannot be loaded.
- [x] Add the test as a mandatory CI step.
- [x] Commit the test-only change and observe the expected RED result against the pre-migration reader.

### Task 2: Add deterministic migration and generated-index tests

**Files:**

- Create: scripts/migrate-legacy-documents.mjs
- Create: scripts/build-document-index.mjs
- Create: tests/document-index-build.test.mjs
- Create: data/documents/index.json
- Create: data/documents/search-index.json
- Create: data/events/index.json
- Create: data/events/**/document.json
- Create: data/documents/**/document.json
- Create: data/editorial/documents/**/editorial.json

**Interfaces:**

- Consumes: legacy schemaVersion 1 payload from a caller-supplied source file; stable document IDs and exact document objects.
- Produces: schemaVersion 2 manifest, event projection, per-document bodies, editorial sidecars and a compact search index.

- [x] Create `tests/document-migration.test.mjs` and test path mapping for daily date precision, multi-day/month-level accounts, functional document types and internal records; run to observe the expected missing-script failure.
- [x] Test duplicate IDs/path collisions and unsupported date/path inputs fail without overwriting existing files.
- [x] Implement `node scripts/migrate-legacy-documents.mjs --source <legacy.json> --output-root <data-directory>` only after the migration test is observed failing; it relocates only approved editorial fields and writes outputs deterministically.
- [x] Implement index generation from modular bodies and a --check mode that reports stale indexes.
- [x] Run the migration against all 29 source documents and compare visitor-facing fields and sidecar values before retirement of the legacy source.
- [x] Compare original and extracted public objects after removing only the explicitly moved editorial keys; expected: deep equality.

### Task 3: Switch the document runtime to lazy loading

**Files:**

- Modify: js/archive-documents.js
- Modify: js/machine.js
- Modify: js/discovery.js only if compact search terms require a compatibility adjustment.
- Test: tests/modular-archive-documents.test.mjs

**Interfaces:**

- Produces: JIHANKI_DOCUMENTS.load(id), get(id), render(id), searchText(id), ids(), entries() and isLoaded(id).
- load(id) returns Promise<Document|null>; get/render/searchText remain synchronous.

- [x] Implement the runtime changes only after the Task 1 test is observed failing.
- [x] Resolve JIHANKI_DOCUMENTS_READY after the manifest and compact search index load.
- [x] Deduplicate in-flight loads and cache successful public documents.
- [x] Refuse visitor loads for internal documents and do not expose sidecar data through searchText/render.
- [x] Update machine.js so it awaits load(item.documentId) before the existing synchronous render call.
- [x] Run the modular reader test and the complete legacy regression suite.

### Task 4: Integrate archive validation, data documentation and offline caching

**Files:**

- Modify: scripts/validate-archive.mjs
- Modify: scripts/build-service-worker-shell.mjs
- Modify: sw-shell.js (generated output only)
- Modify: data/README.md
- Modify: docs/project/DEVELOPMENT_MILESTONES.md
- Modify: docs/agents/FEATURE_REGISTRY.md
- Modify: docs/agents/WORK_BOARD.md

**Interfaces:**

- Consumes: manifest/body/editorial/event indexes from Task 2 and runtime API from Task 3.
- Produces: exact ID/path/sidecar integrity checks and offline precaching of indexes only.

- [x] Keep the current content-level validations by reading each modular body and its sidecar in the validator; do not make the browser load editorial data.
- [x] Validate event index pointers, body IDs, sidecar identity, documentId mappings, recordIds, content blocks and local media paths.
- [x] Add a CI check for scripts/build-document-index.mjs --check.
- [x] Change the service-worker core list to include the small document and event indexes, not document bodies.
- [x] Regenerate sw-shell.js and verify --check; this also resolves the pre-existing shell drift at baseline.
- [x] Update data documentation and the M10 registry/board status without claiming completion before exact-head CI.

### Task 5: Remove the monolith after exact-head verification

**Files:**

- Delete: data/documents.json
- Modify: scripts/validate-archive.mjs, data/README.md and .github/workflows/validate-archive.yml only if a legacy reference remains.

**Interfaces:**

- Consumes: fully validated modular indexes, all document bodies and editorial sidecars.
- Produces: modular-only runtime and source-of-truth layout.

- [x] Confirm the full archive job, 149-test regression suite, game tests, media manifest, offline shell and desktop/mobile Chromium pass on the pre-deletion exact implementation commit.
- [x] Confirm the runtime, validator, service worker and visitor reader use the modular manifest, indexes and individual bodies.
- [x] Delete `data/documents.json` only after the pre-deletion exact-head gate; replace the live-monolith test with a production manifest/body/sidecar integrity check.
- [x] Rerun every check on the deletion commit: QA 149/149; archive/reference integrity, offline shell, media manifest and desktop/mobile Chromium passed at `90b672b85eae97fd93e6eac783d343d7476c3369` (runs 47468864969 and 47468864990).

## Commit boundaries

1. Test-first contract and M10 documents.
2. Deterministic migration outputs and generated search/event indexes.
3. Lazy loader and machine integration.
4. Validator, service-worker and documentation integration.
5. Legacy monolith removal after the gate passes.
