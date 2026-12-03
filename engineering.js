(() => { const { D, sec, main } = V;
main.innerHTML = sec(D.ui.engineering.heading, `<p class="lede">${D.eng.intro}</p>
  ${D.eng.steps.map(s => `<article class="card edge step"><div><h3>${s.title}</h3><p class="tool">${s.tool}</p></div><div><p>${s.text}</p>${s.points.length ? `<ul>${s.points.map(p => `<li>${p}</li>`).join("")}</ul>` : ""}</div></article>`).join("")}
  <h3 class="gap">${D.ui.engineering.trackerHeading}</h3><p class="mu">${D.eng.tableNote}</p>
  <div class="tw"><table><thead><tr>${D.eng.cols.map(c => `<th>${c}</th>`).join("")}</tr></thead>
  <tbody>${D.eng.rows.map(r => `<tr>${r.map((c, i) => i ? `<td>${c}</td>` : `<th scope="row">${c}</th>`).join("")}</tr>`).join("")}</tbody></table></div>`);
})();
