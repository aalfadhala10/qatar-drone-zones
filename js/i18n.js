// Language state and the t() lookup. Other modules import `lang` (a live binding).
import ar from "./strings/ar.js";
import en from "./strings/en.js";

const STRINGS = { ar, en };
const KEY = "dz-lang";

export let lang = "ar";
try {
  const saved = localStorage.getItem(KEY);
  if (saved === "ar" || saved === "en") lang = saved;
} catch (e) { /* storage blocked: keep Arabic */ }

/** Look up a string and fill {placeholders} from vars. */
export function t(key, vars = {}) {
  return String(STRINGS[lang][key] ?? key).replace(/\{(\w+)\}/g, (_, n) => vars[n] ?? "");
}

/** Compass direction name for an index 0-7 (north, north-east, ...). */
export const dirName = i => STRINGS[lang].dirs[i];

export function setLang(l) {
  lang = l;
  try { localStorage.setItem(KEY, l); } catch (e) { /* ignore */ }
}

/** Fill every [data-t] (text) and [data-tp] (placeholder) element. */
export function translateStatic(root = document) {
  root.querySelectorAll("[data-t]").forEach(el => { el.textContent = t(el.dataset.t); });
  root.querySelectorAll("[data-tp]").forEach(el => { el.placeholder = t(el.dataset.tp); });
}
