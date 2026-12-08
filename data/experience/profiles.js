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
            "Inspect the canonical record links in Atlas. Curated relationships retain their authored type and direction.",
          handlerId: "machine.open-record-connections",
          preconditions: [
            "record-has-relationships",
            "archive-view-available"
          ],
          unavailableText:
            "Source connections are unavailable in the current machine state.",
          persistence: "none",
          returnContext: "source-record"
        }
      ]
    },
    {
      id: "memory-weave-photo-206",
      entity: { kind: "record", id: "photo-206" },
      affordances: [
        {
          id: "open-source-connections",
          label: "OPEN SOURCE CONNECTIONS",
          description:
            "Inspect the canonical record links in Atlas. Curated relationships retain their authored type and direction.",
          handlerId: "machine.open-record-connections",
          preconditions: [
            "record-has-relationships",
            "archive-view-available"
          ],
          unavailableText:
            "Source connections are unavailable in the current machine state.",
          persistence: "none",
          returnContext: "source-record"
        }
      ]
    },
    {
      id: "memory-weave-diary-20260725",
      entity: { kind: "record", id: "daily-2026-07-25" },
      affordances: [
        {
          id: "open-source-connections",
          label: "OPEN SOURCE CONNECTIONS",
          description:
            "Inspect the canonical record links in Atlas. Curated relationships retain their authored type and direction.",
          handlerId: "machine.open-record-connections",
          preconditions: [
            "record-has-relationships",
            "archive-view-available"
          ],
          unavailableText:
            "Source connections are unavailable in the current machine state.",
          persistence: "none",
          returnContext: "source-record"
        }
      ]
    },
    {
      id: "memory-weave-sound-12",
      entity: { kind: "record", id: "sound-12" },
      affordances: [
        {
          id: "open-source-connections",
          label: "OPEN SOURCE CONNECTIONS",
          description:
            "Inspect the canonical record links in Atlas. Curated relationships retain their authored type and direction.",
          handlerId: "machine.open-record-connections",
          preconditions: [
            "record-has-relationships",
            "archive-view-available"
          ],
          unavailableText:
            "Source connections are unavailable in the current machine state.",
          persistence: "none",
          returnContext: "source-record"
        }
      ]
    },
    {
      id: "memory-weave-tunnel-work",
      entity: { kind: "record", id: "tunnel" },
      affordances: [
        {
          id: "open-source-connections",
          label: "OPEN SOURCE CONNECTIONS",
          description:
            "Inspect the canonical record links in Atlas. Curated relationships retain their authored type and direction.",
          handlerId: "machine.open-record-connections",
          preconditions: [
            "record-has-relationships",
            "archive-view-available"
          ],
          unavailableText:
            "Source connections are unavailable in the current machine state.",
          persistence: "none",
          returnContext: "source-record"
        }
      ]
    }
  ]
});
