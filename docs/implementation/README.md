# Implementation Documentation

This directory contains the current source-ownership map, machine integration rules and owner-correction requirements.

## Current references

- [Runtime and Visitor Experience Map](RUNTIME_AND_VISITOR_EXPERIENCE_MAP.md) — canonical M11 source map for live routes, production runtime, state ownership, save namespaces, return semantics and remaining discrepancies.
- [Machine Integration Contract](../project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md) — binding rule for the single cabinet host, CRT, machine-owned artifact dialog and physical controls.
- [Front-End Ownership Map](FRONTEND_OWNERSHIP_MAP.md) — CSS/JavaScript ownership, integration boundaries and safe staged refactoring.
- [Owner-Correction Briefs](owner-correction-briefs/README.md) — canonical owner decisions and required acceptance evidence.
- [Historical first implementation](archive/CABINET_FORECOURT_IMPLEMENTATION_HISTORICAL.md) — retained technical record of the superseded standalone-page first pass.

- [M44 Deconsolidation Plan](M44_DECONSOLIDATION_PLAN.md) — staged extraction order, measured decisions and legacy ESM retirement gates.
- [M44.10 Cache and Frame-Boundary Validation](M44_SOUNDscape_CACHE_FRAME_VALIDATION_2026-12-17.md) — QA-only CacheStorage provenance and frame/layout attribution.
- [M44.11 Range-aware Media Cache Decision](M44_RANGE_AWARE_MEDIA_CACHE_DECISION_2026-12-17.md) — product requirement deferred; existing Range bypass retained.
- [M44.12 Legacy ESM Retirement Audit](M44_LEGACY_ESM_RETIREMENT_AUDIT_2026-12-17.md) — current production/import graph, remaining legacy test dependencies and save-migration compatibility boundary.
- [M44.15 Legacy ESM Test-Contract Reconciliation](M44_LEGACY_ESM_TEST_RECONCILIATION_2026-12-17.md) — coverage mapping and accepted retirement of the obsolete standalone test harness; production runtime retained.
- [M44.16 Legacy ESM Runtime Retirement](M44_LEGACY_ESM_RUNTIME_RETIREMENT_2026-12-17.md) — source-reference audit, removal of the unmounted ESM cluster, and preservation of legacy save migration.

## Superseded source reports

The former Integration Audit, Integration Reconciliation Report and Game Engine / Machine Integration guide have been reduced to compatibility notes at their original paths. Their current runtime, visitor-route and state-boundary facts are consolidated in the Runtime and Visitor Experience Map. The Work Board and Feature Registry remain the only task and feature status records.

## Owner-correction workflow

Read the [Owner-Correction Briefs](owner-correction-briefs/README.md) index before every new or resumed task, then inspect the full briefs relevant to the assigned scope. A relevant brief is an actionable owner requirement and supersedes older conflicting wording in project/design documents, integration contracts, test expectations and agent handoffs.

Every task brief and specialist handoff must name the relevant correction brief IDs and unresolved items. Track each item in its original brief as OPEN, IN_PROGRESS, BLOCKED, SOLVED or DEFERRED. SOLVED requires the actual requested change plus acceptance evidence at an exact commit SHA; visual/UI corrections also require representative real-browser checks. A commit or documentation edit alone is not proof. The overall brief becomes SOLVED only when every required item is solved and evidence is recorded.
