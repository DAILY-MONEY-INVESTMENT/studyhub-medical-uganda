let cache = null;

export async function buildSearchIndex() {
  if (cache) return cache;
  const index = [];
  try {
    const topics = await (await fetch("./data/topics.json")).json();
    Object.values(topics).forEach(t => index.push({
      type: "Topic", title: t.title, route: `#/topic/${t.id}`, text: `${t.title} ${Object.values(t.sections || {}).flat().join(" ")} ${(t.rich_html || "").replace(/<[^>]+>/g, " ")}`.toLowerCase()
    }));
  } catch {}
  try {
    const drugs = await (await fetch("./data/pharmacology.json")).json();
    drugs.forEach(d => index.push({
      type: "Drug", title: d.generic_name, route: "#/pharmacology", text: `${d.generic_name} ${d.class} ${(d.indications || []).join(" ")}`.toLowerCase()
    }));
  } catch {}
  try {
    const procs = await (await fetch("./data/procedures.json")).json();
    procs.forEach(p => index.push({
      type: "Procedure", title: p.title, route: "#/procedures", text: `${p.title} ${p.indications}`.toLowerCase()
    }));
  } catch {}
  try {
    const cats = await (await fetch("./data/categories.json")).json();
    cats.forEach(c => index.push({
      type: "Category", title: c.name, route: `#/library/${c.id}`, text: `${c.name} ${c.desc || ""}`.toLowerCase()
    }));
  } catch {}
  try {
    const cases = await (await fetch("./data/cases.json")).json();
    cases.forEach(c => index.push({
      type: "Case", title: c.title, route: `#/cases/${c.id}`, text: `${c.title} ${c.category} ${c.presentation}`.toLowerCase()
    }));
  } catch {}
  cache = index;
  return index;
}

export async function searchAll(query) {
  const q = (query || "").trim().toLowerCase();
  if (!q) return [];
  const index = await buildSearchIndex();
  return index.filter(item => item.text.includes(q)).slice(0, 30);
}
