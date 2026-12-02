/* Curated chronological and geographic trails. */
window.JIHANKI_RELATIONSHIP_DATA = window.JIHANKI_RELATIONSHIP_DATA || {};
window.JIHANKI_RELATIONSHIP_DATA.trails = [
    {
      id: "arrival-2026-07-21",
      kind: "arrival-sequence",
      title: "HANEDA — SHINJUKU — KAWAGUCHIKO",
      stops: ["Haneda", "Shinjuku", "Kawaguchiko"],
      mode: "ARRIVAL / AIRPORT LIMOUSINE THEN CONTINUATION",
      description:
        "The 21 July ticket confirms Haneda Terminal 3 to Shinjuku Station West Exit at 21:00. The onward arrival in Kawaguchiko is recorded in the daily note; no unrecorded transfer time or exact route is invented.",
    },
    {
      id: "koba-satyam-visit-2026-08-03",
      kind: "host-led-field-visit",
      title: "SAIKO RESIDENCY — SATYAM 1",
      stops: ["Lake Saiko", "Satyam 1"],
      mode: "CAR / DRIVEN BY KOBA-SAN",
      description:
        "On 3 August Koba-san drove the travellers to the former Kamikuishiki compound. The traveller recalls roughly half an hour from the Saiko residence. This is a visit sequence, not a plotted road route.",
    },
    {
      id: "kansai-road-loop",
      kind: "confirmed-car-loop",
      title: "KAWAGUCHIKO — KYOTO — OSAKA — KAWAGUCHIKO",
      stops: ["Kawaguchiko", "Kyoto", "Osaka", "Kawaguchiko"],
      mode: "CONFIRMED CAR JOURNEY",
      description:
        "A long drive away from the lakes. Kyoto, Osaka, small discoveries — then the road back to Kawaguchiko.",
    },
    {
      id: "saiko-first-summit-2026-07-27",
      kind: "hiking-sequence",
      title: "SAIKONEON — FIRST SUMMIT NEAR SAIKO",
      stops: ["Lake Saiko", "First summit near Saiko"],
      mode: "27 JULY / DOCUMENTED HIKING OUTING",
      mapLine: false,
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
    },
    {
      id: "first-tokyo-road-trip-2026-07-24",
      kind: "first-car-journey",
      title: "KAWAGUCHIKO — TOKYO — AKIHABARA",
      stops: ["Kawaguchiko", "Tokyo", "Akihabara", "Shinjuku"],
      mode: "FIRST CAR JOURNEY TO TOKYO",
      description:
        "The 24 July daily chapter records the first road trip from Kawaguchiko to Tokyo, the Akihabara visit and the later descent / transit toward Shinjuku. Addition_5 (22) places a Bamiyan sign somewhere along the journey, not at a confirmed stop; no exact road or intermediate route is drawn.",
    },
    {
      id: "takismana-katori-final-day",
      kind: "final-day-memory-sequence",
      title: "LAKE SAIKO — TOKYO — KASHIMA — KATORI — TOKYO",
      stops: [
        "Lake Saiko",
        "Tokyo",
        "Kashima Jingū",
        "Katori Station",
        "Katori Jingu",
        "Katori Station",
        "Tokyo",
      ],
      mode: "FINAL-DAY / BUS, LOCAL TRAIN AND TAXI",
      mapLine: false,
      description:
        "Takismana’s full account follows an early bus from Kawaguchiko to Tokyo, a bus to Kashima, a local train to Katori and the shrine visit, then the return to Kashima and a taxi back to Tokyo airport. The source calls it the last day in Japan but gives no exact date or airport name. Ordered memory stops only; no road or transit route is plotted.",
      stages: [
        {
          title: "DEPARTURE / LAKE SAIKO TO TOKYO",
          detail:
            "An early bus brought both travellers from Kawaguchiko to Tokyo. Their suitcases were left at a luggage counter and sent to the hotel.",
        },
        {
          title: "KASHIMA / TOGOKU SANSHA CONTEXT",
          detail:
            "A bus from Tokyo and a local train brought them to Kashima. They visited Kashima Jingū; the account places it and Katori Jingū within the historical Togoku Sansha pilgrimage context. Ikisu Jinja is named as the third shrine, but is not described as a visit.",
        },
        {
          title: "KATORI / THE SHRINE WALK",
          detail:
            "From Katori Station, the walk to Katori Jingū took about half an hour in intense heat. The dojo and shops were closed; the account recalls the offering box and a goshuin.",
        },
        {
          title: "RETURN / CASH-ONLY TICKETS",
          detail:
            "Back in Kashima, the travellers could not buy a bus ticket by card or top up their transport cards without cash. A taxi became the way back to Tokyo.",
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
      ],
    },
    {
      id: "takismana-fujisan-climb-2026-08-01",
      kind: "summit-climb-memory-sequence",
      title: "FUJIKAWAGUCHIKO — MOUNT FUJI / SUMMIT — FUJI-VIEW MCDONALD’S",
      stops: ["Fujikawaguchiko", "Mount Fuji", "McDonald’s 139 Fujiyoshida"],
      mode: "1 AUGUST / BUS, SUMMIT CLIMB AND RETURN",
      mapLine: false,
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
    },
  ];
