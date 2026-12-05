/* Shared by every page: nav, footer, helpers, copy buttons. */
(() => {
const D = window.VALIANT, C = D.contact, $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const sec = (t, b) => `<div class="wrap sec"><h2 class="h2">${t}</h2>${b}</div>`;
const cards = a => `<div class="grid">${a.map(c => `<article class="card"><h3>${c[0]}</h3><p class="mu">${c[1]}</p></article>`).join("")}</div>`;
const crow = (l, e) => `<div class="crow"><span>${l}</span><a href="mailto:${e}">${e}</a><button class="btn sm" data-copy="${e}">${D.ui.copy[0]}</button></div>`;
window.V = { D, C, $, esc, sec, cards, crow, main: $("#main"), reduce: matchMedia("(prefers-reduced-motion:reduce)").matches };
// Partner wall built from the sponsors found in /sponsors/: highest tier first, tiers with no sponsors are skipped, bigger tiles for higher tiers.
V.wall = (list, head = t => `<h4>${t.name}</h4>`) => D.tiers.map((t, i) => {
  const s = (list || []).filter(x => x.tier === t.id).sort((a, b) => a.name.localeCompare(b.name)); if (!s.length) return "";
  return `<div class="prow">${head(t)}<div class="logos" style="--w:${300 - i * 40}px">${s.map(x => {
    const u = /^https?:\/\//i.test(x.url) ? esc(x.url) : "", img = `<img src="${esc(x.logo)}" alt="${esc(x.name)}" loading="lazy">`, tip = esc(x.about || x.name);
    return u ? `<a class="logo" href="${u}" target="_blank" rel="noopener" title="${tip}">${img}</a>` : `<div class="logo" title="${tip}">${img}</div>`; }).join("")}</div></div>`;
}).join("");

// Sponsors are found automatically: sponsors/1.txt + sponsors/1.png, 2.txt + 2.png, ... (any image type). Checked in batches of 8 until a whole batch is empty.
V.sponsors = (async () => {
  const EXT = ["png", "jpg", "jpeg", "webp", "svg", "gif"], ids = D.tiers.map(t => t.id);
  const findLogo = n => new Promise(res => { let i = 0; const im = new Image(), next = () => { if (i >= EXT.length) return res(null); im.src = `sponsors/${n}.${EXT[i++]}`; }; im.onload = () => res(im.getAttribute("src")); im.onerror = next; next(); });
  const one = async n => {
    try {
      const r = await fetch(`sponsors/${n}.txt`, { cache: "no-cache" }); if (!r.ok) return;
      const t = await r.text(); if (t.trimStart().startsWith("<")) return;   // host sent a web page, not our file
      const cfg = {}; t.split(/\r?\n/).forEach(l => { const i = l.indexOf(":"); if (i > 0 && !l.trim().startsWith("#")) cfg[l.slice(0, i).trim().toLowerCase()] = l.slice(i + 1).trim(); });
      const tier = (cfg.tier || "").toLowerCase().replace(/[\s_]+/g, "-"), logo = await findLogo(n);
      if (!ids.includes(tier) || !logo) { console.warn(`sponsors/${n}.txt skipped: it needs a valid tier and a logo called ${n}.png (or .jpg, .webp, .svg)`); return false; }
      return { name: cfg.name || `Sponsor ${n}`, tier, logo, url: cfg.website || "", about: cfg.about || "" };
    } catch (e) { return; }
  };
  const out = [];
  for (let s = 1; s <= 200; s += 8) { const r = await Promise.all([...Array(8)].map((_, k) => one(s + k))); if (r.every(x => x === undefined)) break; out.push(...r.filter(Boolean)); }
  return out;
})();

// To add or rename a page, edit this list: [file, label, key (matches data-page on <body>)]
const U = D.ui, PAGES = [["index.html", U.nav.home, "home"], ["engineering.html", U.nav.engineering, "engineering"], ["team.html", U.nav.team, "team"], ["sponsors.html", U.nav.sponsors, "sponsors"], ["3d-preview.html", U.nav["3d"], "3d"], ["car-breakdown.html", U.nav.breakdown, "breakdown"]]; V.U = U;
const cur = document.body.dataset.page;
$("#nav").innerHTML = `<div class="wrap nav-in"><a class="brand" href="index.html"><img class="badge-img" src="logo.png" alt="">${U.brand[0]} <b>${U.brand[1]}</b></a>
  <nav id="tabs" aria-label="Pages">${PAGES.map(p => `<a href="${p[0]}"${p[2] === cur ? ' class="on" aria-current="page"' : ""}>${p[1]}</a>`).join("")}</nav></div>`;
$("#foot").innerHTML = `<div class="wrap"><div class="fcols">
  <div><h3>${U.brand.join(" ")}</h3><p class="mu">${esc(D.team.school)}<br>${esc(D.team.tag)}</p></div>
  <div><h4>${U.footer.pages}</h4>${PAGES.map(p => `<a href="${p[0]}">${p[1]}</a>`).join("")}</div>
  <div><h4>${U.footer.contact}</h4><a href="mailto:${C.main}">${C.main}</a><a href="mailto:${C.alt}">${C.alt}</a></div>
  <div><h4>${U.footer.follow}</h4>${D.social.map(s => `<a href="${esc(s.url)}" target="_blank" rel="noopener">${s.name}<span class="mu"> ${s.handle}</span></a>`).join("")}</div></div>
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
