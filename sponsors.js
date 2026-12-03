(() => { const { D, C, $, esc, sec, cards, main } = V;
main.innerHTML = sec(D.ui.sponsors.heading, `<p class="lede">${D.spons.intro}</p>${cards(D.spons.why)}
  <h3 class="gap">${D.ui.sponsors.tiersHeading}</h3>
  <div class="grid">${D.tiers.map(t => `<article class="card edge"><h3>${t.name}</h3><p class="role">${t.slots} ${t.slots > 1 ? D.ui.sponsors.manyPlaces : D.ui.sponsors.onePlace}</p><ul>${t.perks.map(p => `<li>${p}</li>`).join("")}</ul><button class="btn sm" data-tier="${t.id}">${D.ui.sponsors.enquireBtn}</button></article>`).join("")}</div>
  <h3 class="gap">${D.ui.sponsors.partnersHeading}</h3>
  ${D.tiers.map(t => { const s = D.sponsors.filter(x => x.tier === t.id), open = Math.max(0, t.slots - s.length);
    return `<div class="prow"><h4>${t.name}</h4><div class="logos">${s.map(x => `<a class="logo" ${x.url ? `href="${esc(x.url)}" target="_blank" rel="noopener"` : ""}>${x.logo ? `<img src="${esc(x.logo)}" alt="${esc(x.name)}" loading="lazy">` : esc(x.name)}</a>`).join("")}${Array(open).fill(`<a class="logo slot" href="#enquire">${D.ui.sponsors.emptySlot}</a>`).join("")}</div></div>`; }).join("")}
  <h3 class="gap" id="enquire">${D.ui.sponsors.formHeading}</h3>
  <form class="card" id="enq" onsubmit="return false">
    <label>${D.ui.sponsors.labelName}<input id="who" autocomplete="name"></label>
    <label>${D.ui.sponsors.labelOrg}<input id="org" autocomplete="organization"></label>
    <label>${D.ui.sponsors.labelTier}<select id="tier">${D.tiers.map(t => `<option value="${t.id}">${t.name}</option>`).join("")}</select></label>
    <label>${D.ui.sponsors.labelMsg}<textarea id="msg" rows="4" placeholder="${D.ui.sponsors.msgPlaceholder}"></textarea></label>
    <div class="row" style="margin:0"><a class="btn gold" id="mailto" href="#">${D.ui.sponsors.draftBtn}</a><button class="btn" type="button" data-copy="${C.main}">${D.ui.sponsors.copyPrefix} ${C.main}</button></div>
  </form>`);
function draft() {
  const v = id => $("#" + id).value.trim(), tier = D.tiers.find(t => t.id === v("tier")).name;
  const S = D.ui.sponsors, fill = s => s.replaceAll("{tier}", tier).replaceAll("{name}", v("who") || S.nameFallback).replaceAll("{org}", v("org") || S.orgFallback).replaceAll("{msg}", v("msg"));
  $("#mailto").href = `mailto:${C.main}?cc=${C.alt}&subject=${encodeURIComponent(fill(S.emailSubject))}&body=${encodeURIComponent(fill(S.emailBody))}`;
}
$("#enq").addEventListener("input", draft); draft();
document.addEventListener("click", e => { const t = e.target.closest("[data-tier]"); if (t) { $("#tier").value = t.dataset.tier; draft(); $("#enquire").scrollIntoView(); } });
})();
