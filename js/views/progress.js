import { el } from "../ui.js";
import { Progress } from "../progress.js";
import { Bookmarks } from "../bookmarks.js";

export async function renderProgress() {
  const p = Progress.get();
  const bm = Bookmarks.getAll();
  const pct = p.questionsAttempted ? Math.round((p.correct / p.questionsAttempted) * 100) : 0;

  const wrap = el("div");
  wrap.innerHTML = `
    <h1>My Progress</h1>
    <div class="grid-2">
      <div class="stat-tile"><div class="stat-value">${p.questionsAttempted}</div><div class="stat-label">Attempted</div></div>
      <div class="stat-tile"><div class="stat-value">${p.correct}</div><div class="stat-label">Correct</div></div>
      <div class="stat-tile"><div class="stat-value">${p.incorrect}</div><div class="stat-label">Incorrect</div></div>
      <div class="stat-tile"><div class="stat-value">${pct}%</div><div class="stat-label">Accuracy</div></div>
      <div class="stat-tile"><div class="stat-value">${p.streak}🔥</div><div class="stat-label">Streak</div></div>
      <div class="stat-tile"><div class="stat-value">${bm.length}</div><div class="stat-label">Bookmarks</div></div>
    </div>
    <div class="card"><h3>Subject Performance</h3><div id="subj-stats"></div></div>
    <div class="card"><h3>Recent History</h3><div id="history-list"></div></div>
    <div class="card"><h3>Bookmarks</h3><div id="bm-list"></div></div>
    <button id="reset-progress" class="btn btn--secondary btn--block mt-3">Reset All Progress</button>
  `;

  const subj = wrap.querySelector("#subj-stats");
  const keys = Object.keys(p.subjectStats || {});
  if (!keys.length) subj.innerHTML = `<p class="muted">No subject data yet.</p>`;
  else keys.forEach(k => {
    const s = p.subjectStats[k];
    const rate = Math.round((s.correct / s.attempted) * 100);
    const row = document.createElement("div");
    row.className = "list-item";
    row.innerHTML = `<div class="list-item__main"><div><div class="list-item__title">${k.replace(/-/g, " ")}</div><div class="list-item__meta">${s.correct}/${s.attempted} correct (${rate}%)</div></div></div>`;
    subj.appendChild(row);
  });

  const hist = wrap.querySelector("#history-list");
  if (!(p.history || []).length) hist.innerHTML = `<p class="muted">No quiz history yet.</p>`;
  else p.history.slice(0, 10).forEach(h => {
    const row = document.createElement("div");
    row.className = "review-item " + (h.correct ? "review-correct" : "review-wrong");
    row.innerHTML = `<strong>${h.correct ? "✅" : "❌"} ${h.category ? h.category.replace(/-/g, " ") : "Question"}</strong><div class="muted" style="font-size:0.8rem;">${new Date(h.ts).toLocaleString()}</div>`;
    hist.appendChild(row);
  });

  const bmList = wrap.querySelector("#bm-list");
  if (!bm.length) bmList.innerHTML = `<p class="muted">No bookmarks yet.</p>`;
  else bm.forEach(id => {
    const a = document.createElement("a");
    a.className = "pill"; a.href = `#/topic/${id}`; a.style.margin = "4px";
    a.textContent = id.replace(/-/g, " ");
    bmList.appendChild(a);
  });

  wrap.querySelector("#reset-progress").addEventListener("click", () => {
    if (confirm("Reset all progress? This cannot be undone.")) {
      Progress.reset();
      location.reload();
    }
  });

  return wrap;
}
