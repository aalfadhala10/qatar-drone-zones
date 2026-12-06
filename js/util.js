// Small shared helpers.
import { lang } from "./i18n.js";

export const $ = id => document.getElementById(id);

const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const esc = s => String(s).replace(/[&<>"']/g, c => ESC[c]);

/** Round a number for display, or a dash when missing. */
export const nf = v => (v == null || isNaN(v) ? "—" : String(Math.round(v)));

/** Distance in metres as "350 m" or "2.4 km". */
export function fmtDist(m) {
  const ar = lang === "ar";
  if (m < 1000) return `${Math.round(m / 10) * 10} ${ar ? "م" : "m"}`;
  return `${(m / 1000).toFixed(m < 10000 ? 1 : 0)} ${ar ? "كم" : "km"}`;
}

export const googleMapsUrl = (lat, lon) =>
  `https://www.google.com/maps/search/?api=1&query=${lat.toFixed(5)},${lon.toFixed(5)}`;

/** Read stored JSON safely (private windows can throw). */
export function loadJSON(key, fallback) {
  try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; } catch (e) { return fallback; }
}
export function saveJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* ignore */ }
}
