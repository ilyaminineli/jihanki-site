((window.JIHANKI_RELATIONSHIP_DATA = window.JIHANKI_RELATIONSHIP_DATA || {}),
  (window.JIHANKI_RELATIONSHIP_DATA.trails = [
    {
      id: "arrival-2026-07-21",
      kind: "arrival-sequence",
      title: "HANEDA — SHINJUKU — KAWAGUCHIKO",
      stops: ["Haneda", "Shinjuku", "Kawaguchiko"],
      mode: "ARRIVAL / AIRPORT LIMOUSINE THEN CONTINUATION",
      description:
        "The 21 July ticket confirms Haneda Terminal 3 to Shinjuku Station West Exit at 21:00. The onward arrival in Kawaguchiko is recorded in the daily note; no unrecorded transfer time or exact route is invented.",
      mapLine: !1,
      evidence: [
        {
          id: "daily-chapter",
          kind: "primary-document",
          title: "21 July arrival chapter",
          strength: "direct",
          documentIds: ["daily-2026-07-21"],
          recordIds: [],
          placeIds: ["Haneda", "Shinjuku", "Kawaguchiko"],
          supports: [
            "airport-arrival",
            "Haneda-to-Shinjuku-transfer",
            "onward-arrival-context",
          ],
          provenance:
            "The 21 July daily chapter records the Haneda arrival and bus transfer toward Shinjuku. The existing route note also records a 21:00 Haneda Terminal 3 → Shinjuku Station West Exit ticket; that ticket has no separate canonical archive record ID yet.",
          limitations: [
            "The daily chapter itself flags its arrival timestamp for later verification.",
            "The onward Shinjuku-to-Kawaguchiko transfer is not reconstructed as a precise service or path.",
          ],
        },
        {
          id: "place-registry",
          kind: "place-reference",
          title: "Canonical place references",
          strength: "contextual",
          documentIds: [],
          recordIds: [],
          placeIds: ["Haneda", "Shinjuku", "Kawaguchiko"],
          supports: ["named-endpoints"],
          provenance:
            "Place names are resolved against the JIHANKI geography registry.",
          limitations: [
            "Place membership does not establish a measured road or bus route.",
          ],
        },
      ],
      uncertainty: {
        datePrecision: "day",
        sequence: "source-derived-transfer-sequence",
        stopPrecision: "terminal-and-city-level",
        geometry: "not-reconstructed",
        gaps: [
          "The ticket reference is not yet represented by a standalone archive record.",
          "The daily chapter flags its arrival timestamp for verification.",
          "No exact onward bus service, departure time or route geometry to Kawaguchiko is asserted.",
        ],
      },
    },
    {
      id: "koba-satyam-visit-2026-08-03",
      kind: "host-led-field-visit",
      title: "SAIKO RESIDENCY — SATYAM 1",
      stops: ["Lake Saiko", "Satyam 1"],
      mode: "CAR / DRIVEN BY KOBA-SAN",
      description:
        "On 3 August Koba-san drove the travellers to the former Kamikuishiki compound. The traveller recalls roughly half an hour from the Saiko residence. This is a visit sequence, not a plotted road route.",
      mapLine: !1,
      evidence: [
        {
          id: "daily-chapter",
          kind: "primary-document",
          title: "3 August field chapter",
          strength: "direct",
          documentIds: ["daily-2026-08-03"],
          recordIds: ["photo-173", "photo-127"],
          placeIds: ["Lake Saiko", "Satyam 1"],
          supports: [
            "Koba-san-led-visit",
            "Satyam-1-site-identification",
            "sequence-context",
          ],
          provenance:
            "The 3 August chapter records Koba-san driving the travellers from the Saiko residence to the former Kamikuishiki compound; the photographs distinguish the present clearing from an earlier lookout view.",
          limitations: [
            "The roughly half-hour drive is a traveller recollection, not a measured travel time.",
            "The photos do not establish a surviving building or exact approach road.",
          ],
        },
        {
          id: "place-registry",
          kind: "place-reference",
          title: "Saiko and Satyam 1 place records",
          strength: "contextual",
          documentIds: [],
          recordIds: [],
          placeIds: ["Lake Saiko", "Satyam 1"],
          supports: ["regional-context", "named-site"],
          provenance:
            "Canonical geography records define the regional starting context and the archive's Satyam 1 site name.",
          limitations: ["This is a visit sequence, not a plotted road route."],
        },
      ],
      uncertainty: {
        datePrecision: "day",
        sequence: "source-derived-visit-sequence",
        stopPrecision: "regional-origin-and-named-site",
        geometry: "not-reconstructed",
        gaps: [
          "The exact accommodation-to-compound road is not recorded.",
          "The approximate drive duration is recollected and not independently measured.",
          "Satyam 1 must remain distinct from Satyam No. 7 in the wider former compound.",
        ],
      },
    },
    {
      id: "kansai-road-loop",
      kind: "confirmed-car-loop",
      title: "KAWAGUCHIKO — KYOTO — OSAKA — KAWAGUCHIKO",
      stops: ["Kawaguchiko", "Kyoto", "Osaka", "Kawaguchiko"],
      mode: "CONFIRMED CAR JOURNEY",
      description:
        "A long drive away from the lakes. Kyoto, Osaka, small discoveries — then the road back to Kawaguchiko.",
      mapLine: !1,
      evidence: [
        {
          id: "journey-document",
          kind: "primary-document",
          title: "Two-day Kawaguchiko–Kyoto–Osaka journey",
          strength: "direct",
          documentIds: ["daily-2026-08-road-trip"],
          recordIds: [
            "photo-22",
            "photo-23",
            "photo-137",
            "photo-139",
            "photo-140",
            "photo-167",
            "photo-172",
            "photo-189",
            "photo-190",
            "photo-191",
            "photo-193",
            "photo-194",
            "photo-195",
            "photo-196",
            "photo-197",
            "photo-198",
            "photo-199",
            "photo-200",
            "photo-201",
          ],
          placeIds: ["Kawaguchiko", "Kyoto", "Osaka"],
          supports: [
            "two-day-car-journey",
            "ordered-city-sequence",
            "selected-visited-sites",
          ],
          provenance:
            "The source document describes a two-day car journey from the Lake Saiko / Kawaguchiko area through Kyoto and Osaka and back; its linked photographs document selected named visits.",
          limitations: [
            "Photographs are selected evidence, not a complete ordered itinerary or continuous GPS trace.",
            "The source explicitly does not establish motorway sequence, intermediate towns, exact stop schedule or mileage.",
          ],
        },
        {
          id: "place-registry",
          kind: "place-reference",
          title: "Journey endpoints and city references",
          strength: "contextual",
          documentIds: [],
          recordIds: [],
          placeIds: ["Kawaguchiko", "Kyoto", "Osaka"],
          supports: ["named-route-endpoints"],
          provenance:
            "Canonical place registry resolves the three city-level route references.",
          limitations: [
            "The sequence must not be read as a precise road alignment.",
          ],
        },
      ],
      uncertainty: {
        datePrecision: "month",
        sequence: "two-day-source-derived-city-sequence",
        stopPrecision: "city-and-selected-venue-level",
        geometry: "not-reconstructed",
        gaps: [
          "The exact calendar date for each city visit is not established.",
          "No motorway sequence, intermediate towns, mileage or full stop schedule is reconstructed.",
          "The likely Iga-Ueno Castle detour remains a probable identification in the source, not a confirmed named stop.",
        ],
      },
    },
    {
      id: "saiko-first-summit-2026-07-27",
      kind: "hiking-sequence",
      title: "SAIKONEON — FIRST SUMMIT NEAR SAIKO",
      stops: ["Lake Saiko", "First summit near Saiko"],
      mode: "27 JULY / DOCUMENTED HIKING OUTING",
      mapLine: !1,
      description:
        "The 27 July account records a direct ascent from Saikoneon, a difficult slope, a ridge trail and two remembered checkpoints. The two map pins are regional references only: no route line, summit coordinate or exact trail is asserted. The five Addition_5 photographs below form an outing evidence set, not a verified frame-by-frame route sequence; the road-bridge and direction-sign images are contextual evidence, not plotted trail points.",
      stages: [
        {
          title: "DEPARTURE / SAIKONEON",
          detail:
            "The ascent began directly from the Saikoneon residence. Lake Saiko is retained as regional context, not as a precise trailhead coordinate.",
        },
        {
          title: "ASCENT / FINDING THE RIDGE TRAIL",
          detail:
            "The ground was steep and sliding. Eli found a metal hook and used it to help Taki climb; a trail was eventually found through the ridge.",
        },
        {
          title: "MANYŌSHŪ STONE",
          detail:
            "The first checkpoint in the daily note. The stone carries a tanka associated with Mount Fuji.",
        },
        {
          title: "CLOUD VIEWPOINT",
          detail:
            "The second checkpoint: a wooden viewpoint where clouds moved across the view. Several videos were recorded here.",
        },
      ],
      photoIds: [
        "photo-219",
        "photo-220",
        "photo-221",
        "photo-222",
        "photo-223",
      ],
      evidence: [
        {
          id: "daily-chapter",
          kind: "primary-document",
          title: "27 July ascent chapter",
          strength: "direct",
          documentIds: ["daily-2026-07-27"],
          recordIds: ["photo-285"],
          placeIds: ["Lake Saiko", "First summit near Saiko"],
          supports: [
            "direct-ascent-from-Saikoneon",
            "remembered-checkpoint-order",
          ],
          provenance:
            "The 27 July account describes the ascent from Saikoneon and identifies the Manyōshū stone and cloud viewpoint as successive remembered checkpoints.",
          limitations: [
            "The exact summit and trail alignment are not named in the source.",
          ],
        },
        {
          id: "outing-photographs",
          kind: "photographic-record-set",
          title: "Five photographs retained as an outing set",
          strength: "corroborating",
          documentIds: [],
          recordIds: [
            "photo-219",
            "photo-220",
            "photo-221",
            "photo-222",
            "photo-223",
          ],
          placeIds: ["First summit near Saiko"],
          supports: ["outing-context", "visual-checkpoint-context"],
          provenance:
            "The curated Addition_5 group links five photographs with this outing; the set is preserved without inventing a frame-by-frame order.",
          limitations: [
            "The road-bridge and direction-sign frames are contextual evidence, not verified route points.",
          ],
        },
        {
          id: "place-registry",
          kind: "place-reference",
          title: "Regional summit reference",
          strength: "contextual",
          documentIds: [],
          recordIds: [],
          placeIds: ["Lake Saiko", "First summit near Saiko"],
          supports: ["regional-anchor"],
          provenance:
            "The geography registry describes the destination as a first summit near Saiko and explicitly leaves the exact summit unnamed.",
          limitations: [
            "Neither place anchor is a precise trailhead or summit coordinate.",
          ],
        },
      ],
      uncertainty: {
        datePrecision: "day",
        sequence: "source-derived-hiking-memory",
        stopPrecision: "regional-and-unnamed-checkpoints",
        geometry: "not-reconstructed",
        gaps: [
          "The exact summit reached is not identified.",
          "The trail, elevation profile and coordinates are not available.",
          "The five-photo set is not a verified chronological route sequence.",
        ],
      },
    },
    {
      id: "first-tokyo-road-trip-2026-07-24",
      kind: "first-car-journey",
      title: "KAWAGUCHIKO — TOKYO — AKIHABARA",
      stops: ["Kawaguchiko", "Tokyo", "Akihabara", "Shinjuku"],
      mode: "FIRST CAR JOURNEY TO TOKYO",
      description:
        "The 24 July daily chapter records the first road trip from Kawaguchiko to Tokyo, the Akihabara visit and the later descent / transit toward Shinjuku. Addition_5 (22) places a Bamiyan sign somewhere along the journey, not at a confirmed stop; no exact road or intermediate route is drawn.",
      mapLine: !1,
      evidence: [
        {
          id: "daily-chapter",
          kind: "primary-document",
          title: "24 July Tokyo road-trip chapter",
          strength: "direct",
          documentIds: ["daily-2026-07-24"],
          recordIds: [],
          placeIds: ["Kawaguchiko", "Tokyo", "Akihabara", "Shinjuku"],
          supports: [
            "first-car-journey-to-Tokyo",
            "Akihabara-visit",
            "later-Shinjuku-context",
          ],
          provenance:
            "The 24 July chapter records the first car journey from Kawaguchiko to Tokyo, an Akihabara visit and a later transition toward Shinjuku.",
          limitations: [
            "The chapter's linked media are not all attributable to the road journey itself; no unrelated same-day photographs are promoted to route evidence.",
          ],
        },
        {
          id: "unresolved-roadside-reference",
          kind: "unresolved-source-reference",
          title: "Bamiyan sign photographed en route",
          strength: "contextual",
          documentIds: ["daily-2026-07-24"],
          recordIds: [],
          placeIds: [],
          supports: ["presence-somewhere-along-journey"],
          provenance:
            "The daily chapter says a Bamiyan restaurant sign was photographed somewhere on the Kawaguchiko-to-Tokyo journey.",
          limitations: [
            "The branch, road position and whether it was a stop are unknown; it is not included as a route stop.",
          ],
        },
      ],
      uncertainty: {
        datePrecision: "day",
        sequence: "source-derived-car-and-visit-sequence",
        stopPrecision: "city-and-district-level",
        geometry: "not-reconstructed",
        gaps: [
          "No road alignment or intermediate stops are established.",
          "The Bamiyan sign has no confirmed branch or position and is not treated as a visited stop.",
          "The later Shinjuku movement is described as a transition, not a measured leg of the same car route.",
        ],
      },
    },
    {
      id: "takismana-katori-final-day",
      kind: "final-day-memory-sequence",
      title: "KAWAGUCHIKO — TOKYO — KASHIMA — KATORI — TOKYO",
      stops: [
        "Kawaguchiko",
        "Tokyo",
        "Kashima",
        "Katori Station",
        "Katori Jingu",
        "Katori Station",
        "Kashima",
        "Tokyo",
      ],
      mode: "FINAL-DAY / 19 AUGUST 2026 / BUS, LOCAL TRAIN AND TAXI",
      mapLine: !1,
      description:
        "Takismana’s full account follows an early bus from Kawaguchiko to Tokyo, a bus to Kashima, a local train to Katori and the shrine visit, then the return to Kashima and a taxi back to Tokyo airport. The source calls it the last day in Japan but does not state a calendar date. The 19 August 2026 photographs of the road to Katori Jingu and Katori Station corroborate that date for the described sequence. The airport name remains unspecified. Ordered memory stops only; no road or transit route is plotted.",
      stages: [
        {
          title: "DEPARTURE / LAKE SAIKO TO TOKYO",
          detail:
            "The day began from the Lake Saiko accommodation; an early bus from Kawaguchiko brought both travellers to Tokyo. Their suitcases were left at a luggage counter and sent to the hotel.",
        },
        {
          title: "KASHIMA / TOGOKU SANSHA CONTEXT",
          detail:
            "A bus from Tokyo brought them to Kashima, where they changed to a local train for Katori. Kashima Jingū is named as part of the historical Togoku Sansha pilgrimage context, but the account does not describe a visit there. Ikisu Jinja is likewise contextual, not a visited stop.",
        },
        {
          title: "KATORI / THE SHRINE WALK",
          detail:
            "From Katori Station, the walk to Katori Jingū took about half an hour in intense heat. The dojo and shops were closed; the account recalls the offering box and a goshuin.",
        },
        {
          title: "RETURN / CASH-ONLY TICKETS",
          detail:
            "After returning from Katori to Kashima, the travellers could not buy a bus ticket by card or top up their transport cards without cash. A taxi became the way back to Tokyo.",
        },
        {
          title: "AIRPORT / ONE LAST JIHANKI",
          detail:
            "At the Tokyo airport, they rested, visited the observation deck and used a few coins found in their luggage for one last vending-machine drink.",
        },
      ],
      photoIds: [
        "photo-32",
        "photo-33",
        "photo-35",
        "photo-36",
        "photo-37",
        "photo-68",
        "photo-69",
        "photo-273",
        "photo-274",
      ],
      evidence: [
        {
          id: "first-person-account",
          kind: "primary-document",
          title: "Takismana's Katori first-person account",
          strength: "direct",
          documentIds: ["takismana-katori"],
          recordIds: [
            "photo-32",
            "photo-33",
            "photo-35",
            "photo-36",
            "photo-37",
            "photo-68",
            "photo-69",
            "photo-273",
            "photo-274",
          ],
          placeIds: [
            "Kawaguchiko",
            "Tokyo",
            "Kashima",
            "Katori Station",
            "Katori Jingu",
          ],
          supports: [
            "ordered-bus-train-taxi-memory",
            "Katori-Jingu-visit",
            "Kashima-transit-interchange",
          ],
          provenance:
            "The dated 19 August account narrates the early bus from Kawaguchiko to Tokyo, bus to Kashima, local train to Katori Station, the walk to Katori Jingū, return to Kashima and taxi to Tokyo airport.",
          limitations: [
            "The narrative calls this the last day in Japan but does not state a calendar date; the document date and linked 19 August photographs corroborate the date.",
            "Kashima Jingū is named as pilgrimage context, not as a visited stop.",
          ],
        },
        {
          id: "place-registry",
          kind: "place-reference",
          title: "Transit and visited-place references",
          strength: "contextual",
          documentIds: [],
          recordIds: [],
          placeIds: [
            "Kawaguchiko",
            "Tokyo",
            "Kashima",
            "Katori Station",
            "Katori Jingu",
          ],
          supports: [
            "named-transit-interchange",
            "visited-shrine",
            "station-to-shrine-walk",
          ],
          provenance:
            "The geography registry distinguishes Kashima as the transit interchange from Katori Station and Katori Jingū as visited places.",
          limitations: [
            "The airport is not identified by name; no exact bus, train or taxi path is plotted.",
          ],
        },
      ],
      uncertainty: {
        datePrecision: "day-corroborated-by-document-and-photos",
        sequence: "first-person-ordered-memory",
        stopPrecision: "city-station-and-visited-site-level",
        geometry: "not-reconstructed",
        gaps: [
          "Kashima is a transit interchange; Kashima Jingū is not a visit stop in this account.",
          "The exact airport name and taxi destination entrance are unspecified.",
          "The roughly half-hour station-to-shrine walk is a remembered estimate, not a measured track.",
          "No bus line, train service, timetable or taxi route geometry is reconstructed.",
        ],
      },
    },
    {
      id: "takismana-fujisan-climb-2026-08-01",
      kind: "summit-climb-memory-sequence",
      title: "FUJIKAWAGUCHIKO — MOUNT FUJI / SUMMIT — FUJI-VIEW MCDONALD’S",
      stops: ["Fujikawaguchiko", "Mount Fuji", "McDonald’s 139 Fujiyoshida"],
      mode: "1 AUGUST / BUS, SUMMIT CLIMB AND RETURN",
      mapLine: !1,
      description:
        "The 1 August chapter and Takismana’s account describe the bus to the trailhead, the climb to the summit shrine and crater, a difficult descent on the wrong trail, several buses back to Fujikawaguchiko and the McDonald’s stop with a view of Fuji. The trailhead and descent route are unknown; the stops below follow the order of the account and are not a mapped hiking route.",
      stages: [
        {
          title: "APPROACH / FUJIKAWAGUCHIKO",
          detail:
            "The car was left in Fujikawaguchiko before the bus climbed through the forest to the crowded trailhead. The exact trailhead is not named.",
        },
        {
          title: "ASCENT / VOLCANIC GRAVEL",
          detail:
            "The account recalls rocky slopes, loose volcanic gravel, increasingly expensive water and vending machines at the upper stations.",
        },
        {
          title: "SUMMIT / SHRINE AND CRATER",
          detail:
            "At the summit, the travellers visited a shrine, bought goshuin slips and walked to the crater edge. The exact shrine name is not established by the photos.",
        },
        {
          title: "DESCENT / WRONG TURN",
          detail:
            "A fork led them onto a trail descending into a neighbouring prefecture. The account does not identify the trail or bus stop.",
        },
        {
          title: "RETURN / BUSES AND THE FUJI VIEW",
          detail:
            "Several buses brought them back to Fujikawaguchiko. They then drove to the McDonald’s with a view of Fuji.",
        },
      ],
      photoIds: [
        "photo-141",
        "photo-145",
        "photo-146",
        "photo-104",
        "photo-121",
        "photo-122",
        "photo-123",
        "photo-169",
      ],
      evidence: [
        {
          id: "daily-chapter",
          kind: "primary-document",
          title: "1 August Fuji entry chapter",
          strength: "direct",
          documentIds: ["daily-2026-08-01"],
          recordIds: ["photo-141"],
          placeIds: ["Fujikawaguchiko", "Mount Fuji"],
          supports: ["climb-day-context", "Fujikawaguchiko-departure"],
          provenance:
            "The 1 August chapter anchors the day in the Fuji expedition and links the opening archive photograph.",
          limitations: [
            "The short daily chapter alone does not identify the trailhead or the descent route.",
          ],
        },
        {
          id: "first-person-account",
          kind: "primary-document",
          title: "Takismana's Mount Fuji account",
          strength: "direct",
          documentIds: ["takismana-fujisan"],
          recordIds: [
            "photo-141",
            "photo-145",
            "photo-146",
            "photo-104",
            "photo-121",
            "photo-122",
            "photo-123",
            "photo-169",
          ],
          placeIds: [
            "Fujikawaguchiko",
            "Mount Fuji",
            "McDonald’s 139 Fujiyoshida",
          ],
          supports: [
            "bus-approach",
            "summit-and-crater-visit",
            "wrong-descent-turn",
            "multi-bus-return",
            "Fuji-view-stop",
          ],
          provenance:
            "The account describes leaving the car in Fujikawaguchiko, taking a bus to an unnamed trailhead, reaching the summit and crater, taking a wrong turn into a neighbouring prefecture, returning by several buses and stopping at the Fuji-view McDonald's.",
          limitations: [
            "The trailhead, named trail, wrong-turn fork, descent bus stop and summit shrine name are not identified by the photos.",
          ],
        },
        {
          id: "place-registry",
          kind: "place-reference",
          title: "Fuji and return-stop place references",
          strength: "contextual",
          documentIds: [],
          recordIds: [],
          placeIds: [
            "Fujikawaguchiko",
            "Mount Fuji",
            "McDonald’s 139 Fujiyoshida",
          ],
          supports: ["regional-climb-context", "identified-return-stop"],
          provenance:
            "The geography registry identifies the regional climb and the Fujiyoshida McDonald's branch shown in the Fuji-view photograph.",
          limitations: [
            "The Mount Fuji entry is a mountain-level anchor, not a trail or summit coordinate.",
          ],
        },
      ],
      uncertainty: {
        datePrecision: "day",
        sequence: "first-person-ordered-climb-memory",
        stopPrecision: "town-mountain-and-identified-business",
        geometry: "not-reconstructed",
        gaps: [
          "The exact trailhead and ascent route are unknown.",
          "The descent followed a wrong trail, but the fork, trail and bus stop are not identified.",
          "The summit shrine is unnamed.",
          "The photo set is not a continuous GPS or step-by-step trail trace.",
        ],
      },
    },
  ]));
