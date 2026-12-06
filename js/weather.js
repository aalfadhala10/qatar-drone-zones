// Wind and dust from Open-Meteo (free, no key). Emits "wx" when data arrives.
import { emit } from "./state.js";
import { windLimits } from "./drone.js";

export let wx = { state: "idle" };
let lastAt = null, lastTime = 0;

async function getJSON(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(r.status);
  const j = await r.json();
  if (j.error) throw new Error(j.reason || "error");
  return j;
}

export async function loadWx(lat, lon) {
  const near = lastAt && Math.hypot((lat - lastAt[0]) * 111, (lon - lastAt[1]) * 100) < 3;
  if (near && Date.now() - lastTime < 10 * 60e3 && wx.state === "ok") return;
  lastAt = [lat, lon];
  lastTime = Date.now();
  wx = { state: "loading" };
  emit("wx");

  const ll = `latitude=${lat.toFixed(3)}&longitude=${lon.toFixed(3)}`;
  const q = `${ll}&current=wind_speed_10m,wind_gusts_10m,wind_direction_10m,visibility` +
    `&hourly=wind_speed_80m&wind_speed_unit=kmh&timezone=Asia%2FQatar&forecast_days=1`;
  try {
    let f;
    try { f = await getJSON("https://api.open-meteo.com/v1/forecast?" + q); }
    catch (e) { f = await getJSON("https://api.open-meteo.com/v1/gfs?" + q); }
    let air = null;
    try {
      air = await getJSON(`https://air-quality-api.open-meteo.com/v1/air-quality?${ll}&current=dust,pm10&timezone=Asia%2FQatar`);
    } catch (e) { /* dust is optional */ }

    const c = f.current || {};
    let w80 = null;
    if (f.hourly && f.hourly.time) {
      const hour = String(c.time || "").slice(0, 13);
      const i = f.hourly.time.findIndex(x => x.slice(0, 13) === hour);
      if (i >= 0) w80 = f.hourly.wind_speed_80m[i];
    }
    wx = {
      state: "ok", w: c.wind_speed_10m, g: c.wind_gusts_10m, dir: c.wind_direction_10m,
      vis: c.visibility, w80, dust: air && air.current ? air.current.dust : null
    };
  } catch (e) {
    wx = { state: "na" };
  }
  emit("wx");
}

/** ok / warn / bad from wind and gusts (against the drone's limit), dust and visibility; null until loaded. */
export function wxStatus() {
  if (wx.state !== "ok") return null;
  const wmax = Math.max(wx.g ?? 0, wx.w80 ?? 0, wx.w ?? 0);
  const lim = windLimits(); // from the "my drone" setting
  let s = wmax >= lim.bad ? "bad" : wmax >= lim.warn ? "warn" : "ok";
  if (wx.dust != null) { if (wx.dust >= 400) s = "bad"; else if (wx.dust >= 150 && s === "ok") s = "warn"; }
  if (wx.vis != null) { if (wx.vis < 2000) s = "bad"; else if (wx.vis < 5000 && s === "ok") s = "warn"; }
  return s;
}

/** Forecast wind for a planned hour (up to 7 days ahead). Resolves to { w, g } or null. */
export async function forecastWind(lat, lon, ms) {
  if (ms - Date.now() > 7 * 86400e3 || ms < Date.now() - 3600e3) return null;
  const q = `latitude=${lat.toFixed(3)}&longitude=${lon.toFixed(3)}&hourly=wind_speed_10m,wind_gusts_10m` +
    `&wind_speed_unit=kmh&timezone=GMT&forecast_days=8`;
  let f;
  try { f = await getJSON("https://api.open-meteo.com/v1/forecast?" + q); }
  catch (e) { f = await getJSON("https://api.open-meteo.com/v1/gfs?" + q); }
  const hour = new Date(ms).toISOString().slice(0, 13);
  const i = f.hourly.time.findIndex(x => x.slice(0, 13) === hour);
  return i < 0 ? null : { w: f.hourly.wind_speed_10m[i], g: f.hourly.wind_gusts_10m[i] };
}
