# Game Engine / Machine Integration — superseded guide

This former implementation guide is superseded by two current references:

- The [Machine Integration Contract](../project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md) remains the binding host, cabinet-control, HOME and machine-dialog contract.
- The [Runtime and Visitor Experience Map](RUNTIME_AND_VISITOR_EXPERIENCE_MAP.md) records the actual production engine, host adapter, save namespaces, visitor routes, return semantics and known legacy ESM divergence.

The classic engine loaded by `index.html` is the production authority. The unmounted ESM standalone runtime modules (`js/game/app.mjs`, `core.mjs`, `save.mjs`, and `entry.mjs`) were removed in M44.16 after production/test reference reconciliation. The old ESM save namespace remains as compatibility data: `js/game-save.js` continues to read and migrate existing primary/backup/recovery values, and the production migration fixtures remain in `tests/game-engine-save.test.mjs`. Do not delete or overwrite those visitor storage keys as part of runtime cleanup. This page is retained only as a stable link target for older briefs and handoffs.
