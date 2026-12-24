# JIHANKI Atlas of Traces Contextual Navigation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make the existing JIHANKI Atlas behave as one context-preserving archive with distinct geographic, relationship, temporal and authored-journey perspectives.

**Architecture:** Keep the existing Atlas shell and its current source-owning modules. Extend the relationship query facade with explicit endpoint/direction/origin metadata, render relationships as source-oriented connection threads, and preserve the current focus across lens changes. Do not create new canonical data or inferred edges.

**Tech Stack:** Existing vanilla JavaScript IIFEs, HTML-string renderers, CSS, Node.js `node:test`, GitHub Actions Chromium QA.

**Spec:** `docs/superpowers/specs/2026-12-07-jihanki-atlas-context-model-design.md`

## Global Constraints

- Work on `game-design` only; do not merge, deploy or write to `main`.
- Preserve one application, one cabinet/CRT and the original eight selectors.
- Keep canonical record IDs, source media, `data/relationships/**` and subsystem ownership unchanged.
- Never infer record relationships from shared place, nearby coordinate, date proximity or co-occurrence.
- Keep `metadata.related` type/direction unspecified unless its source explicitly says otherwise.
- Keep Chronicle's record `date` field distinct from unverified capture/event/inscription/import times.
- Keep trajectories as authored stop sequences; no route geometry unless an existing source explicitly provides it.
- Preserve current archive navigation, Back-to-Atlas behavior, scroll position, touch/keyboard access and reduced-motion behavior.

## Review Focus

- Incoming curated links must preserve the original from/to endpoints and show direction relative to the focused record.
- `metadata.related` outgoing and incoming associations must remain undirected/unspecified in the UI.
- A missing endpoint or missing label must not create a broken node or invented explanation.
- A selected record with no date/place/trail must render useful explicit empty states without losing focus.
- Switching lenses after a drill-down must preserve focus, while opening Atlas from Home must not resurrect stale state.

---

### Task 1: Relationship endpoint and direction contract

**Files:**

- Modify: `js/relationships.js`
- Create: `tests/atlas-relationship-context.test.mjs`

**Interfaces:**

- `JIHANKI_RELATIONSHIPS.links(item)` continues returning `id`, `item`, `kind`, `label`; additionally returns:
  - `origin: "curated" | "metadata"`
  - `direction: "outgoing" | "incoming" | "unspecified"` relative to the queried record
  - curated `fromRecordId` and `toRecordId`; metadata `recordIds: [ownerId, relatedId]`
- `related(item)` and all current consumers remain compatible.

- [ ] **Step 1: Write VM-backed tests** for outgoing curated, incoming curated, metadata-related outgoing and metadata-related incoming edges.
- [ ] **Step 2: Run `node --test tests/atlas-relationship-context.test.mjs`** and verify the assertions fail because the API does not yet expose direction/origin/endpoints.
- [ ] **Step 3: Extend `explicitLinks` and `links`** with the new metadata while preserving legacy fields and de-duplication.
- [ ] **Step 4: Re-run the targeted test** and verify it passes.

### Task 2: Source-oriented Constellation threads

**Files:**

- Modify: `js/atlas.js`
- Modify: `css/atlas.css`
- Test: `tests/atlas-relationship-context.test.mjs`

**Interfaces:**

- Add a focused relationship-card renderer that consumes the extended `JIHANKI_RELATIONSHIPS.links(record)` objects.
- Outgoing cards show focused record → related record.
- Incoming cards show related record → focused record.
- Metadata cards show two associated endpoints without an arrow and a clear “type/direction not specified” explanation.
- Both endpoints retain stable IDs and canonical open/follow actions.

- [ ] **Step 1: Add failing rendering assertions** for endpoint titles, direction, exact authored label, origin and metadata ambiguity.
- [ ] **Step 2: Run the targeted test** and verify it fails because the current list does not show endpoint direction.
- [ ] **Step 3: Implement connection-thread markup** and CSS; do not add a graph layout or line geometry.
- [ ] **Step 4: Verify empty and missing-endpoint states** with tests and keep all archive-controlled text escaped.

### Task 3: Context-preserving Atlas lenses

**Files:**

- Modify: `js/atlas.js`
- Modify: `js/machine.js`
- Modify: `css/atlas.css`
- Test: `tests/atlas-relationship-context.test.mjs`
- Test: `tests/atlas-navigation.test.mjs`

**Interfaces:**

- The shared Atlas state may carry `focusRecordId`, `place`, `recordId`, `trailId` and `query`.
- Lens changes preserve the state already in `atlasState`; a fresh open from outside Atlas starts with clean state.
- Territory shows the focused record's place membership as context.
- Chronicle shows the focused record's raw catalogue date field and a caveat that it does not establish event/capture semantics.
- Trajectories shows direct authored `photoIds` references to the focused record; shared place membership alone does not generate a journey link.
- Constellations uses the focused record as its relationship root.

- [ ] **Step 1: Add failing tests** for focused-record context in Territory, Chronicle and Trajectories.
- [ ] **Step 2: Run the targeted tests** and verify the new focus context is absent.
- [ ] **Step 3: Add focus-context renderers** and preserve only valid, source-backed context.
- [ ] **Step 4: Update the lens click handler** to carry the current `atlasState` when switching lenses; keep fresh Home opens clean.
- [ ] **Step 5: Verify Atlas source Back restores its prior lens, focus and scroll state** through existing machine regression tests.

### Task 4: Full regression and browser verification

**Files:**

- Inspect: `index.html`, `.github/workflows/qa-baseline.yml`
- Verify: `tests/*.test.mjs`, desktop/mobile Chromium QA

- [ ] **Step 1: Run `node --test tests/*.test.mjs`** on the pushed exact branch head through CI.
- [ ] **Step 2: Inspect CI logs** for archive-index, machine and Atlas failures; report pre-existing failures separately.
- [ ] **Step 3: Run desktop/mobile Chromium QA** and inspect screenshots for the four lenses, relation cards, source opening, Back and mobile layout.
- [ ] **Step 4: Re-read the spec and this plan** against the final diff; record any deferred gaps and exact validation evidence.

## Execution Notes

- The repository cannot currently be cloned in the active runtime because DNS resolution for `github.com` fails. Changes are applied to the connected GitHub branch; GitHub Actions is the executable test environment.
- The existing Atlas module and prior navigation architecture are retained. This plan improves their source semantics and context flow rather than replacing the cabinet.
