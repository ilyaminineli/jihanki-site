# Game Engine / Machine Integration — superseded guide

This former implementation guide is superseded by two current references:

- The [Machine Integration Contract](../project/JIHANKI_MACHINE_INTEGRATION_CONTRACT.md) remains the binding host, cabinet-control, HOME and machine-dialog contract.
- The [Runtime and Visitor Experience Map](RUNTIME_AND_VISITOR_EXPERIENCE_MAP.md) records the actual production engine, host adapter, save namespaces, visitor routes, return semantics and known legacy ESM divergence.

The classic engine loaded by `index.html` is the production authority. The unmounted ESM implementation and its save namespace must not be deleted or overwritten until the M11 migration and test gates are complete. This page is retained only as a stable link target for older briefs and handoffs.
