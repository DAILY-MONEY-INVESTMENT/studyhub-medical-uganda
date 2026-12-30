import { el } from "../ui.js";
import { searchAll } from "../search-index.js";

export async function renderSearch(param) {
  const wrap = el("div");
  const initial = param ? decodeURIComponent(param) : "";
  wrap.innerHTML = `
    <h1>Search</h1>
    <div class="search-box"><input id="global-search" type="search" placeholder="Search topics, drugs, procedures, cases..." value="${initial}" /></div>
    <div id="search-results"></div>
  `;
  const input = wrap.querySelector("#global-search");
  const results = wrap.querySelector("#search-results");

  const run = async () => {
    const q = input.value.trim();
    if (!q) { results.innerHTML = `<div class="card"><p class="muted">Type to search across all content.</p></div>`; return; }
    const items = await searchAll(q);
    if (!items.length) { results.innerHTML = `<div class="card"><p class="muted">No results for "${q}".</p></div>`; return; }
    results.innerHTML = "";
    items.forEach(item => {
      const a = document.createElement("a");
      a.className = "list-item";
      a.href = item.route;
      a.innerHTML = `<div class="list-item__main"><div class="list-item__icon">🔎</div><div><div class="list-item__title">${item.title}</div><div class="list-item__meta">${item.type}</div></div></div><span>›</span>`;
      results.appendChild(a);
    });
  };

  let t;
  input.addEventListener("input", () => { clearTimeout(t); t = setTimeout(run, 200); });
  if (initial) run(); else results.innerHTML = `<div class="card"><p class="muted">Type to search across all content.</p></div>`;
  return wrap;
}
