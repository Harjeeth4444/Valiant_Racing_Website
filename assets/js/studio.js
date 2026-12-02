/* Shared 3D studio (Three.js): lighting, built-in car, camera moves, .glb loading. */
(() => {
const { D, reduce } = window.V;
let LIB;
const lib = () => LIB || (LIB = Promise.all([import("three"), import("three/addons/controls/OrbitControls.js"), import("three/addons/loaders/GLTFLoader.js"), import("three/addons/environments/RoomEnvironment.js")])
  .then(m => ({ t: m[0], OrbitControls: m[1].OrbitControls, GLTFLoader: m[2].GLTFLoader, RoomEnvironment: m[3].RoomEnvironment })));

function buildCar(t) {   // built-in procedural car. Nose points along +X. Edit freely.
  const g = new t.Group(), M = (c, m, r) => new t.MeshStandardMaterial({ color: c, metalness: m, roughness: r });
  const carbon = M(0x0c0c10, .55, .38), gold = M(0xD4AF37, 1, .26), pur = M(0x6B21A8, .7, .32), tyre = M(0x050505, 0, .9), steel = M(0x2a2a30, .9, .3);
  const add = (geo, mat, x, y, z, rx = 0, ry = 0, rz = 0) => { const m = new t.Mesh(geo, mat); m.position.set(x, y, z); m.rotation.set(rx, ry, rz); g.add(m); return m; };
  add(new t.CapsuleGeometry(.11, 1.55, 8, 20), carbon, 0, .14, 0, 0, 0, Math.PI / 2).scale.set(.75, 1, .95);
  add(new t.ConeGeometry(.075, .55, 24), carbon, 1.1, .1, 0, 0, 0, -Math.PI / 2);
  add(new t.BoxGeometry(.2, .014, .9), gold, 1.3, .045, 0);                       // front wing
  [-.45, .45].forEach(z => add(new t.BoxGeometry(.26, .12, .012), pur, 1.3, .09, z));
  add(new t.BoxGeometry(.22, .014, .52), gold, -.95, .36, 0);                     // rear wing
  [-.27, .27].forEach(z => add(new t.BoxGeometry(.28, .2, .012), pur, -.95, .3, z));
  add(new t.BoxGeometry(.05, .2, .03), carbon, -.9, .25, 0);
  add(new t.CylinderGeometry(.035, .035, .35, 16), steel, -.75, .13, 0, 0, 0, Math.PI / 2);   // gas housing
  add(new t.TorusGeometry(.14, .012, 10, 32, Math.PI), gold, .25, .2, 0);          // halo
  [-.17, .17].forEach(z => add(new t.BoxGeometry(.55, .07, .09), pur, 0, .1, z));  // sidepods
  [[.78, .3], [.78, -.3], [-.68, .3], [-.68, -.3]].forEach(([x, z]) => {
    add(new t.CylinderGeometry(.1, .1, .075, 32), tyre, x, .1, z, Math.PI / 2);
    add(new t.CylinderGeometry(.062, .062, .08, 24), pur, x, .1, z, Math.PI / 2);
    add(new t.CylinderGeometry(.03, .03, .085, 16), gold, x, .1, z, Math.PI / 2); });
  [.78, -.68].forEach(x => add(new t.CylinderGeometry(.012, .012, .62, 12), gold, x, .1, 0, Math.PI / 2));
  return g;
}

async function studio(canvas, withControls) {
  const { t, OrbitControls, GLTFLoader, RoomEnvironment } = await lib();
  const r = new t.WebGLRenderer({ canvas, antialias: true });
  r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.toneMapping = t.ACESFilmicToneMapping;
  const scene = new t.Scene(); scene.background = new t.Color(0x08080b); scene.fog = new t.Fog(0x08080b, 9, 18);
  scene.environment = new t.PMREMGenerator(r).fromScene(new RoomEnvironment(), .04).texture;
  const gl = new t.PointLight(0xD4AF37, 30, 12); gl.position.set(3, 2, -2);
  const pl = new t.PointLight(0x8B5CF6, 30, 12); pl.position.set(-3, 2, 2); scene.add(gl, pl);
  const floor = new t.Mesh(new t.CircleGeometry(7, 64), new t.MeshStandardMaterial({ color: 0x08080b, metalness: .3, roughness: .7 }));
  floor.rotation.x = -Math.PI / 2; scene.add(floor);
  [[-.09, .04, 0xD4AF37], [0, .14, 0x6B21A8], [.09, .04, 0xD4AF37]].forEach(([z, w, c]) => {   // track stripe
    const s = new t.Mesh(new t.PlaneGeometry(13, w), new t.MeshBasicMaterial({ color: c })); s.rotation.x = -Math.PI / 2; s.position.set(0, .002, -1.5 + z); scene.add(s); });
  const proc = buildCar(t); scene.add(proc); let custom = null;
  const cam = new t.PerspectiveCamera(40, 1, .1, 60), v0 = D.views.full; cam.position.set(...v0.p);
  let ctl = null, target;
  if (withControls) { ctl = new OrbitControls(cam, canvas); ctl.enableDamping = true; ctl.maxPolarAngle = Math.PI * .495; ctl.minDistance = .8; ctl.maxDistance = 9; target = ctl.target; }
  else target = new t.Vector3();
  target.set(...v0.t);
  const fit = () => { const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return; r.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); };
  new ResizeObserver(fit).observe(canvas); fit();
  let vis = true; new IntersectionObserver(e => { vis = e[0].isIntersecting; }).observe(canvas);
  r.setAnimationLoop(() => { if (!vis) return; ctl ? ctl.update() : cam.lookAt(target); r.render(scene, cam); });
  const api = {
    ctl,
    view(name, dur = 1.1) {
      const v = D.views[name]; if (!v) return;
      if (window.gsap && !reduce) { gsap.to(cam.position, { x: v.p[0], y: v.p[1], z: v.p[2], duration: dur, ease: "power2.inOut", overwrite: true }); gsap.to(target, { x: v.t[0], y: v.t[1], z: v.t[2], duration: dur, ease: "power2.inOut", overwrite: true }); }
      else { cam.position.set(...v.p); target.set(...v.t); }
    },
    wire(on) { scene.traverse(o => { if (o.isMesh && o.material.wireframe !== undefined && o !== floor) [].concat(o.material).forEach(m => m.wireframe = on); }); },
    reset() { if (custom) { scene.remove(custom); custom = null; } proc.visible = true; },
    async load(src) {
      const gltf = await new GLTFLoader().loadAsync(src), o = gltf.scene, box = new t.Box3(), sz = new t.Vector3(), c = new t.Vector3();
      box.setFromObject(o).getSize(sz); if (sz.z > sz.x) o.rotation.y = Math.PI / 2;   // long axis along X
      box.setFromObject(o).getSize(sz); o.scale.setScalar(2.4 / Math.max(sz.x, sz.y, sz.z));
      box.setFromObject(o).getCenter(c); o.position.set(o.position.x - c.x, o.position.y - box.min.y, o.position.z - c.z);
      if (custom) scene.remove(custom); custom = new t.Group(); custom.add(o); scene.add(custom); proc.visible = false;
    }
  };
  return api;
}

V.studio = studio;
})();
