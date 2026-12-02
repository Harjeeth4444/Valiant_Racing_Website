(() => {
const { D, $ } = V, studio = V.studio;
let P = null;
async function initPreview() {
  if (P) return; P = 1;
  const msg = $("#stage .msg"), stat = $("#stat");
  try {
    const s = P = await studio($("#cv"), true); msg.remove();
    document.querySelectorAll("[data-view]").forEach(b => b.onclick = () => { s.view(b.dataset.view); document.querySelectorAll("[data-view]").forEach(x => x.classList.toggle("on", x === b)); });
    $("#wire").onclick = e => { e.target.classList.toggle("on"); s.wire(e.target.classList.contains("on")); };
    $("#spin").onclick = e => { e.target.classList.toggle("on"); s.ctl.autoRotate = e.target.classList.contains("on"); s.ctl.autoRotateSpeed = 1.5; };
    $("#reset").onclick = () => { s.reset(); stat.textContent = "Showing the built-in procedural car."; };
    const take = async f => {
      if (!f || !/\.glb$/i.test(f.name)) { stat.textContent = "Please choose a .glb file (export from Blender as glTF Binary)."; return; }
      try { await s.load(URL.createObjectURL(f)); stat.textContent = "Loaded " + f.name + ". Scaled, centred and placed on the track."; }
      catch (err) { stat.textContent = "Could not read that file. Re-export from Blender as glTF Binary (.glb)."; }
    };
    $("#glb").onchange = e => take(e.target.files[0]);
    const st = $("#stage"), dz = $(".drop");
    ["dragenter", "dragover"].forEach(n => st.addEventListener(n, e => { e.preventDefault(); dz.classList.add("on"); }));
    ["dragleave", "drop"].forEach(n => st.addEventListener(n, e => { e.preventDefault(); dz.classList.remove("on"); }));
    st.addEventListener("drop", e => take(e.dataTransfer.files[0]));
    if (D.model) s.load(D.model).then(() => { stat.textContent = "Showing " + D.model; }).catch(() => {});
  } catch (e) { P = null; console.warn(e); msg.textContent = "The 3D viewer could not start (it needs WebGL and an internet connection for its libraries). The rest of the site works normally."; }
}

initPreview();
})();
