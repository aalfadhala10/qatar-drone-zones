// Builds a calendar file (.ics) for a planned flight and downloads it.
const stamp = ms => new Date(ms).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const escText = s => String(s).replace(/\\/g, "\\\\").replace(/;/g, "\;").replace(/,/g, "\\,").replace(/\n/g, "\\n");

/** Fold long lines to 75 characters, as the calendar format requires. */
function fold(line) {
  const out = [];
  let rest = line;
  while (rest.length > 74) { out.push(rest.slice(0, 74)); rest = " " + rest.slice(74); }
  out.push(rest);
  return out.join("\r\n");
}

export function downloadIcs({ title, start, end, lat, lon, place, description }) {
  const lines = [
    "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//qatar-drone-zones//planner//AR", "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${start}-${lat.toFixed(4)}-${lon.toFixed(4)}@qatar-drone-zones`,
    `DTSTAMP:${stamp(Date.now())}`, `DTSTART:${stamp(start)}`, `DTEND:${stamp(end)}`,
    `SUMMARY:${escText(title)}`, `LOCATION:${escText(place)}`, `GEO:${lat.toFixed(5)};${lon.toFixed(5)}`,
    `DESCRIPTION:${escText(description)}`,
    "BEGIN:VALARM", "TRIGGER:-PT2H", "ACTION:DISPLAY", `DESCRIPTION:${escText(title)}`, "END:VALARM",
    "END:VEVENT", "END:VCALENDAR"
  ].map(fold).join("\r\n");
  const url = URL.createObjectURL(new Blob([lines], { type: "text/calendar;charset=utf-8" }));
  const a = Object.assign(document.createElement("a"), { href: url, download: "drone-flight.ics" });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
