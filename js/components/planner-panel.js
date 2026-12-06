// Markup for the flight planner: place, date, start time and length, then the result.
import { Fold } from "./fold.js";

export function PlannerPanel() {
  return Fold({
    id: "plan",
    cls: "plan",
    titleKey: "planH",
    open: true,
    body: `
      <form class="plan-form" id="plan-form" autocomplete="off">
        <label><span data-t="planPlace"></span><select id="plan-place"></select></label>
        <label><span data-t="planDate"></span><input id="plan-date" type="date"></label>
        <label><span data-t="planTime"></span><input id="plan-time" type="time" step="300"></label>
        <label><span data-t="planDur"></span>
          <span class="dur"><input id="plan-dur" type="number" inputmode="numeric" min="5" max="30" step="5" value="25"><span data-t="planMin"></span></span>
        </label>
      </form>
      <div class="actions">
        <button class="btn" type="button" id="plan-sunrise" data-t="planSunrise"></button>
        <button class="btn" type="button" id="plan-sunset" data-t="planSunset"></button>
      </div>
      <div class="row plan-out" id="plan-out" data-s="idle" aria-live="polite">
        <span class="pill" id="plan-out-pill"></span>
        <div><div class="t" id="plan-out-t"></div><div class="d" id="plan-out-d"></div><div class="d" id="plan-wx"></div></div>
      </div>
      <div class="actions">
        <button class="btn primary" type="button" id="plan-ics" data-t="planIcs"></button>
        <button class="btn" type="button" id="plan-map" data-t="planShow"></button>
      </div>
      <p class="note" data-t="planNote"></p>`
  });
}
