// Install to home screen + offline support (service worker), and the offline notice.
import { SPOTS } from "../data/spots.js";
import { t } from "./i18n.js";
import { $ } from "./util.js";

let installEvent = null;
const isStandalone = () => matchMedia("(display-mode: standalone)").matches || navigator.standalone === true;
const isIOS = () => /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

/** Ask the service worker to keep everything this page loaded, plus all spot photos. */
function cacheEverything(worker) {
  const loaded = performance.getEntriesByType("resource").map(e => e.name)
    .filter(u => !/open-meteo|arcgisonline/.test(u));
  const photos = SPOTS.filter(s => s.img).map(s => new URL(s.img, location.href).href);
  worker.postMessage({ cache: [...new Set([location.href.split("#")[0], ...loaded, ...photos])] });
}

async function registerWorker() {
  if (!("serviceWorker" in navigator)) return;
  try {
    const reg = await navigator.serviceWorker.register("sw.js");
    const ready = await navigator.serviceWorker.ready;
    (ready.active || reg.active)?.postMessage && cacheEverything(ready.active || reg.active);
  } catch (e) { /* not available here (for example inside Claude): the page still works online */ }
}

function updateOffline() {
  const n = $("offline");
  n.hidden = navigator.onLine;
  n.textContent = t("offlineNote");
}

export function renderPwa() {
  updateOffline();
  const hint = $("install-hint");
  hint.textContent = t("iosInstall");
  hint.hidden = !(isIOS() && !isStandalone());
}

export function initPwa() {
  registerWorker();
  addEventListener("online", updateOffline);
  addEventListener("offline", updateOffline);
  addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    installEvent = e;
    $("btn-install").hidden = false;
  });
  addEventListener("appinstalled", () => { $("btn-install").hidden = true; installEvent = null; });
  $("btn-install").addEventListener("click", async () => {
    if (!installEvent) return;
    installEvent.prompt();
    await installEvent.userChoice;
    installEvent = null;
    $("btn-install").hidden = true;
  });
}
