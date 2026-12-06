// The verdict card: place, time, wind/dust and height rows, plus the overall answer.
import { ZONES } from "../data/zones.js";
import { ALT_LIMIT } from "../data/rules.js";
import { STATUS } from "../data/status.js";
import { state } from "./state.js";
import { lang, t, dirName } from "./i18n.js";
import { $, nf, fmtDist } from "./util.js";
import { classify } from "./geo.js";
import { timeStatus, fmtTime, fmtDuration } from "./qatar-time.js";
import { wx, wxStatus } from "./weather.js";
import { windLimits } from "./drone.js";

const QA_CENTER = [25.3, 51.2]; // used for sun times before a location is set
const SEVERITY = { ok: 0, idle: 1, warn: 2, bad: 3 };

function setRow(id, s, title, desc, pill) {
  $(id).dataset.s = s;
  $(id + "-pill").textContent = pill;
  $(id + "-t").textContent = title;
  $(id + "-d").textContent = desc;
}

function placeRow(lat, lon) {
  if (!state.point) { setRow("r-place", "idle", t("p_idle"), t("p_idle_d"), t("place")); return "idle"; }
  const c = classify(lat, lon);
  const vars = { z: ZONES[c.zone][lang], d: fmtDist(c.d), b: c.b != null ? dirName(c.b) : "" };
  setRow("r-place", c.s, t("p_" + c.s), t(`p_${c.s}_d`, vars), t("place"));
  return c.s;
}

function timeRow(lat, lon) {
  const ts = timeStatus(lat, lon);
  const today = t("t_today", { sr: fmtTime(ts.W.sr), ss: fmtTime(ts.W.ss) });
  const detail = ts.s === "bad"
    ? t("t_bad_d", { s: fmtTime(ts.start) })
    : t(`t_${ts.s}_d`, { e: fmtTime(ts.end), r: fmtDuration(ts.r) });
  setRow("r-time", ts.s, t("t_" + ts.s), detail + " " + today, t("time"));
  return ts.s;
}

function weatherRow() {
  const label = t("wx");
  if (!state.point) { setRow("r-wx", "idle", t("wx_idle"), t("wx_idle_d"), label); return null; }
  if (wx.state === "loading" || wx.state === "idle") { setRow("r-wx", "idle", t("wx_load"), "", label); return null; }
  if (wx.state === "na") { setRow("r-wx", "idle", t("wx_na"), t("wx_na_d"), label); return null; }
  const s = wxStatus();
  const vis = wx.vis == null ? "—"
    : wx.vis >= 10000 ? `${Math.round(wx.vis / 1000)} ${t("km")}` : `${(wx.vis / 1000).toFixed(1)} ${t("km")}`;
  const dir = wx.dir == null ? "—" : dirName(Math.round(wx.dir / 45) % 8);
  const tip = t("wx_tip_" + s, windLimits());
  const d = t("wx_d", { w: nf(wx.w), dir, g: nf(wx.g), w80: nf(wx.w80), du: nf(wx.dust), vis }) +
    " " + (tip ? tip + " " : "") + t("wx_src");
  setRow("r-wx", s, t("wx_" + s), d, label);
  return s;
}

function heightRow() {
  const h = Number($("alt-in").value) || 0;
  const vars = { h, lim: ALT_LIMIT[lang], safe: ALT_LIMIT.safe };
  const s = h <= ALT_LIMIT.safe ? "ok" : "warn";
  setRow("r-alt", s, t("a_" + s), t(`a_d_${s}`, vars), t("alt"));
  return s;
}

export function renderVerdict() {
  const [lat, lon] = state.point || QA_CENTER;
  const results = [placeRow(lat, lon), timeRow(lat, lon), heightRow(), weatherRow() || "ok", STATUS.level];
  const box = $("verdict");
  if (!state.point) {
    box.dataset.s = "idle";
    $("v-big").textContent = t("idleBig");
    $("v-src").textContent = "";
    return;
  }
  const worst = results.reduce((a, b) => (SEVERITY[b] > SEVERITY[a] ? b : a), "ok");
  box.dataset.s = worst;
  $("v-big").textContent = STATUS.level === "bad" ? t("v_status_bad") : t("v_" + worst);
  $("v-src").textContent = state.src === "gps" ? t("src_gps", { a: Math.round(state.acc || 0) })
    : state.src === "tap" ? t("src_tap") : t("src_paste");
}
