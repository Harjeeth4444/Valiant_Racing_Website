/* Motion and effects: scroll progress bar, carbon sheen, reveal-on-scroll, glass highlight, CNC sparks. */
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

/* CNC sparks: one fixed canvas. emit() throws sparks from a point. */
const cv = document.createElement("canvas"); cv.id = "sparks"; document.body.appendChild(cv);
const cx = cv.getContext("2d"); let w, h, P = [], on = false;
const size = () => { const d = Math.min(devicePixelRatio, 2); w = innerWidth; h = innerHeight; cv.width = w * d; cv.height = h * d; cx.setTransform(d, 0, 0, d, 0, 0); };
size(); addEventListener("resize", size);
const slash = document.querySelector(".emblem .tilt");   // sparks fly from the tip of the logo, like a CNC cut
function emit(x, y, n, dir = -.9, spread = 1.2, spd = 1) {
  for (let i = 0; i < n && P.length < 500; i++) { const a = dir + (Math.random() - .5) * spread, s = (2 + Math.random() * 6) * spd;
    P.push({ x, y, px: x, py: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s, l: 0, m: 30 + Math.random() * 50 }); }
  if (!on) { on = true; requestAnimationFrame(loop); }
}
function loop() {
  cx.clearRect(0, 0, w, h); cx.globalCompositeOperation = "lighter"; cx.lineCap = "round";
  let live = false;
  if (slash) { const r = slash.getBoundingClientRect(); if (r.bottom > 0 && r.top < h) { live = true; if (Math.random() < .85) emit(r.left + r.width / 2, r.top + r.height * .96, 2, Math.random() < .5 ? -.9 : -2.24, 1.1); } }
  P = P.filter(p => {
    p.px = p.x; p.py = p.y; p.vy += .16; p.vx *= .992; p.x += p.vx; p.y += p.vy;
    if (++p.l > p.m) return false;
    const k = 1 - p.l / p.m;
    cx.strokeStyle = `hsla(${36 + k * 16},100%,${50 + k * 40}%,${k})`; cx.lineWidth = 1 + k * 1.4;
    cx.beginPath(); cx.moveTo(p.px, p.py); cx.lineTo(p.x, p.y); cx.stroke(); return true;
  });
  if (P.length || live) requestAnimationFrame(loop); else on = false;
}
document.addEventListener("click", e => { if (e.target.closest(".btn")) emit(e.clientX, e.clientY, 18, -1.57, 3.2, .8); });
addEventListener("scroll", () => { if (slash && !on) { on = true; requestAnimationFrame(loop); } }, { passive: true });
if (slash) { on = true; requestAnimationFrame(loop); }

/* logo emblem: tilts towards the cursor (the float, glow and shine are CSS) */
const em = document.querySelector(".emblem");
if (em) addEventListener("pointermove", e => {
  const r = em.getBoundingClientRect();
  em.style.setProperty("--rx", (-(e.clientY - r.top - r.height / 2) / innerHeight * 16) + "deg");
  em.style.setProperty("--ry", ((e.clientX - r.left - r.width / 2) / innerWidth * 22) + "deg");
}, { passive: true });

/* reveal on scroll, with a spark burst when each heading's stripe finishes drawing */
const io = new IntersectionObserver(es => es.forEach(x => {
  if (!x.isIntersecting) return;
  const t = x.target; t.classList.add("shown"); io.unobserve(t);
  if (t.classList.contains("h2")) setTimeout(() => { const r = t.getBoundingClientRect(); if (r.bottom > 0 && r.top < h) emit(r.left + 72, r.bottom - 4, 26, -.5, 1, .8); }, 1100);
}), { threshold: .12, rootMargin: "0px 0px -6% 0px" });
$$(".h2,.lede,.card,.step,.tw,.logo,.metrics div,.crow,.stage,.bar,.hero .wrap>*,.fcols>*").filter(e => !e.closest(".panel")).forEach(e => {
  e.classList.add("rv"); e.style.setProperty("--i", Math.min([...e.parentElement.children].indexOf(e), 6)); io.observe(e);
});
})();
