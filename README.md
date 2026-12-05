# Valiant Racing website

**To change any words on the website, open `text.js`.** It is the only file you need for text, and it has a contents list at the top (search for [A], [B], ... to jump to a section).

Plain HTML, CSS and JavaScript. No build step, no paid services. **Every file is in one folder** (no sub-folders), so deploying is just: put all of these files in the root of your host.

## How it fits together
Each page (`team.html`, ...) is a thin shell. When it loads, it runs these scripts in order:
1. `text.js`  your content (text, team, sponsors, tiers)
2. `common.js`  builds the nav bar and footer, and holds the page list
3. the page's own script (`team.js`, ...) that lays the content out
4. `effects.js`  the animations (last, so it can animate everything built above)

## Which file do I edit?
| I want to... | Edit |
|---|---|
| Change any text, team member, contact email, sponsor, tier, CFD table, camera angle | `text.js` |
| Change colours, fonts, glass, stripes | `styles.css` (colours are variables at the very top) |
| Change how a page is laid out | that page's script: `home.js`, `engineering.js`, `team.js`, `sponsors.js` |
| Add or rename a page in the menu and footer | the `PAGES` list in `common.js` |
| Change the animations or turn them off | `effects.js` (or delete its `<script>` line from the HTML) |
| Change the 3D car or lighting | `studio.js` (viewer and built-in car), `preview.js` and `breakdown.js` (page behaviour) |

## Common jobs
- **Add a team member:** add one line to `members` in `text.js`. Fix Yusuf's title by searching for `TODO`.
- **Add a sponsor (automatic, nothing to run):** in the `sponsors/` folder, add a logo named with the next free number (`1.png`, `2.png`, `3.png` ... any of png, jpg, jpeg, webp, svg, gif) and a text file with the **same number** (`1.txt`, `2.txt` ...). Copy the lines from `sponsors/_TEMPLATE.txt` into the txt file. Upload the site and the logo appears in the right tier on the Sponsors page and the Home page. Higher tiers get bigger logos, tiers with no sponsors are hidden, and there are no placeholders. Tiers: `supporter`, `elite-supporter`, `co-sponsor`, `elite-sponsor`. Gaps in the numbering are fine up to 7 in a row. This needs the live site (or a local web server), because browsers block reading files when you double-click `index.html`.
- **Change tier names, prices or perks:** `tiers` in `text.js`. **Change social links:** `social` in `text.js`.
- **Add a page:** copy `team.html` to `news.html`, change `data-page` and the script name inside it, write `news.js`, and add one line to `PAGES` in `common.js`.
- **Use your own car model:** export from Blender (File > Export > glTF 2.0 > glTF Binary .glb) and save it as `valiant-car.glb` next to `index.html`. Or drag a `.glb` onto the 3D Preview viewport to try it locally.

## How the visual effects work (all in `styles.css` under "v2" and in `effects.js`)
- **Carbon fibre:** a tiny woven SVG tile repeated on `body::before`, with a purple and gold glow. `body::after` is a light band whose position follows the scroll (`--sx`).
- **Liquid glass:** `.card`, `.logo`, `.nav`, `.btn` use a translucent gradient, `backdrop-filter: blur`, and bright inner edges. A highlight follows the cursor (`--mx`, `--my`).
- **Scroll reveals:** `effects.js` adds the class `rv` to elements, then `shown` when they scroll into view, which plays the `rvIn` animation. Nothing is hidden if JavaScript fails.
- **Logo emblem:** `logo.png` in the Home hero floats, tilts towards the cursor, has a light band sweeping over it and a glowing gold-purple-gold ring behind it (the `.emblem` rules at the bottom of `styles.css`). To change the logo, replace `logo.png` with a PNG that has a transparent background. The same file is the nav logo and the browser tab icon.
- **Progress bar:** the gold-purple-gold bar at the top is `#prog`, scaled by scroll position.

## What changed in this version
- **Fixed the cut-off text and squashed boxes.** The scroll-reveal class was called `in`, which clashed with the nav bar's own `.in` style (a fixed 64px-high flex row). Every revealed heading, card and stat inherited that. The reveal class is now `shown` and the nav class is `nav-in`.
- **Fixed the clipped hero title.** Gradient text only paints inside its own box, so tall letters and the "g" were cut. The title now has padding.
- **Flattened the folders.** All scripts and `styles.css` moved to the root, and `assets/` is gone. Paths changed: `assets/js/x.js` became `x.js`, and the model is `valiant-car.glb`.

## Deploy for free
- **Cloudflare Pages / Netlify:** drag all the files (not the zip) into the upload box.
- **GitHub Pages:** push the files to a repo, then Settings > Pages > Deploy from branch > `main` / root.
