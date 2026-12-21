/* M12 bounded place pilot. Owner-approved documentary assignment; no coordinate or route claim. */
((window.JIHANKI_RELATIONSHIP_DATA = window.JIHANKI_RELATIONSHIP_DATA || {}),
  (window.JIHANKI_RELATIONSHIP_DATA.placeAssignments = {
    schemaVersion: 1,
    assignments: [
      {
        id: "assignment-photo-251-uno-misaki-tunnel",
        subject: { type: "archive-record", id: "photo-251" },
        placeId: "place-uno-misaki-tunnel",
        role: "depicts",
        spatialPrecision: "site",
        truthLayer: "documentary",
        status: "confirmed",
        ownerApproval: {
          reviewer: "project-owner",
          decision: "approved",
          date: "2026-12-21",
          scope: [
            "preferred-name: Uno-Misaki Tunnel",
            "Japanese-name: 宇の岬トンネル",
            "transliteration-alias: Unamisaki Tunnel",
            "role: depicts",
            "spatial-precision: site",
          ],
        },
        evidence: [
          {
            source: { type: "archive-record", id: "photo-251" },
            supports: ["visible-portal-name", "depicted-site-identification"],
            provenance:
              "The canonical photo-251 record identifies this frame as the named tunnel portal and transcribes the portal inscription as 宇の岬トンネル.",
            limitations: [
              "The assignment establishes the depicted named site, not the camera's exact position.",
              "No entrance coordinate, surveyed tunnel alignment or route geometry is established.",
              "The photograph's 3 August 2026 capture is distinct from the earlier 25 July encounter described in daily-2026-07-25.",
            ],
          },
        ],
      },
    ],
  }));
