# Owner-Correction Briefs

This folder is the canonical source for project-owner corrections arising from review of the integrated JIHANKI application: bugs, incorrect UI or visual design, confusing interactions, architectural misuse, missed requirements and concrete implementation suggestions.

**Mandatory for every new or resumed task:** read this index, inspect all briefs relevant to the assigned feature/files/user flow, and compare the current application and documentation against their requirements. These are actionable owner decisions, not optional inspiration. A relevant brief supersedes older conflicting wording in design docs, contracts, QA expectations, prompts, handoffs and agent reports. Link the brief ID and unresolved item IDs in the task brief, Work Board row and role handoff.

## Current briefs and resolution state

| Brief | Scope | Accountable lead | Overall status | Next step |
| --- | --- | --- | --- | --- |
| [JH-UI-001 — Machine Mode, HOME Lifecycle and CRT Integration](JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md) | HOME/mode lifecycle, round-control pictograms, CRT design parity and compact layout, reuse of existing machine windows/modules | Web Developer | **OPEN — ready for specialist assignment** | Implement required corrections, then perform integrated browser/device verification |

## Status lifecycle

Track each individual correction item in its originating brief. Use:

- **OPEN** — identified and not yet being implemented.
- **IN_PROGRESS** — an owner is actively implementing it.
- **BLOCKED** — work or verification depends on a missing fix, decision or environment.
- **SOLVED** — the actual requested behaviour/design is corrected and accepted evidence is recorded at an exact commit SHA.
- **DEFERRED** — the owner explicitly postponed it; this is not solved.

For UI/interaction corrections, SOLVED additionally requires relevant browser verification at representative desktop and mobile sizes, with screenshots or reproducible evidence where available. Record test commands/results, environment, viewport/device, commit SHA and links/paths to evidence in the original brief. A code file existing, a commit being pushed, a unit test passing, or documentation being edited does not alone solve a visible/UI defect.

The overall brief status can become **SOLVED** only when every required correction item is SOLVED. If any item is OPEN, IN_PROGRESS, BLOCKED or DEFERRED, keep the brief open/partially resolved and show the remaining state. The accountable implementation lead updates item evidence; the Integration Coordinator keeps this index and the Work Board aligned. The project owner retains final acceptance authority.

## Brief inventory

- [JH-UI-001 — Machine Mode, HOME Lifecycle and CRT Integration](JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md): correct game-mode exit, round-control pictograms, CRT visual parity, compact layout and reuse of existing JIHANKI modules.

Do not duplicate these issues into a second tracker. Use stable correction item IDs inside each brief and link them from the canonical Work Board and task handoffs.
