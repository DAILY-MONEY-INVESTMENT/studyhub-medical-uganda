export const Calculators = {
  bmi(weightKg, heightCm) {
    if (!weightKg || !heightCm) throw new Error("Enter weight and height");
    const h = heightCm / 100;
    const bmi = weightKg / (h * h);
    let category = "Normal";
    if (bmi < 18.5) category = "Underweight";
    else if (bmi >= 25 && bmi < 30) category = "Overweight";
    else if (bmi >= 30) category = "Obese";
    return { value: +bmi.toFixed(1), category };
  },

  ivDripRate(volumeMl, timeHours, dropFactor) {
    if (!volumeMl || !timeHours || !dropFactor) throw new Error("Enter volume, time, and drop factor");
    const rate = (volumeMl * dropFactor) / (timeHours * 60);
    return { dropsPerMin: Math.round(rate), formula: "(Volume × Drop Factor) ÷ (Time in minutes)" };
  },

  infusionRateMlPerHour(volumeMl, timeHours) {
    if (!volumeMl || !timeHours) throw new Error("Enter volume and time");
    return { mlPerHour: +(volumeMl / timeHours).toFixed(1), formula: "Volume ÷ Time (hours)" };
  },

  fluidBalance(inputs, outputs) {
    const totalIn = inputs.reduce((a, b) => a + b, 0);
    const totalOut = outputs.reduce((a, b) => a + b, 0);
    return { totalIn, totalOut, balance: totalIn - totalOut };
  },

  temperatureConvert(value, from) {
    if (from === "C") return { value: +(value * 9 / 5 + 32).toFixed(1), unit: "°F" };
    return { value: +((value - 32) * 5 / 9).toFixed(1), unit: "°C" };
  },

  eddNaegele(lmpDateStr) {
    if (!lmpDateStr) throw new Error("Enter LMP date");
    const lmp = new Date(lmpDateStr);
    if (isNaN(lmp)) throw new Error("Invalid date");
    const edd = new Date(lmp);
    edd.setMonth(edd.getMonth() + 9);
    edd.setDate(edd.getDate() + 7);
    return { edd: edd.toISOString().slice(0, 10) };
  },

  gestationalAge(lmpDateStr, todayStr) {
    if (!lmpDateStr) throw new Error("Enter LMP date");
    const lmp = new Date(lmpDateStr);
    const today = todayStr ? new Date(todayStr) : new Date();
    if (isNaN(lmp) || isNaN(today)) throw new Error("Invalid date");
    const diffDays = Math.floor((today - lmp) / 86400000);
    const weeks = Math.floor(diffDays / 7);
    const days = diffDays % 7;
    return { weeks, days, totalDays: diffDays };
  },

  apgar(scores) {
    if (scores.length !== 5 || scores.some(s => s < 0 || s > 2)) {
      throw new Error("APGAR requires 5 scores, each 0–2");
    }
    const total = scores.reduce((a, b) => a + b, 0);
    let interpretation = "Normal (7–10)";
    if (total <= 3) interpretation = "Severely depressed (0–3)";
    else if (total <= 6) interpretation = "Moderately depressed (4–6)";
    return { total, interpretation };
  },

  paediatricMaintenanceFluids(weightKg) {
    if (!weightKg || weightKg <= 0) throw new Error("Enter valid weight");
    // Holliday-Segar
    let mlPerDay;
    if (weightKg <= 10) mlPerDay = weightKg * 100;
    else if (weightKg <= 20) mlPerDay = 1000 + (weightKg - 10) * 50;
    else mlPerDay = 1500 + (weightKg - 20) * 20;
    return { mlPerDay: Math.round(mlPerDay), mlPerHour: Math.round(mlPerDay / 24) };
  },

  weightBasedDose(dosePerKg, weightKg) {
    if (!dosePerKg || !weightKg) throw new Error("Enter dose per kg and weight");
    return { totalDose: +(dosePerKg * weightKg).toFixed(2) };
  }
};
