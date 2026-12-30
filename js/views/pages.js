import { el } from "../ui.js";

const CONTENT = {
  about: {
    title: "About StudyHub Medical Uganda",
    html: `
      <p><strong>Learn medicine. Master clinical skills. Save lives.</strong></p>
      <p>StudyHub Medical Uganda is a free educational platform targeting nursing, midwifery, clinical medicine, medical and allied health students, plus practising health workers.</p>
      <p>Designed offline-first for low-cost Android devices and slow internet connections.</p>
      <p>Core modules: medical library, interactive quizzes, clinical case simulations, medical calculators, pharmacology database, procedures, documentation templates, terminology dictionary and progress tracking.</p>
      <p>Content is referenced to authoritative sources where available. Content marked "needs-medical-review" requires verification.</p>
    `
  },
  privacy: {
    title: "Privacy Policy",
    html: `
      <p>All study progress, bookmarks, quiz results and documentation templates are stored <strong>only on your device</strong>.</p>
      <p>We do not collect names, emails, phone numbers, patient information or location data in this version. Do not enter real patient identifiable information in the templates.</p>
      <p>No third-party analytics or advertising is currently active. This policy will be updated if they are added.</p>
    `
  },
  disclaimer: {
    title: "Educational Disclaimer",
    html: `
      <p><strong>StudyHub Medical Uganda is an educational platform only.</strong></p>
      <p>It does not provide medical advice, diagnosis, prescribing or treatment for real patients.</p>
      <p>Always verify against current <strong>Uganda Clinical Guidelines</strong>, institutional protocols and an authorised prescription before any clinical action.</p>
      <p>Students and healthcare workers remain responsible for their professional decisions and must follow local regulations, supervision requirements and scope of practice.</p>
    `
  },
  terms: {
    title: "Terms and Conditions",
    html: `
      <p>Use of StudyHub Medical Uganda is at your own discretion as a learning tool.</p>
      <p>Content is provided "as is" for education. We make no guarantee of clinical suitability for any particular patient or setting.</p>
      <p>You agree not to misuse the platform, attempt unauthorised access, or use it as a substitute for professional clinical judgment.</p>
      <p>Content review status is shown on topics. Items marked "needs-medical-review" require verification against current guidelines.</p>
    `
  },
  contact: {
    title: "Contact",
    html: `
      <p>For feedback, corrections, medical review requests or partnership:</p>
      <p><strong>Email:</strong> Replace with your official contact email before going live.</p>
      <p>Please do not send real patient identifiable information.</p>
    `
  }
};

export async function renderPage(pageId) {
  const wrap = el("div");
  const c = CONTENT[pageId];
  if (!c) {
    wrap.innerHTML = `<a class="back-link" href="#/more">‹ Back</a><div class="card"><p>Page not found.</p></div>`;
    return wrap;
  }
  wrap.innerHTML = `
    <a class="back-link" href="#/more">‹ Back to More</a>
    <h1>${c.title}</h1>
    <div class="card">${c.html}</div>
  `;
  return wrap;
}
