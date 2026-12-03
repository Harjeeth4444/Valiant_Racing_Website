(() => {
const { D, $ } = V, studio = V.studio;
$("#panels").innerHTML = D.stages.map(s => `<div class="panel"><article class="card edge"><h3>${s.title}</h3><p class="mu">${s.text}</p></article></div>`).join("");
/* ---------- scroll-driven breakdown ---------- */
new IntersectionObserver(async (e, io) => {
  if (!e[0].isIntersecting) return; io.disconnect();
  try {
    const s = await studio($("#scv"), false);
    if (!(window.gsap && window.ScrollTrigger)) return;
    gsap.registerPlugin(ScrollTrigger);
    document.querySelectorAll(".panel").forEach((el, i) => ScrollTrigger.create({
      trigger: el, start: "top 55%", end: "bottom 55%",
      onToggle: self => { el.firstElementChild.classList.toggle("on", self.isActive); if (self.isActive) s.view(D.stages[i].view, 1.3); }
    }));
  } catch (err) { console.warn(err); }
}, { rootMargin: "600px" }).observe($("#scrollytelling-track"));
})();
