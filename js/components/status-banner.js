// Banner under the header with the current flying status (from data/status.js).
import { STATUS } from "../../data/status.js";
import { lang, t } from "../i18n.js";
import { esc } from "../util.js";

function fmtDate(iso) {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(lang === "ar" ? "ar-QA" : "en-GB",
    { day: "numeric", month: "long", year: "numeric", timeZone: "UTC", numberingSystem: "latn" });
}

export function StatusBanner() {
  return `
    <div class="status" data-s="${esc(STATUS.level)}" role="status">
      <span class="status-pill">${esc(t("statusLabel"))}: ${esc(t("status_" + STATUS.level))}</span>
      <p>${esc(STATUS[lang])}</p>
      <span class="note">${esc(t("updated", { d: fmtDate(STATUS.updated) }))}</span>
    </div>`;
}
