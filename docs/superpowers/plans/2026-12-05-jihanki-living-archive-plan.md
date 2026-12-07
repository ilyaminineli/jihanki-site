# JIHANKI — Living Archive Reinvention Implementation Plan


> **Superseded as the active roadmap (7 December 2026):** This is a historical planning snapshot. The authoritative sequence is [M11–M17 Main Development Milestones](../../project/DEVELOPMENT_MILESTONES.md), with implementation details in the [7 December Archive-first Execution Plan](2026-12-07-jihanki-archive-authoring-and-modularisation-plan.md). Keep completed work and still-valid design context as history; do not reopen or assign tasks solely from this older sequence.

> Planning document for the game-design branch. Use the milestone sequence below as the single forward plan for the reinvention direction. Each implementation task must have a task brief, exact allowed paths, owner-correction references and verification evidence.

**Goal:** Rework JIHANKI from a discrete game layer into one coherent, lifelike archive-machine whose gameplay emerges from interactions among canonical archive entities, machine systems and visitor-local memory.

**Architecture:** Keep the existing JIHANKI cabinet as the sole player-facing application. Keep canonical archive material and typed relationships as the source of truth. Add optional, modular experience profiles that reference canonical entity IDs and invoke finite, deterministic runtime handlers. Reuse existing site systems.

**Specification:** docs/superpowers/specs/2026-12-05-jihanki-living-archive-design.md  
**Research:** docs/design/research/2026-12-05-JIHANKI-LIVING-ARCHIVE-REINVENTION-RESEARCH.md  
**Locked branch:** game-design only. No merge, deployment, release or main-branch writes.

## Global constraints

- The current commit is a documentation/planning change; it does not change runtime behaviour or archive data.
- Re-read the live branch head and the owner-correction briefs before each implementation task.
- Work in the order of dependencies; do not add rooms or new archive clusters to avoid fixing current integration problems.
- Preserve the original cabinet, eight archive selectors, existing machine APIs and current owner-approved machine geometry.
- Preserve the M10 modular documents/events architecture. Never recreate data/documents.json or put editorial sidecars into visitor rendering/search.
- Keep one canonical source for archive entities and one canonical typed relationship graph.
- Do not add a new mechanic unless a canonical entity, visitor action, meaningful response and state owner are identified.
- JSON/YAML content may describe data and finite handlers only. It must not contain executable code, generated facts, arbitrary expressions or prompts for runtime LLMs.
- Keep documentary source, testimony/recollection, interpretation, uncertainty, fiction and visitor-authored material distinct.
- Keep Collection, receipts, stock, transactions, game-local inventory and visitor history separate unless a reviewed migration explicitly changes the contract.
- Treat tests, browser QA, physical-device checks, assistive technology, audible output and human playtesting as different forms of evidence.
- Do not mark an owner-correction item solved from a document or code commit alone.

---

## M11 — Experience rebaseline and runtime truth

**Purpose:** establish a truthful baseline before redesigning interaction or adding systemic behaviour.

### Task 11.1 — Reconcile product documents

- Adopt the research and design specification as the current direction.
- Update the Art Game Design Bible, Artistic Direction, Development Milestones, Archive-Driven Gameplay Vision, existing investigation plan, Documentation Index, Data Guide and Agent Delegation Guide.
- Mark the previous post-M10 milestone order as superseded, while retaining its source-level findings and the completed M10 history.
- Preserve all owner-correction briefs and current machine integration constraints.

### Task 11.2 — Map the actual visitor experience

- Create one canonical map of entry points, views, actions, state owners and return routes for home, the eight selectors, map, chronology, search, record viewer, relationships, Sound Lab, Archive Listening, Collection, receipts, Memory Traces, Maintenance and game scenes.
- Identify where the visitor currently crosses a product/mode boundary, loses context or sees duplicate controls.
- Verify each claim against index.html, the owning JavaScript module and relevant tests.
- Keep this inventory separate from internal implementation/editorial provenance.

### Task 11.3 — Run a human baseline evaluation

- Use the existing uncoached playtest protocol as a starting point, but test the whole cabinet rather than only puzzle completion.
- Observe whether visitors can enter from ordinary browsing, understand a contextual action, follow a relationship, compare or listen, return and resume.
- Record where they think they have entered a separate game, what seems like artificial/AI behaviour and which systems feel alive or lifeless.
- Distinguish no-discovery, confusion, deliberate wandering, accessibility friction and genuine lack of interest.
- Do not implement fixes during the observation session.

### Task 11.4 — Unify the production gameplay runtime

- Re-read the post-M10 source findings at the current branch head.
- Compare the classic-script runtime used by the cabinet with the parallel ES-module core/app path, including state contracts, conditions, action handlers, save keys and migrations.
- Select one authoritative domain runtime based on full production coverage, not on file age or preferred syntax.
- Port the live cabinet integration and tests to that runtime through compatibility adapters.
- Preserve existing saves and public machine APIs until equivalent tests cover the production route.
- Retire the duplicate path only after exact-head regression evidence.

**M11 acceptance**

- The current user journey is mapped and its friction is supported by source evidence or human observation.
- The single player-facing cabinet invariant is preserved.
- One authoritative runtime contract is used by production, validation and tests, or a clearly sequenced and tested migration remains approved.
- Existing Memory Weave and Three Marks behaviour is either preserved or explicitly dispositioned by the owner; no undocumented deletion occurs.
- Save migration, collection/receipt isolation and BACK TO TRACE/HOME return context are verified.
- The branch has a current automated QA baseline and a separate human baseline report.

---

## M12 — Modular archive catalogue and authoring foundation

**Purpose:** make every canonical content entity easier to find, edit, validate and reference.

### Task 12.1 — Inventory and stable registry

- Inventory all archive records, documents, event records, places, projects, works, relationships and current experience objects.
- Produce a generated registry/report of stable IDs, types, canonical owners, paths, inbound/outbound references and visibility.
- Do not create a second hand-maintained feature registry; this is a content/entity registry, with a different purpose.
- Identify duplicate, stale, missing, ambiguous and unused references without deleting or merging records automatically.

### Task 12.2 — Modularise the catalogue with migration tests

- Treat M10 as the migration model: one independently addressable entity file plus a small canonical manifest and generated indexes.
- Plan to split the current large data/archive.js catalogue into per-record or carefully grouped files only after recording current object shape and load-time behaviour.
- Preserve every stable archive ID, category, media path, date precision, label, metadata value, stock state, documentId and relationship pointer.
- Keep generated search and manifest outputs deterministic.
- Maintain a backwards-compatible window.JIHANKI_ARCHIVE or equivalent public read API during migration; do not change all callers at once.

### Task 12.3 — Authoring CLI and data guide

- Provide commands to list entities, inspect an ID, find references, inspect dependencies, validate content and check generated indexes.
- Make validation report actionable: exact file, ID, reference path, failure and suggested owner.
- Add schemas and templates only for data models used by the first pilot.
- Update docs/authoring/ and data/README.md so contributors know which file is canonical and which output is generated.

**M12 acceptance**

- All current archive entities are represented once and stable IDs remain unchanged.
- The site loads the modular catalogue through one compatibility API.
- Search, map, chronology, category browsing, document loading, media paths and relationship queries remain equivalent.
- Validators detect broken, duplicated and unused references without rewriting source content.
- A human contributor can find and edit one record without navigating a monolithic catalogue or guessing which generated file to change.

---

## M13 — Entity affordances and shared interaction runtime

**Purpose:** let mechanics attach to existing records and machine elements as optional data-defined affordances.

### Task 13.1 — Prove one profile on a small real cluster

- Choose a small group of verified canonical records that already have typed relations, dates, place information and/or source audio.
- Author optional profiles for a small subset only.
- Give each affordance a stable ID, visitor verb, target, finite handler, availability, response, state effects, truth-layer context and return behaviour.
- Keep source metadata and original content in their canonical owner; profiles reference it.

### Task 13.2 — Define a bounded handler and condition registry

- Support only handlers required by the pilot (for example: inspect, follow, compare, listen, locate, preserve and operate).
- Reuse existing owners for archive viewer, relationship graph, map, chronology, audio, Sound Lab, Collection and receipts.
- Keep condition evaluation deterministic and data-driven, with typed references.
- Reject unknown handlers and invalid references during validation.
- Avoid a general scripting language or an unrestricted plugin architecture.

### Task 13.3 — Context-sensitive presentation

- Show only interactions that have a valid target in the current context.
- Use plain labels describing action and target.
- Keep the canonical record accessible and preserve the return context.
- Do not require the visitor to enter a separate game mode or find a hidden action bank to interact with a record.

**M13 acceptance**

- The same entity supports its normal archive view and an optional contextual action without duplication.
- Multiple affordances can be composed from the same finite handlers.
- Different record types do not receive meaningless identical action lists.
- Errors and unavailable actions are explained and recoverable.
- Keyboard, touch, mobile and non-audio alternatives work.

---

## M14 — Coherent machine and environmental systems

**Purpose:** make the machine and environment feel responsive through understandable, authored state.

### Task 14.1 — Audit existing systems before additions

Review personality, anomalies, quiet signals, memory traces, field impressions, inventory, receipts, maintenance, soundscape, temporal and geography modules. Record for each its purpose, triggers, state ownership, persistence, visibility, accessibility and current usage.

### Task 14.2 — Integrate meaningful existing systems

- Use real chronology and place context for temporal/spatial continuity.
- Connect actual recordings to their documented visits and works.
- Use stock, pickup, receipts and maintenance only where their machine logic is coherent and not falsely shared/global.
- Let visitor-local saved encounters inform their personal path and return points.
- Use one shared audio owner and mute state; never introduce surprise loud playback or essential audio-only clues.

### Task 14.3 — Restrain artificial behaviour

- Disable or demote unexplained random anomalies, delayed messages and generic personality reactions until each has a specific reason and an accessible explanation.
- Prefer deterministic authored triggers based on a record, relationship, visitor action or declared machine state.
- Do not use runtime AI to invent facts, conversations or archive interpretation.
- Provide a quiet state; not every interaction requires a sound, animation or notification.

**M14 acceptance**

- Every responsive effect has a documented trigger, state owner, frequency/cooldown, persistence and reset behaviour.
- The visitor can understand the relationship between action and response.
- No fake live-world or generated factual claim is shown.
- Existing audio, mute, foreground playback and reduced-motion contracts are preserved.

---

## M15 — One integrated immersive archive prototype

**Purpose:** prove that a small archive cluster can produce engaging systemic exploration without a detached quest layer.

### Task 15.1 — Select a source-led cluster

- Select the pilot from verified existing archive material.
- Prefer a cluster with several record types and genuine relationships: photographs, diary/document, recording, place, event and a related work.
- Confirm every relationship and caveat before the prototype begins.
- Do not invent missing participants, events, chronology or source connections.

### Task 15.2 — Design the visitor route and alternate paths

- Begin from ordinary JIHANKI home or a natural archive entry point.
- Support at least two understandable ways to continue: for example a map route, a typed relation, a comparison or a sound/document trail.
- Let the visitor leave and return without losing their place.
- Make a record encounter rewarding before any investigation is complete.
- If an authored fictional mechanism is included, label the fiction and make its causal rules testable.

### Task 15.3 — Rework existing investigation mechanics

- Revisit Memory Weave: preserve its source records and evidence caveats, but remove artificial progress gates where they do not improve understanding.
- Revisit Three Marks: retain as a small optional machine-fiction encounter only if participants understand the slip/relay/pipe relationship without being coached; otherwise archive the design and remove the visitor-facing dependency through a reviewed migration.
- Do not treat keeping a mechanic as the default. Compare the interaction to a direct link, record viewer, map, timeline or comparison tool.

**M15 acceptance**

- The pilot is inside the original cabinet and uses canonical source IDs.
- The visitor can reach meaningful outcomes through more than one path where supported.
- The experience does not depend on a separate puzzle interface or opaque progress meter.
- A quiet visitor who only inspects or listens still has a complete experience.
- All claims and authored fiction have clear source/truth status.

---

## M16 — Contributor authoring workbench

**Purpose:** make the experience practical to maintain and extend for humans and LLM-assisted contributors.

### Task 16.1 — Make the file workflow reliable first

- Stabilise the registry, schemas, templates, validators and CLI from M12–M13.
- Provide list, inspect, create-from-template, validate, references and dependency-report operations.
- Generate indexes and registries; do not hand-edit generated outputs.
- Provide human-readable diffs and dependency warnings before applying migrations.

### Task 16.2 — Evaluate a local authoring UI only if justified

- Prototype a local-only workbench for browsing entities, editing a content profile, previewing its cabinet view and running validation.
- Keep source data files as the version-controlled canonical content.
- Do not add a hosted CMS, backend, account or cloud save without a separate architecture decision.
- Ensure the tool can display the difference between source facts, editorial sidecar information and visitor-facing experience metadata.

**M16 acceptance**

- A contributor can find, edit, validate and preview one entity/profile using a documented workflow.
- The tool identifies affected IDs and linked systems before changes are saved.
- All output remains reviewable in Git and compatible with the static-site deployment.
- The editor cannot silently alter source media or provenance.

---

## M17 — Human acceptance and careful expansion

**Purpose:** prove that the systemic direction is genuinely more interesting and understandable to visitors before scaling it.

### Work

- Run uncoached playtests with people unfamiliar with the repository, game vocabulary and source material.
- Test mobile first, then desktop parity, keyboard-only, screen-reader, muted audio and reduced-motion paths.
- Observe exploration, not just completion: what attracted attention, what visitors did next, how they understood system feedback, what they remembered and what they returned to.
- Measure confusion, perceived artificiality, accessibility barriers and source comprehension separately.
- Revise or remove mechanics that people cannot understand, do not value or cannot connect to the material.
- Expand the archive interaction profiles only after the pilot is accepted.
- Reconcile documentation, feature registry, work board, QA reports and owner-correction ledgers at the exact accepted commit.

**Acceptance**

- New visitors can begin without a long instruction manual.
- The experience feels like one coherent machine/archive rather than a website plus game.
- Visitors can explain at least one meaningful relationship or consequence in their own words.
- The experience remains worthwhile without solving a puzzle or enabling sound.
- The archive's factual integrity and visitor privacy are preserved.
- All automated, browser, device, accessibility, human and owner evidence are reported separately and tied to the same candidate revision where applicable.

## Execution order and decision gates

Recommended order: M11 → M12 → M13 → M14 → M15 → M16 → M17.

M11–M12 establish reliable ownership and editability. M13 provides the minimal shared interaction model. M14 connects existing machine systems. M15 tests the concept with one real archive cluster. M16 improves authoring based on the tasks contributors actually need. M17 decides whether and how to expand.

A milestone is not complete because the document is complete. Mark it accepted only when its stated deliverables and evidence exist. The project owner retains the final decision on scope, control changes, mechanic retirement, branch merge and deployment.
