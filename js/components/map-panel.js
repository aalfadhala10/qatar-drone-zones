// Map container with its legend and accuracy note. The map itself is drawn by map/base.js.
const LEGEND = [
  ["lg-out", "lgOuter"],
  ["lg-safe", "lgSafe"],
  ["lg-you", "lgYou"],
  ["lg-sr", "lgSunrise"],
  ["lg-ss", "lgSunset"]
];

export function MapPanel() {
  return `
    <div class="mapcol">
      <div id="map" role="application" aria-label="Map"></div>
      <div class="legend">
        ${LEGEND.map(([cls, key]) => `<span><i class="${cls}"></i><span data-t="${key}"></span></span>`).join("")}
      </div>
      <p class="maphint" data-t="mapHint"></p>
    </div>`;
}
