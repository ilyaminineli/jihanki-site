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
      {
        id: "assignment-event-2026-08-15-nagahama-area",
        subject: {
          type: "event",
          id: "event-2026-08-15-nagahama-furusato-festival",
        },
        placeId: "place-nagahama",
        role: "event-area",
        spatialPrecision: "district",
        truthLayer: "documentary",
        status: "confirmed",
        ownerApproval: {
          reviewer: "project-owner",
          decision: "approved",
          date: "2026-12-24",
          scope: [
            "event-place-assignment: assignment-event-2026-08-15-nagahama-area",
            "retain-existing-spatial-precision-and-role",
            "no-camera-coordinate-or-route-geometry",
          ],
        },
        evidence: [
          {
            source: {
              type: "document",
              id: "event-2026-08-15-nagahama-furusato-festival",
            },
            supports: ["event-locality", "Nagahama-district-identification"],
            provenance:
              "The event dossier identifies the 15 August 2026 occurrence as the Nagahama Furusato Festival and places the festival in Nagahama district on the western shore of Lake Kawaguchi.",
            limitations: [
              "This is a district-level event-area association, not an exact festival venue or camera position.",
              "It does not establish GPS coordinates or a route.",
              "The source filename conflict for photo-180 remains in the legacy event record and is not reinterpreted by this assignment.",
            ],
          },
        ],
      },
      {
        id: "assignment-event-2026-08-15-lake-kawaguchi-area",
        subject: {
          type: "event",
          id: "event-2026-08-15-nagahama-furusato-festival",
        },
        placeId: "place-lake-kawaguchi",
        role: "event-area",
        spatialPrecision: "site",
        truthLayer: "documentary",
        status: "confirmed",
        ownerApproval: {
          reviewer: "project-owner",
          decision: "approved",
          date: "2026-12-24",
          scope: [
            "event-place-assignment: assignment-event-2026-08-15-lake-kawaguchi-area",
            "retain-existing-spatial-precision-and-role",
            "no-camera-coordinate-or-route-geometry",
          ],
        },
        evidence: [
          {
            source: {
              type: "document",
              id: "event-2026-08-15-nagahama-furusato-festival",
            },
            supports: ["lakeside-event-context", "fireworks-over-lake"],
            provenance:
              "The event dossier identifies fireworks above Lake Kawaguchi during the Nagahama Furusato Festival on 15 August 2026.",
            limitations: [
              "The event-area association does not establish a specific shoreline point, viewing position or camera coordinate.",
              "It does not imply that every linked photograph was captured at the same point.",
            ],
          },
        ],
      },
      {
        id: "assignment-event-2026-08-16-oishi-park-venue",
        subject: {
          type: "event",
          id: "event-2026-08-16-mt-fuji-lantern-floating",
        },
        placeId: "place-oishi-park",
        role: "event-venue",
        spatialPrecision: "venue",
        truthLayer: "documentary",
        status: "confirmed",
        ownerApproval: {
          reviewer: "project-owner",
          decision: "approved",
          date: "2026-12-24",
          scope: [
            "event-place-assignment: assignment-event-2026-08-16-oishi-park-venue",
            "retain-existing-spatial-precision-and-role",
            "no-camera-coordinate-or-route-geometry",
          ],
        },
        evidence: [
          {
            source: {
              type: "document",
              id: "event-2026-08-16-mt-fuji-lantern-floating",
            },
            supports: ["event-venue-identification", "Oishi-Park-venue"],
            provenance:
              "The 16 August 2026 event dossier identifies Oishi Park as the venue for the Mt. Fuji Lantern Floating gathering.",
            limitations: [
              "Venue identification does not establish an exact camera position or the location of each activity within the park.",
              "No coordinate or route geometry is asserted.",
              "The explanation of the observance remains Julia's attributed recollection in the 16 August dossier.",
            ],
          },
        ],
      },
      {
        id: "assignment-event-2026-08-16-lake-kawaguchi-area",
        subject: {
          type: "event",
          id: "event-2026-08-16-mt-fuji-lantern-floating",
        },
        placeId: "place-lake-kawaguchi",
        role: "event-area",
        spatialPrecision: "site",
        truthLayer: "documentary",
        status: "confirmed",
        ownerApproval: {
          reviewer: "project-owner",
          decision: "approved",
          date: "2026-12-24",
          scope: [
            "event-place-assignment: assignment-event-2026-08-16-lake-kawaguchi-area",
            "retain-existing-spatial-precision-and-role",
            "no-camera-coordinate-or-route-geometry",
          ],
        },
        evidence: [
          {
            source: {
              type: "document",
              id: "event-2026-08-16-mt-fuji-lantern-floating",
            },
            supports: ["lakeside-event-context", "lanterns-on-lake"],
            provenance:
              "The event dossier identifies the Mt. Fuji Lantern Floating gathering at Oishi Park on Lake Kawaguchi and describes lanterns being released onto the lake.",
            limitations: [
              "The association establishes the named lake as the event-area context, not a precise release or camera coordinate.",
              "The assignment does not add route geometry or a surveyed shoreline point.",
            ],
          },
        ],
      },
    ],
  }));
