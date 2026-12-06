// The "allowed places" page: zone tabs, the chosen zone's spots, and the shared map.
import { ZONES, ZONE_ORDER } from "../../data/zones.js";
import { SPOTS } from "../../data/spots.js";
import { lang } from "../i18n.js";
import { esc } from "../util.js";

export function PlacesView() {
  return `
    <section id="view-places" hidden>
      <div class="places-grid" id="places-grid">
        <header class="places-head">
          <h2 data-t="placesH"></h2>
          <p class="note" data-t="placesIntro"></p>
        </header>
        <nav class="zone-tabs" id="zone-tabs" role="tablist" aria-label="Zones"></nav>
        <div id="zones"></div>
      </div>
    </section>`;
}

/** "4 places" in words, so the number doesn't read like a tab number. */
function spotCount(n) {
  if (lang === "en") return n === 1 ? "1 spot" : `${n} spots`;
  return n === 1 ? "مكان واحد" : n === 2 ? "مكانين" : `${n} أماكن`;
}

/** One tab per zone, with the number of photo spots in it. */
export function ZoneTabs(selected) {
  return ZONE_ORDER.map(k => {
    const n = SPOTS.filter(s => s.zone === k).length;
    const on = k === selected;
    return `<a class="ztab" role="tab" href="#places/${k}" aria-selected="${on}" aria-controls="zone-${k}"${on ? "" : ' tabindex="-1"'}>
      ${esc(ZONES[k][lang])}<span class="count">${spotCount(n)}</span></a>`;
  }).join("");
}
