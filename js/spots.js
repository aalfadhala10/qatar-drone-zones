// Zone sections with photo-spot cards: rendering and the "show on map" button.
import { ZONE_ORDER } from "../data/zones.js";
import { SPOTS } from "../data/spots.js";
import { $ } from "./util.js";
import { map, scrollToMap } from "./map/base.js";
import { drawSun } from "./map/sun.js";
import { ZoneSection } from "./components/spot-card.js";
import { initShare } from "./share.js";

export function renderSpots() {
  $("zones").innerHTML = ZONE_ORDER.map(ZoneSection).join("");
}

export function initSpots() {
  const root = $("zones");
  root.addEventListener("click", e => {
    const fly = e.target.closest("[data-fly]");
    if (!fly) return;
    const s = SPOTS.find(x => x.id === fly.dataset.fly);
    map.setView([s.lat, s.lon], 14);
    drawSun(s.lat, s.lon);
    scrollToMap();
  });
  initShare(root);
}
