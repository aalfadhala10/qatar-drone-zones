// Page header: title, subtitle, page tabs, Instagram link, install button and the language switch.
import { NavTabs } from "./nav.js";
const IG_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor"/></svg>`;

export function Header({ handle = "al.fadala" } = {}) {
  return `
    <header class="top">
      <div>
        <h1 data-t="title"></h1>
        <p class="sub" data-t="subtitle"></p>
      </div>
      <div class="topr">
        ${NavTabs()}
        <a class="insta" href="https://www.instagram.com/${handle}/" target="_blank" rel="noopener">
          ${IG_ICON}<span data-t="insta"></span> <bdi dir="ltr">@${handle}</bdi>
        </a>
        <button class="btn install" type="button" id="btn-install" data-t="install" hidden></button>
        <div class="lang" role="group" aria-label="Language">
          <button type="button" id="lang-ar" aria-pressed="true">عربي</button>
          <button type="button" id="lang-en" aria-pressed="false">English</button>
        </div>
      </div>
    </header>`;
}
