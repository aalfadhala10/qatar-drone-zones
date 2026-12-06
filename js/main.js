// Entry point: builds the page from components, starts the map, then wires the modules together.
import { RULES } from "../data/rules.js";
import { FOOT } from "../data/footer.js";
import { state, on, emit } from "./state.js";
import { lang, setLang, translateStatic } from "./i18n.js";
import { $, esc } from "./util.js";
import { mountApp } from "./components/app.js";
import { loadWx } from "./weather.js";
import { renderVerdict } from "./verdict.js";
import { initMap, relabelMap } from "./map/base.js";
import { drawSun, redrawSun } from "./map/sun.js";
import { drawSpotPins, placeYou } from "./map/markers.js";
import { initLocation } from "./location.js";
import { renderChecklist, initChecklist } from "./checklist.js";
import { onRoute, initSpots } from "./spots.js";
import { initRouter } from "./router.js";
import { renderQuiz, initQuiz } from "./quiz.js";
import { renderDroneSetting, initDroneSetting } from "./drone.js";
import { renderPlanner, initPlanner } from "./planner.js";
import { renderPwa, initPwa } from "./pwa.js";
import { StatusBanner } from "./components/status-banner.js";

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
  $("status-slot").innerHTML = StatusBanner();
  renderQuiz();
  renderDroneSetting();
  renderPlanner();
  renderPwa();
  renderChecklist();
  onRoute();
  relabelMap();
  drawSpotPins();
  redrawSun();
}

// 1. Build the page and start the map.
mountApp($("app"));
initMap("map").on("zoomend", redrawSun);

// 2. Connect events.
on("lang", () => { state.tapMode = false; renderText(); renderVerdict(); });
on("point", p => { placeYou(); drawSun(p[0], p[1]); loadWx(p[0], p[1]); renderVerdict(); renderPlanner(false); });
on("wx", renderVerdict);
on("drone", () => { renderVerdict(); renderPlanner(); });
on("tick", renderVerdict);
on("route", onRoute);

for (const l of ["ar", "en"]) $("lang-" + l).addEventListener("click", () => { setLang(l); emit("lang"); });
$("alt-in").addEventListener("input", renderVerdict);

initLocation();
initChecklist();
initQuiz();
initDroneSetting();
initPlanner();
initPwa();
initSpots();

// 3. First render, then refresh the time check every 30 seconds.
emit("lang");
initRouter();
setInterval(() => emit("tick"), 30000);
