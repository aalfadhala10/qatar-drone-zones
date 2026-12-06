// Pre-flight checklist. Ticks are kept in this browser only.
import { CHECKLIST } from "../data/checklist.js";
import { lang, t } from "./i18n.js";
import { $, esc, loadJSON, saveJSON } from "./util.js";

const KEY = "dz-check";
const stored = loadJSON(KEY, []);
const checked = new Set(Array.isArray(stored) ? stored : []);

function updateProgress() {
  const n = CHECKLIST[lang].length;
  const k = [...checked].filter(i => i < n).length;
  $("check-prog").textContent = `${k} / ${n}`;
  $("check-bar").style.width = (k / n * 100) + "%";
  const done = $("check-done");
  done.hidden = k < n;
  done.textContent = k < n ? "" : t("checkDone");
}

export function renderChecklist() {
  $("check-list").innerHTML = CHECKLIST[lang].map((item, i) => `
    <li><label for="ck-${i}">
      <input type="checkbox" id="ck-${i}" data-i="${i}" ${checked.has(i) ? "checked" : ""}>
      <span>${esc(item)}</span>
    </label></li>`).join("");
  updateProgress();
}

export function initChecklist() {
  // One delegated listener survives re-renders.
  $("check-list").addEventListener("change", e => {
    const i = Number(e.target.dataset.i);
    if (e.target.checked) checked.add(i); else checked.delete(i);
    saveJSON(KEY, [...checked]);
    updateProgress();
  });
  $("check-reset").addEventListener("click", () => {
    checked.clear();
    saveJSON(KEY, []);
    renderChecklist();
  });
}
