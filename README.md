# Valiant Racing website

Plain HTML, CSS and JavaScript. No build step, no paid services.

## Where things are
- `assets/js/data.js`  all text, team, sponsors, tiers and camera angles (edit this first)
- `styles.css`  colours and fonts are variables at the top of the file
- One page per file: `index.html`, `engineering.html`, `team.html`, `sponsors.html`, `3d-preview.html`, `car-breakdown.html`
- `assets/js/<page>.js`  the content layout for each page (`home.js`, `team.js`, ...)
- `assets/js/common.js`  nav bar, footer and the page list (add a new page there)
- `assets/js/effects.js`  scroll animations, glass highlight and CNC sparks (delete its script tag to turn effects off)
- `assets/js/studio.js`  the shared 3D viewer
- `assets/sponsors/`  sponsor logos (transparent PNG or SVG)
- `assets/models/`  your Blender `.glb`

## Common edits
- **Add a team member:** add one line to `members` in `data.js`.
- **Add a sponsor:** put the logo in `assets/sponsors/`, then add a line to `sponsors` in `data.js`:
  `{ name: "Acme Ltd", tier: "gold", logo: "assets/sponsors/acme.png", url: "https://acme.com" }`
  Tiers: `title`, `gold`, `purple`, `inkind`. "Your logo here" slots disappear as each tier fills. Change `slots` to resize a tier.
- **Fix Yusuf's role title:** search `TODO` in `data.js`.
- **Enter CFD results:** replace the `TBC` cells in `eng.rows`.

## Use your own car model
1. In Blender: File > Export > glTF 2.0, format **glTF Binary (.glb)**, tick Apply Modifiers.
2. Either open the **3D Preview** page and drag the `.glb` onto the viewport (works instantly, nothing is uploaded), or
3. Save it as `assets/models/valiant-car.glb` so the site loads it for everyone. The viewer scales it, centres it and sits it on the track.

## Preview locally
Double-click `index.html` (the nav links to every other page) (needs internet for fonts, Three.js and GSAP). To test the auto-loaded model, run `python3 -m http.server` in this folder and open http://localhost:8000.

## Deploy for free
- **GitHub Pages:** push this folder to a repo, then Settings > Pages > Deploy from branch > `main` / root.
- **Netlify:** drag the whole folder onto app.netlify.com/drop.
- **Cloudflare Pages:** connect the repo, build command empty, output directory `/`.
