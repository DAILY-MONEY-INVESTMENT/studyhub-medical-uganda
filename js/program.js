const KEY = "sh-program";

export const PROGRAMS = [
  { id: "nursing", name: "Nursing", icon: "🧑‍⚕️", desc: "Certificate, Diploma & BSc Nursing" },
  { id: "midwifery", name: "Midwifery", icon: "🤱", desc: "Midwifery & Maternal Health" },
  { id: "medicine", name: "Medicine", icon: "🩺", desc: "MBChB / Medical Student" },
  { id: "clinical-medicine", name: "Clinical Medicine", icon: "💉", desc: "Clinical Officers" },
  { id: "allied-health", name: "Allied Health", icon: "🧪", desc: "Lab, Pharmacy, Public Health" }
];

// Category lists per program
const CATEGORY_MAP = {
  nursing: [
    "nursing-fundamentals", "medical-surgical-nursing", "anatomy", "physiology",
    "pathology", "pharmacology", "microbiology", "parasitology",
    "internal-medicine", "surgery", "paediatrics", "obgyn",
    "community-health", "mental-health", "emergency", "mch",
    "clinical-procedures", "tropical-medicine", "infectious-diseases",
    "nutrition", "ethics", "first-aid"
  ],
  midwifery: [
    "midwifery", "obgyn", "mch", "nursing-fundamentals",
    "anatomy", "physiology", "pharmacology", "microbiology", "parasitology",
    "paediatrics", "community-health", "emergency", "clinical-procedures",
    "tropical-medicine", "infectious-diseases", "nutrition", "ethics", "first-aid"
  ],
  medicine: [
    "anatomy", "physiology", "pathology", "pharmacology", "microbiology", "parasitology",
    "internal-medicine", "surgery", "paediatrics", "obgyn",
    "community-health", "mental-health", "emergency",
    "clinical-procedures", "tropical-medicine", "infectious-diseases",
    "nutrition", "ethics", "research", "first-aid"
  ],
  "clinical-medicine": [
    "anatomy", "physiology", "pathology", "pharmacology", "microbiology", "parasitology",
    "internal-medicine", "surgery", "paediatrics", "obgyn",
    "community-health", "mental-health", "emergency",
    "clinical-procedures", "tropical-medicine", "infectious-diseases",
    "nutrition", "ethics", "first-aid", "mch",
    "nursing-fundamentals", "medical-surgical-nursing"
  ],
  "allied-health": [
    "anatomy", "physiology", "pathology", "pharmacology", "microbiology", "parasitology",
    "community-health", "nutrition", "ethics", "research", "first-aid",
    "emergency", "infectious-diseases", "tropical-medicine"
  ]
};

// Subject priorities per program (subjects to show first / emphasise)
const SUBJECT_HIGHLIGHT = {
  nursing: ["vital-signs", "infection-prevention", "nursing-process", "respiratory-nursing", "cardiovascular-nursing"],
  midwifery: ["normal-labour", "postnatal-care", "antenatal-care", "obstetric-emergencies", "child-health"],
  medicine: ["cardiovascular-medicine", "respiratory-medicine", "endocrine", "general-surgery", "obstetric-emergencies"],
  "clinical-medicine": ["cardiovascular-medicine", "respiratory-medicine", "common-childhood-illnesses", "obstetric-emergencies", "basic-procedures"],
  "allied-health": ["cell-physiology", "bacteriology", "malnutrition", "research-methods", "principles"]
};

export const Program = {
  get() { try { return localStorage.getItem(KEY) || ""; } catch { return ""; } },
  set(id) { try { localStorage.setItem(KEY, id); } catch {} },
  clear() { try { localStorage.removeItem(KEY); } catch {} },
  name(id) { const p = PROGRAMS.find(x => x.id === id); return p ? p.name : ""; },
  categoriesFor(id) { return CATEGORY_MAP[id] || []; },
  highlightedSubjects(id) { return SUBJECT_HIGHLIGHT[id] || []; }
};
