// The zone sections with their photo-spot cards.
import { ZONES, ZONE_ORDER } from "../data/zones.js";
import { SPOTS } from "../data/spots.js";
import { ZONE_DESC } from "../data/places.js";
import { lang, t } from "./i18n.js";
import { $, esc, googleMapsUrl } from "./util.js";
import { classify } from "./geo.js";
import { map, scrollToMap } from "./map/base.js";
import { drawSun } from "./map/sun.js";
import { shareButton, sharePanel, initShare } from "./share.js";

const STATUS_TAG = { ok: ["st-ok", "inSafe"], warn: ["st-warn", "nearEdge"], bad: ["st-bad", "outside"] };

function field(label, text, cls = "") {
  return text ? `<div${cls ? ` class="${cls}"` : ""}><dt>${esc(t(label))}</dt><dd>${esc(text)}</dd></div>` : "";
}

function spotCard(s, num) {
  const x = s[lang];
  const [cls, label] = STATUS_TAG[classify(s.lat, s.lon).s];
  const photo = s.img ? `
    <figure>
      <img src="${esc(s.img)}" alt="${esc(x.name)}" loading="lazy">
      <figcaption>${esc((x.imgnote ? x.imgnote + " · " : "") + (s.credit || ""))}</figcaption>
    </figure>` : "";
  return `
  <article class="spot" id="spot-${esc(s.id)}">
    ${photo}
    <div class="body">
      <h3><span class="num">${num}</span> ${esc(x.name)}</h3>
      <div class="tags">
        ${s.sunrise ? `<span class="tag sr">${esc(t("sunrise"))}</span>` : ""}
        ${s.sunset ? `<span class="tag ss">${esc(t("sunset"))}</span>` : ""}
        <span class="tag ${cls}">${esc(t(label))}</span>
      </div>
      <dl class="kv">
        ${field("shoot", x.shoot)}${field("light", x.light)}${field("season", x.season)}${field("caution", x.caution, "caution")}
      </dl>
      <div class="actions">
        <a class="btn" href="${googleMapsUrl(s.lat, s.lon)}" target="_blank" rel="noopener">${esc(t("gmaps"))}</a>
        <button class="btn" type="button" data-fly="${esc(s.id)}">${esc(t("onmap"))}</button>
        ${shareButton(s.id)}
        <span class="mono note">${s.lat.toFixed(4)}, ${s.lon.toFixed(4)}</span>
      </div>
      ${sharePanel(s.id, x.name)}
    </div>
  </article>`;
}

function zoneSection(k) {
  const z = ZONES[k];
  const cards = SPOTS.map((s, i) => [s, i + 1]).filter(([s]) => s.zone === k).map(([s, n]) => spotCard(s, n)).join("");
  return `
  <section class="zone" id="zone-${k}">
    <header><h2>${esc(z[lang])}</h2><span class="km">${esc(t("traced", { o: z.official_km2, s: z.safe_km2 }))}</span></header>
    <p class="zdesc">${esc(ZONE_DESC[k][lang])}</p>
    <div class="spots">${cards}</div>
  </section>`;
}

export function renderSpots() {
  $("zones").innerHTML = ZONE_ORDER.map(zoneSection).join("");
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
