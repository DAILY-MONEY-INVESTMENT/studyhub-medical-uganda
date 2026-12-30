import { el } from "../ui.js";

export async function renderPharmacology() {
  const wrap = el("div");
  const res = await fetch("./data/pharmacology.json");
  const drugs = await res.json();

  wrap.innerHTML = `
    <h1>Pharmacology Database</h1>
    <div class="search-box"><input id="drug-search" type="search" placeholder="Search drugs..." /></div>
    <div class="disclaimer-box"><strong>Educational only.</strong> Dosages must be verified against Uganda Clinical Guidelines and an authorised prescription.</div>
    <div id="drug-list"></div>
  `;

  const list = wrap.querySelector("#drug-list");
  const search = wrap.querySelector("#drug-search");

  const render = (items) => {
    list.innerHTML = "";
    if (!items.length) { list.innerHTML = `<div class="card"><p class="muted">No drugs match.</p></div>`; return; }
    items.forEach(d => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <div class="flex justify-between items-center" style="margin-bottom:6px;">
          <h3 style="margin:0;">${d.generic_name}</h3>
          <span class="badge badge--review">${d.review_status}</span>
        </div>
        <p class="muted" style="font-size:0.85rem;margin:0 0 8px;">${d.class}</p>
        <details>
          <summary style="cursor:pointer;font-weight:600;color:var(--teal);">View details</summary>
          <div class="mt-3" style="font-size:0.9rem;">
            <p><strong>Mechanism:</strong> ${d.mechanism}</p>
            <p><strong>Indications:</strong> ${(d.indications || []).join("; ")}</p>
            <p><strong>Contraindications:</strong> ${(d.contraindications || []).join("; ")}</p>
            <p><strong>Adverse effects:</strong> ${(d.adverse_effects || []).join("; ")}</p>
            <p><strong>Interactions:</strong> ${(d.interactions || []).join("; ")}</p>
            <p><strong>Monitoring:</strong> ${(d.monitoring || []).join("; ")}</p>
            <p><strong>Administration:</strong> ${d.administration}</p>
            <p><strong>Patient education:</strong> ${d.patient_education}</p>
            <p><strong>Dosage note:</strong> ${d.dosage_note}</p>
            <p class="muted" style="font-size:0.8rem;"><strong>Reference:</strong> ${d.reference}</p>
          </div>
        </details>
      `;
      list.appendChild(card);
    });
  };

  render(drugs);
  search.addEventListener("input", () => {
    const q = search.value.trim().toLowerCase();
    render(drugs.filter(d => d.generic_name.toLowerCase().includes(q) || d.class.toLowerCase().includes(q)));
  });

  return wrap;
}
