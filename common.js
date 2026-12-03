/* Shared by every page: nav, footer, helpers, copy buttons. */
(() => {
const D = window.VALIANT, C = D.contact, $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const sec = (t, b) => `<div class="wrap sec"><h2 class="h2">${t}</h2>${b}</div>`;
const cards = a => `<div class="grid">${a.map(c => `<article class="card"><h3>${c[0]}</h3><p class="mu">${c[1]}</p></article>`).join("")}</div>`;
const crow = (l, e) => `<div class="crow"><span>${l}</span><a href="mailto:${e}">${e}</a><button class="btn sm" data-copy="${e}">${D.ui.copy[0]}</button></div>`;
window.V = { D, C, $, esc, sec, cards, crow, main: $("#main"), reduce: matchMedia("(prefers-reduced-motion:reduce)").matches };

// To add or rename a page, edit this list: [file, label, key (matches data-page on <body>)]
const U = D.ui, PAGES = [["index.html", U.nav.home, "home"], ["engineering.html", U.nav.engineering, "engineering"], ["team.html", U.nav.team, "team"], ["sponsors.html", U.nav.sponsors, "sponsors"], ["3d-preview.html", U.nav["3d"], "3d"], ["car-breakdown.html", U.nav.breakdown, "breakdown"]]; V.U = U;
const cur = document.body.dataset.page;
$("#nav").innerHTML = `<div class="wrap nav-in"><a class="brand" href="index.html"><img class="badge-img" src="logo.png" alt="">${U.brand[0]} <b>${U.brand[1]}</b></a>
  <nav id="tabs" aria-label="Pages">${PAGES.map(p => `<a href="${p[0]}"${p[2] === cur ? ' class="on" aria-current="page"' : ""}>${p[1]}</a>`).join("")}</nav></div>`;
$("#foot").innerHTML = `<div class="wrap"><div class="fcols">
  <div><h3>${U.brand.join(" ")}</h3><p class="mu">${esc(D.team.school)}<br>${esc(D.team.tag)}</p></div>
  <div><h4>${U.footer.pages}</h4>${PAGES.map(p => `<a href="${p[0]}">${p[1]}</a>`).join("")}</div>
  <div><h4>${U.footer.contact}</h4><a href="mailto:${C.main}">${C.main}</a><a href="mailto:${C.alt}">${C.alt}</a></div></div>
  <p class="fine">${U.footer.fine}</p></div>`;
document.addEventListener("click", e => {
  const c = e.target.closest("[data-copy]"); if (!c) return;
  const old = c.textContent, done = () => { c.textContent = D.ui.copy[1]; setTimeout(() => c.textContent = old, 1500); };
  (navigator.clipboard ? navigator.clipboard.writeText(c.dataset.copy).then(done) : Promise.reject()).catch(() => prompt(D.ui.copyPrompt, c.dataset.copy));
});
// Pages with fixed HTML (3D Preview, Car Breakdown) get their words from text.js via data-t="path"
document.title = `${U.titles[cur] || ""} | ${D.team.name}`;
document.querySelectorAll("[data-t]").forEach(e => { const v = e.dataset.t.split(".").reduce((o, k) => o && o[k], U); if (v != null) e.innerHTML = v; });
})();
