# JIHANKI Atlas of Traces Implementation Plan

> **For agentic workers:** Execute this plan task-by-task using the inline/native workflow. Steps use checkbox syntax for tracking.

**Goal:** Add one Atlas panel inside the existing JIHANKI CRT with Territory, Constellations, Chronicle and Trajectories lenses grounded in the current canonical archive systems.

**Architecture:** Add a read-only `JIHANKI_ATLAS` projection module that consumes existing geography, relationships, chronology and trail APIs. Integrate it through the existing machine-owned artifact panel and delegated click handler; do not create a second app shell or canonical data store.

**Tech Stack:** Vanilla JavaScript, existing HTML/CSS, Node.js `node:test`, existing GitHub Actions Chromium QA.

**Spec:** `docs/superpowers/specs/2026-12-07-jihanki-atlas-of-traces-design.md`

## Global Constraints

- Work only on `game-design`; do not merge to `main` or deploy.
- The existing JIHANKI cabinet and CRT remain the only player-facing application.
- Preserve stable archive IDs and current data ownership.
- Do not add inferred record/place edges, new coordinates, new route geometry or stronger truth labels.
- Use the existing eight physical controls; lens switches are content navigation inside the CRT.
- Keep desktop and mobile parity, keyboard accessibility, readable labels and reduced-motion support.
- Existing map, chronology, archive-record, X/close, game-save and Home semantics must remain intact.

## Review Focus

- Empty archive / no relationship records: show an honest empty state without breaking the lens shell.
- Generic `related-record` links: state that the source provides no more precise relation kind.
- Missing or partial place metadata: keep the item unplotted/unresolved rather than assigning a coordinate.
- Trails with no stages, photos or stops: render available fields only and do not invent route detail.
- Record/view return after repeated drill-down: Back returns to the originating Atlas lens and selected record; X still closes normally.

---

### Task 1: Read-only Atlas projection module

**Files:**

- Create: `js/atlas.js`
- Test: `tests/atlas-navigation.test.mjs`

**Interfaces:**

- Consumes: `JIHANKI_GEOGRAPHY.places()`, `JIHANKI_GEOGRAPHY.entries(place)`, `JIHANKI_GEOGRAPHY.locations(record)`, `JIHANKI_MAP.render(mode)`, `JIHANKI_MAP.positions`, `JIHANKI_DISCOVERY.search(query)`, `JIHANKI_RELATIONSHIPS.links(record)`, `JIHANKI_RELATIONSHIPS.placeEdges()`, `JIHANKI_RELATIONSHIPS.trails()`, `JIHANKI_TEMPORAL.render()` and `.stats()`.
- Produces: `window.JIHANKI_ATLAS.render(view, state?)`, `window.JIHANKI_ATLAS.views()`, `window.JIHANKI_ATLAS.currentViewMarkup(view, state?)`.
- State shape: `{ place?: string, recordId?: string, query?: string, trailId?: string }`.
- Territory embeds `JIHANKI_MAP.render("geography")` and removes only the map renderer's legacy toolbar/description; keep existing canvas, place anchors, index and controls.
- Constellations uses labelled record-link rows and separately listed place memberships. It must not render a force graph or geographic lines.
- Chronicle reuses the current temporal renderer.
- Trajectories reads existing trail objects and renders ordered stops/stages/media without line geometry.

- [x] **Step 1: Write failing tests**
  - Add `tests/atlas-navigation.test.mjs` with tests for: four view definitions; Territory calls geography-only map rendering and removes the legacy mode switcher; Constellations separates record links from location membership and preserves `kind`/`label`; generic links are explicitly generic; Chronicle delegates to the current temporal module; Trajectories preserves stop order and never draws route geometry; unknown view falls back to Territory; missing records/trails render safe empty states.
- [x] **Step 2: Run tests and verify the expected failure**
  - Run: `node --test tests/atlas-navigation.test.mjs`
  - Expected: FAIL because `js/atlas.js` does not yet exist.
- [x] **Step 3: Implement the minimal read-only Atlas projection in `js/atlas.js`**
  - Export `views()` as the four stable lens descriptors.
  - Implement `render(view, state)` as a shared nav shell plus one lens body.
  - Escape all archive-supplied text and media attributes.
  - For relationship rows, show source-authored relation label and kind; do not invent direction or epistemic status.
  - For place context, show only location membership and exact place-edge label/kind.
  - For Trajectories, render ordered stops and existing stages/photos without map lines.
- [x] **Step 4: Run the Atlas tests**
  - Run: `node --test tests/atlas-navigation.test.mjs`
  - Expected: all Atlas unit tests pass.

### Task 2: Machine integration and contextual return

**Files:**

- Modify: `js/machine.js`
- Test: `tests/machine-host-architecture.test.mjs`
- Test: `tests/atlas-navigation.test.mjs`

**Interfaces:**

- Add machine-owned `openAtlas(view, state?)`, `rememberAtlasReturn()`, `atlasReturnMarkup()`, and `returnToAtlas()`.
- Atlas state is view-local presentation state only; it does not write to archive storage or game saves.
- Use the existing `openSystemPanel(title, content, state, view)` with `view="atlas"`.
- Existing canonical record opening remains `openItem(item)`; Atlas record buttons use a finite data attribute handled by the existing `artifactContent` delegated click listener.

- [x] **Step 1: Write failing tests**
  - Assert the machine exposes `openAtlas` and opens the Atlas with `currentView="atlas"`.
  - Assert the delegated handler switches lenses and opens selected place/record/trail details.
  - Assert opening a canonical record from Atlas includes `BACK TO ATLAS` and returning restores the same view/state.
  - Assert the standard artifact X/close path does not become a Back action.
- [x] **Step 2: Run the focused tests and verify failure**
  - Run: `node --test tests/atlas-navigation.test.mjs tests/machine-host-architecture.test.mjs`
  - Expected: FAIL because Atlas machine navigation is not wired.
- [x] **Step 3: Implement machine integration**
  - Add a small Atlas presentation state and contextual return snapshot.
  - Add Atlas delegated click actions for lens, record, place, trail, search and source-open interactions.
  - When a record opens from Atlas, prepend a contextual Back control; do not change the X button semantics.
  - Route existing map/timeline entry shortcuts that are intended to mean exploration into Atlas / Territory. Keep any lower-level map renderer API intact.
  - Bind the existing map pan/zoom controller when Territory is rendered.
- [x] **Step 4: Run focused tests**
  - Run: `node --test tests/atlas-navigation.test.mjs tests/machine-host-architecture.test.mjs tests/temporal-chronology.test.mjs`
  - Expected: all focused tests pass.

### Task 3: Atlas styling and production registration

**Files:**

- Create: `css/atlas.css`
- Modify: `index.html`
- Test: `tests/atlas-navigation.test.mjs`

- [x] **Step 1: Add stylesheet/loader registration assertions**
  - Assert `index.html` includes `css/atlas.css` and loads `js/atlas.js` after its dependencies but before `js/machine.js`.
  - Expected: FAIL before registration is added.
- [x] **Step 2: Implement Atlas CRT styling**
  - Use the existing CRT visual language, CSS custom properties, restrained line work, readable relationship rows and compact lens navigation.
  - Preserve the existing map and chronology module styles; do not globally restyle their internals.
  - Provide narrow-screen wrapping and adequate touch targets; focus-visible states; reduced-motion fallback.
- [x] **Step 3: Register Atlas assets**
  - Add the stylesheet next to the existing chronology/map styles.
  - Load `js/atlas.js` after `map.js`, `temporal.js`, `discovery.js`, `relationships.js`, and `geography.js`, and before `machine.js`.
- [x] **Step 4: Run focused tests**
  - Run: `node --test tests/atlas-navigation.test.mjs tests/machine-host-architecture.test.mjs tests/temporal-chronology.test.mjs`
  - Expected: all focused tests pass.

### Task 4: Exact-head regression and browser verification

**Files:**

- Inspect/update only in-scope failures.
- Preserve all existing archive/game data.

- [x] **Step 1: Run the full Node suite**
  - Run: `node --test tests/*.test.mjs`
  - Expected: all tests pass; report any unrelated pre-existing failures by exact test name.
- [ ] **Step 2: Run GitHub Actions on exact `game-design` head**
  - Confirm the archive regression workflow and desktop/mobile Chromium QA run on the latest commit.
  - Expected: Atlas navigation, map canvas, chronology, record opening, return paths, Home and eight physical controls are not regressed.
- [x] **Step 3: Review diff and source invariants**
  - Confirm no changes to canonical archive, place, record-link, place-link, event or trail data.
  - Confirm no browser navigation, guessed coordinates, generated edges or speculative route geometry.
- [x] **Step 4: Commit**
  - Keep each task's test and implementation changes committed on `game-design` with focused messages.

## Verification record — 7 December 2026

**Implementation head:** `5984b438009760686aaafdd7d41b0bf0a22a8aba` (subsequent plan-only documentation update may follow).

- Atlas unit/integration and full Node regression suite: **209 passed, 0 failed**.
- Desktop/mobile Chromium Atlas browser QA: **passed**. Territory reports 67 placed pins, zero outside map bounds, legend 12px desktop / 10px mobile. The tested constellation exposes 21 direct source relationships, separate place membership and no graph lines. Chronicle uses all 384 canonical records with source date precision. Trajectories preserve authored order without route geometry.
- Offline-shell generation/check, document indexes, media manifest, sitemap/SEO and interface hierarchy checks: **passed**.
- The separate archive-content integrity validator remains **failing on canonical source issues outside this implementation**: plain-text photo IDs in descriptions (photo-277, photo-289, photo-272), photo-180 timestamp/filename mismatch, invalid structured-document records (kadoya-shoten-miura, japan-trip-2026), unresolved document media/record references, and incomplete Kadoya connected-record references. Canonical archive/editorial/event/relationship source data was not modified to mask these failures.
- No merge to `main` and no deployment were performed.
