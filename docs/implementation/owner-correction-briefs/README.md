# Owner-Correction Briefs

This folder is the canonical source for project-owner corrections arising from review of the integrated JIHANKI application: bugs, incorrect UI or visual design, confusing interactions, architectural misuse, missed requirements and concrete implementation suggestions.

**Mandatory for every new or resumed task:** read this index, inspect every brief relevant to the assigned feature/files/user flow, and compare current application/docs to its requirements. Owner corrections are actionable requirements; a relevant brief supersedes older conflicting guidance. Record brief IDs, correction item IDs, owner, allowed paths and acceptance evidence in the task and role handoff.

## Current briefs and resolution state

| Brief                                                                                                                 | Scope                                                                                                                                                       | Accountable lead                       | Overall status                                                           | Next step                                                                                                                                  |
| --------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------- | ------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------ |
| [JH-UI-001 — Machine Mode, HOME Lifecycle and CRT Integration](JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md) | HOME/mode lifecycle, round-control pictograms, CRT parity/compact layout, readable long-form content, desktop-wide artifact window and machine-window reuse | Web Developer, with Systems/QA support | **IN_PROGRESS — implementation present; browser/device acceptance open** | Complete C1–C4 acceptance evidence, including desktop reading/wide-window and mobile fallback checks; then assess C5 integrated acceptance |

The originating JH-UI-001 brief remains the only detailed correction ledger. Current item states: **C1 IN_PROGRESS, C2 IN_PROGRESS, C3 IN_PROGRESS, C4 IN_PROGRESS, C5 BLOCKED**. No item is SOLVED or DEFERRED. C4 now includes the desktop-readable artifact-window typography and optional wide mode; browser/device verification is still outstanding. The current branch passes automated QA/archive workflows, but the UI corrections still require relevant real-browser/device evidence.

## Status lifecycle

Track each item in its original brief using:

- **OPEN** — identified and not yet being implemented.
- **IN_PROGRESS** — implementation is underway or implementation exists but required acceptance is incomplete.
- **BLOCKED** — requires a missing fix, dependency, environment or owner decision.
- **SOLVED** — requested behaviour/design is corrected, integrated and accepted with evidence at an exact commit SHA.
- **DEFERRED** — explicitly postponed by the project owner; not solved.

For UI/interaction corrections, SOLVED also requires relevant browser verification at representative desktop and mobile sizes, with screenshots or reproducible evidence where available. Record test commands/results, environment, viewport/device, commit SHA and evidence path in the originating brief. A source file existing, a code commit, a passing unit test or documentation update alone does not solve a visible/UI defect.

The overall brief may become SOLVED only when every required item is SOLVED. If any item is OPEN, IN_PROGRESS, BLOCKED or DEFERRED, keep the overall brief open and show the remaining state. The accountable implementation lead updates item evidence; the Integration Coordinator keeps this index and the Work Board aligned. The project owner retains final acceptance authority.

## Brief inventory

- [JH-UI-001 — Machine Mode, HOME Lifecycle and CRT Integration](JH-UI-001_MACHINE_MODE_CRT_AND_CONTROL_INTEGRATION.md): physical HOME exits game mode to normal JIHANKI home; icon-only round controls; CRT design parity and compact panel layout; reuse of machine-owned windows without duplicate modals.
