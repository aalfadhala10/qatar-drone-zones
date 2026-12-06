// Markup for the practice quiz: the fold-out panel and each of its screens.
import { Fold } from "./fold.js";
import { t } from "../i18n.js";
import { esc } from "../util.js";

export function QuizPanel() {
  return Fold({
    id: "quiz",
    cls: "quiz",
    titleKey: "quizH",
    open: true,
    extra: `<span class="prog" id="quiz-prog"></span>`,
    body: `<div id="quiz-body"></div>`
  });
}

export function QuizIntro(best, n) {
  return `
    <p>${esc(t("quizIntro"))}</p>
    ${best != null ? `<p class="note">${esc(t("quizBest", { b: best, n }))}</p>` : ""}
    <div class="actions"><button class="btn primary" type="button" data-quiz="start">${esc(t("quizStart"))}</button></div>`;
}

/** One question. `picked` is the chosen option index, or null before answering. */
export function QuizQuestion(item, picked, isLast) {
  const answered = picked != null;
  const options = item.a.map((text, i) => {
    const state = !answered ? "" : i === item.c ? " right" : i === picked ? " wrong" : "";
    return `<li><button class="opt${state}" type="button" data-pick="${i}" ${answered ? "disabled" : ""}>${esc(text)}</button></li>`;
  }).join("");
  const feedback = answered ? `
    <div class="fb" data-ok="${picked === item.c}">
      <b>${esc(picked === item.c ? t("quizRight") : t("quizWrong"))}.</b> ${esc(item.why)}
    </div>
    <div class="actions"><button class="btn primary" type="button" data-quiz="next">${esc(isLast ? t("quizFinish") : t("quizNext"))}</button></div>` : "";
  return `
    <p class="q">${esc(item.q)}</p>
    <ul class="opts">${options}</ul>
    <div aria-live="polite">${feedback}</div>`;
}

export function QuizResult(score, n, best) {
  const pass = score >= Math.ceil(n * .8);
  return `
    <p class="score" data-pass="${pass}">${esc(t("quizScore", { k: score, n }))}</p>
    <p>${esc(pass ? t("quizPass") : t("quizFail"))}</p>
    <p class="note">${esc(t("quizBest", { b: best, n }))}</p>
    <div class="actions"><button class="btn" type="button" data-quiz="start">${esc(t("quizRetake"))}</button></div>`;
}
