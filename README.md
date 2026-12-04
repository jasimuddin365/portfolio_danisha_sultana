# Danisha Sultana — Portfolio

Personal portfolio of **Danisha Sultana**, M.Sc researcher in Environmental Science and Technology at Jashore University of Science and Technology (JUST), Bangladesh.

## Stack

A static, pre-rendered site. Plain HTML, CSS and vanilla JavaScript, with a tiny Node build script and no dependencies. Fonts load from Google Fonts.

```
src/content/profile.js   facts shared by every language: names, paper titles, DOIs, contact details, image files
src/content/en.js        every visible string (SEO metadata, nav, hero, sections, buttons, captions, footer, script messages)
src/render.js            turns the copy file into the full page; holds no copy of its own
scripts/build.js         writes index.html
assets/css/site.css      styles
assets/js/site.js        menu, copy buttons, CV download, photo viewer, hero animation (messages come from en.js)
assets/                  photo, CV and gallery images
vercel.json              Vercel settings (clean URLs, caching headers)
.nojekyll                serve files as-is on GitHub Pages
```

## Editing text

1. Change the string in `src/content/en.js`. Facts such as names, paper titles, DOIs and contact details go in `src/content/profile.js`.
2. Run `npm run render` (Node 18 or newer).
3. Commit the changed `src/` files together with the rebuilt `index.html`, and push. Vercel and GitHub Pages serve the committed files, so there's no build step on the host. (The script is deliberately not called `build`: Vercel would then run it and look for a `public/` folder.)

Fields whose names end in `Html` may contain `<strong>` or `<em>`. Everything else is escaped as plain text.

## Sections

Research interests · About · Experience (research and volunteer) · Journal Publications · Conferences & Presentations · Training & Courses · Skills · Education · Contact. Light/dark mode toggle in the header.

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

All content comes from Danisha Sultana's CV. All three journal articles were checked against their Elsevier records (DOIs [10.1016/j.enceco.2026.09.002](https://doi.org/10.1016/j.enceco.2026.09.002), [10.1016/j.crfs.2026.101330](https://doi.org/10.1016/j.crfs.2026.101330) and [10.1016/j.jhazmat.2025.140785](https://doi.org/10.1016/j.jhazmat.2025.140785)). The two national conferences have no online publication record, so the site does not link them; the P-11 poster details come from the poster itself.
