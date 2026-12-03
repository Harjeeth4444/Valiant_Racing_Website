/* Motion and effects: scroll progress bar, carbon sheen, reveal-on-scroll, glass highlight, logo tilt. */
(() => {
const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches, root = document.documentElement;
const $$ = s => [...document.querySelectorAll(s)];

/* scroll progress (gold-purple-gold bar), carbon sheen position and hero parallax */
const bar = document.createElement("i"); bar.id = "prog"; document.body.appendChild(bar);
let busy = false;
const onScroll = () => { if (busy) return; busy = true; requestAnimationFrame(() => {
  const y = scrollY, m = root.scrollHeight - innerHeight;
  root.style.setProperty("--p", m > 0 ? y / m : 0); root.style.setProperty("--sy", y); root.style.setProperty("--sx", ((y / 14) % 100) + "%"); busy = false; }); };
addEventListener("scroll", onScroll, { passive: true }); onScroll();

/* liquid glass: the light highlight follows the cursor */
addEventListener("pointermove", e => {
  const c = e.target.closest && e.target.closest(".card,.logo"); if (!c) return;
  const r = c.getBoundingClientRect(); c.style.setProperty("--mx", e.clientX - r.left + "px"); c.style.setProperty("--my", e.clientY - r.top + "px");
}, { passive: true });
if (reduce) return;

/* logo emblem: tilts towards the cursor (the float, glow and shine are CSS) */
const em = document.querySelector(".emblem");
if (em) addEventListener("pointermove", e => {
  const r = em.getBoundingClientRect();
  em.style.setProperty("--rx", (-(e.clientY - r.top - r.height / 2) / innerHeight * 16) + "deg");
  em.style.setProperty("--ry", ((e.clientX - r.left - r.width / 2) / innerWidth * 22) + "deg");
}, { passive: true });

/* reveal on scroll */
const io = new IntersectionObserver(es => es.forEach(x => {
  if (!x.isIntersecting) return;
  const t = x.target; t.classList.add("shown"); io.unobserve(t);
}), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
$$(".h2,.lede,.card,.step,.tw,.logo,.metrics div,.crow,.stage,.bar,.hero .wrap>*,.fcols>*").filter(e => !e.closest(".panel")).forEach(e => {
  e.classList.add("rv"); e.style.setProperty("--i", Math.min([...e.parentElement.children].indexOf(e), 6)); io.observe(e);
});
})();
