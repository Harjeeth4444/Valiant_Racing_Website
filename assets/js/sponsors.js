(() => { const { D, C, $, esc, sec, cards, main } = V;
main.innerHTML = sec("Sponsor Valiant Racing", `<p class="lede">${D.spons.intro}</p>${cards(D.spons.why)}
  <h3 class="gap">Sponsorship tiers</h3>
  <div class="grid">${D.tiers.map(t => `<article class="card edge"><h3>${t.name}</h3><p class="role">${t.slots} ${t.slots > 1 ? "places" : "place"} available</p><ul>${t.perks.map(p => `<li>${p}</li>`).join("")}</ul><button class="btn sm" data-tier="${t.id}">Enquire about this tier</button></article>`).join("")}</div>
  <h3 class="gap">Our partners</h3>
  ${D.tiers.map(t => { const s = D.sponsors.filter(x => x.tier === t.id), open = Math.max(0, t.slots - s.length);
    return `<div class="prow"><h4>${t.name}</h4><div class="logos">${s.map(x => `<a class="logo" ${x.url ? `href="${esc(x.url)}" target="_blank" rel="noopener"` : ""}>${x.logo ? `<img src="${esc(x.logo)}" alt="${esc(x.name)}" loading="lazy">` : esc(x.name)}</a>`).join("")}${Array(open).fill(`<a class="logo slot" href="#enquire">Your logo here</a>`).join("")}</div></div>`; }).join("")}
  <h3 class="gap" id="enquire">Start a conversation</h3>
  <form class="card" id="enq" onsubmit="return false">
    <label>Your name<input id="who" autocomplete="name"></label>
    <label>Organisation<input id="org" autocomplete="organization"></label>
    <label>Tier<select id="tier">${D.tiers.map(t => `<option value="${t.id}">${t.name}</option>`).join("")}</select></label>
    <label>Message<textarea id="msg" rows="4" placeholder="Tell us about your business and what you would like from a partnership."></textarea></label>
    <div class="row" style="margin:0"><a class="btn gold" id="mailto" href="#">Open email draft</a><button class="btn" type="button" data-copy="${C.main}">Copy ${C.main}</button></div>
  </form>`);
function draft() {
  const v = id => $("#" + id).value.trim(), tier = D.tiers.find(t => t.id === v("tier")).name;
  const body = `Hello Valiant Racing,\n\nI'm ${v("who") || "[name]"} from ${v("org") || "[organisation]"} and I would like to discuss the ${tier} sponsorship.\n\n${v("msg")}\n\nKind regards,\n${v("who")}`;
  $("#mailto").href = `mailto:${C.main}?cc=${C.alt}&subject=${encodeURIComponent("Sponsorship enquiry: " + tier)}&body=${encodeURIComponent(body)}`;
}
$("#enq").addEventListener("input", draft); draft();
document.addEventListener("click", e => { const t = e.target.closest("[data-tier]"); if (t) { $("#tier").value = t.dataset.tier; draft(); $("#enquire").scrollIntoView(); } });
})();
