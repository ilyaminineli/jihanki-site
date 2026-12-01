# JIHANKI — Feature Registry

**Purpose:** Canonical inventory of JIHANKI's approved and existing player-facing features, technical systems and their verification state.
**Owner:** Integration Coordinator. Specialists supply evidence in their role handoffs; they do not independently edit this shared registry.

## Feature status model

Use separate status fields for design, implementation, integration, discoverability and verification. Do not collapse them into a single “done” label.

- **Design:** not specified / proposed / approved / deferred / rejected.
- **Implementation:** absent / partial / implemented.
- **Integration:** disconnected / connected / conditionally connected.
- **Access:** player-facing route / conditional route (state must be named) / no visitor-facing route / not player-facing.
- **Verification:** not tested / source-checked / automated tests passed / browser-tested / device-tested / playtested.

A feature is not “implemented” merely because a document, schema, test or proposal exists. A feature is not “discoverable” merely because its HTML or handler exists. Record the exact visitor route and the state conditions under which it appears.

## Registry

The Integration Coordinator must populate and validate this table during the current cross-agent audit. Do not invent implementation claims to fill empty cells.

| Feature ID | Feature | Design source | Runtime source | Visitor access path / visibility conditions | Responsible role | Design | Implementation | Integration | Verification | Open issue / dependency |
|---|---|---|---|---|---|---|---|---|---|---|
| — | Coordinator to populate from the actual branch and specialist evidence | — | — | — | — | — | — | — | — | — |

## Required entry fields

For every feature, record:

- Stable Feature ID; keep it unchanged across rounds.
- Visitor-facing name and one-sentence purpose.
- Design source document and relevant section.
- Actual runtime files, DOM IDs, selectors, exported APIs or data IDs.
- Exact path a visitor follows to reach it.
- Visibility and disabled conditions, including scene/state dependencies.
- Accountable specialist role.
- Design, implementation, integration, access and verification states.
- Test evidence with commit SHA, workflow/run ID or manual test record.
- Known limitation, unresolved decision or explicit deferral.

## Change control

1. The Integration Coordinator checks the current branch before editing this registry.
2. Never remove a previously registered feature silently. Mark it superseded, deferred or rejected and link the decision.
3. Distinguish a renamed feature from a replacement feature.
4. When source code changes, update runtime references and verification evidence.
5. When the access route changes, update the visitor path and the relevant design/playtest documents.
6. If two sources disagree, record the contradiction in the Integration Audit before changing the status.
7. Keep this registry concise enough to use as the first stop before starting a new implementation task.
