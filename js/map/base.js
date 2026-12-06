// Leaflet map with satellite imagery, the zone outlines and town labels.
// initMap() runs after the page components are mounted. Uses the L global loaded in index.html.
import { ZONES, ZONE_ORDER } from "../../data/zones.js";
import { IMAGERY } from "../../data/imagery.js";
import { TOWNS } from "../../data/places.js";
import { lang } from "../i18n.js";

const ESRI = "https://server.arcgisonline.com/ArcGIS/rest/services";

export let map = null;
const zoneLabels = {};
const zoneBounds = {};
let townLayer = null;

function addImagery() {
  // Bundled imagery works everywhere (even inside Claude, where outside tiles are blocked).
  const pane = map.createPane("imagery");
  pane.style.zIndex = 150;
  L.imageOverlay(IMAGERY.qatar.file, IMAGERY.qatar.bounds, {
    pane: "imagery", attribution: "Imagery © Esri, Maxar, Earthstar Geographics"
  }).addTo(map);
  for (const k of ZONE_ORDER) L.imageOverlay(IMAGERY[k].file, IMAGERY[k].bounds, { pane: "imagery" }).addTo(map);

  // If live Esri tiles load (normal hosting), switch to them for sharper zoom and labels.
  const probe = new Image();
  probe.onload = () => {
    L.tileLayer(`${ESRI}/World_Imagery/MapServer/tile/{z}/{y}/{x}`, { maxZoom: 18, attribution: "Esri, Maxar" })
      .addTo(map).bringToBack();
    const labels = map.createPane("labels");
    labels.style.zIndex = 390;
    labels.style.pointerEvents = "none";
    L.tileLayer(`${ESRI}/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}`, { pane: "labels", maxZoom: 18 })
      .addTo(map);
    pane.style.display = "none";
  };
  probe.src = `${ESRI}/World_Imagery/MapServer/tile/8/110/165`;
}

function addZones() {
  // Dashed red = traced edge, green = safe area 100 m inside.
  for (const k of ZONE_ORDER) {
    const z = ZONES[k];
    const outer = L.polygon(z.outer, {
      color: "#ff5a3c", weight: 2.5, dashArray: "7 6", fillColor: "#ff5a3c", fillOpacity: .06, interactive: false
    }).addTo(map);
    L.polygon(z.safe, { color: "#2fbf6b", weight: 1.5, fillColor: "#2fbf6b", fillOpacity: .22, interactive: false }).addTo(map);
    zoneBounds[k] = outer.getBounds();
    zoneLabels[k] = L.tooltip({ permanent: true, direction: "center", className: "zlabel" })
      .setLatLng(outer.getBounds().getCenter()).setContent(z[lang]).addTo(map);
  }
}

export function initMap(elementId = "map") {
  map = L.map(elementId, {
    zoomControl: true,
    maxBounds: [[23.9, 50.0], [26.8, 52.4]],
    minZoom: 7,
    maxZoom: 17
  }).setView([25.45, 51.2], 8);
  map.attributionControl.setPrefix(false);
  addImagery();
  addZones();
  townLayer = L.layerGroup().addTo(map);
  return map;
}

/** Redraw the text on the map in the current language. */
export function relabelMap() {
  for (const k of ZONE_ORDER) zoneLabels[k].setContent(ZONES[k][lang]);
  townLayer.clearLayers();
  for (const tw of TOWNS) {
    L.circleMarker([tw.lat, tw.lon], { radius: 2.5, color: "#fff", weight: 1, fillColor: "#fff", fillOpacity: 1, interactive: false })
      .bindTooltip(tw[lang], { permanent: true, direction: "right", offset: [4, 0], className: "townlabel" })
      .addTo(townLayer);
  }
}

/** Zoom the map to one zone. */
export function fitZone(k) {
  if (zoneBounds[k]) map.fitBounds(zoneBounds[k], { padding: [24, 24] });
}

/** Bring the map into view (on phones and tablets it can be off screen). */
export function scrollToMap() {
  document.getElementById("map").scrollIntoView({ behavior: "smooth", block: "center" });
}
