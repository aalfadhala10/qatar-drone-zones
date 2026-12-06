// Ways to set the location: live GPS, tapping the map, or pasting coordinates / a Google Maps link.
import { map, scrollToMap } from "./map/base.js";
import { state, setPoint } from "./state.js";
import { t } from "./i18n.js";
import { $ } from "./util.js";

let watchId = null;

function stopGps() {
  if (watchId !== null && navigator.geolocation) navigator.geolocation.clearWatch(watchId);
  watchId = null;
}

function note(msg) {
  const n = $("gps-note");
  n.hidden = !msg;
  n.textContent = msg || "";
}

function startGps() {
  if (!("geolocation" in navigator)) { note(t("gpsBlocked")); return; }
  note(t("gpsWait"));
  stopGps();
  let first = true;
  const onFix = p => {
    const acc = p.coords.accuracy;
    note(acc > 200 ? t("gpsLow", { a: Math.round(acc) }) : "");
    setPoint([p.coords.latitude, p.coords.longitude], "gps", acc);
    if (first) { map.setView(state.point, Math.max(map.getZoom(), 12)); first = false; }
  };
  const onError = () => { note(t("gpsBlocked")); stopGps(); };
  try {
    watchId = navigator.geolocation.watchPosition(onFix, onError, { enableHighAccuracy: true, maximumAge: 10000, timeout: 20000 });
  } catch (e) { note(t("gpsBlocked")); }
}

/** Accepts "25.98, 51.25", "51.25 25.98" or a Google Maps URL. Returns [lat, lon] inside Qatar or null. */
export function parseCoords(text) {
  const s = String(text).trim();
  const m = s.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/) ||
    s.match(/[?&](?:q|query|ll|destination)=(-?\d+\.\d+),\s*(-?\d+\.\d+)/) ||
    s.match(/(-?\d{1,2}\.\d+)\s*[,\s]\s*(-?\d{1,3}\.\d+)/);
  if (!m) return null;
  let a = parseFloat(m[1]), b = parseFloat(m[2]);
  if (a > 40 && b < 40) [a, b] = [b, a];
  if (a < 20 || a > 30 || b < 45 || b > 57) return null;
  return [a, b];
}

export function initLocation() {
  $("btn-gps").addEventListener("click", startGps);

  $("btn-tap").addEventListener("click", () => {
    state.tapMode = true;
    $("btn-tap").textContent = t("tapOn");
    scrollToMap();
  });
  map.on("click", e => {
    stopGps();
    setPoint([e.latlng.lat, e.latlng.lng], "tap");
    if (state.tapMode) { state.tapMode = false; $("btn-tap").textContent = t("tap"); }
  });

  $("paste-form").addEventListener("submit", e => {
    e.preventDefault();
    const p = parseCoords($("paste-in").value);
    if (!p) { note(t("pasteBad")); return; }
    note("");
    stopGps();
    setPoint(p, "paste");
    map.setView(p, 12);
  });
}
