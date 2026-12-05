# M10 execution ledger

Plan: docs/superpowers/plans/2026-12-05-modular-archive-data-architecture.md

## Baseline and migration

- Locked branch: `game-design`; `main` was not modified.
- Starting commit: `3136f66d26d92996c12520280e71ccb7b9016fc0`.
- Legacy source at migration: 29 document objects, 339,785 bytes.
- Extracted 29 independent document bodies, 28 editorial sidecars, a canonical document manifest, a compact public search index and an event index.
- Public search index: 26 public documents and 9,040 generated terms; internal records and editorial sidecars are excluded.
- Original date precision was preserved; month/year-level accounts were not assigned invented days.
- Original typed JSON blocks and renderer were retained. The machine host awaits one body before synchronous rendering.
- The service-worker shell precaches only the document/search/event indexes; document bodies load on demand.

## Pre-deletion exact-head verification

- Implementation commit: `d19cb93ceab23fd5aef3c8ac74c177ab9e3e8752`.
- QA workflow: [run 47466450743](https://github.com/ilyaminineli/jihanki-site/actions/runs/47466450743) — 149/149 tests passed.
- Archive and browser workflow: [run 47466685475](https://github.com/ilyaminineli/jihanki-site/actions/runs/47466685475) — archive/reference integrity and desktop/mobile Chromium passed.
- Checks included generated-index reproducibility, modular reader contracts, game-core tests, offline shell, interface validation, archive relationships, local media and media manifest.
- These results authorised the legacy-source deletion. The deletion commit must repeat every check.

## Finalisation

- The production-data test now verifies all 29 manifest entries, body IDs, sidecar associations, public search membership and event-index membership without reading the former aggregate file.
- Synthetic schemaVersion 1 fixtures remain to test the reusable migration utility; they do not rely on a repository copy of the legacy file.
- The redundant migration-time production snapshot comparison has been removed.
- The legacy aggregate file is removed in this dedicated post-validation commit. The manifest, per-document bodies, generated indexes and editorial sidecars are now the sole source of truth. Final post-deletion exact-head CI and Chromium verification remain mandatory.

## Architecture decisions

- JSON typed blocks remain the canonical body format; no Markdown conversion or content rewriting was performed.
- Editorial sidecars are not security-private. They are excluded from visitor UI and search but remain in the public repository for integrity review.
