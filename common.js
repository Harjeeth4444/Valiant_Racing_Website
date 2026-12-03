/* Shared by every page: nav, footer, helpers, copy buttons. */
(() => {
const D = window.VALIANT, C = D.contact, $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const sec = (t, b) => `<div class="wrap sec"><h2 class="h2">${t}</h2>${b}</div>`;
const cards = a => `<div class="grid">${a.map(c => `<article class="card"><h3>${c[0]}</h3><p class="mu">${c[1]}</p></article>`).join("")}</div>`;
const crow = (l, e) => `<div class="crow"><span>${l}</span><a href="mailto:${e}">${e}</a><button class="btn sm" data-copy="${e}">Copy</button></div>`;
window.V = { D, C, $, esc, sec, cards, crow, main: $("#main"), reduce: matchMedia("(prefers-reduced-motion:reduce)").matches };

// To add or rename a page, edit this list: [file, label, key (matches data-page on <body>)]
const PAGES = [["index.html", "Home", "home"], ["engineering.html", "Engineering", "engineering"], ["team.html", "Team", "team"], ["sponsors.html", "Sponsors", "sponsors"], ["3d-preview.html", "3D Preview", "3d"], ["car-breakdown.html", "Car Breakdown", "breakdown"]];
const cur = document.body.dataset.page;
$("#nav").innerHTML = `<div class="wrap nav-in"><a class="brand" href="index.html"><i class="badge"></i>VALIANT <b>RACING</b></a>
  <nav id="tabs" aria-label="Pages">${PAGES.map(p => `<a href="${p[0]}"${p[2] === cur ? ' class="on" aria-current="page"' : ""}>${p[1]}</a>`).join("")}</nav></div>`;
$("#foot").innerHTML = `<div class="wrap"><div class="fcols">
  <div><h3>VALIANT RACING</h3><p class="mu">${esc(D.team.school)}<br>${esc(D.team.tag)}</p></div>
  <div><h4>Pages</h4>${PAGES.map(p => `<a href="${p[0]}">${p[1]}</a>`).join("")}</div>
  <div><h4>Contact</h4><a href="mailto:${C.main}">${C.main}</a><a href="mailto:${C.alt}">${C.alt}</a></div></div>
  <p class="fine">Valiant Racing is a student team competing in STEM Racing UK. STEM Racing, F1 and related marks belong to their respective owners.</p></div>`;
document.addEventListener("click", e => {
  const c = e.target.closest("[data-copy]"); if (!c) return;
  const old = c.textContent, done = () => { c.textContent = "Copied"; setTimeout(() => c.textContent = old, 1500); };
  (navigator.clipboard ? navigator.clipboard.writeText(c.dataset.copy).then(done) : Promise.reject()).catch(() => prompt("Copy this email:", c.dataset.copy));
});
})();
