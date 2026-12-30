const KEY = "sh-program";

export const PROGRAMS = [
  { id: "nursing", name: "Nursing", icon: "🧑‍⚕️", desc: "Certificate, Diploma & BSc Nursing" },
  { id: "midwifery", name: "Midwifery", icon: "🤱", desc: "Midwifery & Maternal Health" },
  { id: "medicine", name: "Medicine", icon: "🩺", desc: "MBChB / Medical Student" },
  { id: "clinical-medicine", name: "Clinical Medicine", icon: "💉", desc: "Clinical Officers" },
  { id: "allied-health", name: "Allied Health", icon: "🧪", desc: "Lab, Pharmacy, Public Health" }
];

// Which categories belong to each program
const CATEGORY_MAP = {
  nursing: [
    "nursing-fundamentals", "medical-surgical-nursing", "anatomy", "physiology",
    "pathology", "pharmacology", "microbiology", "parasitology", "internal-medicine",
    "surgery", "paediatrics", "obgyn", "community-health", "mental-health",
    "emergency", "mch", "clinical-procedures", "tropical-medicine",
    "infectious-diseases", "nutrition", "ethics", "research", "first-aid"
  ],
  midwifery: [
    "midwifery", "obgyn", "mch", "nursing-fundamentals", "anatomy", "physiology",
    "pharmacology", "microbiology", "parasitology", "internal-medicine", "paediatrics",
    "community-health", "emergency", "clinical-procedures", "tropical-medicine",
    "infectious-diseases", "nutrition", "ethics", "first-aid"
  ],
  medicine: [
    "anatomy", "physiology", "pathology", "pharmacology", "microbiology", "parasitology",
    "internal-medicine", "surgery", "paediatrics", "obgyn", "community-health",
    "mental-health", "emergency", "clinical-procedures", "tropical-medicine",
    "infectious-diseases", "nutrition", "ethics", "research", "first-aid"
  ],
  "clinical-medicine": [
    "anatomy", "physiology", "pathology", "pharmacology", "microbiology", "parasitology",
    "internal-medicine", "surgery", "paediatrics", "obgyn", "community-health",
    "mental-health", "emergency", "clinical-procedures", "tropical-medicine",
    "infectious-diseases", "nutrition", "ethics", "first-aid", "mch",
    "nursing-fundamentals", "medical-surgical-nursing"
  ],
  "allied-health": [
    "anatomy", "physiology", "pathology", "pharmacology", "microbiology", "parasitology",
    "community-health", "nutrition", "ethics", "research", "first-aid",
    "emergency", "infectious-diseases", "tropical-medicine"
  ]
};

export const Program = {
  get() {
    try { return localStorage.getItem(KEY) || ""; } catch { return ""; }
  },
  set(id) {
    try { localStorage.setItem(KEY, id); } catch {}
  },
  clear() {
    try { localStorage.removeItem(KEY); } catch {}
  },
  name(id) {
    const p = PROGRAMS.find(x => x.id === id);
    return p ? p.name : "";
  },
  categoriesFor(id) {
    return CATEGORY_MAP[id] || [];
  }
};
