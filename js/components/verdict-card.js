// "Can I fly here now?" card: four status rows, location buttons and the paste box.
// The rows are filled in by verdict.js.
function StatusRow(id, extra = "") {
  return `
    <div class="row" id="${id}" data-s="idle">
      <span class="pill" id="${id}-pill"></span>
      <div><div class="t" id="${id}-t"></div><div class="d" id="${id}-d"></div>${extra}</div>
    </div>`;
}

const HEIGHT_INPUT = `
  <div class="alt">
    <label for="alt-in" data-t="altLabel"></label>
    <input id="alt-in" type="number" inputmode="numeric" min="0" max="500" step="5" value="90">
    <span data-t="m"></span>
  </div>`;

const DRONE_INPUT = `
  <div class="alt drone">
    <label for="drone-cls" data-t="droneLabel"></label>
    <select id="drone-cls"></select>
    <span id="drone-custom" hidden>
      <input id="drone-kmh" type="number" inputmode="numeric" min="10" max="120" step="1" aria-labelledby="drone-cls">
      <span data-t="kmh"></span>
    </span>
  </div>
  <p class="note" data-t="droneHint"></p>`;

export function VerdictCard() {
  return `
    <section class="verdict card" id="verdict" data-s="idle" aria-live="polite">
      <div class="head">
        <span class="dot"></span>
        <div><div class="big" id="v-big"></div><div class="note" id="v-src"></div></div>
      </div>
      <div class="rows">
        ${StatusRow("r-place")}${StatusRow("r-time")}${StatusRow("r-wx", DRONE_INPUT)}${StatusRow("r-alt", HEIGHT_INPUT)}
      </div>
      <div class="actions">
        <button class="btn primary" type="button" id="btn-gps" data-t="gps"></button>
        <button class="btn" type="button" id="btn-tap" data-t="tap"></button>
      </div>
      <form class="paste" id="paste-form" autocomplete="off">
        <input id="paste-in" type="text" data-tp="pastePh" aria-label="Coordinates">
        <button class="btn" type="submit" data-t="check"></button>
      </form>
      <p class="note" id="gps-note" hidden></p>
    </section>`;
}
