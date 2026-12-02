(() => { const { D, esc, sec, cards, main } = V;
main.innerHTML = `<div class="hero"><i class="slash"></i><div class="wrap">
  <p class="mu">${esc(D.team.school)}</p><h1>${esc(D.team.name)}</h1><p class="lede">${D.team.pitch}</p>
  <div class="row"><a class="btn gold" href="3d-preview.html">Explore the car in 3D</a><a class="btn" href="sponsors.html">Partner with us</a></div></div></div>
  <div class="metrics">${D.metrics.map(m => `<div><strong>${esc(m[0])}</strong><span>${esc(m[1])}</span></div>`).join("")}</div>
  ${sec("What is STEM Racing?", `<p class="lede">${D.about.intro}</p>${cards(D.about.pillars)}`)}
  ${sec("Explore", `<div class="grid">${D.links.map(l => `<a class="card edge link" href="${l[0]}"><h3>${l[1]}</h3><p class="mu">${l[2]}</p></a>`).join("")}</div>`)}`;
})();
