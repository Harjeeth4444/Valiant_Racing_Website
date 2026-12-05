(() => { const { D, C, $, esc, sec, cards, main } = V;
const S = D.ui.sponsors;
main.innerHTML = sec(S.heading, `<p class="lede">${D.spons.intro}</p>${cards(D.spons.why)}
  <h3 class="gap">${S.tiersHeading}</h3>
  <div class="grid">${D.tiers.map(t => `<article class="card edge"><h3>${t.name}</h3><p class="price">${t.price}</p><ul>${t.perks.map(p => `<li>${p}</li>`).join("")}</ul><button class="btn sm" data-tier="${t.id}">${S.enquireBtn}</button></article>`).join("")}</div>
  <p class="mu" style="margin-top:20px">${D.tiersNote}</p>
  <div id="partners"></div>
  <h3 class="gap" id="enquire">${S.formHeading}</h3>
  <form class="card" id="enq" onsubmit="return false">
    <label>${S.labelName}<input id="who" autocomplete="name"></label>
    <label>${S.labelOrg}<input id="org" autocomplete="organization"></label>
    <label>${S.labelTier}<select id="tier">${D.tiers.map(t => `<option value="${t.id}">${t.name} (${t.price})</option>`).join("")}</select></label>
    <label>${S.labelMsg}<textarea id="msg" rows="4" placeholder="${S.msgPlaceholder}"></textarea></label>
    <div class="row" style="margin:0"><a class="btn gold" id="mailto" href="#">${S.draftBtn}</a><button class="btn" type="button" data-copy="${C.main}">${S.copyPrefix} ${C.main}</button></div>
  </form>`);
V.sponsors.then(list => { const w = V.wall(list); if (w) $("#partners").innerHTML = `<h3 class="gap">${S.partnersHeading}</h3>${w}`; });
function draft() {
  const v = id => $("#" + id).value.trim(), tier = D.tiers.find(t => t.id === v("tier")).name;
  const S = D.ui.sponsors, fill = s => s.replaceAll("{tier}", tier).replaceAll("{name}", v("who") || S.nameFallback).replaceAll("{org}", v("org") || S.orgFallback).replaceAll("{msg}", v("msg"));
  $("#mailto").href = `mailto:${C.main}?cc=${C.alt}&subject=${encodeURIComponent(fill(S.emailSubject))}&body=${encodeURIComponent(fill(S.emailBody))}`;
}
$("#enq").addEventListener("input", draft); draft();
document.addEventListener("click", e => { const t = e.target.closest("[data-tier]"); if (t) { $("#tier").value = t.dataset.tier; draft(); $("#enquire").scrollIntoView(); } });
})();
