// Share panel behaviour: open/close and copy the caption (markup is in components/share-panel.js).
import { t } from "./i18n.js";

function copyCaption(button) {
  const box = document.getElementById("cap-" + button.dataset.copy);
  const ok = () => { button.textContent = t("copied"); setTimeout(() => { button.textContent = t("copy"); }, 1800); };
  const fail = () => { box.focus(); box.select(); button.textContent = t("copyFail"); };
  try { navigator.clipboard.writeText(box.value).then(ok, fail); } catch (e) { fail(); }
}

/** Handle share and copy clicks inside a container (event delegation). */
export function initShare(container) {
  container.addEventListener("click", e => {
    const toggle = e.target.closest("[data-share]");
    if (toggle) {
      const panel = document.getElementById("share-" + toggle.dataset.share);
      panel.hidden = !panel.hidden;
      toggle.setAttribute("aria-expanded", String(!panel.hidden));
      return;
    }
    const copy = e.target.closest("[data-copy]");
    if (copy) copyCaption(copy);
  });
}
