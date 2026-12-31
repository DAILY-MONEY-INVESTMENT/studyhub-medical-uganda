import { el } from "../ui.js";
export async function renderMore() {
  const wrap = el("div");
  wrap.innerHTML = `
    <h1>More</h1>
    <a href="#/curriculum" class="list-item"><div class="list-item__main"><div class="list-item__icon">🎓</div><div><div class="list-item__title">Curriculum (Certificate in Nursing)</div><div class="list-item__meta">Full UNMEB modules <a href="#/search" class="list-item"> subtopics</div></div></div><span>›</span></a>
    <a href="#/search" class="list-item"><div class="list-item__main"><div class="list-item__icon">🔎</div><div><div class="list-item__title">Global Search</div><div class="list-item__meta">Topics, drugs, procedures, cases</div></div></div><span>›</span></a>
    <a href="#/progress" class="list-item"><div class="list-item__main"><div class="list-item__icon">📊</div><div><div class="list-item__title">My Progress</div><div class="list-item__meta">Stats, history, bookmarks</div></div></div><span>›</span></a>
    <a href="#/pharmacology" class="list-item"><div class="list-item__main"><div class="list-item__icon">💊</div><div><div class="list-item__title">Pharmacology Database</div><div class="list-item__meta">Search medicines and classes</div></div></div><span>›</span></a>
    <a href="#/cases" class="list-item"><div class="list-item__main"><div class="list-item__icon">🩺</div><div><div class="list-item__title">Clinical Case Simulator</div><div class="list-item__meta">Practice decision-making</div></div></div><span>›</span></a>
    <a href="#/procedures" class="list-item"><div class="list-item__main"><div class="list-item__icon">💉</div><div><div class="list-item__title">Medical Procedures</div><div class="list-item__meta">Step-by-step guides</div></div></div><span>›</span></a>
    <a href="#/documentation" class="list-item"><div class="list-item__main"><div class="list-item__icon">📝</div><div><div class="list-item__title">Nursing Documentation</div><div class="list-item__meta">SOAP, care plans, handover</div></div></div><span>›</span></a>
    <a href="#/dictionary" class="list-item"><div class="list-item__main"><div class="list-item__icon">📖</div><div><div class="list-item__title">Medical Dictionary</div><div class="list-item__meta">Terms, prefixes, suffixes</div></div></div><span>›</span></a>

    <h2 class="mt-4">Information</h2>
    <a href="#/page/about" class="list-item"><div class="list-item__main"><div class="list-item__icon">ℹ️</div><div><div class="list-item__title">About</div></div></div><span>›</span></a>
    <a href="#/page/privacy" class="list-item"><div class="list-item__main"><div class="list-item__icon">🔒</div><div><div class="list-item__title">Privacy Policy</div></div></div><span>›</span></a>
    <a href="#/page/disclaimer" class="list-item"><div class="list-item__main"><div class="list-item__icon">⚠️</div><div><div class="list-item__title">Educational Disclaimer</div></div></div><span>›</span></a>
    <a href="#/page/terms" class="list-item"><div class="list-item__main"><div class="list-item__icon">📜</div><div><div class="list-item__title">Terms & Conditions</div></div></div><span>›</span></a>
    <a href="#/page/contact" class="list-item"><div class="list-item__main"><div class="list-item__icon">✉️</div><div><div class="list-item__title">Contact</div></div></div><span>›</span></a>
  `;
  return wrap;
}
