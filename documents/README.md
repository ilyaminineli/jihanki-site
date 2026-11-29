# JIHANKI documents

This folder contains editorial working material and original source documents that have not yet been migrated into the structured archive. Long-form content already migrated to `data/documents.json` is no longer maintained here as a second runtime source.

## Travel and archive records still being migrated

- [Daily expedition archive](notes/daily/README.md)
- [First JIHANKI field note](notes/first-jihanki.md)
- [Takismana's Katori account](notes/takismana-katori.md)
- [Takismana's Fujisan account](notes/takismana-fujisan.md)
- [DYNAKYRIS's Japan diary extracts](notes/dynakyris-japan-corroborations-2026-11-27.md)
- [Nagahama Furusato Festival](notes/events/2026-08-15-nagahama-furusato-festival.md)
- Photo identification evidence and 18 external research citations — stored in `data/documents.json` as `photo-identification-evidence`.

Kadoya Shoten / 三浦正重さん is preserved as the structured document `kadoya-shoten-miura` in `data/documents.json`, connected to the person, shop-front photograph, counter photograph and performance records.

## Projects and creative works

- **AOKIGAHARA / Fuji Sonic Pi** — the complete project dossier and former pointer are consolidated as `aokigahara-pentalogy` in `data/documents.json`. The [interactive project dossier](../projects/aokigahara/index.html) remains as a visual presentation.
- **The Six Great Yōkai of Fuji** — creative archive text and video script are unified as `fuji-six-yokai`, with repeated opening and six-being list stored once.
- **Archive Rotation** — retained as `archive-rotation`, a creative concept whose visitor-facing date rotation prototype was retired in M73. It is not a runtime instruction.

## Migration procedure

See [Archive-native content migration](migrations/archive-native-content.md) for the content schema, step-by-step workflow, preservation requirements and reusable implementation prompt. Keep each Markdown source until its JSON replacement is complete, indexed, rendered, validated and connected to existing records.
