import { el } from "../ui.js";

const TERMS = [
  ["Tachycardia", "Abnormally fast heart rate (typically >100 bpm in adults)."],
  ["Bradycardia", "Abnormally slow heart rate (typically <60 bpm in adults)."],
  ["Tachypnoea", "Abnormally fast breathing."],
  ["Bradypnoea", "Abnormally slow breathing."],
  ["Dyspnoea", "Difficulty breathing."],
  ["Apnoea", "Temporary cessation of breathing."],
  ["Hypertension", "Persistently elevated blood pressure."],
  ["Hypotension", "Abnormally low blood pressure."],
  ["Pyrexia", "Fever; elevated body temperature."],
  ["Hypothermia", "Abnormally low body temperature."],
  ["Polyuria", "Excessive urine production."],
  ["Polydipsia", "Excessive thirst."],
  ["Polyphagia", "Excessive hunger."],
  ["Haemoptysis", "Coughing up blood."],
  ["Haematemesis", "Vomiting blood."],
  ["Melena", "Black, tarry stools indicating upper GI bleeding."],
  ["Haematuria", "Blood in urine."],
  ["Oliguria", "Reduced urine output."],
  ["Anuria", "Absence of urine output."],
  ["Oedema", "Swelling due to fluid accumulation in tissues."],
  ["Cyanosis", "Bluish discolouration due to low oxygen."],
  ["Jaundice", "Yellowing of skin/eyes due to high bilirubin."],
  ["Pallor", "Paleness of skin."],
  ["Syncope", "Fainting."],
  ["Vertigo", "Sensation of spinning."],
  ["Pruritus", "Itching."],
  ["Erythema", "Redness of skin."],
  ["Ecchymosis", "Bruising."],
  ["Petechiae", "Small red/purple spots due to bleeding under skin."],
  ["Auscultation", "Listening to body sounds with a stethoscope."],
  ["Palpation", "Examining by touch."],
  ["Percussion", "Tapping body to assess underlying structures."],
  ["Inspection", "Visual examination."],
  ["Asepsis", "Freedom from infection-causing microorganisms."],
  ["Antiseptic", "Substance that inhibits microorganism growth on living tissue."],
  ["Disinfectant", "Chemical used on non-living objects to kill microorganisms."],
  ["Prophylaxis", "Preventive treatment."],
  ["Idiopathic", "Unknown cause."],
  ["Iatrogenic", "Caused by medical treatment."],
  ["Acute", "Sudden onset, short duration."],
  ["Chronic", "Long-lasting or recurrent."],
  ["Benign", "Not cancerous."],
  ["Malignant", "Cancerous."],
  ["Metastasis", "Spread of cancer to other sites."],
  ["Necrosis", "Cell death."],
  ["Apoptosis", "Programmed cell death."],
  ["Ischaemia", "Reduced blood supply to tissue."],
  ["Infarction", "Tissue death due to lack of blood supply."],
  ["Thrombosis", "Formation of blood clot."],
  ["Embolism", "Blockage of blood vessel by travelling clot."],
  ["Haemorrhage", "Bleeding."],
  ["Shock", "Inadequate tissue perfusion."],
  ["Sepsis", "Life-threatening organ dysfunction due to infection."],
  ["Aetiology", "Cause of disease."],
  ["Pathogenesis", "Development of disease."],
  ["Prognosis", "Expected outcome."],
  ["Diagnosis", "Identification of disease."],
  ["Differential diagnosis", "List of possible diagnoses."],
  ["Sign", "Objective finding."],
  ["Symptom", "Subjective complaint."],
  ["Syndrome", "Group of signs/symptoms."],
  ["Complication", "Secondary problem arising from disease or treatment."],
  ["Contraindication", "Condition where treatment should not be used."],
  ["Indication", "Reason for treatment."],
  ["Dose", "Amount of drug given."],
  ["Route", "Path of drug administration."],
  ["Bioavailability", "Fraction of drug reaching circulation."],
  ["Half-life", "Time for drug concentration to halve."],
  ["Adverse effect", "Harmful effect of treatment."],
  ["Side effect", "Secondary effect of treatment."],
  ["Tolerance", "Reduced response to drug with repeated use."],
  ["Dependence", "Physical or psychological need for a drug."],
  ["Antibiotic resistance", "Bacteria becoming resistant to antibiotics."],
  ["Aseptic technique", "Technique to prevent contamination."],
  ["Isolation", "Separating patients to prevent spread of infection."],
  ["Quarantine", "Separation of exposed persons to prevent spread."],
  ["Epidemic", "Disease outbreak beyond normal."],
  ["Pandemic", "Global disease outbreak."],
  ["Endemic", "Constant presence of disease."],
  ["Incidence", "Number of new cases."],
  ["Prevalence", "Number of existing cases."],
  ["Morbidity", "Illness."],
  ["Mortality", "Death."],
  ["Brady-", "Prefix meaning slow."],
  ["Tachy-", "Prefix meaning fast."],
  ["-itis", "Suffix meaning inflammation."],
  ["-ectomy", "Suffix meaning surgical removal."],
  ["-otomy", "Suffix meaning surgical incision."],
  ["-ology", "Suffix meaning study of."],
  ["Hyper-", "Prefix meaning high/excess."],
  ["Hypo-", "Prefix meaning low/deficient."],
  ["Dys-", "Prefix meaning difficult/abnormal."],
  ["Poly-", "Prefix meaning many/excess."],
  ["Oligo-", "Prefix meaning few/scanty."],
  ["Haem(o)-", "Prefix meaning blood."],
  ["Cardio-", "Prefix meaning heart."],
  ["Pulmo-", "Prefix meaning lung."],
  ["Nephro-", "Prefix meaning kidney."],
  ["Hepato-", "Prefix meaning liver."],
  ["Neuro-", "Prefix meaning nerve."],
  ["Gastro-", "Prefix meaning stomach."]
].map(([term, def]) => ({ term, def }));

export async function renderDictionary() {
  const wrap = el("div");
  wrap.innerHTML = `
    <h1>Medical Terminology Dictionary</h1>
    <div class="search-box"><input id="dict-search" type="search" placeholder="Search terms..." /></div>
    <div id="dict-list"></div>
  `;
  const list = wrap.querySelector("#dict-list");
  const search = wrap.querySelector("#dict-search");

  const render = (items) => {
    list.innerHTML = "";
    if (!items.length) {
      list.innerHTML = `<div class="card"><p class="muted">No terms match.</p></div>`;
      return;
    }
    items.forEach(t => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `<h3 style="margin-bottom:4px;">${t.term}</h3><p class="muted" style="margin:0;">${t.def}</p>`;
      list.appendChild(card);
    });
  };

  render(TERMS);
  search.addEventListener("input", () => {
    const q = search.value.trim().toLowerCase();
    render(TERMS.filter(t => t.term.toLowerCase().includes(q) || t.def.toLowerCase().includes(q)));
  });

  return wrap;
}
