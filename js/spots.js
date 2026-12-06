// The allowed-places page: zone tabs, the chosen zone's spot cards, and the "show on map" button.
import { SPOTS } from "../data/spots.js";
import { $ } from "./util.js";
import { map, scrollToMap, fitZone } from "./map/base.js";
import { drawSun } from "./map/sun.js";
import { ZoneSection } from "./components/spot-card.js";
import { ZoneTabs } from "./components/places-view.js";
import { initShare } from "./share.js";
import { route, go } from "./router.js";

let shownZone = null;
let pendingSpot = null;

export function renderSpots() {
  $("zone-tabs").innerHTML = ZoneTabs(route.zone);
  $("zones").innerHTML = ZoneSection(route.zone);
}

/** Called on every page change: redraw, zoom to the zone, and scroll to a requested spot. */
export function onRoute() {
  renderSpots();
  if (route.view !== "places") { shownZone = null; return; }
  if (pendingSpot) {
    document.getElementById("spot-" + pendingSpot)?.scrollIntoView({ behavior: "smooth", block: "start" });
    pendingSpot = null;
  } else if (shownZone !== route.zone) {
    fitZone(route.zone);
  }
  shownZone = route.zone;
}

/** Open a spot's card (used by the map pins). */
export function focusSpot(id) {
  const s = SPOTS.find(x => x.id === id);
  if (route.view === "places" && route.zone === s.zone) {
    document.getElementById("spot-" + id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    return;
  }
  pendingSpot = id;
  shownZone = s.zone; // keep the current map view
  go("places", s.zone);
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
