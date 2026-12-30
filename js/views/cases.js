import { el } from "../ui.js";

export async function renderCases(caseId) {
  const wrap = el("div");
  let cases;
  try {
    const res = await fetch("./data/cases.json");
    cases = await res.json();
  } catch (e) {
    wrap.innerHTML = `<a class="back-link" href="#/more">‹ Back</a><div class="card"><h2>Could not load cases</h2><p class="muted">${e.message}</p></div>`;
    return wrap;
  }

  if (caseId) {
    const c = cases.find(x => x.id === caseId);
    if (!c) {
      wrap.innerHTML = `<a class="back-link" href="#/cases">‹ Back</a><div class="card"><p>Case not found.</p></div>`;
      return wrap;
    }
    return renderCasePlayer(c, wrap);
  }

  wrap.innerHTML = `
    <h1>Clinical Case Simulator</h1>
    <p class="muted">Educational simulations only. Not for real patient diagnosis or prescribing.</p>
    <div id="cases-list"></div>
  `;
  const list = wrap.querySelector("#cases-list");
  cases.forEach(c => {
    const a = document.createElement("a");
    a.className = "list-item";
    a.href = `#/cases/${c.id}`;
    a.innerHTML = `
      <div class="list-item__main">
        <div class="list-item__icon">🩺</div>
        <div>
          <div class="list-item__title">${c.title}</div>
          <div class="list-item__meta">${c.category} · ${c.difficulty}</div>
        </div>
      </div><span>›</span>`;
    list.appendChild(a);
  });
  return wrap;
}

function renderCasePlayer(c, wrap) {
  let step = 0;
  let score = 0;

  const render = () => {
    wrap.innerHTML = `
      <a class="back-link" href="#/cases">‹ Back to Cases</a>
      <h1>${c.title}</h1>
      <div class="disclaimer-box">Educational simulation only. Not a real-patient diagnostic or prescribing tool.</div>
      <div class="card">
        <p class="muted" style="font-size:0.8rem;margin-bottom:8px;">${c.category} · ${c.difficulty}</p>
        <p>${c.presentation}</p>
      </div>
      <div id="case-step"></div>
    `;
    const stepEl = wrap.querySelector("#case-step");
    if (step >= c.steps.length) {
      stepEl.innerHTML = `
        <div class="card card--accent text-center">
          <h2>Case Complete</h2>
          <p style="font-size:1.5rem;font-weight:800;margin:8px 0;">${score} / ${c.steps.length}</p>
          <p>You scored ${Math.round((score / c.steps.length) * 100)}%</p>
        </div>
        <a href="#/cases" class="btn btn--primary btn--block">Back to Cases</a>
      `;
      return;
    }
    const s = c.steps[step];
    stepEl.innerHTML = `
      <div class="card">
        <p class="muted" style="font-size:0.8rem;">Step ${step + 1} of ${c.steps.length}</p>
        <h3>${s.prompt}</h3>
        <div id="case-options"></div>
      </div>
      <div id="case-feedback"></div>
    `;
    const opts = stepEl.querySelector("#case-options");
    s.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      btn.className = "quiz-option";
      btn.textContent = `${String.fromCharCode(65 + i)}. ${opt}`;
      btn.addEventListener("click", () => {
        const correct = i === s.correct;
        if (correct) score++;
        opts.querySelectorAll("button").forEach((b, j) => {
          b.disabled = true;
          if (j === s.correct) b.classList.add("quiz-option--correct");
          if (j === i && !correct) b.classList.add("quiz-option--wrong");
        });
        stepEl.querySelector("#case-feedback").innerHTML = `
          <div class="card ${correct ? "feedback-correct" : "feedback-wrong"}">
            <h4>${correct ? "✅ Correct" : "❌ Incorrect"}</h4>
            <p>${s.explanation}</p>
            <button id="case-next" class="btn btn--primary btn--block">Next →</button>
          </div>
        `;
        stepEl.querySelector("#case-next").addEventListener("click", () => {
          step++;
          render();
        });
      });
      opts.appendChild(btn);
    });
  };
  render();
  return wrap;
}
