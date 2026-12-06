// Practice quiz behaviour: one question at a time, instant feedback, best score kept in this browser.
import { QUIZ } from "../data/quiz.js";
import { lang } from "./i18n.js";
import { $, loadJSON, saveJSON } from "./util.js";
import { QuizIntro, QuizQuestion, QuizResult } from "./components/quiz-panel.js";

const KEY = "dz-quiz-best";
// step: -1 intro, 0..n-1 a question, n the result. picks: the chosen option per question.
const quiz = { step: -1, picks: [] };
let best = loadJSON(KEY, null);

const questions = () => QUIZ[lang];
const score = () => quiz.picks.filter((p, i) => p === questions()[i].c).length;

export function renderQuiz() {
  const qs = questions(), n = qs.length;
  let html;
  if (quiz.step < 0) html = QuizIntro(best, n);
  else if (quiz.step < n) html = QuizQuestion(qs[quiz.step], quiz.picks[quiz.step] ?? null, quiz.step === n - 1);
  else html = QuizResult(score(), n, best);
  $("quiz-body").innerHTML = html;
  $("quiz-prog").textContent = quiz.step >= 0 && quiz.step < n ? `${quiz.step + 1} / ${n}` : "";
}

function finish() {
  const s = score();
  if (best == null || s > best) { best = s; saveJSON(KEY, best); }
}

export function initQuiz() {
  $("quiz-body").addEventListener("click", e => {
    const pick = e.target.closest("[data-pick]");
    const action = e.target.closest("[data-quiz]");
    if (pick && quiz.picks[quiz.step] == null) {
      quiz.picks[quiz.step] = Number(pick.dataset.pick);
    } else if (action?.dataset.quiz === "start") {
      quiz.step = 0;
      quiz.picks = [];
    } else if (action?.dataset.quiz === "next") {
      quiz.step++;
      if (quiz.step === questions().length) finish();
    } else {
      return;
    }
    renderQuiz();
    $("quiz-body").querySelector("button:not([disabled])")?.focus({ preventScroll: true });
  });
}
