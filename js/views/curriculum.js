import { el } from "../ui.js";
import { Program } from "../program.js";

async function loadCurriculum() {
  const res = await fetch("./data/curriculum/nursing-cert.json");
  return res.json();
}

export async function renderCurriculum() {
  const wrap = el("div");
  const data = await loadCurriculum();

  wrap.innerHTML = `
    <h1>Certificate in Nursing</h1>
    <p class="muted">Official UNMEB-aligned curriculum structure. Tap any subtopic to read notes.</p>
    <div id="curriculum-tree"></div>
  `;
  const tree = wrap.querySelector("#curriculum-tree");

  data.years.forEach(y => {
    const yCard = document.createElement("div");
    yCard.className = "card";
    yCard.innerHTML = `<h2>Year ${y.year}</h2>`;
    y.semesters.forEach(s => {
      const sTitle = document.createElement("h3");
      sTitle.textContent = `Semester ${s.semester}`;
      yCard.appendChild(sTitle);

      s.modules.forEach(m => {
        const mCard = document.createElement("div");
        mCard.className = "card";
        mCard.style.borderLeft = "4px solid var(--teal)";
        mCard.innerHTML = `<div style="font-size:0.75rem;font-weight:700;color:var(--teal);">${m.code}</div><div style="font-weight:700;">${m.title}</div>`;
        if (m.sections && m.sections.length) {
          m.sections.forEach(sec => {
            const secDiv = document.createElement("div");
            secDiv.style.marginTop = "10px";
            secDiv.innerHTML = `<div style="font-weight:600;color:var(--navy);margin-bottom:6px;">${sec.name}</div>`;
            const pillRow = document.createElement("div");
            pillRow.className = "pill-row";
            (sec.subtopics || []).forEach(st => {
              const a = document.createElement("a");
              a.className = "pill";
              a.href = `#/topic/${st}`;
              a.textContent = st.replace(/-/g, " ").replace(/\b\w/g, c => c.toUpperCase());
              pillRow.appendChild(a);
            });
            secDiv.appendChild(pillRow);
            mCard.appendChild(secDiv);
          });
        } else {
          const note = document.createElement("p");
          note.className = "muted";
          note.style.fontSize = "0.8rem";
          note.textContent = "Practical module — supervised training at school/clinical site.";
          mCard.appendChild(note);
        }
        yCard.appendChild(mCard);
      });
    });
    tree.appendChild(yCard);
  });

  return wrap;
}
