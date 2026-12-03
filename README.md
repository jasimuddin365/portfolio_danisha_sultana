# Danisha Sultana — Portfolio

Personal portfolio of **Danisha Sultana**, M.Sc researcher in Environmental Science and Technology at Jashore University of Science and Technology (JUST), Bangladesh.

## Stack

A single static page: hand-written HTML, CSS and vanilla JavaScript. No build step and no dependencies. Fonts load from Google Fonts.

```
index.html                    the whole site (markup, styles, scripts)
assets/danisha-sultana.jpg    profile photo
assets/Danisha-Sultana-CV.pdf downloadable CV
assets/gallery/               Research & Academic Activities photos
.nojekyll                     serve files as-is on GitHub Pages
vercel.json                   Vercel settings (clean URLs, caching headers)
```

## Sections

About · Research experience · Conference & Journal Publications · Research & Academic Activities · Education · Contact

## Run locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

- **GitHub Pages:** Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
- **Vercel:** import the repository at vercel.com/new. Framework preset *Other*, root directory `./`, no build command, output directory left empty (serves the repository root). `vercel.json` adds clean URLs and asset caching. Every push to `main` redeploys production.
- **Netlify:** import the repository; no build command, publish directory `.`.

## Updating

Edit `index.html` (content lives in plain HTML sections with ids `about`, `research`, `publications`, `activities`, `education`, `contact`), add photos to `assets/gallery/`, commit and push. GitHub Pages redeploys automatically.

## Content sources

All content comes from Danisha Sultana's CV. The journal article was checked against its Elsevier record (DOI [10.1016/j.jhazmat.2025.140785](https://doi.org/10.1016/j.jhazmat.2025.140785)). The two national seminars have no online publication record, so the site doesn't link them.
