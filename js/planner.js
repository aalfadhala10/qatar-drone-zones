// Flight planner: checks a future flight against the allowed hours for that day,
// suggests sunrise and sunset slots, shows forecast wind, and exports to the calendar.
import { SPOTS } from "../data/spots.js";
import { ZONES } from "../data/zones.js";
import { state } from "./state.js";
import { lang, t } from "./i18n.js";
import { $, esc, loadJSON, saveJSON, googleMapsUrl } from "./util.js";
import { classify } from "./geo.js";
import { qaDay, windowsFor, fmtTime, qaParse, qaInputs } from "./qatar-time.js";
import { forecastWind } from "./weather.js";
import { windLimits } from "./drone.js";
import { downloadIcs } from "./ics.js";
import { map, scrollToMap } from "./map/base.js";
import { drawSun } from "./map/sun.js";

const KEY = "dz-plan";
const STEP = 5 * 60e3;
const saved = loadJSON(KEY, {});
let wxTimer = null, wxKey = "";

const up = ms => Math.ceil(ms / STEP) * STEP;
const down = ms => Math.floor(ms / STEP) * STEP;

function place() {
  const id = $("plan-place").value;
  if (id === "here" && state.point) return { lat: state.point[0], lon: state.point[1], name: t("planHere") };
  const s = SPOTS.find(x => x.id === id) || SPOTS[0];
  return { lat: s.lat, lon: s.lon, name: s[lang].name };
}

function plan() {
  const p = place();
  const start = qaParse($("plan-date").value, $("plan-time").value || "00:00");
  const dur = Math.min(30, Math.max(5, Number($("plan-dur").value) || 25));
  return { ...p, start, end: start + dur * 60e3, dur };
}

/** First allowed start from now on, for the default plan. */
function nextSlot(lat, lon) {
  const now = Date.now();
  for (const dayMs of [now, now + 86400e3]) {
    for (const [a, b] of windowsFor(qaDay(dayMs), lat, lon).w) {
      if (b - Math.max(a, now) > 20 * 60e3) return up(Math.max(a, now));
    }
  }
  return up(now);
}

function setOut(s, title, desc) {
  $("plan-out").dataset.s = s;
  $("plan-out-pill").textContent = t("planPill");
  $("plan-out-t").textContent = title;
  $("plan-out-d").textContent = desc;
}

function evaluate() {
  const P = plan();
  const W = windowsFor(qaDay(P.start), P.lat, P.lon);
  const day = t("planDay", { sr: fmtTime(W.sr), ss: fmtTime(W.ss) });
  const zone = classify(P.lat, P.lon);
  const where = zone.s === "ok" ? "" : " " + t(zone.s === "warn" ? "planEdge" : "planOutside", { z: ZONES[zone.zone][lang] });
  const span = t("planSpan", { s: fmtTime(P.start), e: fmtTime(P.end) });

  if (P.end < Date.now()) { setOut("bad", t("planPast"), day); return P; }
  const win = W.w.find(([a, b]) => P.start >= a && P.start < b);
  if (win && P.end <= win[1]) {
    setOut(zone.s === "bad" ? "bad" : zone.s, t("plan_ok"), `${span} ${t("planCloses", { c: fmtTime(win[1]) })} ${day}${where}`);
  } else if (win) {
    setOut("warn", t("plan_warn"), `${t("planShort", { c: fmtTime(win[1]), m: Math.floor((win[1] - P.start) / 60e3) })} ${day}${where}`);
  } else {
    const next = W.w.find(([a]) => a > P.start);
    setOut("bad", t("plan_bad"), `${next ? t("planNext", { s: fmtTime(next[0]) }) : t("planNone")} ${day}${where}`);
  }
  saveJSON(KEY, { place: $("plan-place").value, dur: P.dur });
  return P;
}

async function updateWind(P) {
  const key = `${P.lat},${P.lon},${new Date(P.start).toISOString().slice(0, 13)}`;
  if (key === wxKey) return;
  wxKey = key;
  const box = $("plan-wx");
  if (P.start - Date.now() > 7 * 86400e3) { box.textContent = t("planWxFar"); return; }
  box.textContent = t("wx_load");
  try {
    const f = await forecastWind(P.lat, P.lon, P.start);
    if (key !== wxKey) return;
    if (!f) { box.textContent = t("planWxFar"); return; }
    const lim = windLimits(), top = Math.max(f.w ?? 0, f.g ?? 0);
    const s = top >= lim.bad ? "bad" : top >= lim.warn ? "warn" : "ok";
    box.textContent = t("planWx", { w: Math.round(f.w), g: Math.round(f.g), v: t("wx_" + s) });
  } catch (e) {
    if (key === wxKey) box.textContent = t("wx_na");
  }
}

export function renderPlanner(resetWx = true) {
  const sel = $("plan-place"), current = sel.value || saved.place || SPOTS[0].id;
  sel.innerHTML = (state.point ? `<option value="here">${esc(t("planHere"))}</option>` : "") +
    SPOTS.map((s, i) => `<option value="${esc(s.id)}">${i + 1}. ${esc(s[lang].name)}</option>`).join("");
  sel.value = [...sel.options].some(o => o.value === current) ? current : SPOTS[0].id;
  if (!$("plan-date").value) {
    const p = place(), d = qaInputs(nextSlot(p.lat, p.lon));
    $("plan-date").value = d.date;
    $("plan-time").value = d.time;
  }
  if (resetWx) wxKey = "";
  refresh();
}

function refresh() {
  const P = evaluate();
  clearTimeout(wxTimer);
  wxTimer = setTimeout(() => updateWind(P), 400);
}

function setStart(ms) {
  const d = qaInputs(ms);
  $("plan-date").value = d.date;
  $("plan-time").value = d.time;
  refresh();
}

export function initPlanner() {
  if (saved.dur) $("plan-dur").value = saved.dur;
  $("plan-form").addEventListener("input", refresh);
  $("plan-form").addEventListener("submit", e => e.preventDefault());
  $("plan-sunrise").addEventListener("click", () => {
    const P = plan();
    setStart(up(windowsFor(qaDay(P.start), P.lat, P.lon).sr));
  });
  $("plan-sunset").addEventListener("click", () => {
    const P = plan();
    setStart(down(windowsFor(qaDay(P.start), P.lat, P.lon).ss - P.dur * 60e3));
  });
  $("plan-map").addEventListener("click", () => {
    const P = plan();
    map.setView([P.lat, P.lon], 13);
    drawSun(P.lat, P.lon, P.start);
    scrollToMap();
  });
  $("plan-ics").addEventListener("click", () => {
    const P = plan();
    downloadIcs({
      title: t("icsTitle", { p: P.name }), start: P.start, end: P.end, lat: P.lat, lon: P.lon, place: P.name,
      description: t("icsDesc", { url: googleMapsUrl(P.lat, P.lon) })
    });
  });
}
