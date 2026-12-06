// Numbered photo-spot pins and the "you are here" marker.
import { SPOTS } from "../../data/spots.js";
import { map } from "./base.js";
import { drawSun } from "./sun.js";
import { state } from "../state.js";
import { lang } from "../i18n.js";

const pins = {};

export function drawSpotPins() {
  Object.values(pins).forEach(m => m.remove());
  SPOTS.forEach((s, i) => {
    const icon = L.divIcon({ className: "", html: `<div class="spotpin">${i + 1}</div>`, iconSize: [26, 26], iconAnchor: [13, 13] });
    const pin = L.marker([s.lat, s.lon], { icon, title: s[lang].name }).addTo(map);
    pin.on("click", () => {
      drawSun(s.lat, s.lon);
      document.getElementById("spot-" + s.id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    pins[s.id] = pin;
  });
}

let you = null, youAcc = null;

/** Move the blue dot (and GPS accuracy circle) to the current point. */
export function placeYou() {
  const p = state.point;
  if (!p) return;
  if (!you) {
    you = L.circleMarker(p, { radius: 8, color: "#fff", weight: 3, fillColor: "#2f7df6", fillOpacity: 1 }).addTo(map);
    youAcc = L.circle(p, { radius: 0, color: "#2f7df6", weight: 1, fillOpacity: .12, interactive: false }).addTo(map);
  } else {
    you.setLatLng(p);
    youAcc.setLatLng(p);
  }
  youAcc.setRadius(state.src === "gps" ? (state.acc || 0) : 0);
}
