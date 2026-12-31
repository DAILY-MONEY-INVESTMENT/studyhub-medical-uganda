import { el } from "../ui.js";
import { Bookmarks } from "../bookmarks.js";
import { Progress } from "../progress.js";
import { Program } from "../program.js";

async function loadJSON(path) {
  const res = await fetch(path);
  return res.json();
}

export async function renderLibrary() {
  const wrap = el("div");
  const allCats = await loadJSON("./data/categories.json");
  const program = Program.get();
  const allowed = program ? Program.categoriesFor(program) : null;
  const cats = allowed ? allCats.filter(c => allowed.includes(c.id)) : allCats;

  wrap.innerHTML = `
    <div class="flex justify-between items-center" style="margin-bottom:10px;">
      <h1 style="margin:0;">Medical Library</h1>
      ${program ? `<span class="badge badge--verified">${Program.name(program)}</span>` : ""}
    </div>
    ${program
      ? `<p class="muted" style="font-size:0.8rem;margin-bottom:10px;">Filtered for <strong>${Program.name(program)}</strong>. <a href="#/dashboard">Change program</a></p>`
      : `<p class="muted" style="font-size:0.8rem;margin-bottom:10px;">Showing all categories. <a href="#/dashboard">Choose a program</a> on Home to filter.</p>`}
    <div class="search-box">
      <input id="lib-search" type="search" placeholder="Search categories..." />
    </div>
    <div id="lib-list" class="mt-3"></div>
  `;

  const listEl = wrap.querySelector("#lib-list");
  const searchEl = wrap.querySelector("#lib-search");

  const renderList = (items) => {
    listEl.innerHTML = "";
    if (!items.length) {
      listEl.innerHTML = `<div class="card"><p class="muted">No categories match your search.</p></div>`;
      return;
    }
    items.forEach(c => {
      const a = el("a", "list-item");
      a.href = `#/library/${c.id}`;
      a.innerHTML = `
        <div class="list-item__main">
          <div class="list-item__icon">${c.icon}</div>
          <div>
            <div class="list-item__title">${c.name}</div>
            <div class="list-item__meta">${c.desc || "Open category"}</div>
          </div>
        </div>
        <span>›</span>`;
      listEl.appendChild(a);
    });
  };

  renderList(cats);
  searchEl.addEventListener("input", () => {
    const q = searchEl.value.trim().toLowerCase();
    renderList(cats.filter(c => c.name.toLowerCase().includes(q) || (c.desc || "").toLowerCase().includes(q)));
  });

  return wrap;
}

export async function renderCategory(categoryId) {
  const wrap = el("div");
  const cats = await loadJSON("./data/categories.json");
  const cat = cats.find(c => c.id === categoryId);
  if (!cat) {
    wrap.innerHTML = `<a class="back-link" href="#/library">‹ Back to Library</a><div class="card"><p>Category not found.</p></div>`;
    return wrap;
  }
  const subjectsData = await loadJSON("./data/subjects.json");
  let subjects = subjectsData[categoryId] || [];
  const program = Program.get();
  const highlights = Program.highlightedSubjects(program);

  if (highlights.length) {
    subjects = [...subjects].sort((a, b) => {
      const ai = highlights.indexOf(a.id);
      const bi = highlights.indexOf(b.id);
      return (ai === -1 ? 999 : ai) - (bi === -1 ? 999 : bi);
    });
  }

  wrap.innerHTML = `
    <a class="back-link" href="#/library">‹ Back to Library</a>
    <h1>${cat.icon} ${cat.name}</h1>
    <p class="muted">${cat.desc || ""}</p>
    ${program ? `<span class="badge badge--verified">${Program.name(program)}</span>` : ""}
    <div class="disclaimer-box">Educational content only. Always verify against current Uganda Clinical Guidelines and institutional protocols.</div>
    <div id="subjects-list"></div>
  `;
  const list = wrap.querySelector("#subjects-list");
  if (!subjects.length) {
    list.innerHTML = `<div class="card"><p class="muted">Subjects coming soon for this category.</p></div>`;
  } else {
    subjects.forEach(s => {
      const div = document.createElement("div");
      div.className = "card";
      div.innerHTML = `<h3>${s.name}</h3>`;
      const topicRow = document.createElement("div");
      topicRow.className = "pill-row";
      (s.topics || []).forEach(t => {
        const a = document.createElement("a");
        a.className = "pill";
        a.href = `#/topic/${t}`;
        a.textContent = t.replace(/-/g, " ").replace(/\b\w/g, ch => ch.toUpperCase());
        topicRow.appendChild(a);
      });
      div.appendChild(topicRow);
      list.appendChild(div);
    });
  }
  return wrap;
}

export async function renderTopic(topicId) {
  const wrap = el("div");
  const topics = await loadJSON("./data/topics.json");
  const t = topics[topicId];
  if (!t) {
    wrap.innerHTML = `<a class="back-link" href="#/library">‹ Back</a><div class="card"><h2>Topic not available</h2></div>`;
    return wrap;
  }
  Progress.recordTopicView(topicId);

  const backHref = t.category ? `#/library/${t.category}` : "#/library";
  const backLabel = t.category ? `‹ Back to ${t.category.replace(/-/g, " ")}` : "‹ Back to Library";
  const isBookmarked = Bookmarks.isBookmarked(topicId);

  // RICH HTML RENDERER (textbook style like Nurses Revision Uganda)
  if (t.rich_html) {
    wrap.innerHTML = `
      <a class="back-link" href="${backHref}">${backLabel}</a>
      <div class="flex justify-between items-center" style="margin-bottom:10px;gap:8px;">
        <h1 style="margin:0;">${t.title}</h1>
        <button id="bm-btn" class="btn btn--secondary btn--sm">${isBookmarked ? "★ Saved" : "☆ Save"}</button>
      </div>
      <div class="disclaimer-box">
        <strong>Review status:</strong> ${t.review_status || "needs-medical-review"} · <strong>Reference:</strong> ${t.reference || "UNMEB Curriculum; standard textbooks"}
      </div>
      <div class="topic-rich">${t.rich_html}</div>
    `;
    const bmBtn = wrap.querySelector("#bm-btn");
    bmBtn.addEventListener("click", () => {
      const now = Bookmarks.toggle(topicId);
      bmBtn.textContent = now ? "★ Saved" : "☆ Save";
    });
    return wrap;
  }

  // STANDARD SECTION RENDERER
  const sections = t.sections || {};
  const labels = {
    definition: "Definition",
    key_points: "Key Points",
    structure: "Structure",
    function: "Function",
    causes: "Causes",
    risk_factors: "Risk Factors",
    pathophysiology: "Pathophysiology",
    clinical_manifestations: "Clinical Manifestations",
    investigations: "Investigations",
    management_principles: "Management Principles",
    nursing_management: "Nursing Management",
    complications: "Complications",
    prevention: "Prevention",
    patient_education: "Patient Education",
    exam_points: "Examination Points"
  };

  wrap.innerHTML = `
    <a class="back-link" href="${backHref}">${backLabel}</a>
    <div class="flex justify-between items-center" style="margin-bottom:10px;">
      <h1 style="margin:0;">${t.title}</h1>
      <button id="bm-btn" class="btn btn--secondary btn--sm">${isBookmarked ? "★ Saved" : "☆ Save"}</button>
    </div>
    <div class="disclaimer-box">
      <strong>Review status:</strong> ${t.review_status || "draft"} · <strong>Reference:</strong> ${t.reference || "Pending verification"}
    </div>
    <div id="topic-sections"></div>
  `;

  const sectionsEl = wrap.querySelector("#topic-sections");
  Object.keys(labels).forEach(key => {
    const val = sections[key];
    if (!val) return;
    const valStr = typeof val === "string" ? val.trim() : "";
    if (/^N\/A$/i.test(valStr) || /^Not a disease/i.test(valStr)) return;
    if (Array.isArray(val) && (!val.length || val.every(v => /^N\/A$/i.test(String(v).trim())))) return;

    const sec = document.createElement("div");
    sec.className = "topic-section";
    sec.innerHTML = `<h3>${labels[key]}</h3>`;
    if (Array.isArray(val)) {
      const ul = document.createElement("ul");
      val.forEach(item => { const li = document.createElement("li"); li.textContent = item; ul.appendChild(li); });
      sec.appendChild(ul);
    } else {
      const p = document.createElement("p");
      p.textContent = val;
      sec.appendChild(p);
    }
    sectionsEl.appendChild(sec);
  });

  const bmBtn = wrap.querySelector("#bm-btn");
  bmBtn.addEventListener("click", () => {
    const now = Bookmarks.toggle(topicId);
    bmBtn.textContent = now ? "★ Saved" : "☆ Save";
  });

  return wrap;
}
