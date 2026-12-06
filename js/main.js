// Entry point: wires the modules together.
import { RULES } from "../data/rules.js";
import { FOOT } from "../data/footer.js";
import { state, on, emit } from "./state.js";
import { lang, setLang, translateStatic } from "./i18n.js";
import { $, esc } from "./util.js";
import { loadWx } from "./weather.js";
import { renderVerdict } from "./verdict.js";
import { relabelMap } from "./map/base.js";
import { drawSun, redrawSun } from "./map/sun.js";
import { drawSpotPins, placeYou } from "./map/markers.js";
import { initLocation } from "./location.js";
import { renderChecklist, initChecklist } from "./checklist.js";
import { renderSpots, initSpots } from "./spots.js";

/** Everything that holds text: redrawn on a language change. */
function renderText() {
  const app = $("app");
  app.dir = lang === "ar" ? "rtl" : "ltr";
  app.lang = lang;
  document.documentElement.lang = lang;
  $("lang-ar").setAttribute("aria-pressed", String(lang === "ar"));
  $("lang-en").setAttribute("aria-pressed", String(lang === "en"));
  translateStatic();
  $("rules-list").innerHTML = RULES[lang].map(r => `<li>${esc(r)}</li>`).join("");
  $("foot").innerHTML = FOOT[lang];
  renderChecklist();
  renderSpots();
  relabelMap();
  drawSpotPins();
  redrawSun();
}

on("lang", () => { state.tapMode = false; renderText(); renderVerdict(); });
on("point", p => { placeYou(); drawSun(p[0], p[1]); loadWx(p[0], p[1]); renderVerdict(); });
on("wx", renderVerdict);
on("tick", renderVerdict);

for (const l of ["ar", "en"]) $("lang-" + l).addEventListener("click", () => { setLang(l); emit("lang"); });
$("alt-in").addEventListener("input", renderVerdict);

initLocation();
initChecklist();
initSpots();
emit("lang");
setInterval(() => emit("tick"), 30000);
