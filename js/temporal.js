/* Archive chronology index. Dates are shown only at their recorded precision. */
(function () {
  "use strict";

  const MONTHS = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const IMAGE_EXT = /\.(?:jpe?g|png|webp|gif|svg)$/i;

  function escapeHtml(value) {
    return String(value == null ? "" : value).replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );
  }

  function localAsset(item) {
    const candidate = String(
      item?.image ||
        (IMAGE_EXT.test(String(item?.file || "")) ? item.file : "") ||
        "",
    ).trim();
    if (
      !candidate ||
      !candidate.startsWith("media/") ||
      candidate.split("/").includes("..") ||
      /^[a-z][a-z0-9+.-]*:/i.test(candidate) ||
      candidate.startsWith("//")
    )
      return "";
    return encodeURI(candidate).replace(/#/g, "%23").replace(/\?/g, "%3F");
  }

  function parseDate(value) {
    const raw = String(value == null ? "" : value).trim();
    let match = raw.match(/^(\d{4})$/);
    if (match) {
      const year = Number(match[1]);
      return year >= 1 && year <= 9999
        ? { year, month: 0, day: 0, precision: "year", raw }
        : null;
    }
    match = raw.match(/^(\d{4})-(\d{2})$/);
    if (match) {
      const year = Number(match[1]),
        month = Number(match[2]);
      return year >= 1 && month >= 1 && month <= 12
        ? { year, month, day: 0, precision: "month", raw }
        : null;
    }
    match = raw.match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?$/);
    if (!match) return null;
    const year = Number(match[1]),
      month = Number(match[2]),
      day = Number(match[3]),
      hour = match[4] === undefined ? null : Number(match[4]),
      minute = match[5] === undefined ? null : Number(match[5]);
    const check = new Date(0);
    check.setUTCHours(0, 0, 0, 0);
    check.setUTCFullYear(year, month - 1, day);
    if (
      check.getUTCFullYear() !== year ||
      check.getUTCMonth() !== month - 1 ||
      check.getUTCDate() !== day ||
      (hour !== null && (hour < 0 || hour > 23)) ||
      (minute !== null && (minute < 0 || minute > 59))
    )
      return null;
    return {
      year,
      month,
      day,
      hour,
      minute,
      precision: hour === null ? "day" : "minute",
      raw,
    };
  }

  function dateLabel(parsed) {
    if (!parsed) return "DATE NOT RECORDED";
    if (parsed.precision === "year") return String(parsed.year);
    if (parsed.precision === "month")
      return MONTHS[parsed.month - 1] + " " + parsed.year;
    const date = new Date(0);
    date.setUTCHours(0, 0, 0, 0);
    date.setUTCFullYear(parsed.year, parsed.month - 1, parsed.day);
    const label = new Intl.DateTimeFormat("en-GB", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "UTC",
    }).format(date);
    return parsed.precision === "minute"
      ? label +
          ", " +
          String(parsed.hour).padStart(2, "0") +
          ":" +
          String(parsed.minute).padStart(2, "0")
      : label;
  }

  function catalogue() {
    const records =
      window.JIHANKI_ARCHIVE_CATALOGUE?.all?.() || window.JIHANKI_ARCHIVE;
    return Array.isArray(records)
      ? records.filter((item) => item && typeof item.id === "string" && item.id)
      : [];
  }

  function ordered(items) {
    return items.slice().sort((a, b) => {
      const pa = parseDate(a.date),
        pb = parseDate(b.date);
      if (pa && pb) {
        const dayDifference =
          pb.year - pa.year || pb.month - pa.month || pb.day - pa.day;
        const timeDifference =
          pa.precision === "minute" && pb.precision === "minute"
            ? pb.hour * 60 + pb.minute - (pa.hour * 60 + pa.minute)
            : 0;
        return (
          dayDifference ||
          timeDifference ||
          String(a.title || "").localeCompare(String(b.title || ""))
        );
      }
      if (pa) return -1;
      if (pb) return 1;
      return String(a.title || "").localeCompare(String(b.title || ""));
    });
  }

  function recordButton(item) {
    const parsed = parseDate(item.date);
    const recordedDate = parsed
      ? dateLabel(parsed)
      : item.date
        ? "Date as recorded: " + String(item.date)
        : "Date not recorded";
    const category = String(
      item.machineCategory || item.category || item.type || "Archive",
    ).replace(/[-_]/g, " ");
    const source = localAsset(item);
    const media = source
      ? '<span class="temporal-record-media"><img src="' +
        escapeHtml(source) +
        '" alt="" loading="lazy" decoding="async"><span class="artifact-media-status temporal-image-status" role="status" aria-live="polite"></span></span>'
      : "";
    return (
      '<button class="temporal-record' +
      (source ? " temporal-record--image" : " temporal-record--text") +
      '" type="button" data-temporal-open="' +
      escapeHtml(item.id) +
      '" data-temporal-date="' +
      escapeHtml(item.date || "") +
      '" aria-label="Open ' +
      escapeHtml(item.title || "Untitled") +
      ", " +
      escapeHtml(recordedDate) +
      '">' +
      media +
      '<span class="temporal-record-copy"><span class="temporal-record-date">' +
      escapeHtml(recordedDate) +
      "</span><strong>" +
      escapeHtml(item.title || "UNTITLED") +
      "</strong><small>" +
      escapeHtml(category) +
      (item.author
        ? " / " + escapeHtml(String(item.author).toUpperCase())
        : "") +
      "</small></span></button>"
    );
  }

  function precisionCounts(entries) {
    return entries.reduce(
      (counts, entry) => {
        const parsed = parseDate(entry.date);
        if (!parsed) counts.undated += 1;
        else if (parsed.precision === "minute") counts.minute += 1;
        else if (parsed.precision === "day") counts.day += 1;
        else if (parsed.precision === "month") counts.month += 1;
        else counts.year += 1;
        return counts;
      },
      { minute: 0, day: 0, month: 0, year: 0, undated: 0 },
    );
  }

  function countLabel(count, singular, plural) {
    return String(count) + " " + (count === 1 ? singular : plural);
  }

  function renderYear(year, entries, latestYear) {
    const preciseEntries = entries.filter(
      (entry) => entry.parsed.precision !== "year",
    );
    const yearOnlyEntries = ordered(
      entries
        .filter((entry) => entry.parsed.precision === "year")
        .map((entry) => entry.item),
    );
    const buckets = new Map();
    preciseEntries.forEach((entry) => {
      const key = String(entry.parsed.month).padStart(2, "0");
      if (!buckets.has(key)) buckets.set(key, []);
      buckets.get(key).push(entry);
    });

    let records = "";
    const months = [...buckets.keys()].sort((a, b) => Number(b) - Number(a));
    months.forEach((key) => {
      const monthEntries = buckets
        .get(key)
        .sort(
          (a, b) =>
            b.parsed.day - a.parsed.day ||
            Number(b.parsed.precision === "minute") -
              Number(a.parsed.precision === "minute") ||
            (a.parsed.precision === "minute" && b.parsed.precision === "minute"
              ? b.parsed.hour * 60 +
                b.parsed.minute -
                (a.parsed.hour * 60 + a.parsed.minute)
              : 0) ||
            String(a.item.title || "").localeCompare(
              String(b.item.title || ""),
            ),
        );
      const label = MONTHS[Number(key) - 1];
      records +=
        '<section class="temporal-month"><header class="temporal-month-header"><h3>' +
        label +
        "</h3><small>" +
        monthEntries.length +
        (monthEntries.length === 1 ? " record" : " records") +
        "</small></header>" +
        '<div class="temporal-contact-sheet">' +
        monthEntries.map((entry) => recordButton(entry.item)).join("") +
        "</div></section>";
    });

    if (yearOnlyEntries.length) {
      records +=
        '<section class="temporal-month temporal-year-only"><header class="temporal-month-header"><h3>Year known / sequence unknown</h3><small>' +
        yearOnlyEntries.length +
        (yearOnlyEntries.length === 1 ? " record" : " records") +
        "</small></header>" +
        '<p class="temporal-year-only-note">The archive records the year only. These items are grouped here without implying an order within the year.</p>' +
        '<div class="temporal-contact-sheet">' +
        yearOnlyEntries.map((item) => recordButton(item)).join("") +
        "</div></section>";
    }

    return (
      '<details class="temporal-year" ' +
      (year === latestYear ? "open" : "") +
      "><summary>" +
      '<span class="temporal-year-number">' +
      year +
      '</span><span class="temporal-year-meta"><strong>' +
      entries.length +
      (entries.length === 1
        ? " record</strong><small>Open year</small>"
        : " records</strong><small>Open year</small>") +
      "</span></summary>" +
      '<div class="temporal-year-body"><div class="temporal-year-stamp" aria-hidden="true">' +
      String(year).slice(-2) +
      '</div><div class="temporal-year-months">' +
      (records ||
        '<p class="temporal-empty">No records at this date precision.</p>') +
      "</div></div></details>"
    );
  }

  function render() {
    const all = catalogue();
    const dated = [],
      unplaced = [];
    all.forEach((item) => {
      const parsed = parseDate(item.date);
      if (parsed) dated.push({ item, parsed });
      else unplaced.push(item);
    });

    const years = new Map();
    dated.forEach((entry) => {
      if (!years.has(entry.parsed.year)) years.set(entry.parsed.year, []);
      years.get(entry.parsed.year).push(entry);
    });
    const yearNumbers = [...years.keys()].sort((a, b) => b - a);
    const latestYear = yearNumbers[0] || null;
    const counts = precisionCounts(all);
    const imageCount = all.filter((item) => !!localAsset(item)).length;
    const yearSpan = yearNumbers.length
      ? yearNumbers.length === 1
        ? String(yearNumbers[0])
        : yearNumbers[yearNumbers.length - 1] + "–" + yearNumbers[0]
      : "No dated records";

    const chronology = yearNumbers.length
      ? yearNumbers
          .map((year) => renderYear(year, years.get(year), latestYear))
          .join("")
      : '<p class="temporal-empty">No dated records yet.</p>';

    const unplacedMarkup = unplaced.length
      ? '<details class="temporal-unplaced"><summary><span>Date not recorded</span><small>' +
        unplaced.length +
        "</small></summary>" +
        '<div class="temporal-contact-sheet">' +
        ordered(unplaced)
          .map((item) => recordButton(item))
          .join("") +
        "</div></details>"
      : "";

    return (
      '<section class="temporal-archive" aria-label="Archive timeline">' +
      '<div class="temporal-actions" role="group" aria-label="Chronicle actions">' +
      '<button type="button" data-temporal-random>Random record</button>' +
      "</div>" +
      '<div class="temporal-lead-grid">' +
      '<section class="temporal-now"><span class="temporal-section-label">ARCHIVE YEARS</span><strong>' +
      escapeHtml(yearSpan) +
      "</strong><p>" +
      counts.minute +
      " timestamped / " +
      counts.day +
      " day-level / " +
      counts.month +
      " month-level dates</p></section>" +
      '<div class="temporal-locality"><span>CATALOGUE</span><strong>' +
      all.length +
      " records</strong><small>" +
      countLabel(counts.year, "record with year only", "records with year only") +
      " / " +
      countLabel(counts.undated, "record without a usable date", "records without a usable date") +
      "</small></div></div>" +
      // '<p class="temporal-purpose">Dated records are grouped newest to oldest where the recorded precision allows. Year-only records are kept in a separate group because their order within that year is not documented. Records without a usable date remain separate.</p>' +
      '<div class="temporal-summary"><span>' +
      counts.minute +
      " timestamped</span><span>" +
      counts.day +
      " day-level</span><span>" +
      counts.month +
      " month-level</span><span>" +
      countLabel(counts.year, "year-only record", "year-only records") +
      "</span><span>" +
      countLabel(counts.undated, "record without a usable date", "records without a usable date") +
      "</span><span>" +
      imageCount +
      " image sources</span></div>" +
      '<div class="temporal-timeline-heading"><strong>Dated records</strong><small>Newest first where dates allow</small></div>' +
      chronology +
      unplacedMarkup +
      "</section>"
    );
  }

  window.JIHANKI_TEMPORAL = {
    render,
    parseDate,
    stats() {
      const all = catalogue();
      return {
        total: all.length,
        ...precisionCounts(all),
        images: all.filter((item) => !!localAsset(item)).length,
        years: [
          ...new Set(
            all.map((item) => parseDate(item.date)?.year).filter(Boolean),
          ),
        ].sort((a, b) => a - b),
      };
    },
  };
})();
