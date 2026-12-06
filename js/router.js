// Two pages in one app: home (#home) and the allowed places (#places or #places/<zone>).
// The map is shared: its column moves into whichever page is showing.
import { ZONE_ORDER } from "../data/zones.js";
import { emit } from "./state.js";
import { $ } from "./util.js";
import { map } from "./map/base.js";

export const route = { view: "home", zone: ZONE_ORDER[0] };

function parse() {
  const m = location.hash.match(/^#places(?:\/(\w+))?/);
  route.view = m ? "places" : "home";
  if (m && ZONE_ORDER.includes(m[1])) route.zone = m[1];
}

function apply(first) {
  const home = route.view === "home";
  const was = $("view-home").hidden ? "places" : "home";
  $("view-home").hidden = !home;
  $("view-places").hidden = home;
  const slot = home ? $("view-home") : $("places-grid");
  const mapcol = document.querySelector(".mapcol");
  if (mapcol.parentElement !== slot) {
    slot.append(mapcol);
    map.invalidateSize();
  }
  document.querySelectorAll("[data-nav]").forEach(a =>
    a.setAttribute("aria-current", a.dataset.nav === route.view ? "page" : "false"));
  if (!first && was !== route.view) scrollTo({ top: 0 });
  emit("route", route);
}

/** Change page; zone is optional. */
export function go(view, zone) {
  location.hash = view === "places" ? (zone ? `places/${zone}` : "places") : "home";
}

export function initRouter() {
  addEventListener("hashchange", () => { parse(); apply(false); });
  parse();
  apply(true);
}
