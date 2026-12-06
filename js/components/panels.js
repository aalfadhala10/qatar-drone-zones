// The pre-flight checklist and the rules, both as fold-out panels.
// Their lists are filled in by checklist.js and main.js.
import { Fold } from "./fold.js";

export function ChecklistPanel() {
  return Fold({
    id: "check",
    cls: "check",
    titleKey: "checkH",
    extra: `<span class="prog" id="check-prog"></span>`,
    body: `
      <div class="bar" aria-hidden="true"><i id="check-bar"></i></div>
      <ul id="check-list"></ul>
      <p class="done" id="check-done" hidden></p>
      <div class="actions"><button class="btn" type="button" id="check-reset" data-t="checkReset"></button></div>`
  });
}

export function RulesPanel() {
  return Fold({ cls: "rules", titleKey: "rulesH", body: `<ul id="rules-list"></ul>` });
}
