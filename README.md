# Danisha Sultana — Portfolio

Personal portfolio of **Danisha Sultana**, M.Sc researcher in Environmental Science and Technology at Jashore University of Science and Technology (JUST), Bangladesh.

## Stack

A static, pre-rendered site in English and Danish. Plain HTML, CSS and vanilla JavaScript, with a tiny Node build script and no dependencies. Fonts load from Google Fonts.

```
src/content/profile.js   facts shared by every language: names, paper titles, DOIs, contact details, image files
src/content/en.js        every English string (SEO metadata, nav, hero, sections, buttons, footer, script messages)
src/content/da.js        the same keys in Danish
src/render.js            turns a language file into a full page; holds no copy of its own
scripts/build.js         writes index.html (English, /) and da/index.html (Danish, /da/)
scripts/check-copy.js    fails if da.js and en.js don't have the same keys
assets/css/site.css      styles
assets/js/site.js        menu, copy buttons, CV download, photo viewer, hero animation (messages come from the language file)
assets/                  photo, CV and gallery images
vercel.json              Vercel settings (clean URLs, caching headers)
.nojekyll                serve files as-is on GitHub Pages
```

## Editing text

1. Change the string in `src/content/en.js` and the same key in `src/content/da.js`. Facts that don't change between languages go in `src/content/profile.js`.
2. Run `npm run check-copy` and then `npm run render` (Node 18 or newer).
3. Commit the changed `src/` files together with the rebuilt `index.html` and `da/index.html`, and push. Vercel and GitHub Pages serve the committed files, so there's no build step on the host. (The script is deliberately not called `build`: Vercel would then run it and look for a `public/` folder.)

Fields whose names end in `Html` may contain `<strong>` or `<em>`. Everything else is escaped as plain text.

## Sections

About · Research experience · Conference & Journal Publications · Research & Academic Activities · Education · Contact

## Run locally

```
python3 -m http.server 8000
```

Then open http://localhost:8000.

## Deploy

- **GitHub Pages:** Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
- **Vercel:** import the repository at vercel.com/new. Framework preset *Other*, root directory `./`, no build command, output directory left empty (serves the committed files at the repository root). `vercel.json` adds clean URLs and asset caching. Every push to `main` redeploys production.
- **Netlify:** import the repository; no build command, publish directory `.`.

## Content sources

All content comes from Danisha Sultana's CV. The journal article was checked against its Elsevier record (DOI [10.1016/j.jhazmat.2025.140785](https://doi.org/10.1016/j.jhazmat.2025.140785)). The two national seminars have no online publication record, so the site doesn't link them.
