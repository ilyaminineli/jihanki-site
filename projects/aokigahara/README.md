# AOKIGAHARA — Procedural Ambient Pentalogy

This directory is a self-contained project dossier inside JIHANKI.

```text
projects/
└── aokigahara/
    ├── index.html       # presentation / interactive dossier
    ├── data.js          # project state / metadata
    ├── aokigahara.css   # retained local stylesheet; not currently loaded
    ├── renders/         # future MP3 renders
    ├── notes/           # future detailed documentation
    └── images/          # future project visuals
```

The main JIHANKI archive remains responsible for discovering and opening the project. The AOKIGAHARA dossier is intentionally isolated so its layout, navigation and project-specific presentation can evolve without changing the JIHANKI machine coordinate system.

The interactive dossier currently uses the main design stylesheet at `css/aokigahara.css`. The project-local `aokigahara.css` is retained as a separate refactoring source and is not loaded by the page.

The canonical JIHANKI long-form dossier is `aokigahara-pentalogy` in `data/documents.json`. It combines the later project dossier with the earlier `info.md` statement as clearly labelled supplemental sections. The original statement's repository path and exact Git blob SHA remain in the document's `sourceDocuments` provenance. The `jihanki-statement` catalogue entry opens that same canonical document; no second Aokigahara project document is maintained.

Current public audio files remain in `media/music/` and are referenced by `data.js`. New project-specific renders can later be placed in `renders/` and added there without changing the dossier structure.
