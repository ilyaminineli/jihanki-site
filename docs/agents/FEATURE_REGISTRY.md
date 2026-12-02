# JIHANKI — Feature Registry

**Purpose:** Canonical inventory of designed, implemented and visitor-accessible JIHANKI features.  
**Owner:** Integration Coordinator. Specialists provide source/verification evidence in their own handoffs; they do not edit this registry.  
**Audited runtime source:** bb21e5158e33f28f83572d6c128c5c1b3d3e3379  
**Current documentation HEAD:** 179527f343d26ce6b65a59bb05a50819c50a69b0 (two doc-only commits after runtime snapshot)  
**Main at comparison:** 2c008acb2471800258e2e8f1457eee942d4ea558 (runtime snapshot was 71 ahead / 1 behind; current docs-only branch HEAD is 73 ahead / 1 behind)  
**Canonical player-facing host:** index.html / original vending-machine cabinet  
**Related owner correction:** JH-UI-001 — C1–C4 IN_PROGRESS; C5 BLOCKED. The original brief remains the item-level resolution ledger.

## Status model

- **Implemented, browser verification pending:** Active visitor route and runtime implementation exist; representative browser/device evidence is not complete.
- **Implemented, exact-head automation not green:** Runtime/source exists, but the current exact-head test gate is failing or not yet complete.
- **Implemented, owner decision pending:** Working visitor route exists; the owner has not approved its inclusion in the frozen slice.
- **Designed only:** Design exists without an active runtime route.
- **Implemented but inaccessible:** Source exists, but no canonical visitor route is connected.
- **Rejected:** Explicitly superseded or prohibited as player-facing architecture.
- **Blocked / Deferred:** Use only for a real dependency or owner-approved deferral. Deferred is not solved.

Source, automated, browser, physical-device, keyboard, screen-reader, audio and unfamiliar-player evidence must remain separate.

## Exact-current-head browser evidence

[Archive workflow #46956603734](https://github.com/ilyaminineli/jihanki-site/actions/runs/46956603734) contains a successful Chromium job on source HEAD bb21e5158e33f28f83572d6c128c5c1b3d3e3379. Playwright tested desktop 1440×960 and mobile 390×844. It recorded zero axe violations across 12 scans, no horizontal overflow/page errors/failed local requests, eight accessible action-control names, desktop keyboard Tab order and visible focus, mobile touch activation of exercised controls, Pocket-dialog focus restoration, HOME, and save-preserving reload/re-entry. The eight physical controls measure 36.38×34.92 CSS px on desktop and 27.07×25.99 px on mobile. The report notes 14 axe-incomplete checks across the scans; these need human review. Artifact jihanki-browser-qa-1626 contains report.json, axe data and screenshots. This is emulated-browser evidence, not physical-device or screen-reader acceptance.

The Archive/reference-integrity job in that same workflow failed after syntax, sitemap, SEO and game-world checks, at the generated offline-shell freshness step. Interface hierarchy/geometry, archive relationship/local-asset and media-manifest checks were skipped. The separate QA baseline #46956603664 remains red at 118/120.

## Registry

## Supporting archive integration

Themed relationship data is split into record links, place links and trails and loaded before the relationship query API. The curated Satyam 1 trace is source-backed and checks that photo-127, daily-2026-08-03 and photo-173 have been encountered before awarding its field-pass. The archive relationship/local-asset validator was skipped on the current exact-head run after generated shell validation failed, so this remains source/test-supported but not current-head archive-validator-verified. Supporting source: [relationships.js](../../js/relationships.js), [record-links.js](../../data/relationships/record-links.js), [place-links.js](../../data/relationships/place-links.js), [trails.js](../../data/relationships/trails.js), [memory-traces.js](../../js/memory-traces.js) and [satyam-trace-source.test.mjs](../../tests/satyam-trace-source.test.mjs). This is archive infrastructure, not a second game or extra scene. Visitor-facing/browser verification remains separate from source/test presence.

## Change control

The latest source-only owner contribution before this documentation refresh is commit bb21e5158e33f28f83572d6c128c5c1b3d3e3379, which changes five sound/archive descriptions in data/archive.js; no visitor-facing game runtime changed.

1. Preserve stable Feature IDs; do not silently remove or renumber entries.
2. Specialists refresh their own canonical handoffs and assigned implementation paths.
3. The Integration Coordinator alone updates this registry and the Work Board.
4. When an access path changes, update both the visitor route and matching runtime source.
5. A design document, stylesheet or test fixture alone does not prove a visitor-facing implementation.
6. Keep automated results distinct from browser, device, screen-reader, audio and unfamiliar-player acceptance.
7. Read the [owner-correction index](../implementation/owner-correction-briefs/README.md) and every relevant brief before each new or resumed task.
