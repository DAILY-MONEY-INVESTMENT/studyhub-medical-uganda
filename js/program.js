const KEY = "sh-program";

export const PROGRAMS = [
  { id: "nursing", name: "Nursing", icon: "🧑‍⚕️", desc: "Certificate & Diploma in Nursing (UNMEB)" },
  { id: "midwifery", name: "Midwifery", icon: "🤱", desc: "Certificate & Diploma in Midwifery (UNMEB)" },
  { id: "medicine", name: "Medicine", icon: "🩺", desc: "MBChB / Medical Student" },
  { id: "clinical-medicine", name: "Clinical Medicine", icon: "💉", desc: "Diploma in Clinical Medicine & Community Health" },
  { id: "allied-health", name: "Allied Health", icon: "🧪", desc: "Lab, Pharmacy, Public Health, Nutrition" }
];

// Category mappings derived from UNMEB syllabus and Nurses Revision Uganda curricula
const CATEGORY_MAP = {
  nursing: [
    "nursing-fundamentals", "medical-surgical-nursing",
    "anatomy", "physiology", "pathology", "pharmacology",
    "microbiology", "parasitology",
    "internal-medicine", "surgery", "paediatrics", "obgyn",
    "community-health", "mental-health", "emergency", "mch",
    "clinical-procedures", "tropical-medicine", "infectious-diseases",
    "nutrition", "ethics", "first-aid", "research"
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
    "nutrition", "ethics", "first-aid", "mch", "research"
  ],
  "allied-health": [
    "anatomy", "physiology", "pathology", "pharmacology", "microbiology", "parasitology",
    "community-health", "nutrition", "ethics", "research", "first-aid",
    "emergency", "infectious-diseases", "tropical-medicine"
  ]
};

// Subjects prioritised per program (aligned to UNMEB paper structure)
const SUBJECT_HIGHLIGHT = {
  nursing: [
    "vital-signs", "infection-prevention", "nursing-process",
    "respiratory-nursing", "cardiovascular-nursing"
  ],
  midwifery: [
    "normal-labour", "postnatal-care", "antenatal-care",
    "obstetric-emergencies", "child-health"
  ],
  medicine: [
    "cardiovascular-medicine", "respiratory-medicine", "endocrine",
    "general-surgery", "obstetric-emergencies"
  ],
  "clinical-medicine": [
    "cardiovascular-medicine", "respiratory-medicine",
    "common-childhood-illnesses", "obstetric-emergencies", "basic-procedures"
  ],
  "allied-health": [
    "cell-physiology", "bacteriology", "malnutrition",
    "research-methods", "principles"
  ]
};

export const Program = {
  get() { try { return localStorage.getItem(KEY) || ""; } catch { return ""; } },
  set(id) { try { localStorage.setItem(KEY, id); } catch {} },
  clear() { try { localStorage.removeItem(KEY); } catch {} },
  name(id) { const p = PROGRAMS.find(x => x.id === id); return p ? p.name : ""; },
  categoriesFor(id) { return CATEGORY_MAP[id] || []; },
  highlightedSubjects(id) { return SUBJECT_HIGHLIGHT[id] || []; }
};
