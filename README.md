# Malini Krishnan · personal website

A static, single-page CV site built around an interactive "skills constellation".
No build step: plain HTML, CSS and JavaScript, hosted free on GitHub Pages.

## Files
- `index.html` – page structure, hero, recognition, learning and contact text
- `data.js` – **edit this to change content**: skills, roles and proof points
- `app.js` – draws the constellation, filters, timeline and number animations
- `style.css` – look and feel
- `Malini_Krishnan_CV.pdf` – downloadable CV (phone number removed)

## Live preview
```
cd ~/Research/website_malini
python3 serve.py
```
Open http://localhost:8000 and leave it open. Every time a file is saved,
the page reloads by itself. Ctrl+C stops it.

## Add a new achievement
Add a line to `PROOFS` in `data.js`, e.g.
```js
{ role: "abyat", skills: ["launch", "growth"], text: "What she did and the result." },
```
It appears as a new star, linked to those skills, automatically.

## Publish
Push to the `main` branch of a public GitHub repo, then in **Settings → Pages**
choose "Deploy from a branch", branch `main`, folder `/ (root)`.
