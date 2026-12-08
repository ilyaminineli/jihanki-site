/* Canonical event evidence. Media records, documents, daily chapters and places are typed separately. */
window.JIHANKI_EVENT_DATA = {
  schemaVersion: 2,
  events: [
    {
      id: "event-2026-08-15-nagahama-furusato-festival",
      archiveRecordId: "event-2026-08-15-nagahama-furusato-festival",
      title: "Nagahama Furusato Festival",
      date: {
        value: "2026-08-15",
        precision: "day",
        semantics: "event-date",
        basis: "event-memory-and-photo-identification-review",
        status: "source-derived",
      },
      placeIds: ["Nagahama", "Lake Kawaguchi"],
      dailyChapterIds: [],
      sourceIds: [
        "photo-180",
        "nagahama-vox-song_1",
        "nagahama-vox-song_2",
        "nagahama-vox-story",
      ],
      documentIds: [
        "event-2026-08-15-nagahama-furusato-festival",
        "japan-trip-2026",
      ],
      sourceDateConflict: {
        recordId: "photo-180",
        sourceFilenameTimestamp: "2026-08-02T16:44",
        catalogueDate: "2026-08-15",
        dateSemantics: "event-association",
        status: "reviewed",
        evidenceDocumentId: "photo-identification-evidence",
        reason:
          "Internal photo-identification review confirms the Nagahama festival association; retain the source basename unchanged.",
      },
      sourceDocuments: [
        {
          documentId: "event-2026-08-15-nagahama-furusato-festival",
          role: "primary-event-memory",
          visibility: "public",
          supports: [
            "event-title",
            "event-date",
            "Nagahama-locality",
            "photo-and-audio-group",
          ],
        },
        {
          documentId: "japan-trip-2026",
          role: "journey-level-cross-reference",
          visibility: "public",
          supports: ["expedition-context", "event-record-cross-reference"],
          limitations: [
            "This is a journey document, not a day-specific chapter for 15 August.",
          ],
        },
        {
          documentId: "photo-identification-evidence",
          role: "internal-photo-identification-review",
          visibility: "internal",
          supports: [
            "photo-180-event-association",
            "photo-179-exclusion",
            "filename-date-conflict-resolution",
          ],
          limitations: [
            "Confirms event association, not exact camera GPS or a more precise camera position.",
          ],
        },
      ],
      excludedRecordIds: ["photo-179"],
      status: "source-derived",
      uncertainty: {
        dailyChapterCoverage: "no-dedicated-daily-chapter",
        imageFilenameConflict: "retained-as-source-provenance",
        cameraPosition: "not-established",
        gaps: [
          "The event index contains an event-memory document for 15 August but no daily-2026-08-15 chapter.",
          "photo-180 is supported as the festival photograph although its source basename reads 2.8.26.16.44; the file is not reassigned to 2 August.",
          "photo-179 carries the separate 2 August 2026 16:38 timestamp and remains excluded from this event.",
        ],
      },
      notes: [
        "photo-180 is the supported festival photograph following the internal photo-identification review; the filename mismatch is retained rather than silently corrected.",
        "The three Nagahama voice records are event-specific media records. Their eventId metadata agrees with this canonical event ID.",
        "No exact camera position is inferred from the Nagahama locality.",
      ],
    },
    {
      id: "event-2026-08-16-mt-fuji-lantern-floating",
      archiveRecordId: null,
      title: "Mt. Fuji Lantern Floating",
      date: {
        value: "2026-08-16",
        precision: "day",
        semantics: "event-date",
        basis: "event-document-and-photographic-sequence",
        status: "source-derived",
      },
      placeIds: ["Oishi Park", "Lake Kawaguchi"],
      dailyChapterIds: [],
      sourceIds: ["photo-24", "photo-25", "photo-26", "photo-27", "photo-28"],
      documentIds: [
        "event-2026-08-16-mt-fuji-lantern-floating",
        "japan-trip-2026",
      ],
      sourceDocuments: [
        {
          documentId: "event-2026-08-16-mt-fuji-lantern-floating",
          role: "primary-event-memory",
          visibility: "public",
          supports: [
            "event-title",
            "event-date",
            "Oishi-Park-venue",
            "five-linked-photographs",
          ],
        },
        {
          documentId: "japan-trip-2026",
          role: "journey-level-cross-reference",
          visibility: "public",
          supports: ["expedition-context", "event-record-cross-reference"],
          limitations: [
            "This is a journey document, not a day-specific chapter for 16 August.",
          ],
        },
      ],
      status: "source-derived",
      uncertainty: {
        dailyChapterCoverage: "no-dedicated-daily-chapter",
        cameraPosition: "venue-level-only",
        gaps: [
          "The event index contains an event-memory document for 16 August but no daily-2026-08-16 chapter.",
          "The linked photographs support Oishi Park and Lake Kawaguchi as the venue context; no more precise camera coordinates are assigned.",
          "Julia's explanation of the lantern observance is retained as her recollection, not generalized as an independently verified religious account.",
        ],
      },
      notes: [
        "Photo records 24–28 are dated 16 August 2026 and individually describe the lantern, written message, lakeshore gathering and floating lanterns.",
        "The event document attributes the Obon explanation to Julia's recollection.",
      ],
    },
  ],
};
