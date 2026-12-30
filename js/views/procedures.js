import { el } from "../ui.js";

export async function renderProcedures() {
  const wrap = el("div");
  try {
    const res = await fetch("./data/procedures.json");
    const procs = await res.json();
    wrap.innerHTML = `
      <h1>Medical Procedures</h1>
      <div class="disclaimer-box">Supervised practical training and institutional protocols are required before performing any procedure on a patient.</div>
      <div id="proc-list"></div>
    `;
    const list = wrap.querySelector("#proc-list");
    procs.forEach(p => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <h3>${p.title}</h3>
        <details>
          <summary style="cursor:pointer;color:var(--teal);font-weight:600;">View procedure guide</summary>
          <div class="mt-3" style="font-size:0.9rem;">
            <p><strong>Indications:</strong> ${p.indications}</p>
            <p><strong>Contraindications:</strong> ${p.contraindications}</p>
            <p><strong>Equipment:</strong> ${(p.equipment || []).join(", ")}</p>
            <p><strong>Preparation:</strong> ${p.preparation}</p>
            <p><strong>Overview:</strong> ${p.procedure_overview}</p>
            <p><strong>Infection prevention:</strong> ${p.infection_prevention}</p>
            <p><strong>Documentation:</strong> ${p.documentation}</p>
            <p><strong>Complications:</strong> ${p.complications}</p>
            <p><strong>Safety:</strong> ${p.safety}</p>
            <p class="muted" style="font-size:0.8rem;"><strong>Reference:</strong> ${p.reference}</p>
          </div>
        </details>
      `;
      list.appendChild(card);
    });
  } catch (e) {
    wrap.innerHTML = `<a class="back-link" href="#/more">‹ Back</a><div class="card"><h2>Error</h2><p>${e.message}</p></div>`;
  }
  return wrap;
}
