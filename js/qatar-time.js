// Flying hours in Qatar (UTC+3 all year): sunrise to 9:00 AM, and 2:00 PM to sunset.
// Uses the SunCalc global loaded in index.html.
import { t } from "./i18n.js";

const QA_OFFSET = 3 * 3600e3;
const WARN_MIN = 15; // warn this many minutes before a window closes

export function qaDay(ms) {
  const d = new Date(ms + QA_OFFSET);
  return { y: d.getUTCFullYear(), m: d.getUTCMonth(), d: d.getUTCDate() };
}
export const qaAt = (day, h, mi = 0) => Date.UTC(day.y, day.m, day.d, h, mi) - QA_OFFSET;

export function fmtTime(ms) {
  const d = new Date(ms + QA_OFFSET);
  const h24 = d.getUTCHours(), m = d.getUTCMinutes();
  return `${h24 % 12 || 12}:${String(m).padStart(2, "0")} ${h24 >= 12 ? t("pm") : t("am")}`;
}

export function fmtDuration(ms) {
  const m = Math.max(0, Math.round(ms / 60000)), h = Math.floor(m / 60);
  return h ? `${h} ${t("hr")} ${m % 60} ${t("min")}` : `${m} ${t("min")}`;
}

/** Sun times for a Qatar day at a place. */
export function sunTimes(day, lat, lon) {
  return SunCalc.getTimes(new Date(qaAt(day, 12)), lat, lon);
}

/** The two flying windows for a Qatar day: { sr, ss, w: [[start, end], [start, end]] } in ms. */
export function windowsFor(day, lat, lon) {
  const st = sunTimes(day, lat, lon);
  const sr = st.sunrise.getTime(), ss = st.sunset.getTime();
  return { sr, ss, w: [[sr, qaAt(day, 9)], [qaAt(day, 14), ss]] };
}

/** ok / warn (closing soon) / bad, with the end or next start time. */
export function timeStatus(lat, lon, now = Date.now()) {
  const W = windowsFor(qaDay(now), lat, lon);
  for (const [a, b] of W.w) {
    if (now >= a && now < b) {
      const r = b - now;
      return { s: r < WARN_MIN * 60e3 ? "warn" : "ok", end: b, r, W };
    }
  }
  let next = W.w.find(([a]) => a > now);
  if (!next) next = windowsFor(qaDay(now + 86400e3), lat, lon).w[0];
  return { s: "bad", start: next[0], W };
}

/** "2026-12-06" + "06:30" (Qatar time) -> ms. */
export function qaParse(dateStr, timeStr) {
  const [y, m, d] = dateStr.split("-").map(Number);
  const [h, mi] = timeStr.split(":").map(Number);
  return Date.UTC(y, m - 1, d, h, mi) - QA_OFFSET;
}

/** ms -> { date: "2026-12-06", time: "06:30" } in Qatar time, for form inputs. */
export function qaInputs(ms) {
  const iso = new Date(ms + QA_OFFSET).toISOString();
  return { date: iso.slice(0, 10), time: iso.slice(11, 16) };
}
