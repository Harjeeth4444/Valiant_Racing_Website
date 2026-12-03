(() => { const { D, C, esc, sec, cards, crow, main } = V;
main.innerHTML = sec(D.ui.team.heading, `<div class="grid">${D.members.map(m => `<article class="card edge"><div class="ini">${esc(m.name.split(" ").map(w => w[0]).join(""))}</div><h3>${esc(m.name)}</h3><p class="role">${esc(m.role)}</p><p class="mu">${m.bio}</p></article>`).join("")}</div>
  <h3 class="gap">${D.ui.team.opsHeading}</h3>${cards(D.ops)}
  <h3 class="gap">${D.ui.team.contactHeading}</h3><div class="card contact">${crow(D.ui.team.mainLabel, C.main)}${crow(D.ui.team.altLabel, C.alt)}</div>`);
})();
