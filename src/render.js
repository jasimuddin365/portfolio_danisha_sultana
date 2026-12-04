// Renders one complete HTML page from a language file + profile.js.
// No markup in this file carries visible copy of its own: every string comes from `t`.

import { profile, publications, research, seminars, gallery, education } from './content/profile.js';

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : `{${k}}`));

const ICON = {
  book: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
  download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  phone: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  out: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>',
};

const sectionOpen = (id, num, label, headingId, heading) => `
  <section class="block" id="${id}" aria-labelledby="${headingId}">
    <div class="wrap sec-grid">
      <div class="sec-label mono"><span class="num">${num}</span>${esc(label)}</div>
      <div class="sec-body">
        <h2 id="${headingId}">${esc(heading)}</h2>`;
const sectionClose = `
      </div>
    </div>
  </section>`;

function head(t, base, langs) {
  const m = t.meta;
  const alternates = langs
    .map((l) => `<link rel="alternate" hreflang="${l.meta.lang}" href="${profile.siteUrl}${l.meta.path}">`)
    .join('\n');
  return `<!doctype html>
<html lang="${m.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(m.title)}</title>
<meta name="description" content="${esc(m.description)}">
<meta name="author" content="${esc(profile.name)}">
<link rel="canonical" href="${profile.siteUrl}${m.path}">
${alternates}
<link rel="alternate" hreflang="x-default" href="${profile.siteUrl}/">
<meta property="og:title" content="${esc(m.ogTitle)}">
<meta property="og:description" content="${esc(m.ogDescription)}">
<meta property="og:type" content="profile">
<meta property="og:locale" content="${m.locale}">
<meta property="og:url" content="${profile.siteUrl}${m.path}">
<meta property="og:image" content="${profile.siteUrl}/${profile.photo.src}">
<meta name="theme-color" content="#0b5f55">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,650;12..96,750&family=Source+Sans+3:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="${base}assets/css/site.css">
</head>`;
}

function header(t, langs, current) {
  const n = t.nav;
  const links = ['about', 'research', 'publications', 'activities', 'education', 'contact']
    .map((k) => `      <li><a href="#${k}">${esc(n[k])}</a></li>`)
    .join('\n');
  const switcher = langs
    .map((l) => {
      const code = l.meta.lang.toUpperCase();
      if (l === current) return `<span aria-current="true" lang="${l.meta.lang}">${code}</span>`;
      const href = current.meta.path === '/' ? l.meta.path.slice(1) : '../' + l.meta.path.slice(1);
      return `<a href="${href || './'}" hreflang="${l.meta.lang}" lang="${l.meta.lang}">${code}</a>`;
    })
    .join('');
  return `
<a class="skip" href="#main">${esc(n.skip)}</a>

<header class="site-header" id="top">
  <nav class="wrap nav" aria-label="${esc(n.mainLabel)}">
    <a class="brand" href="#home" aria-label="${esc(n.brandLabel)}">
      <span class="brand-mark" aria-hidden="true">${profile.initials}</span>
      <span>${esc(profile.name)}</span>
    </a>
    <div class="nav-right">
      <ul class="nav-links" id="nav-links">
${links}
      </ul>
      <div class="lang-switch" role="group" aria-label="${esc(n.languageLabel)}">${switcher}</div>
      <button class="menu-btn" id="menu-btn" aria-label="${esc(n.menuOpen)}" aria-expanded="false" aria-controls="nav-links"><span></span><span></span><span></span></button>
    </div>
  </nav>
</header>`;
}

function hero(t, base) {
  const h = t.hero;
  const facts = h.facts.map((f) => `<div><b>${esc(f.value)}</b><span>${esc(f.label)}</span></div>`).join('\n          ');
  return `
  <section class="hero" id="home" aria-labelledby="hero-title">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <span class="eyebrow mono">${esc(h.eyebrow)}</span>
        <h1 id="hero-title">${esc(profile.name)}<span class="thin">${esc(h.tagline)}</span></h1>
        <p class="hero-lede">${h.ledeHtml}</p>
        <div class="actions">
          <a class="btn btn-primary" href="#publications">${ICON.book} ${esc(h.ctaPublications)}</a>
          <a class="btn btn-ghost" href="${base}${profile.cvFile}" download="${profile.cvFile.split('/').pop()}" id="cv-btn">${ICON.download} ${esc(h.ctaCv)}</a>
          <a class="btn btn-ghost" href="#contact">${ICON.mail} ${esc(h.ctaContact)}</a>
        </div>
        <div class="facts">
          ${facts}
        </div>
      </div>

      <figure class="scope" aria-label="${esc(h.portraitLabel)}" style="margin:0">
        <canvas id="particles" aria-hidden="true"></canvas>
        <div class="scope-ticks" aria-hidden="true"></div>
        <div class="scope-lens"><img src="${base}${profile.photo.src}" alt="${esc(h.portraitAlt)}" width="${profile.photo.width}" height="${profile.photo.height}" fetchpriority="high"></div>
        <span class="specimen-tag mono" aria-hidden="true">${esc(h.specimenTag)}</span>
        <span class="scale-bar mono" aria-hidden="true"><i></i>100 µm</span>
      </figure>
    </div>
  </section>`;
}

function about(t) {
  const a = t.about;
  return `${sectionOpen('about', '01', a.label, 'about-title', a.heading)}
        <div class="about-text">
          ${a.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('\n          ')}
        </div>
        <ul class="focus-list" aria-label="${esc(a.focusLabel)}">
          ${a.focus.map((f) => `<li>${esc(f)}</li>`).join('\n          ')}
        </ul>${sectionClose}`;
}

function researchSection(t) {
  const r = t.research;
  const items = research
    .map(
      (item) => `
          <article class="study">
            <div class="study-level" aria-hidden="true">${esc(item.level)}</div>
            <div>
              <h3>${esc(item.title)}</h3>
              <div class="study-meta">
                <span class="status ${item.statusClass}">${esc(r.status[item.statusClass])}</span>
                <span class="mono">${esc(r.meta[item.id])}</span>
              </div>${
                item.poster
                  ? `
              <p class="study-note">${fill(r.posterNoteHtml, { title: esc(item.poster.title), authors: esc(item.poster.authors) })}</p>`
                  : ''
              }
            </div>
          </article>`
    )
    .join('');
  return `${sectionOpen('research', '02', r.label, 'research-title', r.heading)}
        <p class="sec-intro">${esc(r.intro)}</p>
        <div class="research">${items}
        </div>${sectionClose}`;
}

function publicationsSection(t) {
  const p = t.publications;
  const cards = publications
    .map((pub) => {
      const authors = pub.authors
        .map((a) => (a === profile.name ? `<span class="me">${esc(a)}</span>` : esc(a)))
        .join(', ');
      const doiUrl = `https://doi.org/${pub.doi}`;
      const type = pub.openAccess ? `${p.type} · ${p.openAccess}` : p.type;
      return `
          <article class="pub${pub.featured ? ' featured' : ''}">
            <div class="pub-head">
              <span class="status published">${esc(p.published)}</span>
              <span class="pub-type mono">${esc(type)}</span>
            </div>
            <h3 lang="en">${esc(pub.title)}</h3>
            <p class="pub-authors">${authors}</p>
            <dl>
              <dt>${esc(p.fields.journal)}</dt><dd class="pub-venue" lang="en">${esc(pub.journal)}</dd>
              <dt>${esc(p.fields.volume)}</dt><dd>${esc(fill(p.volumeText, { volume: pub.volume, article: pub.article }))}</dd>
              <dt>${esc(p.fields.year)}</dt><dd>${esc(p.year[pub.id])}</dd>
              <dt>${esc(p.fields.doi)}</dt><dd><a href="${doiUrl}" target="_blank" rel="noopener" class="mono">${esc(pub.doi)}</a></dd>
            </dl>
            <div class="pub-foot">
              <a class="btn btn-primary" href="${doiUrl}" target="_blank" rel="noopener">${esc(p.view)} ${ICON.out}</a>
              <a class="link-arrow" href="${pub.publisherUrl}" target="_blank" rel="noopener">${esc(p.publisherPage)} ${ICON.out}</a>
            </div>
          </article>`;
    })
    .join('\n');
  const sems = seminars
    .map(
      (s) =>
        `<li><span lang="en">${esc(s.title)}</span><span class="status event">${esc(p.seminarKind[s.kind])}</span></li>`
    )
    .join('\n            ');
  return `${sectionOpen('publications', '03', p.label, 'pubs-title', p.heading)}
        <p class="sec-intro">${esc(p.intro)}</p>
        <div class="pubs">${cards}
        </div>

        <div class="seminars">
          <h3 class="seminars-title mono">${esc(p.seminarsHeading)}</h3>
          <ul>
            ${sems}
          </ul>
        </div>${sectionClose}`;
}

function activities(t, base) {
  const a = t.activities;
  const shots = gallery
    .map((g) => {
      const c = a.items[g.id];
      const ar = (g.width / g.height).toFixed(3);
      return `
          <figure class="shot" style="--ar: ${ar}">
            <button type="button" class="shot-btn" data-full="${base}${g.src}" aria-label="${esc(fill(a.enlarge, { name: c.name }))}">
              <img src="${base}${g.src}" width="${g.width}" height="${g.height}" loading="lazy" decoding="async" alt="${esc(c.alt)}">
            </button>
            <figcaption><span class="mono cap-kind">${esc(c.kind)}</span>${esc(c.caption)}</figcaption>
          </figure>`;
    })
    .join('');
  return `${sectionOpen('activities', '04', a.label, 'act-title', a.heading)}
        <p class="sec-intro">${esc(a.intro)}</p>
        <div class="gallery" id="gallery">${shots}
        </div>${sectionClose}`;
}

function educationSection(t) {
  const e = t.education;
  const items = education
    .map((ed) => {
      const c = e.items[ed.id];
      const inst = c.extra ? `${ed.institution} · ${c.extra}` : ed.institution;
      const score = ed.score
        ? `
            <div class="tl-score"><span class="chip">${esc(c.scoreLabel)} <b>${esc(ed.score.value)}</b> / ${esc(ed.score.max)}</span></div>`
        : '';
      return `
          <li class="tl-item${ed.current ? ' current' : ''}">
            <h3>${esc(c.title)}</h3>
            <span class="tl-date mono">${esc(c.date)}</span>
            <span class="tl-inst">${esc(inst)}</span>${score}
          </li>`;
    })
    .join('');
  return `${sectionOpen('education', '05', e.label, 'edu-title', e.heading)}
        <ol class="timeline">${items}
        </ol>${sectionClose}`;
}

function contact(t) {
  const c = t.contact;
  return `${sectionOpen('contact', '06', c.label, 'contact-title', c.heading)}
        <div class="contact-card">
          <div>
            <h3>${esc(c.cardTitle)}</h3>
            <p>${esc(c.cardText)}</p>
            <p class="contact-addr" lang="en">${c.address.map(esc).join('<br>')}</p>
          </div>
          <div class="contact-list">
            <div class="contact-row">
              ${ICON.mail}
              <div><span class="label">${esc(c.emailLabel)}</span><a href="mailto:${profile.email}" id="email-val">${esc(profile.email)}</a></div>
              <button class="copy" type="button" data-copy="${profile.email}" id="copy-email">${esc(t.ui.copy)}</button>
            </div>
            <div class="contact-row">
              ${ICON.phone}
              <div><span class="label">${esc(c.phoneLabel)}</span><a href="${profile.phoneHref}">${esc(profile.phoneDisplay)}</a></div>
              <button class="copy" type="button" data-copy="${profile.phoneHref.replace('tel:', '')}" id="copy-phone">${esc(t.ui.copy)}</button>
            </div>
          </div>
        </div>${sectionClose}`;
}

export function renderPage(t, langs) {
  const base = t.meta.path === '/' ? '' : '../'.repeat(t.meta.path.split('/').filter(Boolean).length);
  // Only the strings the page script needs at runtime, as JSON (every "<" escaped).
  const runtime = JSON.stringify({ ui: t.ui }).replace(/</g, '\\u003c');
  return `${head(t, base, langs)}
<body>
${header(t, langs, t)}

<main id="main">${hero(t, base)}
${about(t)}
${researchSection(t)}
${publicationsSection(t)}
${activities(t, base)}
${educationSection(t)}
${contact(t)}
</main>

<footer>
  <div class="wrap foot">
    <span>${esc(t.footer.copyright)}</span>
    <a href="#home">${esc(t.footer.backToTop)}</a>
  </div>
</footer>

<div class="lightbox" id="lightbox" role="dialog" aria-modal="true" aria-label="${esc(t.ui.photoViewer)}" hidden>
  <button type="button" class="lb-close" id="lb-close" aria-label="${esc(t.ui.closePhoto)}">✕</button>
  <figure class="lb-fig"><img id="lb-img" alt=""><figcaption id="lb-cap"></figcaption></figure>
</div>

<div class="toast" id="toast" role="status" aria-live="polite"></div>

<script>window.SITE_COPY = ${runtime};</script>
<script src="${base}assets/js/site.js" defer></script>
</body>
</html>
`;
}
