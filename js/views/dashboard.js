import { el } from "../ui.js";
import { Progress } from "../progress.js";
import { Bookmarks } from "../bookmarks.js";
import { PROGRAMS, Program } from "../program.js";

export async function renderDashboard() {
  const p = Progress.get();
  const bm = Bookmarks.getAll();
  const currentProgram = Program.get();
  const today = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

  const wrap = el("div");
  wrap.innerHTML = `
    <div class="card card--accent">
      <div style="font-size:0.8rem;color:#B0C4DE;margin-bottom:4px;">${today}</div>
      <h1 style="margin:0 0 6px;">Welcome to StudyHub</h1>
      <p style="color:#B0C4DE;margin:0;">Learn medicine. Master clinical skills. Save lives.</p>
    </div>

    <div class="card">
      <h3>Choose Your Program</h3>
      <p class="muted" style="font-size:0.85rem;">Your library and learning content will be tailored to this program.</p>
      <div id="program-list" class="mt-3"></div>
    </div>

    <div class="card challenge-card">
      <h3>Daily Medical Challenge</h3>
      <p class="muted" style="margin-bottom:10px;">Test yourself with a quick revision question each day.</p>
      <a href="#/quiz" class="btn btn--secondary btn--block">Start Daily Challenge</a>
    </div>

    <div class="grid-2">
      <div class="stat-tile"><div class="stat-value">${p.questionsAttempted || 0}</div><div class="stat-label">Questions</div></div>
      <div class="stat-tile"><div class="stat-value">${p.correct || 0}</div><div class="stat-label">Correct</div></div>
      <div class="stat-tile"><div class="stat-value">${p.streak || 0}🔥</div><div class="stat-label">Day Streak</div></div>
      <div class="stat-tile"><div class="stat-value">${bm.length}</div><div class="stat-label">Bookmarks</div></div>
    </div>

    <div class="card">
      <h3>Recently Studied</h3>
      <div id="recent-list"><p class="muted">No topics yet. Open the Library to begin.</p></div>
    </div>

    <div class="card">
      <h3>Medical Calculators</h3>
      <p class="muted">BMI, IV drip rate, APGAR, and more.</p>
      <a href="#/calculators" class="btn btn--primary btn--block">Open Calculators</a>
    </div>

    <div class="disclaimer-box">
      <strong>Disclaimer:</strong> StudyHub Medical Uganda is an educational platform. It does not replace professional clinical judgement or institutional protocols.
    </div>
  `;

  const list = wrap.querySelector("#program-list");
  PROGRAMS.forEach(prog => {
    const active = prog.id === currentProgram;
    const btn = document.createElement("button");
    btn.className = "list-item";
    btn.style.width = "100%";
    btn.style.textAlign = "left";
    btn.style.cursor = "pointer";
    btn.style.background = active ? "var(--light-blue)" : "var(--surface)";
    btn.style.borderColor = active ? "var(--teal)" : "var(--border)";
    btn.innerHTML = `
      <div class="list-item__main">
        <div class="list-item__icon">${prog.icon}</div>
        <div>
          <div class="list-item__title">${prog.name} ${active ? "✓" : ""}</div>
          <div class="list-item__meta">${prog.desc}</div>
        </div>
      </div>
      <span>›</span>
    `;
    btn.addEventListener("click", () => {
      Program.set(prog.id);
      location.hash = "#/library";
    });
    list.appendChild(btn);
  });

  const recentEl = wrap.querySelector("#recent-list");
  if (p.recentTopics && p.recentTopics.length) {
    recentEl.innerHTML = "";
    p.recentTopics.slice(0, 5).forEach(t => {
      const a = document.createElement("a");
      a.className = "pill";
      a.href = `#/topic/${t}`;
      a.style.marginBottom = "6px";
      a.textContent = t.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
      recentEl.appendChild(a);
    });
  }

  return wrap;
}
