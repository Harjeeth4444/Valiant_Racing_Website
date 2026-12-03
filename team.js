(() => { const { D, C, esc, sec, cards, crow, main } = V;
main.innerHTML = sec("Our team", `<div class="grid">${D.members.map(m => `<article class="card edge"><div class="ini">${esc(m.name.split(" ").map(w => w[0]).join(""))}</div><h3>${esc(m.name)}</h3><p class="role">${esc(m.role)}</p><p class="mu">${m.bio}</p></article>`).join("")}</div>
  <h3 class="gap">How we run the project</h3>${cards(D.ops)}
  <h3 class="gap">Contact us</h3><div class="card contact">${crow("Main", C.main)}${crow("Alternative", C.alt)}</div>`);
})();
