import { el } from "../ui.js";

const templates = [
  { id: "soap", title: "SOAP Note Template", fields: ["Subjective", "Objective", "Assessment", "Plan"] },
  { id: "history", title: "Patient History Template", fields: ["Demographics", "Presenting complaint", "History of presenting illness", "Past medical/surgical history", "Drug history/allergies", "Family/social history", "Review of systems"] },
  { id: "nursing-care-plan", title: "Nursing Care Plan Template", fields: ["Assessment", "Nursing diagnosis", "Goals/outcomes", "Interventions", "Rationale", "Evaluation"] },
  { id: "vitals-chart", title: "Vital Signs Chart Template", fields: ["Date/time", "Temperature", "Pulse", "Respiration", "Blood pressure", "SpO2", "Pain score", "Notes"] },
  { id: "fluid-balance", title: "Fluid Balance Chart Template", fields: ["Date", "Oral intake", "IV intake", "Urine output", "Drain output", "Vomit/stool", "Running balance", "Notes"] },
  { id: "handover", title: "Clinical Handover (SBAR)", fields: ["Situation", "Background", "Assessment", "Recommendation", "Name/signature/time"] }
];

export async function renderDocumentation() {
  const wrap = el("div");
  wrap.innerHTML = `
    <h1>Nursing & Clinical Documentation</h1>
    <div class="disclaimer-box">Do not store real patient identifiable information in these templates. Use for learning and practice only.</div>
    <div id="doc-list"></div>
  `;
  const list = wrap.querySelector("#doc-list");
  templates.forEach(t => {
    const card = document.createElement("div");
    card.className = "card";
    const storageKey = "doc-tpl-" + t.id;
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(storageKey) || "{}"); } catch {}

    card.innerHTML = `<h3>${t.title}</h3>`;
    t.fields.forEach((f, i) => {
      const lab = document.createElement("label");
      lab.textContent = f;
      const ta = document.createElement("textarea");
      ta.rows = 2;
      ta.style.cssText = "width:100%;padding:8px;border:1px solid var(--border);border-radius:6px;margin-bottom:10px;background:var(--surface);color:var(--text);font-family:inherit;";
      ta.value = saved["f" + i] || "";
      ta.addEventListener("input", () => {
        try {
          const s = JSON.parse(localStorage.getItem(storageKey) || "{}");
          s["f" + i] = ta.value;
          localStorage.setItem(storageKey, JSON.stringify(s));
        } catch {}
      });
      lab.appendChild(ta);
      card.appendChild(lab);
    });
    const btn = document.createElement("button");
    btn.className = "btn btn--secondary btn--sm mt-2";
    btn.textContent = "Clear";
    btn.addEventListener("click", () => {
      try { localStorage.removeItem(storageKey); } catch {}
      card.querySelectorAll("textarea").forEach(t => t.value = "");
    });
    card.appendChild(btn);
    list.appendChild(card);
  });
  return wrap;
}
