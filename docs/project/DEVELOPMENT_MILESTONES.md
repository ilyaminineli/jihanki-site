# JIHANKI — Development Milestones

**Planning baseline:** 1 December 2026  
**Status:** Proposed roadmap; sequence and scope may change as the work develops  
**Primary target:** Mobile browser  
**Working branch for this planning set:** `docs/art-game-direction-and-milestones`

This roadmap translates the artistic direction into stages. It is not a commitment to build every mechanic. Each milestone should be reviewed against the material and the visitor experience before implementation.

**Architecture invariant for every milestone:** all gameplay remains inside the existing JIHANKI vending-machine application. The cabinet is the persistent player-facing frame; the CRT and integrated machine surfaces render archive and game-world states. A separate game page, second application shell, iframe or launch destination is not an approved interpretation of this roadmap. See `JIHANKI_MACHINE_INTEGRATION_CONTRACT.md`.

## Guiding order

1. Preserve the current work and clarify its language.
2. Make the experience readable and comfortable on a phone.
3. Make the existing network of fragments discoverable and legible.
4. Give visitors ways to retain and retrace their own encounters.
5. Add a small number of contextual mechanics and changing machine states.
6. Test the experience with people who have not heard the project explanation.
7. Consolidate, document and prepare a public-facing art-game release.

---

## M0 — Preservation and project baseline

**Purpose:** Establish a safe, reproducible baseline before significant changes.

### Work

- Create a tagged or otherwise clearly identifiable baseline snapshot of the current working release.
- Record the active branch, latest commit, current media manifest and validation state.
- Confirm that archive data, long-form documents, source media, project dossiers and browser-local mechanics are all included in the repository backup strategy.
- Document how to restore the site and regenerate derived assets.
- Check which files are canonical and which are historical/editorial source material.
- Preserve the existing interface and content as the reference state.

### Acceptance

- A known commit can be checked out as the baseline.
- The media manifest and archive validators can be run from a documented procedure.
- The site can be rebuilt/deployed from the repository.
- No archive material is removed during this milestone.

**Out of scope:** redesigning the machine, rewriting content, or changing the data model.

## M1 — Product language and visitor orientation

**Purpose:** Describe the work accurately and help first-time visitors understand how to enter it.

### Work

- Use **exploratory web artwork** as the practical visitor-facing description where a short descriptor is needed.
- Reserve **art game** for the broader artistic intention and project discussion.
- Avoid describing the whole experience as a quest unless a specific sequence truly has a quest structure.
- Audit labels and instructions around Search, Exploration, Chronology, Memory Map, Collection, receipts and the machine's eight selectors.
- Make core actions and return paths understandable without flattening the machine metaphor.
- Explain local collection behaviour accurately: saved entries stay in the visitor's browser, are not a shared account and do not sync to a server.
- Keep hidden interactions discoverable rather than listing every secret in the opening screen.

### Acceptance

- A first-time visitor can explain what the machine lets them do after a short session.
- No UI label promises a puzzle, mission or objective that the experience does not provide.
- Visitors can reliably return from an archive item to their previous context.
- Privacy/storage wording matches actual implementation.

## M2 — Mobile readability and interaction audit

**Purpose:** Make the phone experience the design reference, not a compressed desktop layout.

### Work

- Test on narrow portrait phones, larger phones, tablets and desktop.
- Increase body text and caption sizes where reading currently requires zoom.
- Rebalance foreground/background contrast; avoid pure white on pure black for long reading.
- Establish a clear type scale for item title, metadata, caption, document body and machine labels.
- Inspect line length, paragraph spacing, image crops, vertical image presentation and full-screen media behaviour.
- Verify tap targets, scrolling, focus handling, overlays, back/close controls and orientation changes.
- Test with actual device text scaling and browser zoom; content should not overflow or become unusable.
- Respect reduced-motion preferences and avoid essential information conveyed only by animation.

### Acceptance

- Captions and long-form documents are comfortably readable on a phone at default browser zoom.
- Users do not need to zoom the whole browser to read archive content.
- Text/background combinations remain legible in bright and dim environments.
- No core action is hidden, clipped or too small to tap.
- Mobile navigation and return behaviour are consistent.

## M3 — Network legibility and contextual discovery

**Purpose:** Strengthen the central experience: one fragment leads to another for a reason.

### Work

- Audit the current relationship vocabulary: distinguish shared event, same place, companion account, source/derivative work, chronology, sound/visual correspondence, thematic or interpretive association.
- Ensure each visitor-facing link communicates why two records are connected.
- Review high-value clusters and trails, especially where one record unlocks several different contexts.
- Improve the first onward choices shown from a record: keep them few, meaningful and varied.
- Distinguish direct evidence-based connections from broader interpretive associations.
- Provide graceful empty states where a fragment currently has no confirmed links.
- Make it possible to return to the previous fragment without losing the visitor's exploration context.
- Avoid turning the network into an indiscriminate recommendation engine.

### Acceptance

- A visitor can understand why a suggested fragment follows the one they just opened.
- Relationship labels describe the actual relationship rather than merely saying “related”.
- A small sample of important clusters can be followed in multiple directions.
- No links are invented to make the graph look complete.
- Disconnected records are allowed to remain disconnected where evidence or context is missing.

## M4 — Visitor path, history and retracing

**Purpose:** Make the visitor's own sequence of discoveries meaningful and recoverable.

### Work

- Review the existing local event journal and museum trail for privacy, retention and correctness.
- Define the difference between an opened record, a deliberate path step, a collected item and a completed trace.
- Add a visitor-facing “your path” or equivalent view that reconstructs recent encounters in order.
- Allow visitors to revisit a previous fragment from that path.
- Let visitors save selected fragments to their collection without requiring collection of every item.
- Clarify what persists across reloads and what is session-only.
- Provide an explicit way to reset local progress, with clear wording about what will be removed.
- Keep all local state local unless a future backend and a separate privacy design are intentionally introduced.

### Acceptance

- Visitors can see and retrace a meaningful sequence of encountered fragments.
- The path does not claim to be a verified geographic route unless it is based on real route data.
- Collection, receipts and path history have distinct meanings.
- Local storage behaviour and reset behaviour are understandable.
- No browsing history is transmitted to a server.

## M5 — Contextual discoveries and machine behaviour

**Purpose:** Let the archive respond subtly to how it is explored.

### Work

- Audit existing Easter eggs, conditional rooms, changing labels, machine personality and maintenance mode.
- Identify which state changes are already implemented, which are planned and which are only ideas.
- Design a small number of discoveries triggered by meaningful conditions: a specific set of encountered fragments, revisiting a record, finding a connection, or collecting a defined group.
- Give each discovery a clear archival or artistic reason.
- Consider a room or interface that changes between visits, but ensure it remains understandable and does not hide essential navigation.
- Make machine messages, stock, receipts or cabinet details respond to visitor history only where that response feels intentional.
- Avoid exposing a large checklist of secrets or turning discovery into a completion grind.

### Acceptance

- Each new hidden interaction has a documented trigger, effect, reset/persistence rule and reason for existing.
- Discoveries do not depend on arbitrary timers or accidental click sequences alone.
- Visitors can still use the archive if they never discover a secret.
- Conditional changes are tested on mobile and with fresh browser storage.

## M6 — Editorial and media integrity

**Purpose:** Ensure the material is accurately identified and contextualised before a broader release.

### Work

- Resolve pending photograph-identification work against actual files, not filenames alone.
- Compare suspected duplicate and near-duplicate clusters visually and by source-file integrity.
- Preserve separate visits where they are genuinely distinct, even when they share a place or subject.
- Add owner/companion recollections where they change the interpretation or archival context of material.
- Keep original source wording, language, filenames and provenance where relevant.
- Improve captions through direct description, with longer context placed in documents where appropriate.
- Check sound recordings for event context, original name, recording conditions and intended listening collection.
- Keep uncertain identification and unverified recollection clearly labelled.

### Acceptance

- High-priority unidentified material is either resolved with evidence or explicitly left unresolved.
- Duplicate removals, if any, are supported by direct comparison and retain provenance.
- New recollections are attributed and do not become false objective claims.
- Media paths, manifests and document references validate.

## M7 — Playtesting and experience shaping

**Purpose:** Evaluate what visitors actually experience, rather than whether the creator's explanation makes sense.

### Work

- Test with people unfamiliar with the trip, archive and project vocabulary.
- Ask them to explore freely; do not begin by explaining the rhizome or every mechanic.
- Observe where curiosity appears, where visitors get stuck, what they skip and what they remember.
- Ask what they thought the experience was, what they expected to happen, and which transition made them want to continue.
- Compare feedback from phone and desktop sessions.
- Test at least one short visit and one longer wandering session.
- Separate interface confusion from productive ambiguity.
- Use Julia's feedback as one documented perspective, not as the only definition of visitor behaviour.

### Acceptance

- First-time visitors can enter the work without a long explanation.
- Visitors can distinguish intentional mystery from accidental usability problems.
- The next-step choices feel interesting rather than mechanically repetitive.
- The phone experience is effective without browser zoom.
- Playtest findings become prioritised issues, not a vague request to “make it more engaging”.

## M8 — Release candidate and maintenance

**Purpose:** Consolidate the work as a stable, shareable art project.

### Work

- Fix high-priority accessibility, navigation, readability and media-loading issues.
- Re-run archive schema, link, document, geography, media manifest and interface validators.
- Review offline/PWA behaviour and cache versioning.
- Create a short visitor introduction that does not over-explain the work.
- Prepare a project statement, credits, source/context note and technical maintenance guide.
- Decide what visitor-local information is retained and how to clear it.
- Capture a stable release baseline and document known limitations.

### Acceptance

- The site has a verified release commit and no known release-blocking validation errors.
- Public description matches the actual visitor experience.
- Media and archive integrity checks are reproducible.
- Credits, attribution, privacy and local storage explanations are clear.
- The work can be maintained without relying on undocumented personal knowledge.

---

## Cross-cutting rules

- **No changes to `main` during feature work.** Use named feature branches and review changes before merging.
- **No destructive media cleanup without evidence.** Compare actual files, preserve source provenance and use a recoverable process.
- **No invented relationships.** Every curated connection needs a source or a clearly marked interpretive basis.
- **No forced completion system.** A visitor can leave at any point and still have had a complete encounter.
- **Mobile-first, desktop-compatible.** Mobile readability and use are release criteria.
- **No backend by implication.** Browser-local collection and history remain local; do not describe them as accounts or cloud saves.
- **Do not build every idea.** A mechanic is a proposal until it has an artistic reason, a defined visitor effect and an acceptance test.

## Suggested implementation order

Start with M0 and M1 together as documentation and baseline work, then do M2 before major new interaction work. M3 should shape the network experience. M4 and M5 can then build on actual visitor paths. M6 should run alongside these stages when new evidence or recollections become available. M7 should occur before M8, not after the project is considered finished.

Milestones describe outcomes, not dates. The sequence can change when a discovery or source-material opportunity justifies it.

## Liminal experience layer — cross-milestone design constraints

The liminal art-game direction is not a separate milestone or a request to rebuild the site as a 3D dream world. It is a quality to develop across M2–M7.

### M2 — Mobile readability as atmosphere

A quiet or uncanny presentation still needs readable text, stable controls and clear navigation. Avoid using tiny type, low contrast, visual noise or hidden controls as substitutes for mystery. Motion and audio must be optional or accessible, and the core experience must remain usable when they are disabled.

### M3 — Authored transitions

Treat a relationship as a possible transition between fragments, not merely a metadata link. Prototype a small number of carefully composed transitions with different reasons for following them: same event, recurring place/object, sound or visual correspondence, later artwork, and companion recollection. Keep each reason legible.

### M4 — Dream chart / visitor path

Explore a personal path view inspired by dream charts and flashback systems: it should show the records actually encountered, the sequence in which they were opened and meaningful returns. The visitor must be able to revisit an earlier fragment. Do not invent psychological scores, rankings or interpretations of the visitor.

### M5 — Coherent machine behaviour

Treat the vending machine as a system with a small vocabulary of states and responses. New states should be triggered by documented visitor actions or meaningful archive conditions. Begin with subtle changes to messages, labels, receipts or available contextual links before considering more elaborate rooms or effects.

### M6 — Material-grounded liminality

Prioritise photographs, recordings and recollections that already contain transitional or ambiguous qualities: roads, tunnels, bridges, roadside stops, empty interiors, night scenes, repeated locations and sounds recorded outside the frame. Do not manufacture missing context. Use owner recollection to clarify why a fragment matters.

### M7 — Test atmosphere separately from usability

Ask playtesters what felt strange, familiar, inviting, confusing or arbitrary. Observe whether they can still navigate and understand the machine. Mystery is successful when it creates curiosity; it is not successful when people cannot find the close button or understand what an action does.

### Prototype gate

Before implementing a new liminal mechanic, demonstrate it with existing archive records and answer:

- What real material does it use?
- What makes the transition or change meaningful?
- What does the visitor do?
- What does the machine or archive change?
- What stays factually unchanged?
- How does the visitor return?
- How does it behave on a phone and with sound/motion disabled?
- Why is this better than a straightforward link or caption?

## M5 extension — Machine as the world

The confirmed artistic model is that the vending machine is the world itself, not a portal into a separate world.

Before implementing new rooms or machine states, define how the current cabinet, selectors, CRT, stock, pickup slot, receipts, collection, maintenance interface and archive geography belong to one coherent system. All of these remain inside the existing JIHANKI application: rooms and regions are presented within the CRT/cabinet interface, not as separate pages or an independent game shell.

### Work

- Produce a machine-world model that maps current interface elements and data structures to their roles in the experience.
- Identify which existing views already represent internal machine functions and which are only conventional archive navigation.
- Prototype one event cluster as an internal room or region within the existing CRT/cabinet presentation, without duplicating its underlying archive records or navigating away from the machine.
- Prototype one meaningful receipt/path fragment that reconnects to its source record.
- Define machine state transitions, including what persists locally, what resets and what is purely presentational.
- Preserve direct access to search, chronology, map and category browsing.
- Avoid introducing a separate fictional lore layer before the existing archive has been tested as a world.

### Acceptance

- The machine can be understood as one system with a coherent vocabulary of components and states.
- At least one prototype joins an archive fragment, its contextual relationships and a machine interaction.
- No duplicate source records are created solely to make a room or screen.
- Local persistence is accurately described and can be reset.
- Visitors can still find and read the actual source material without solving a hidden sequence.
- A visitor can complete the prototype without leaving the original cabinet application; the cabinet remains visible and its controls remain the interaction vocabulary.


## Owner-correction briefs — current owner decisions

Before planning or executing a new task that affects this subject, read the [Owner-Correction Briefs index](../implementation/owner-correction-briefs/README.md) and every relevant brief. These documents record explicit corrections from the project owner's review of the integrated application, including bugs, inaccurate UI/design, interaction problems and implementation requirements. A relevant brief supersedes conflicting older guidance in this document. Link its brief/item IDs in the new task and handoff. Do not mark a correction SOLVED until the actual required change is implemented and verified at an exact commit SHA; UI corrections also require relevant browser/device evidence. The original brief's resolution ledger is the source of truth.
