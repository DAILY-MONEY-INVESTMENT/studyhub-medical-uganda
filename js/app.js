import { Router } from "./router.js";
import { Theme } from "./theme.js";
import { Offline } from "./offline.js";
import { renderDashboard } from "./views/dashboard.js";
import { renderLibrary, renderCategory, renderTopic } from "./views/library.js";
import { renderQuiz } from "./views/quiz.js";
import { renderCalculators } from "./views/calculators.js";
import { renderPharmacology } from "./views/pharmacology.js";
import { renderCases } from "./views/cases.js";
import { renderProcedures } from "./views/procedures.js";
import { renderDocumentation } from "./views/documentation.js";
import { renderDictionary } from "./views/dictionary.js";
import { renderSearch } from "./views/search.js";
import { renderProgress } from "./views/progress.js";
import { renderPage } from "./views/pages.js";
import { renderMore } from "./views/more.js";
import { renderCurriculum } from "./views/curriculum.js";

Theme.init();
Offline.init();

const router = new Router({
  dashboard: renderDashboard,
  library: async (param) => (param ? renderCategory(param) : renderLibrary()),
  topic: renderTopic,
  quiz: renderQuiz,
  calculators: renderCalculators,
  pharmacology: renderPharmacology,
  cases: renderCases,
  procedures: renderProcedures,
  documentation: renderDocumentation,
  dictionary: renderDictionary,
  search: renderSearch,
  progress: renderProgress,
  page: renderPage,
  curriculum: renderCurriculum,
  more: renderMore
});

import { secureExternalLinks } from "./security.js";
window.addEventListener("hashchange", secureExternalLinks);
import { initInstallPrompt } from "./install-prompt.js";
initInstallPrompt();
router.start("#/dashboard");
