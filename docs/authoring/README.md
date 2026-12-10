# JIHANKI — Authoring and Content Maintenance

**Audience:** project owner, editors, designers, engineers and LLM-assisted contributors  
**Status:** Current authoring workflow plus clearly labelled future direction  
**Related:** [Main Development Milestones](../project/DEVELOPMENT_MILESTONES.md) · [Archive-first Architecture](../superpowers/specs/2026-12-07-jihanki-archive-to-immersive-sim-architecture.md) · [Execution Plan](../superpowers/plans/2026-12-07-jihanki-archive-authoring-and-modularisation-plan.md) · [Data Guide](../../data/README.md)

This folder explains how to find, edit, validate and extend JIHANKI's canonical content without creating duplicate sources of truth. The archive is the material of the experience; interaction profiles and scene compositions may refer to that material, but must not copy or rewrite it.

## Start here

- [Editing Archive Entities](EDITING_ARCHIVE_ENTITIES.md) — current source-of-truth locations, safe edit workflow, validation and LLM contributor rules.
- [Experience Profile Authoring Template](EXPERIENCE_PROFILE_TEMPLATE.md) — proposed template for future entity-linked affordances. It is a design template, not an active runtime schema.

## Current source-of-truth map

| Content                                    | Canonical owner now                                        | Editing rule                                                                                                                               |
| ------------------------------------------ | ---------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| Catalogue records and stable archive IDs   | `data/archive/collections/*.js`                            | Edit the owning source-group module; preserve IDs and metadata; do not edit the compatibility adapter or duplicate records in a game scene |
| Long-form visitor documents                | Individual files referenced by `data/documents/index.json` | Edit the body file; do not edit generated indexes by hand                                                                                  |
| Dated diaries and event accounts           | Individual files referenced by `data/events/index.json`    | Preserve the date precision actually supported by the source                                                                               |
| Editorial provenance, claims and citations | `data/editorial/documents/<id>/editorial.json`             | Maintenance/validation data; not visitor-facing copy and not secret                                                                        |
| Record relationships                       | `data/relationships/`                                      | Keep one typed graph; relationships need an evidence basis and qualified wording                                                           |
| Game world / current investigations        | `data/game/world.json` and `data/game/schemas.json`        | Existing implementation contract; do not add a parallel world database                                                                     |
| Machine behavior and presentation          | Existing owning modules under `js/` and `js/game/`         | Change only through a task brief and explicit owner/API boundary                                                                           |

M10's modular document system is complete. The catalogue has a bounded first-stage split into nine source-group modules under `data/archive/collections/`; it is not a per-entity file store and is not yet accepted as the full M13 migration. `data/archive.js` remains a compatibility adapter. Exact field parity has passed, but repository archive-integrity findings remain open; do not extend the migration or remove the adapter until the acceptance gates are satisfied.

## Recommended editing loop

1. **Resolve the entity.** Find its stable ID and canonical source. Search the manifest or the catalogue; never identify an entity by filename alone where a stable ID exists.
2. **Read its context.** Inspect its document, related IDs, relationship type, date precision, place metadata and any applicable editorial sidecar.
3. **Choose the owning layer.** Facts belong in the canonical archive/document/event source. Editorial provenance belongs in its sidecar. Typed connections belong in `data/relationships/`. Experience behavior belongs in a future optional profile only after M14 has implemented and validated that contract.
4. **Make the smallest change.** Do not rewrite unrelated captions, dates, locations, source filenames, media or relations while editing one entity.
5. **Regenerate derived outputs.** Run the index builder when document bodies or metadata change. Never manually edit generated search/event indexes.
6. **Validate references.** Run the archive/game validators that apply to the changed content and inspect the exact reported paths/IDs.
7. **Review the visitor result.** Confirm that the source record remains accessible, that the visitor-facing language is grounded, and that the cabinet return path is preserved.
8. **Record evidence.** Include changed paths, stable IDs, truth layer, validation commands, exact results and any unresolved uncertainty in the task handoff.

## Current validation commands

Use the repository's existing scripts; do not invent npm aliases or treat a command as passed unless it was actually run.

```sh
node scripts/build-document-index.mjs --root data --check
node scripts/validate-archive.mjs
node scripts/validate-game.mjs
node scripts/build-service-worker-shell.mjs --check
```

When changing a document body or its manifest-owned metadata, regenerate indexes with:

```sh
node scripts/build-document-index.mjs --root data --write
```

Run the relevant Node test suite and browser/device checks for any change that affects visitor behavior. Generated service-worker output is not hand-maintained.

## LLM-assisted authoring contract

LLM-assisted contributors must:

- Use stable IDs and cite the exact canonical source file for each proposed change.
- Never invent people, dates, locations, event order, media contents, relationships, credits, quotations or provenance.
- Separate directly documented fact, recollection/testimony, interpretation, uncertainty, fiction and visitor-authored notes.
- Keep editorial-only proof material out of visitor-facing captions and search.
- Propose uncertain corrections as questions or candidate annotations; do not silently commit them as facts.
- Prefer a direct archive link over a mechanic that adds no meaningful visitor agency or understanding.
- Never introduce an executable JavaScript snippet, LLM prompt, arbitrary expression or natural-language instruction as a machine rule inside JSON.
- Report unknowns instead of filling gaps with plausible-sounding text.

## Event, day and location authoring

A day is a temporal chapter, not automatically one event. An event may span multiple days, and a day may contain several occurrences. Keep media capture time, event occurrence time, date written inside the media, and document/import time as distinct facts. Use the date precision supported by the source.

When using photo-location exports, preserve filename, DateTimeOriginal, GPS coordinates, altitude and horizontal accuracy separately. A coordinate is evidence, not an automatic place or event label. Do not infer an exact venue from proximity or promote an in-flight GPS sample to a visited place. Use the owner-confirmation queue in [the EXIF Export Review](../PHOTO_GEOLOCATION_EXPORT_REVIEW_2026-12-07.md) before writing uncertain canonical locations.

## Future authoring direction

M12 defines the event/day/place/route model. M13 inventories and modularises the catalogue behind a compatibility contract. M14 may add optional entity-affordance profiles under a separate experience data owner. These are not active source paths yet. Do not create production files under a proposed `data/experience/` structure until the schema, validator, finite handler registry, runtime reader and first pilot are approved.

For the planned workflow, use the [Main Development Milestones](../project/DEVELOPMENT_MILESTONES.md), the [Archive-first Architecture](../superpowers/specs/2026-12-07-jihanki-archive-to-immersive-sim-architecture.md) and the [Archive-first Execution Plan](../superpowers/plans/2026-12-07-jihanki-archive-authoring-and-modularisation-plan.md).
