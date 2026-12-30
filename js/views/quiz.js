import { el, toast } from "../ui.js";
import { QuizEngine } from "../quiz-engine.js";
import { Progress } from "../progress.js";

async function loadQuestions() {
  const res = await fetch("./data/questions/bank.json");
  return res.json();
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export async function renderQuiz(mode) {
  const wrap = el("div");

  // If a mode/subject param is passed, start quiz directly
  if (mode && mode.startsWith("start-")) {
    const all = await loadQuestions();
    const type = mode.split("-")[1];
    let qs = all;
    let timed = false, timeLimit = 0;

    if (type === "random10") qs = shuffle(all).slice(0, 10);
    else if (type === "random20") qs = shuffle(all).slice(0, 20);
    else if (type === "timed") { qs = shuffle(all).slice(0, 10); timed = true; timeLimit = 300; }
    else if (type === "incorrect") {
      const p = Progress.get();
      qs = all.filter(q => (p.incorrectIds || []).includes(q.id));
      if (!qs.length) {
        wrap.innerHTML = `<a class="back-link" href="#/quiz">‹ Back</a><div class="card"><p>No incorrect answers to review yet.</p></div>`;
        return wrap;
      }
    }

    wrap.innerHTML = `<a class="back-link" href="#/quiz">‹ Back to Quiz</a><div id="quiz-container"></div>`;
    const engine = new QuizEngine(qs, wrap.querySelector("#quiz-container"), { timed, timeLimit });
    engine.start();
    return wrap;
  }

  const all = await loadQuestions();
  const p = Progress.get();

  wrap.innerHTML = `
    <h1>Quiz & Examinations</h1>
    <p class="muted">Test your knowledge. All content is educational and requires verification against current guidelines.</p>

    <div class="card">
      <h3>Quick Practice</h3>
      <div class="grid-2 mt-3">
        <a href="#/quiz/start-random10" class="btn btn--primary btn--block">10 Random Questions</a>
        <a href="#/quiz/start-random20" class="btn btn--primary btn--block">20 Random Questions</a>
        <a href="#/quiz/start-timed" class="btn btn--secondary btn--block">Timed Test (5 min)</a>
        <a href="#/quiz/start-incorrect" class="btn btn--secondary btn--block">Review Incorrect (${(p.incorrectIds || []).length})</a>
      </div>
    </div>

    <div class="card">
      <h3>Your Performance</h3>
      <div class="grid-2">
        <div class="stat-tile"><div class="stat-value">${p.questionsAttempted || 0}</div><div class="stat-label">Attempted</div></div>
        <div class="stat-tile"><div class="stat-value">${p.correct || 0}</div><div class="stat-label">Correct</div></div>
        <div class="stat-tile"><div class="stat-value">${p.incorrect || 0}</div><div class="stat-label">Incorrect</div></div>
        <div class="stat-tile"><div class="stat-value">${p.questionsAttempted ? Math.round((p.correct / p.questionsAttempted) * 100) : 0}%</div><div class="stat-label">Score</div></div>
      </div>
    </div>

    <div class="card">
      <h3>By Subject</h3>
      <div id="subject-quiz-list"></div>
    </div>
  `;

  const subjectList = wrap.querySelector("#subject-quiz-list");
  const categories = [...new Set(all.map(q => q.category))];
  categories.forEach(cat => {
    const count = all.filter(q => q.category === cat).length;
    const a = document.createElement("a");
    a.className = "list-item";
    a.href = `#/quiz/start-cat-${cat}`;
    a.innerHTML = `<div class="list-item__main"><div class="list-item__icon">📝</div><div><div class="list-item__title">${cat.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase())}</div><div class="list-item__meta">${count} questions</div></div></div><span>›</span>`;
    a.addEventListener("click", (e) => {
      e.preventDefault();
      startCategoryQuiz(cat, all, wrap);
    });
    subjectList.appendChild(a);
  });

  return wrap;
}

function startCategoryQuiz(cat, all, wrap) {
  const qs = all.filter(q => q.category === cat);
  if (!qs.length) return toast("No questions in this category yet");
  wrap.innerHTML = `<a class="back-link" href="#/quiz">‹ Back to Quiz</a><div id="quiz-container"></div>`;
  const engine = new QuizEngine(qs, wrap.querySelector("#quiz-container"));
  engine.start();
}
