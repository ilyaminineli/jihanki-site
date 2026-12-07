/* Curated place relationships. */
window.JIHANKI_RELATIONSHIP_DATA = window.JIHANKI_RELATIONSHIP_DATA || {};
window.JIHANKI_RELATIONSHIP_DATA.placeLinks = [
  {
    from: "Fugaku Wind Cave",
    to: "Aokigahara",
    kind: "within",
    label: "WITHIN",
  },
  {
    from: "Satyam 1",
    to: "Kamikuishiki",
    kind: "within",
    label: "FORMER LOCALITY",
  },
  {
    from: "Kamikuishiki",
    to: "Fujikawaguchiko",
    kind: "within",
    label: "NOW WITHIN",
  },
  {
    from: "Kadoya Shoten",
    to: "Nagahama",
    kind: "within",
    label: "LOCATED IN",
  },
  {
    from: "Nagahama",
    to: "Fujikawaguchiko",
    kind: "within",
    label: "DISTRICT OF",
  },
  {
    from: "Senbon Kitaoji",
    to: "Kyoto",
    kind: "within",
    label: "KYOTO CITY",
  },
  {
    from: "Kitaoji Shinmachi",
    to: "Kyoto",
    kind: "within",
    label: "KYOTO CITY",
  },
  {
    from: "Niikura Tunnel",
    to: "Yamanashi",
    kind: "within",
    label: "IN PREFECTURE",
  },
  {
    from: "Onsen Yurari",
    to: "Yamanashi",
    kind: "within",
    label: "IN PREFECTURE",
  },
  { from: "Akihabara", to: "Tokyo", kind: "within", label: "TOKYO DISTRICT" },
  { from: "Shinjuku", to: "Tokyo", kind: "within", label: "TOKYO DISTRICT" },
  {
    from: "First summit near Saiko",
    to: "Lake Saiko",
    kind: "near",
    label: "MOUNTAIN ASCENT ABOVE THE LAKE",
  },
  {
    from: "Uno-Misaki Tunnel",
    to: "Lake Shōji",
    kind: "near",
    label: "ROAD AROUND LAKE SHŌJI",
  },
  {
    from: "Uno-Misaki Tunnel",
    to: "Yamanashi",
    kind: "within",
    label: "IN PREFECTURE",
  },
  {
    from: "Lake Saiko–Kawaguchiko shrine route",
    to: "Lake Saiko",
    kind: "route-origin",
    label: "STARTS NEAR",
  },
  {
    from: "Lake Saiko–Kawaguchiko shrine route",
    to: "Kawaguchiko",
    kind: "route-direction",
    label: "TOWARD KAWAGUCHIKO",
  },
  {
    from: "Lake Yamanaka",
    to: "Yamanashi",
    kind: "within",
    label: "IN PREFECTURE",
  },
  {
    from: "Fujisan Dragon Tower",
    to: "Tagonoura Minato Park",
    kind: "within",
    label: "INSIDE PARK",
  },
  {
    from: "Tagonoura Minato Park",
    to: "Fuji City",
    kind: "within",
    label: "IN CITY",
  },
  {
    from: "Tagonoura Port",
    to: "Fuji City",
    kind: "within",
    label: "IN CITY",
  },
  {
    from: "Mt. Fuji Panoramic Ropeway",
    to: "Tenjoyama",
    kind: "located-on",
    label: "ON MOUNTAIN",
  },
  {
    from: "Tenjoyama",
    to: "Lake Kawaguchi",
    kind: "overlooks",
    label: "LOOKOUT OVER",
  },
  {
    from: "CRYSTA Nagahori",
    to: "Shinsaibashi",
    kind: "connected-to",
    label: "CONNECTED AREA",
  },
  {
    from: "Shinsaibashi",
    to: "Osaka",
    kind: "within",
    label: "OSAKA DISTRICT",
  },
  { from: "Osaka Castle", to: "Osaka", kind: "within", label: "IN CITY" },
  { from: "Genko-an", to: "Kyoto", kind: "within", label: "IN CITY" },
  { from: "Kinkaku-ji", to: "Kyoto", kind: "within", label: "IN CITY" },
  {
    from: "Demachiyanagi",
    to: "Sanjo",
    kind: "transit-corridor",
    label: "TRANSIT CORRIDOR",
  },
  {
    from: "Sanjo",
    to: "Otsu",
    kind: "transit-corridor",
    label: "TRANSIT CORRIDOR",
  },
  { from: "Miyukihama", to: "Odawara", kind: "within", label: "IN CITY" },
  {
    from: "Fujikawaguchiko",
    to: "Yamanashi",
    kind: "within",
    label: "IN PREFECTURE",
  },
  {
    from: "Katori Station",
    to: "Katori Jingu",
    kind: "near",
    label: "APPROX. HALF-HOUR WALK / TAKISMANA’S ACCOUNT",
  },
  {
    from: "Katori Station",
    to: "Katori",
    kind: "within",
    label: "KATORI LOCALITY",
  },
  {
    from: "Katori Jingu",
    to: "Katori",
    kind: "within",
    label: "KATORI LOCALITY",
  },
  {
    from: "Kashima Jingū",
    to: "Katori Jingu",
    kind: "connected-to",
    label: "TOGOKU SANSHA / SHARED PILGRIMAGE CONTEXT",
    evidence: [
      {
        strength: "direct",
        documentIds: ["takismana-katori"],
        supports: ["shared-pilgrimage-context"],
        provenance:
          "Takismana names Kashima Jingū, Katori Jingū and Ikisu Jinja as the Togoku Sansha; the account describes a visit to Katori Jingū, not Kashima Jingū.",
        limitations: [
          "This relationship does not represent a visit to Kashima Jingū or a route between the shrine buildings.",
        ],
      },
    ],
  },
  {
    from: "Kawaguchiko Motor and Aviation Museum",
    to: "Narusawa",
    kind: "within",
    label: "IN NARUSAWA",
  },
  {
    from: "Narusawa",
    to: "Yamanashi",
    kind: "within",
    label: "IN PREFECTURE",
  },
  {
    from: "Kawaguchiko",
    to: "Kyoto",
    kind: "documented-travel-sequence",
    label: "AUGUST 2026 / COMPANION ROAD-JOURNEY ACCOUNT",
  },
  {
    from: "Kyoto",
    to: "Osaka",
    kind: "documented-travel-sequence",
    label: "AUGUST 2026 / COMPANION ROAD-JOURNEY ACCOUNT",
  },
  {
    from: "Osaka",
    to: "Kawaguchiko",
    kind: "documented-return-sequence",
    label: "AUGUST 2026 / COMPANION ROAD-JOURNEY ACCOUNT",
  },
  {
    from: "Yamanaka Deguchi Inari Jinja",
    to: "Lake Yamanaka",
    kind: "near",
    label: "GPS / YAMANAKAKO AREA",
  },
  {
    from: "Yamanaka Deguchi Inari Jinja",
    to: "Lake Motosuko",
    kind: "documented-route-context",
    label: "ON THE WAY TO LAKE MOTOSUKO / USER RECOLLECTION",
  },
  {
    from: "Kashima",
    to: "Katori Station",
    kind: "documented-transit-sequence",
    label: "BUS TO KASHIMA / LOCAL TRAIN TO KATORI",
    evidence: [
      {
        strength: "direct",
        documentIds: ["takismana-katori"],
        supports: ["transit-interchange", "ordered-journey-context"],
        provenance:
          "Takismana's 19 August 2026 first-person account describes a bus from Tokyo to Kashima followed by a local train to Katori Station.",
        limitations: [
          "No exact bus terminal, train service, timetable or track geometry is established.",
        ],
      },
    ],
  },
  {
    from: "Nagahama",
    to: "Lake Kawaguchi",
    kind: "lakeshore-district",
    label: "WESTERN SHORE DISTRICT",
    evidence: [
      {
        strength: "corroborating",
        documentIds: [
          "event-2026-08-15-nagahama-furusato-festival",
          "photo-identification-evidence",
        ],
        recordIds: ["photo-180"],
        supports: ["event-locality", "district-to-lake-association"],
        provenance:
          "The event memory and internal photo-identification review place the 15 August festival in Nagahama on Lake Kawaguchi's western shore.",
        limitations: ["photo-180's exact camera position is not established."],
      },
    ],
  },
  {
    from: "Oishi Park",
    to: "Lake Kawaguchi",
    kind: "event-venue-on-shore",
    label: "LANTERN-FLOATING VENUE",
    evidence: [
      {
        strength: "direct",
        documentIds: ["event-2026-08-16-mt-fuji-lantern-floating"],
        recordIds: ["photo-24", "photo-25", "photo-26", "photo-27", "photo-28"],
        supports: ["event-venue", "lake-association"],
        provenance:
          "The 16 August event document identifies Oishi Park on Lake Kawaguchi; the five dated photographs document the lantern event at that venue.",
        limitations: [
          "No camera coordinates or precise positions along the shore are assigned.",
        ],
      },
    ],
  },
];
