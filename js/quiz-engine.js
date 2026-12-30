import { Progress } from "./progress.js";

export class QuizEngine {
  constructor(questions, container, options = {}) {
    this.questions = questions;
    this.container = container;
    this.index = 0;
    this.score = 0;
    this.answers = [];
    this.timed = options.timed || false;
    this.timeLimit = options.timeLimit || 0; // seconds total
    this.timerId = null;
    this.timeLeft = this.timeLimit;
    this.onFinish = options.onFinish || null;
  }

  start() {
    this.index = 0;
    this.score = 0;
    this.answers = [];
    if (this.timed && this.timeLimit > 0) {
      this.timeLeft = this.timeLimit;
      this.timerId = setInterval(() => {
        this.timeLeft--;
        this.updateTimerDisplay();
        if (this.timeLeft <= 0) {
          clearInterval(this.timerId);
          this.finish("Time up!");
        }
      }, 1000);
    }
    this.renderQuestion();
  }

  updateTimerDisplay() {
    const el = this.container.querySelector("#quiz-timer");
    if (el) el.textContent = `⏱ ${this.formatTime(this.timeLeft)}`;
  }

  formatTime(s) {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${String(sec).padStart(2, "0")}`;
  }

  renderQuestion() {
    const q = this.questions[this.index];
    if (!q) return this.finish();

    this.container.innerHTML = `
      <div class="quiz-header">
        <div class="quiz-meta">
          <span>Question ${this.index + 1} of ${this.questions.length}</span>
          <span class="badge badge--review">${q.difficulty || "medium"}</span>
          ${this.timed ? `<span id="quiz-timer">⏱ ${this.formatTime(this.timeLeft)}</span>` : ""}
        </div>
        <div class="quiz-progress"><div class="quiz-progress-bar" style="width:${((this.index) / this.questions.length) * 100}%"></div></div>
      </div>
      <div class="card">
        <p class="muted" style="font-size:0.78rem;margin-bottom:8px;">${q.category.replace(/-/g, " ").toUpperCase()} · ${q.topic.replace(/-/g, " ")}</p>
        <h3 style="margin-bottom:14px;">${q.question}</h3>
        <div id="quiz-options"></div>
      </div>
      <div id="quiz-feedback"></div>
    `;

    const optionsEl = this.container.querySelector("#quiz-options");
    q.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "quiz-option";
      btn.textContent = `${String.fromCharCode(65 + i)}. ${opt}`;
      btn.addEventListener("click", () => this.answer(i, btn));
      optionsEl.appendChild(btn);
    });
  }

  answer(selectedIndex, btn) {
    const q = this.questions[this.index];
    const correct = selectedIndex === q.correct_answer;
    if (correct) this.score++;
    Progress.recordAnswer(correct, q.id);

    this.answers.push({ questionId: q.id, selected: selectedIndex, correct });

    // Disable all options
    const allBtns = this.container.querySelectorAll(".quiz-option");
    allBtns.forEach((b, i) => {
      b.disabled = true;
      if (i === q.correct_answer) b.classList.add("quiz-option--correct");
      if (i === selectedIndex && !correct) b.classList.add("quiz-option--wrong");
    });

    // Feedback
    const fb = this.container.querySelector("#quiz-feedback");
    fb.innerHTML = `
      <div class="card ${correct ? "feedback-correct" : "feedback-wrong"}">
        <h4 style="margin:0 0 6px;">${correct ? "✅ Correct" : "❌ Incorrect"}</h4>
        <p style="margin:0 0 8px;"><strong>Correct answer:</strong> ${String.fromCharCode(65 + q.correct_answer)}. ${q.options[q.correct_answer]}</p>
        <p style="margin:0 0 8px;"><strong>Explanation:</strong> ${q.explanation}</p>
        <p class="muted" style="font-size:0.8rem;margin:0 0 4px;"><strong>Reference:</strong> ${q.reference}</p>
        <p class="muted" style="font-size:0.8rem;margin:0;"><strong>Review status:</strong> ${q.review_status}</p>
      </div>
      <button id="next-btn" class="btn btn--primary btn--block mt-3">
        ${this.index + 1 < this.questions.length ? "Next Question →" : "See Results"}
      </button>
    `;
    fb.querySelector("#next-btn").addEventListener("click", () => {
      this.index++;
      if (this.index < this.questions.length) this.renderQuestion();
      else this.finish();
    });
  }

  finish(message = "") {
    if (this.timerId) clearInterval(this.timerId);
    const total = this.questions.length;
    const pct = Math.round((this.score / total) * 100);
    this.container.innerHTML = `
      <div class="card card--accent text-center">
        <h1 style="margin:0 0 6px;">Quiz Complete</h1>
        ${message ? `<p style="color:#FFE082;">${message}</p>` : ""}
        <p style="font-size:2rem;font-weight:800;margin:8px 0;">${this.score} / ${total}</p>
        <p style="margin:0;">Score: ${pct}%</p>
      </div>
      <div class="card">
        <h3>Review Answers</h3>
        <div id="review-list"></div>
      </div>
      <button class="btn btn--primary btn--block" onclick="location.hash='#/quiz'">Back to Quiz Menu</button>
    `;
    const review = this.container.querySelector("#review-list");
    this.answers.forEach((a, i) => {
      const q = this.questions[i];
      const div = document.createElement("div");
      div.className = `review-item ${a.correct ? "review-correct" : "review-wrong"}`;
      div.innerHTML = `
        <p style="margin:0 0 4px;font-weight:600;">${i + 1}. ${a.correct ? "✅" : "❌"} ${q.question}</p>
        <p class="muted" style="margin:0;font-size:0.85rem;">Correct: ${q.options[q.correct_answer]}</p>
      `;
      review.appendChild(div);
    });
    if (this.onFinish) this.onFinish(this.score, total);
  }
}
