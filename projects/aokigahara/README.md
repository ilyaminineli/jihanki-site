# AOKIGAHARA — Procedural Ambient Pentalogy

This directory contains the standalone FUJI SONIC PI / AOKIGAHARA project dossier inside JIHANKI.

```text
projects/aokigahara/
├── index.html
├── data.js
├── images/     # placeholder for project visuals
├── notes/      # placeholder for future detailed notes
└── renders/    # placeholder for project-specific renders
```

The main JIHANKI archive remains responsible for discovering and opening the project. The dossier has its own page and project data, while reusing the shared design system. Its page loads `../../css/jihanki-analog.css` and `../../css/aokigahara.css`; neither stylesheet is stored inside this project directory.

The canonical long-form dossier is `aokigahara-pentalogy` in `data/documents.json`. It contains the later project dossier and the earlier `info.md` statement as clearly labelled supplemental material. The former `info.md` file is no longer in the working tree; its historical repository path and exact Git blob SHA remain in the document's `sourceDocuments` provenance. That provenance is for traceability and is not a runtime dependency.

The public four-part audio sequence is stored under `media/music/` as `fuji-sonicpi-01.opus` through `fuji-sonicpi-04.opus`, referenced by `data.js`. The fifth, Shrine part has no public render yet. The project-local `renders/` directory is currently only a placeholder; it is not where the existing public audio files are stored.
