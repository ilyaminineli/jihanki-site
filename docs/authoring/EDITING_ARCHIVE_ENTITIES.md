# Editing Archive Entities

## 1. Decide what kind of change this is

Before editing, classify the work:

- **Source fact or catalogue metadata:** update the canonical archive record or its canonical document.
- **Long-form visitor-facing text:** update the individual document/event body referenced by its manifest.
- **Editorial proof or maintenance note:** update the document's editorial sidecar.
- **Relationship between entities:** update the existing typed relationship source.
- **Visitor-local behavior or game progression:** use the existing game state/runtime owner; do not add archive facts.
- **New contextual interaction:** propose an entity affordance in the design/task brief. Do not add a live profile until the M14 schema/runtime is implemented.
- **Machine response, sound or maintenance behavior:** find the current owner module first; do not create a parallel owner.

One change may touch several layers, but each value still has one canonical owner.

## 2. Find the canonical entity

### Catalogue record

The canonical catalogue sources are the nine modules under `data/archive/collections/` (`videos`, `photos`, `utau`, `music`, `sound`, `field-recordings`, `notes`, `texts`, `performances`). Find the owning group and edit that module. `data/archive.js` is a compatibility adapter that reconstructs the existing global API; do not edit it as a record source. Use the stable `id` field as the identifier. Do not use the media filename as a replacement ID, and do not copy the record into `data/game/world.json` to make it appear in a scene.

### Long-form document

Use `data/documents/index.json` to resolve document ID to body path. The reader loads bodies on demand. Keep the manifest and generated search index in sync using the document index builder.

### Event or dated account

Use `data/events/index.json` to find the relevant event/date projection and follow it to its canonical document body. Preserve the source date precision. A month-level or approximate date must not be converted to a guessed day.

### Relationship

Use the existing relationship data under `data/relationships/`. A relationship should state how two entities are connected, not merely that they are “related.” Shared geography alone is not proof of a shared visit, event or causal link.

### Editorial sidecar

Use `data/editorial/documents/<document-id>/editorial.json` for the validation/maintenance fields already moved out of visitor-facing documents. These values remain in the public repository. Excluding them from the visitor renderer does not make them private or access-controlled.

## 3. Preserve truth and uncertainty

Every authored change must preserve the distinction between:

| Layer                    | What it means                          | Example wording                                     |
| ------------------------ | -------------------------------------- | --------------------------------------------------- |
| Documentary              | Directly supported by source material  | “The sign reads …”                                  |
| Recollection / testimony | A person's account or memory           | “The visitor remembers …”                           |
| Interpretive             | A reading formed by comparing material | “The two views suggest …”                           |
| Uncertain                | A tentative identification or relation | “Possibly the same route; not yet confirmed”        |
| Fictional                | Invented machine-world content         | “The Return Channel is an authored fictional space” |
| Visitor-authored         | A visitor's own hypothesis or note     | “My impression was …”                               |

Do not promote a tentative location, relation or capture date into a documentary fact. Do not let game completion set canonical archive metadata.

## 4. Relationship editing checklist

Before adding or changing a relationship, record:

- Stable relationship ID.
- Source entity ID and target entity ID(s).
- Relationship type (for example: same documented visit, same named place, source work, later return, companion account, temporal sequence, visual correspondence or interpretive association).
- Evidence basis and exact source references.
- Truth/qualification label.
- What the relationship does not establish.
- Whether the relationship is visitor-visible and how it is presented.

Do not create a second relationship graph in game data. Game investigations may reference canonical relationship IDs and provide a visitor-facing explanation, but must not clone the edge.

## 5. Proposed future affordance workflow

M14 may add optional profiles that describe what a visitor can do with an existing entity. A profile would reference the stable entity ID and a finite handler. It would not contain the source record itself.

Example concept only:

- Entity: canonical photograph `photo-251`.
- Possible affordances after review: inspect the image; follow its documented visit relation; compare it with another verified view; locate its place if coordinates/location precision supports it; preserve it to a visitor-local path.
- Not permitted: invent a route through the tunnel, generate a machine message that asserts new historical facts, or create a fictional duplicate of the photograph.

The profile must define a readable action, valid target, availability condition, outcome, persistence scope, truth-layer context, evidence/relationship reference and return path. Unknown handler names and broken IDs must fail validation.

Until M14 is implemented, author these as design proposals and task briefs, not production JSON.

## 6. Validation and review

For document changes:

```sh
node scripts/build-document-index.mjs --root data --write
node scripts/build-document-index.mjs --root data --check
node scripts/validate-archive.mjs
```

For game-world data changes:

```sh
node scripts/validate-game.mjs
```

Also run relevant unit tests and browser checks when the visitor route changes. Run the service-worker shell check if local scripts/styles/data dependencies change.

Before submitting a change, confirm:

- [ ] Stable IDs and references remain valid.
- [ ] No source media or archive text was rewritten beyond the approved scope.
- [ ] Date precision and location confidence were preserved.
- [ ] No editorial sidecar data leaked into visitor rendering/search.
- [ ] Relationship type, evidence and limitation are explicit.
- [ ] Generated indexes are current.
- [ ] The canonical viewer still opens the entity.
- [ ] The visitor can return to the prior context and ordinary cabinet home.
- [ ] The task brief records the exact commit, tests and unresolved uncertainty.

## 7. Never do these things

- Do not invent dates, people, routes, locations, source media or relationships.
- Do not rename stable IDs to make a new taxonomy look cleaner.
- Do not duplicate archive entries into scene or investigation JSON.
- Do not hand-edit generated indexes or the generated service-worker shell.
- Do not place source provenance/citation proofs in visitor-facing prose unless that content is intentionally part of the source record.
- Do not make every record sound like a mysterious machine log.
- Do not add an interaction because every entity is expected to have one.
- Do not remove a behavior module until call sites, save keys, public APIs and tests have been inspected.
