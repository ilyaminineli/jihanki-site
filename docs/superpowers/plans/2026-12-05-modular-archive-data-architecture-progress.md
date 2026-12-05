# M10 execution ledger

Plan: docs/superpowers/plans/2026-12-05-modular-archive-data-architecture.md

## Baseline

- Locked branch: game-design.
- Starting commit: 3136f66d26d92996c12520280e71ccb7b9016fc0.
- Source monolith: data/documents.json, 29 document objects, 339,785 bytes.
- QA run 47459423783: 139/139 passed.
- Archive/Browser run 47459423793: Chromium job passed; archive job failed before archive validation because generated sw-shell.js was stale (tracked v-b28bd10c, builder output v-38d8ac92).
- A local clone was unavailable because the execution environment could not resolve github.com; exact validation will be performed by the repository's GitHub Actions workflows.
- The existing game-design branch is the authorised isolated branch; main will not be modified.

## Task status

- Task 1: RED observed — `modular-archive-documents.test.mjs` failed all 4 new behaviours against the legacy reader; the separate legacy regression run retained 139/139 passes. Archive workflow stopped at the expected reader-contract step.
- Task 2: in progress — migration/index contract tests added before implementation; expected RED pending CI.
- Task 3: pending.
- Task 4: pending.
- Task 5: pending; gated on exact-head validation.

## Rulings

- Preserve JSON typed blocks in the first migration rather than converting them to Markdown. This minimises renderer and relative-media-link risk; independently editable per-document files solve the monolith problem without a content-format rewrite.
- Editorial sidecars are not security-private. They are excluded from visitor UI and search while retained in the public repository for integrity review.