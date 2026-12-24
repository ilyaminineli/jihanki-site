!(function () {
  const e = (e) => window.JIHANKI_MARKDOWN.escape(e);
  window.JIHANKI_MAINTENANCE = {
    render: function (s) {
      const t = document.getElementById("screen-content");
      if (!t) return;
      const i = window.JIHANKI_ARCHIVE || [],
        n = window.JIHANKI_RECEIPTS?.all() || [],
        a = window.JIHANKI_EVENTS?.all() || [],
        o = window.JIHANKI_INVENTORY?.summary() || {};
      let c = "";
      if ("overview" === s) {
        const s = window.JIHANKI_ROTATION?.snapshot() || {
            date: "UNKNOWN",
            featured: 0,
            residue: 0,
          },
          t = window.JIHANKI_COLLECTION,
          r = window.JIHANKI_AUDIO?.getState() || {
            state: "unknown",
            muted: !1,
          };
        c =
          '<div class="service-grid"><div>ARCHIVE ITEMS<strong>' +
          i.length +
          "</strong></div><div>TRANSACTIONS<strong>" +
          n.length +
          "</strong></div><div>EVENTS<strong>" +
          a.length +
          "</strong></div><div>COLLECTED WORKS<strong>" +
          (t?.count() || 0) +
          '</strong></div></div><div class="service-subhead">STOCK SUMMARY</div>' +
          Object.entries(o)
            .map(
              ([s, t]) =>
                '<div class="service-line"><span>' +
                e(s.toUpperCase()) +
                "</span><strong>" +
                t +
                "</strong></div>",
            )
            .join("") +
          '<div class="service-subhead">ROTATION / ' +
          e(s.date) +
          '</div><div class="service-line"><span>CURRENT ITEMS</span><strong>' +
          s.featured +
          '</strong></div><div class="service-line"><span>ITEMS ROTATED OUT</span><strong>' +
          s.residue +
          '</strong></div><div class="service-subhead">AMBIENT STATE</div><div class="service-line"><span>' +
          e(r.state.toUpperCase()) +
          "</span><strong>" +
          (r.muted ? "MUTED" : "ACTIVE") +
          '</strong></div><div class="service-note">LOCAL SERVICE TERMINAL / VISITOR DATA STAYS IN THIS BROWSER</div>';
      } else if ("inventory" === s)
        c = i
          .map(
            (s) =>
              '<div class="service-record"><span>' +
              e(s.title) +
              "</span><small>" +
              e(s.id) +
              " · " +
              e(window.JIHANKI_INVENTORY.label(s)) +
              "</small></div>",
          )
          .join("");
      else if ("archive" === s)
        c = i
          .map(
            (s) =>
              '<div class="service-record"><span>' +
              e(s.title) +
              "</span><small>" +
              e(s.id) +
              " · " +
              e(s.machineCategory || "unclassified") +
              "</small></div>",
          )
          .join("");
      else if ("rotation" === s) {
        const s = window.JIHANKI_ROTATION?.current() || {
            date: "UNKNOWN",
            items: [],
          },
          t = window.JIHANKI_ROTATION?.residue() || [];
        c =
          '<div class="service-subhead">CURRENT / ' +
          e(s.date) +
          "</div>" +
          s.items
            .map(
              (s) =>
                '<button class="service-record service-record-button" type="button" data-service-item="' +
                e(s.id) +
                '"><span>' +
                e(s.title) +
                "</span><small>" +
                e(s.id) +
                "</small></button>",
            )
            .join("") +
          '<div class="service-subhead">PREVIOUS CYCLE ITEMS</div>' +
          t
            .map(
              (s) =>
                '<button class="service-record service-record-button" type="button" data-service-item="' +
                e(s.id) +
                '"><span>' +
                e(s.title) +
                "</span><small>" +
                e(s.id) +
                " · ROTATED OUT</small></button>",
            )
            .join("") +
          '<div class="service-note">Rotation changes which items appear in the current cycle. The source records remain unchanged.</div>';
      } else if ("collection" === s) {
        const s = window.JIHANKI_COLLECTION?.all() || [];
        c =
          '<div class="service-subhead">' +
          s.length +
          " WORKS / " +
          (window.JIHANKI_COLLECTION?.totalPurchases() || 0) +
          " ACQUISITIONS</div>" +
          s
            .map(
              (s) =>
                '<button class="service-record service-record-button" type="button" data-service-item="' +
                e(s.id) +
                '"><span>' +
                e(s.title) +
                "</span><small>" +
                e(s.id) +
                " · ×" +
                Number(s.purchaseCount || 1) +
                "</small></button>",
            )
            .join("") +
          (s.length
            ? ""
            : '<div class="service-note">NO ITEMS COLLECTED YET</div>') +
          '<div class="collection-actions"><button type="button" data-maint-collection-action="export">EXPORT</button><button type="button" data-maint-collection-action="clear">CLEAR</button></div>';
      } else if ("ambient" === s) {
        const s = window.JIHANKI_AUDIO?.getState() || {
          state: "unknown",
          muted: !1,
          foregroundCount: 0,
          targetVolume: 0,
        };
        c =
          '<div class="service-subhead">MACHINE SOUND PROFILE</div><div class="service-line"><span>STATE</span><strong>' +
          e(s.state.toUpperCase()) +
          '</strong></div><div class="service-line"><span>AMBIENT LEVEL</span><strong>' +
          Math.round(100 * s.targetVolume) +
          '%</strong></div><div class="service-line"><span>FOREGROUND MEDIA</span><strong>' +
          s.foregroundCount +
          '</strong></div><div class="service-line"><span>USER CONTROL</span><strong>' +
          (s.muted ? "MUTED" : "ENABLED") +
          '</strong></div><div class="collection-actions"><button type="button" data-audio-toggle>' +
          (s.muted ? "ENABLE AMBIENCE" : "MUTE AMBIENCE") +
          '</button></div><div class="service-note">THE LOOP FADES BETWEEN IDLE, BROWSING, READING, DISPENSING AND SERVICE STATES.</div>';
      } else
        "documents" === s
          ? (c =
              i
                .filter(
                  (e) =>
                    e.file &&
                    ("text" === e.machineCategory ||
                      "notes" === e.machineCategory ||
                      "performance" === e.machineCategory),
                )
                .map(
                  (s) =>
                    '<button class="service-record service-record-button" type="button" data-service-item="' +
                    e(s.id) +
                    '"><span>' +
                    e(s.title) +
                    "</span><small>" +
                    e(s.file) +
                    "</small></button>",
                )
                .join("") ||
              '<div class="service-note">NO DOCUMENT RECORDS</div>')
          : "receipts" === s
            ? (c =
                n
                  .slice()
                  .reverse()
                  .map(
                    (s) =>
                      '<div class="service-record"><span>' +
                      e(s.title) +
                      "</span><small>" +
                      e(s.code) +
                      " · " +
                      e(s.purchasedLabel) +
                      "</small></div>",
                  )
                  .join("") ||
                '<div class="service-note">NO TRANSACTIONS RECORDED</div>')
            : "log" === s
              ? (c =
                  a
                    .slice()
                    .reverse()
                    .slice(0, 100)
                    .map(
                      (s) =>
                        '<div class="service-record"><span>' +
                        e(s.type.toUpperCase()) +
                        "</span><small>" +
                        e(new Date(s.at).toLocaleString()) +
                        " · " +
                        e(s.detail?.itemId || s.detail?.message || "") +
                        "</small></div>",
                    )
                    .join("") ||
                  '<div class="service-note">NO SYSTEM EVENTS RECORDED</div>')
              : "geography" === s &&
                (c =
                  (window.JIHANKI_GEOGRAPHY?.places() || [])
                    .map(
                      (s) =>
                        '<button class="service-record service-record-button" type="button" data-maint-place="' +
                        e(s.name) +
                        '"><span>' +
                        e(s.name) +
                        "</span><small>" +
                        e(s.count + " RECORDS · " + s.description) +
                        "</small></button>",
                    )
                    .join("") ||
                  '<div class="service-note">NO LOCATION RECORDS</div>');
      t.innerHTML =
        '<div class="service-terminal"><div class="service-head"><span>JHK / INTERNAL SERVICE</span><span class="service-indicator">● ACTIVE</span></div><div class="service-nav">' +
        [
          ["OVERVIEW", "overview"],
          ["INVENTORY", "inventory"],
          ["ARCHIVE INDEX", "archive"],
          ["ROTATION", "rotation"],
          ["COLLECTION", "collection"],
          ["AMBIENT", "ambient"],
          ["PRODUCTION NOTES", "documents"],
          ["TRANSACTIONS", "receipts"],
          ["SYSTEM LOG", "log"],
          ["GEOGRAPHY", "geography"],
        ]
          .map(([s, t]) =>
            (function (s, t) {
              return (
                '<button type="button" class="service-button" data-maint-section="' +
                e(t) +
                '">' +
                e(s) +
                "</button>"
              );
            })(s, t),
          )
          .join("") +
        '</div><div class="service-current">' +
        e((s || "overview").toUpperCase()) +
        '</div><div class="service-body">' +
        c +
        '</div><div class="service-footer"><span>LOCAL ARCHIVE / SERVICE MODE</span><button type="button" data-maint-exit>EXIT</button></div></div>';
    },
  };
})();
