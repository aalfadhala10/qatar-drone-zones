// Draws the sunrise and sunset directions from a point, and where the sun is now (or at a planned time).
import { map } from "./base.js";
import { t } from "../i18n.js";
import { destination } from "../geo.js";
import { qaDay, sunTimes, fmtTime } from "../qatar-time.js";

let layer = null;
let at = null;     // [lat, lon] of the last drawing
let planned = null; // ms of a planned flight, or null for "now"

function sunBearing(date, lat, lon) {
  const p = SunCalc.getPosition(date, lat, lon);
  return { brg: (p.azimuth * 180 / Math.PI + 180 + 360) % 360, alt: p.altitude };
}

export function drawSun(lat, lon, when = null) {
  at = [lat, lon];
  planned = when;
  const ref = when ?? Date.now();
  layer ||= L.layerGroup().addTo(map);
  layer.clearLayers();
  const st = sunTimes(qaDay(ref), lat, lon);
  const len = Math.max(1200, 3500 * Math.pow(2, 13 - map.getZoom())); // keep lines visible at any zoom
  const lines = [[st.sunrise, "#ffb020", t("sunrise")], [st.sunset, "#ff5f8a", t("sunset")]];

  for (const [date, colour, label] of lines) {
    const b = sunBearing(date, lat, lon).brg;
    const end = destination(lat, lon, b, len);
    L.polyline([[lat, lon], end], { color: colour, weight: 4, opacity: .95, interactive: false }).addTo(layer);
    L.circleMarker(end, { radius: 6, color: "#fff", weight: 2, fillColor: colour, fillOpacity: 1, interactive: false })
      .bindTooltip(`${label} ${fmtTime(date.getTime())} · ${Math.round(b)}°`,
        { permanent: true, direction: "top", offset: [0, -6], className: "sunlabel" })
      .addTo(layer);
  }

  const now = sunBearing(new Date(ref), lat, lon);
  if (now.alt > 0) {
    const end = destination(lat, lon, now.brg, len * .7);
    L.polyline([[lat, lon], end], { color: "#ffe066", weight: 3, dashArray: "4 6", interactive: false })
      .bindTooltip(`${when ? t("sunPlan") : t("sunNow")} · ${Math.round(now.brg)}°`, { permanent: true, direction: "center", className: "sunlabel" })
      .addTo(layer);
  }
}

/** Redraw at the last point (after zoom or a language change). */
export function redrawSun() { if (at) drawSun(at[0], at[1], planned); }
