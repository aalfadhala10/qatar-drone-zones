// Markup for the "Shot here? Share it" button and panel on each spot card.
import { t } from "../i18n.js";
import { esc } from "../util.js";

export const HASHTAG = "درون_قطر";
const TAG_URL = `https://www.instagram.com/explore/tags/${encodeURIComponent(HASHTAG)}/`;

export function ShareButton(id) {
  return `<button class="btn ig" type="button" data-share="${esc(id)}" aria-expanded="false" aria-controls="share-${esc(id)}">${esc(t("share"))}</button>`;
}

export function SharePanel(id, placeName) {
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
