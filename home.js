(() => { const { D, esc, sec, cards, main } = V;
main.innerHTML = `<div class="hero"><div class="emblem"><div class="ring"></div><div class="tilt"><img src="logo.png" alt="${D.ui.home.logoAlt}"><i class="shine"></i></div></div><div class="wrap">
  <p class="mu">${esc(D.team.school)}</p><h1>${esc(D.team.name)}</h1><p class="lede">${D.team.pitch}</p>
  <div class="row"><a class="btn gold" href="3d-preview.html">${D.ui.home.cta1}</a><a class="btn" href="sponsors.html">${D.ui.home.cta2}</a></div></div></div>
  <div class="metrics">${D.metrics.map(m => `<div><strong>${esc(m[0])}</strong><span>${esc(m[1])}</span></div>`).join("")}</div>
  ${sec(D.ui.home.aboutHeading, `<p class="lede">${D.about.intro}</p>${cards(D.about.pillars)}`)}
  <div id="partners"></div>
  ${sec(D.ui.home.exploreHeading, `<div class="grid">${D.links.map(l => `<a class="card edge link" href="${l[0]}"><h3>${l[1]}</h3><p class="mu">${l[2]}</p></a>`).join("")}</div>`)}`;
V.sponsors.then(list => { const w = V.wall(list, () => ""); if (w) V.$("#partners").innerHTML = sec(D.ui.home.partnersHeading, w); });
})();
