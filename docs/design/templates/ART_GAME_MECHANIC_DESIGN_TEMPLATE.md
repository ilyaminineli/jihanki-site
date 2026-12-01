# JIHANKI — Mechanic Design Template

Use this template before implementing a new interaction. It is a design check, not a requirement to formalise every tiny interface detail.

## Proposal

- **Working name:**
- **Status:** idea / prototyping / approved / implemented / retired
- **Milestone:**
- **Related archive records or events:**

## Artistic reason

What does this mechanic let the visitor notice, feel, understand, preserve or revisit that the current experience does not?

## Visitor action

What does the visitor actually do? Describe it in one or two plain sentences.

## Machine-host integration

- Which existing cabinet component hosts the interaction: CRT, selector, coin control, HOME, pickup slot, receipt, maintenance or another approved surface?
- What does the visitor see or operate on the original machine?
- Does the original cabinet remain the persistent frame while this mechanic is active?
- Is the scene a view/state inside the existing application rather than a separate page or shell?

A mechanic must not require a second game application, `game.html` destination, iframe or full-page replacement of the cabinet. See `JIHANKI_MACHINE_INTEGRATION_CONTRACT.md`.

## System response

What changes in the interface, available content, machine state, collection or visitor path?

## Trigger and conditions

- Required encounters or actions:
- Optional conditions:
- Repeat behaviour:
- Failure or unavailable state:

## Persistence

- Session-only / browser-local / archive-global / other:
- What survives reload:
- What resets and when:
- Can the visitor clear it:

## Evidence and content dependencies

Which archive links, documents, source files or owner recollections support this mechanic? Does it rely on an interpretive connection, and is that identified as such?

## Mobile interaction

How does the mechanic work on a phone? What are the tap targets, navigation and accessibility considerations?

## Risks

Could it confuse navigation, encourage repetitive clicking, create a completion grind, expose personal information, misrepresent archive facts or make the machine metaphor harder to understand?

## Acceptance test

Describe an observable test that proves the mechanic behaves as intended.

## Decision

- **Keep / revise / postpone / reject:**
- **Reason:**


## Owner-correction briefs — current owner decisions

Before using this reference to plan or execute a new design/research task, consult the [Owner-Correction Briefs index](../../implementation/owner-correction-briefs/README.md) and review any relevant owner correction. The briefs preserve explicit findings from the project owner's review of the integrated application; relevant corrections supersede older conflicting assumptions in this document. Record applicable brief and correction-item IDs in the new task and handoff. A correction is SOLVED only after its requested result is implemented and verified, with exact commit/test evidence and browser/device evidence for UI work. Do not treat a design proposal, research note or documentation-only change as a solved runtime defect.
