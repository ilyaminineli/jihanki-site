/* Optional, versioned affordance profiles for canonical archive entities. */
window.JIHANKI_EXPERIENCE_PROFILES = Object.freeze({
  schemaVersion: 1,
  profiles: [
    {
      id: "memory-weave-photo-251",
      entity: { kind: "record", id: "photo-251" },
      affordances: [
        {
          id: "open-source-connections",
          label: "OPEN SOURCE CONNECTIONS",
          description:
            "Open this record's links in Atlas to see how it is connected to other records.",
          handlerId: "machine.open-record-connections",
          preconditions: ["record-has-relationships", "archive-view-available"],
          unavailableText:
            "Source connections cannot be opened right now.",
          persistence: "none",
          returnContext: "source-record",
        },
        {
          id: "open-place-in-atlas",
          label: "OPEN PLACE IN ATLAS",
          description:
            "Open the places linked to this record on the Memory Map. A shared place does not mean the records describe the same event.",
          handlerId: "machine.open-record-atlas-view",
          view: "territory",
          preconditions: ["record-has-place", "archive-view-available"],
          unavailableText:
            "The Memory Map cannot open this place right now.",
          persistence: "none",
          returnContext: "source-record",
        },
        {
          id: "open-date-in-chronicle",
          label: "OPEN DATE IN CHRONICLE",
          description:
            "View this record's date in Chronology. It may differ from the date of the event or a date written on the source.",
          handlerId: "machine.open-record-atlas-view",
          view: "chronicle",
          preconditions: ["record-has-date", "archive-view-available"],
          unavailableText:
            "Chronology cannot open this date right now.",
          persistence: "none",
          returnContext: "source-record",
        },
      ],
    },
    {
      id: "memory-weave-photo-206",
      entity: { kind: "record", id: "photo-206" },
      affordances: [
        {
          id: "open-source-connections",
          label: "OPEN SOURCE CONNECTIONS",
          description:
            "Open this record's links in Atlas to see how it is connected to other records.",
          handlerId: "machine.open-record-connections",
          preconditions: ["record-has-relationships", "archive-view-available"],
          unavailableText:
            "Source connections cannot be opened right now.",
          persistence: "none",
          returnContext: "source-record",
        },
        {
          id: "open-place-in-atlas",
          label: "OPEN PLACE IN ATLAS",
          description:
            "Open the places linked to this record on the Memory Map. A shared place does not mean the records describe the same event.",
          handlerId: "machine.open-record-atlas-view",
          view: "territory",
          preconditions: ["record-has-place", "archive-view-available"],
          unavailableText:
            "The Memory Map cannot open this place right now.",
          persistence: "none",
          returnContext: "source-record",
        },
        {
          id: "open-date-in-chronicle",
          label: "OPEN DATE IN CHRONICLE",
          description:
            "View this record's date in Chronology. It may differ from the date of the event or a date written on the source.",
          handlerId: "machine.open-record-atlas-view",
          view: "chronicle",
          preconditions: ["record-has-date", "archive-view-available"],
          unavailableText:
            "Chronology cannot open this date right now.",
          persistence: "none",
          returnContext: "source-record",
        },
      ],
    },
    {
      id: "memory-weave-diary-20260725",
      entity: { kind: "record", id: "daily-2026-07-25" },
      affordances: [
        {
          id: "open-source-connections",
          label: "OPEN SOURCE CONNECTIONS",
          description:
            "Open this record's links in Atlas to see how it is connected to other records.",
          handlerId: "machine.open-record-connections",
          preconditions: ["record-has-relationships", "archive-view-available"],
          unavailableText:
            "Source connections cannot be opened right now.",
          persistence: "none",
          returnContext: "source-record",
        },
      ],
    },
    {
      id: "memory-weave-sound-12",
      entity: { kind: "record", id: "sound-12" },
      affordances: [
        {
          id: "open-source-connections",
          label: "OPEN SOURCE CONNECTIONS",
          description:
            "Open this record's links in Atlas to see how it is connected to other records.",
          handlerId: "machine.open-record-connections",
          preconditions: ["record-has-relationships", "archive-view-available"],
          unavailableText:
            "Source connections cannot be opened right now.",
          persistence: "none",
          returnContext: "source-record",
        },
      ],
    },
    {
      id: "memory-weave-tunnel-work",
      entity: { kind: "record", id: "tunnel" },
      affordances: [
        {
          id: "open-source-connections",
          label: "OPEN SOURCE CONNECTIONS",
          description:
            "Open this record's links in Atlas to see how it is connected to other records.",
          handlerId: "machine.open-record-connections",
          preconditions: ["record-has-relationships", "archive-view-available"],
          unavailableText:
            "Source connections cannot be opened right now.",
          persistence: "none",
          returnContext: "source-record",
        },
      ],
    },
  ],
});
