import { el, toast } from "../ui.js";
import { Calculators } from "../calculators.js";

export async function renderCalculators() {
  const wrap = el("div");
  wrap.innerHTML = `
    <h1>Medical Calculators</h1>
    <div class="disclaimer-box">
      <strong>Educational use only.</strong> All calculations must be verified against an authorised prescription and applicable clinical guidelines. This tool does not prescribe treatment.
    </div>
    <div id="calc-forms"></div>
  `;

  const container = wrap.querySelector("#calc-forms");

  const makeCard = (title, bodyHTML, handler) => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `<h3>${title}</h3>${bodyHTML}<div class="calc-result mt-3" id="res-${title.replace(/\s+/g, "-").toLowerCase()}"></div>`;
    const btn = card.querySelector("button");
    if (btn) btn.addEventListener("click", () => handler(card));
    container.appendChild(card);
  };

  // BMI
  makeCard("BMI Calculator", `
    <label>Weight (kg)<input id="bmi-w" type="number" inputmode="decimal" /></label>
    <label>Height (cm)<input id="bmi-h" type="number" inputmode="decimal" /></label>
    <button class="btn btn--primary btn--block mt-3">Calculate BMI</button>
  `, (card) => {
    try {
      const w = parseFloat(card.querySelector("#bmi-w").value);
      const h = parseFloat(card.querySelector("#bmi-h").value);
      const r = Calculators.bmi(w, h);
      card.querySelector(".calc-result").innerHTML = `<strong>BMI: ${r.value}</strong> — ${r.category}`;
    } catch (e) { toast(e.message); }
  });

  // IV Drip Rate
  makeCard("IV Drip Rate", `
    <label>Volume (mL)<input id="iv-v" type="number" inputmode="decimal" /></label>
    <label>Time (hours)<input id="iv-t" type="number" inputmode="decimal" /></label>
    <label>Drop factor (drops/mL)<input id="iv-d" type="number" inputmode="decimal" value="20" /></label>
    <button class="btn btn--primary btn--block mt-3">Calculate Drip Rate</button>
  `, (card) => {
    try {
      const v = parseFloat(card.querySelector("#iv-v").value);
      const t = parseFloat(card.querySelector("#iv-t").value);
      const d = parseFloat(card.querySelector("#iv-d").value);
      const r = Calculators.ivDripRate(v, t, d);
      card.querySelector(".calc-result").innerHTML = `<strong>${r.dropsPerMin} drops/min</strong><br><span class="muted">${r.formula}</span>`;
    } catch (e) { toast(e.message); }
  });

  // Infusion Rate
  makeCard("Infusion Rate (mL/hour)", `
    <label>Volume (mL)<input id="inf-v" type="number" inputmode="decimal" /></label>
    <label>Time (hours)<input id="inf-t" type="number" inputmode="decimal" /></label>
    <button class="btn btn--primary btn--block mt-3">Calculate Rate</button>
  `, (card) => {
    try {
      const v = parseFloat(card.querySelector("#inf-v").value);
      const t = parseFloat(card.querySelector("#inf-t").value);
      const r = Calculators.infusionRateMlPerHour(v, t);
      card.querySelector(".calc-result").innerHTML = `<strong>${r.mlPerHour} mL/hour</strong><br><span class="muted">${r.formula}</span>`;
    } catch (e) { toast(e.message); }
  });

  // Fluid Balance
  makeCard("Fluid Balance", `
    <label>Total Intake (mL)<input id="fb-in" type="number" inputmode="decimal" /></label>
    <label>Total Output (mL)<input id="fb-out" type="number" inputmode="decimal" /></label>
    <button class="btn btn--primary btn--block mt-3">Calculate Balance</button>
  `, (card) => {
    try {
      const i = parseFloat(card.querySelector("#fb-in").value);
      const o = parseFloat(card.querySelector("#fb-out").value);
      if (isNaN(i) || isNaN(o)) throw new Error("Enter intake and output");
      const r = Calculators.fluidBalance([i], [o]);
      card.querySelector(".calc-result").innerHTML = `<strong>Balance: ${r.balance > 0 ? "+" : ""}${r.balance} mL</strong>`;
    } catch (e) { toast(e.message); }
  });

  // Temperature Conversion
  makeCard("Temperature Conversion", `
    <label>Value<input id="tc-v" type="number" inputmode="decimal" /></label>
    <label>From
      <select id="tc-f"><option value="C">Celsius (°C)</option><option value="F">Fahrenheit (°F)</option></select>
    </label>
    <button class="btn btn--primary btn--block mt-3">Convert</button>
  `, (card) => {
    try {
      const v = parseFloat(card.querySelector("#tc-v").value);
      const f = card.querySelector("#tc-f").value;
      if (isNaN(v)) throw new Error("Enter value");
      const r = Calculators.temperatureConvert(v, f);
      card.querySelector(".calc-result").innerHTML = `<strong>${r.value} ${r.unit}</strong>`;
    } catch (e) { toast(e.message); }
  });

  // EDD Naegele
  makeCard("Estimated Due Date (Naegele's Rule)", `
    <label>First day of Last Menstrual Period<input id="edd-lmp" type="date" /></label>
    <button class="btn btn--primary btn--block mt-3">Calculate EDD</button>
  `, (card) => {
    try {
      const r = Calculators.eddNaegele(card.querySelector("#edd-lmp").value);
      card.querySelector(".calc-result").innerHTML = `<strong>EDD: ${r.edd}</strong>`;
    } catch (e) { toast(e.message); }
  });

  // Gestational Age
  makeCard("Gestational Age", `
    <label>First day of LMP<input id="ga-lmp" type="date" /></label>
    <button class="btn btn--primary btn--block mt-3">Calculate Gestational Age</button>
  `, (card) => {
    try {
      const r = Calculators.gestationalAge(card.querySelector("#ga-lmp").value);
      card.querySelector(".calc-result").innerHTML = `<strong>${r.weeks} weeks ${r.days} days</strong>`;
    } catch (e) { toast(e.message); }
  });

  // APGAR
  makeCard("APGAR Scoring", `
    <p class="muted">Enter 0–2 for each: Appearance, Pulse, Grimace, Activity, Respiration.</p>
    <div class="grid-2">
      <label>Appearance<input id="ap-a" type="number" min="0" max="2" inputmode="numeric" /></label>
      <label>Pulse<input id="ap-p" type="number" min="0" max="2" inputmode="numeric" /></label>
      <label>Grimace<input id="ap-g" type="number" min="0" max="2" inputmode="numeric" /></label>
      <label>Activity<input id="ap-ac" type="number" min="0" max="2" inputmode="numeric" /></label>
      <label>Respiration<input id="ap-r" type="number" min="0" max="2" inputmode="numeric" /></label>
    </div>
    <button class="btn btn--primary btn--block mt-3">Calculate APGAR</button>
  `, (card) => {
    try {
      const scores = ["#ap-a", "#ap-p", "#ap-g", "#ap-ac", "#ap-r"].map(s => parseInt(card.querySelector(s).value));
      const r = Calculators.apgar(scores);
      card.querySelector(".calc-result").innerHTML = `<strong>Score: ${r.total}/10</strong> — ${r.interpretation}`;
    } catch (e) { toast(e.message); }
  });

  // Paediatric Maintenance Fluids
  makeCard("Paediatric Maintenance Fluids (Holliday-Segar)", `
    <label>Weight (kg)<input id="pf-w" type="number" inputmode="decimal" /></label>
    <button class="btn btn--primary btn--block mt-3">Calculate Maintenance Fluids</button>
  `, (card) => {
    try {
      const w = parseFloat(card.querySelector("#pf-w").value);
      const r = Calculators.paediatricMaintenanceFluids(w);
      card.querySelector(".calc-result").innerHTML = `<strong>${r.mlPerDay} mL/day</strong> (${r.mlPerHour} mL/hour)`;
    } catch (e) { toast(e.message); }
  });

  // Weight-based dose
  makeCard("Weight-based Dose Calculator", `
    <label>Dose per kg (units)<input id="wd-dose" type="number" inputmode="decimal" /></label>
    <label>Weight (kg)<input id="wd-w" type="number" inputmode="decimal" /></label>
    <button class="btn btn--primary btn--block mt-3">Calculate Total Dose</button>
  `, (card) => {
    try {
      const d = parseFloat(card.querySelector("#wd-dose").value);
      const w = parseFloat(card.querySelector("#wd-w").value);
      const r = Calculators.weightBasedDose(d, w);
      card.querySelector(".calc-result").innerHTML = `<strong>Total: ${r.totalDose}</strong><br><span class="muted">Verify against authorised prescription.</span>`;
    } catch (e) { toast(e.message); }
  });

  return wrap;
}
