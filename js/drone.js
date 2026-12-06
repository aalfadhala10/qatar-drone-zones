// "My drone" setting: which drone size, or a custom wind limit. Saved in this browser.
import { DRONES, WARN_SHARE } from "../data/drones.js";
import { lang } from "./i18n.js";
import { $, esc, loadJSON, saveJSON } from "./util.js";
import { emit } from "./state.js";

const KEY = "dz-drone";
const saved = loadJSON(KEY, {});
const drone = {
  id: DRONES.some(d => d.id === saved.id) ? saved.id : "mini",
  custom: Number(saved.custom) > 0 ? Number(saved.custom) : 38
};

/** The wind limits (km/h) for the chosen drone. */
export function windLimits() {
  const preset = DRONES.find(d => d.id === drone.id);
  const bad = preset.kmh ?? drone.custom;
  return { bad, warn: Math.round(bad * WARN_SHARE) };
}

export function renderDroneSetting() {
  $("drone-cls").innerHTML = DRONES.map(d =>
    `<option value="${d.id}"${d.id === drone.id ? " selected" : ""}>${esc(d[lang])}${d.kmh ? ` (${d.kmh})` : ""}</option>`).join("");
  $("drone-kmh").value = drone.custom;
  $("drone-custom").hidden = drone.id !== "custom";
}

export function initDroneSetting() {
  $("drone-cls").addEventListener("change", e => {
    drone.id = e.target.value;
    $("drone-custom").hidden = drone.id !== "custom";
    saveJSON(KEY, drone);
    emit("drone");
  });
  $("drone-kmh").addEventListener("input", e => {
    const v = Number(e.target.value);
    if (v >= 10 && v <= 120) { drone.custom = v; saveJSON(KEY, drone); emit("drone"); }
  });
}
