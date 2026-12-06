// "Shot here? Share it" panel on each spot card: ready caption with #درون_قطر and @al.fadala.
import { t } from "./i18n.js";
import { esc } from "./util.js";

const HASHTAG = "درون_قطر";
const TAG_URL = `https://www.instagram.com/explore/tags/${encodeURIComponent(HASHTAG)}/`;

export function shareButton(id) {
  return `<button class="btn ig" type="button" data-share="${esc(id)}" aria-expanded="false" aria-controls="share-${esc(id)}">${esc(t("share"))}</button>`;
}

export function sharePanel(id, placeName) {
  return `
    <div class="share" id="share-${esc(id)}" hidden>
      <p class="note">${esc(t("shareNote"))}</p>
      <textarea readonly id="cap-${esc(id)}" aria-label="Caption">${esc(t("cap", { name: placeName }))}</textarea>
      <div class="actions">
        <button class="btn" type="button" data-copy="${esc(id)}">${esc(t("copy"))}</button>
        <a class="btn" href="https://www.instagram.com/" target="_blank" rel="noopener">${esc(t("openIg"))}</a>
        <a class="btn" href="${TAG_URL}" target="_blank" rel="noopener">${esc(t("seeTag"))}</a>
      </div>
    </div>`;
}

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
