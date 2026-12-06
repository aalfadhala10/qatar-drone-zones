// The whole page, built from the components above. Called once before the map starts.
import { Header } from "./header.js";
import { VerdictCard } from "./verdict-card.js";
import { MapPanel } from "./map-panel.js";
import { ChecklistPanel, RulesPanel } from "./panels.js";
import { QuizPanel } from "./quiz-panel.js";
import { PlannerPanel } from "./planner-panel.js";
import { PlacesView } from "./places-view.js";

export function App() {
  return `
    ${Header()}
    <div id="status-slot"></div>
    <p class="offline" id="offline" role="status" hidden></p>
    <p class="note install-hint" id="install-hint" hidden></p>
    <main class="grid" id="view-home">
      ${VerdictCard()}
      ${MapPanel()}
      ${PlannerPanel()}
      ${ChecklistPanel()}
      ${QuizPanel()}
      ${RulesPanel()}
    </main>
    ${PlacesView()}
    <footer id="foot"></footer>`;
}

export function mountApp(root) {
  root.innerHTML = App();
}
