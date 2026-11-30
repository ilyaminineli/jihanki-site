# JIHANKI documents

This directory contains internal project documentation, creative source material and migration records. Visitor-facing Japan travel notes are maintained in structured JSON; the former `documents/notes/` source tree has been migrated and removed on this branch.

## Canonical archive data

- `data/archive.js` is the catalogue: stable record IDs, dates, descriptions, media paths and catalogue-level links.
- `data/documents.json` is the canonical source for long-form text, field notes, event memories, companion accounts, creative dossiers, claims and citations.
- `js/relationships.js` contains explicit typed links between archive records. Shared geography alone is not treated as a relationship.
- `js/geography.js` and `js/map.js` provide the location index and schematic map. Their precision labels distinguish sites, localities and broad areas.
- `data/media-manifest.json` records the media files and their integrity identifiers.

## Japan expedition documents

The overview is `japan-trip-2026`; date-specific chapters remain separate documents so chronology and individual recollections are not flattened into one essay.

- The first vending-machine encounter and JIHANKI origin are preserved in `first-jihanki-note`, linked with the 22 July chapter and the Aokigahara project dossier.
- Takismana's complete first-person accounts remain separate as `takismana-fujisan` and `takismana-katori`. Their wording and perspective are not merged into the overview.
- DYNAKYRIS's selected 13 and 17 August diary entries are preserved in `dynakyris-japan-corroborations` as edited English summaries, not verbatim quotations.
- The 15 August Nagahama Furusato Festival is a separate event document, `event-2026-08-15-nagahama-furusato-festival`, connected to photographs `photo-179` and `photo-180`. The earlier 2 August Hanabi chapter remains distinct; its venue and event name are not inferred.
- Kadoya Shoten / 三浦正重さん is preserved in `kadoya-shoten-miura`, connected to the person, shop-front photograph, counter photograph and performance records.
- The 22 July expedition supplement is a distinct section in `daily-2026-07-22`; the later map-pin register is a distinct section in `daily-2026-07-23`.
- The overview preserves the chronology limits and recurring project motifs. It does not infer a 30 July chapter or fill the sparse 4–17 August interval with invented daily entries.

## Projects and creative works

- **AOKIGAHARA / Fuji Sonic Pi** — the canonical dossier is `aokigahara-pentalogy`. The earlier `info.md` statement is merged into clearly labelled supplemental sections. The [interactive project dossier](../projects/aokigahara/index.html) remains a visual presentation.
- **The Six Great Yōkai of Fuji** — creative archive text and video script are unified as `fuji-six-yokai`.
- **Archive Rotation** — retained as `archive-rotation`, an earlier creative concept whose visitor-facing date-rotation prototype was retired in M73.

## Internal documentation

See [Archive-native content migration](migrations/archive-native-content.md) for the schema, migration history and preservation rules. It is a development record, not a runtime content source.
