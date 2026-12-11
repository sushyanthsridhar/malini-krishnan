# Malini Krishnan · personal website

A static, single-page CV site built around an interactive "skills constellation".
No build step: plain HTML, CSS and JavaScript, hosted free on GitHub Pages.

## Files
- `index.html` – page structure, hero, recognition, learning and contact text
- `data.js` – **edit this to change content**: skills, roles and proof points
- `app.js` – draws the constellation, filters, timeline and number animations
- `style.css` – look and feel
- `Malini_Krishnan_CV.pdf` – downloadable CV (phone number removed)

## Preview locally
```
cd website_malini
python3 -m http.server 8000
```
Then open http://localhost:8000

## Add a new achievement
Add a line to `PROOFS` in `data.js`, e.g.
```js
{ role: "abyat", skills: ["launch", "growth"], text: "What she did and the result." },
```
It appears as a new star, linked to those skills, automatically.

## Publish
Push to the `main` branch of a public GitHub repo, then in **Settings → Pages**
choose "Deploy from a branch", branch `main`, folder `/ (root)`.
