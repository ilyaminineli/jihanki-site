# JIHANKI documents

This folder retains editorial working material and the original Markdown source copies used to prepare the structured archive. Visitor-facing long-form content is now read from `data/documents.json`; the Markdown files listed below are retained as provenance and editorial audit material, not as catalogue runtime dependencies.

## Migrated travel and archive records

- The [daily expedition index](notes/daily/README.md) documents the chronology and its precision rules. Date-specific records are stored as `daily-2026-*` documents in `data/documents.json`.
- The first vending-machine encounter and JIHANKI origin memory is `first-jihanki-note`.
- Takismana's complete first-person accounts remain separate documents: `takismana-fujisan` and `takismana-katori`.
- DYNAKYRIS's two dated companion-diary summaries are `dynakyris-japan-corroborations`; they are explicitly edited English summaries, not verbatim quotations.
- The Nagahama Furusato Festival memory is `event-2026-08-15-nagahama-furusato-festival`, connected with `photo-179` and `photo-180`.
- Photo identification evidence and 18 external research citations are stored as `photo-identification-evidence`.

The 22 July expedition addendum is preserved as a distinct section in `daily-2026-07-22`. The later 31 July map-pin register is preserved separately within `daily-2026-07-23`. The existing broad `japan-trip-2026` document remains an overview, not a replacement for the date-specific source chapters.

Kadoya Shoten / 三浦正重さん is preserved as `kadoya-shoten-miura`, connected to the person, shop-front photograph, counter photograph and performance records.

## Projects and creative works

- **AOKIGAHARA / Fuji Sonic Pi** — the canonical dossier is `aokigahara-pentalogy`. The earlier `info.md` statement is merged into clearly labelled supplemental sections, and its exact Git blob SHA is retained in `sourceDocuments`. The [interactive project dossier](../projects/aokigahara/index.html) remains a visual presentation.
- **The Six Great Yōkai of Fuji** — creative archive text and video script are unified as `fuji-six-yokai`.
- **Archive Rotation** — retained as `archive-rotation`, an earlier creative concept whose visitor-facing date-rotation prototype was retired in M73.

## Migration procedure

See [Archive-native content migration](migrations/archive-native-content.md) for the schema, preservation rules and migration history. Original Markdown source copies remain intentionally present until live-site/browser rendering and the full repository checks can be verified.
