import { readFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
// Renders the complete HTML page from the copy file (en.js) + profile.js.
// No markup in this file carries visible copy of its own: every string comes from `t`.

import {
  profile, interests, volunteering, publications, research, conferences, training, skills, gallery, education,
} from './content/profile.js';

// Each asset URL carries a hash of the file, so browsers fetch the new file after every change
// instead of a cached copy.
const ROOT = fileURLToPath(new URL('..', import.meta.url));
const ver = (file) => createHash('sha1').update(readFileSync(ROOT + file)).digest('hex').slice(0, 10);

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const fill = (tpl, vars) => tpl.replace(/\{(\w+)\}/g, (_, k) => (k in vars ? vars[k] : `{${k}}`));

const ICON = {
  book: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/></svg>',
  download: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 21h14"/></svg>',
  mail: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
  phone: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  pin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
  clock: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  out: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"/><path d="M8 7h9v9"/></svg>',
};

const sectionOpen = (id, num, label, headingId, heading) => `
  <section class="block" id="${id}" aria-labelledby="${headingId}">
    <div class="wrap sec-grid">
      <div class="sec-label mono">${esc(label)}</div>
      <div class="sec-body">
        <h2 id="${headingId}">${esc(heading)}</h2>`;
const sectionClose = `
      </div>
    </div>
  </section>`;

function head(t, base) {
  const m = t.meta;
  return `<!doctype html>
<html lang="${m.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(m.title)}</title>
<meta name="description" content="${esc(m.description)}">
<meta name="author" content="${esc(profile.name)}">
<link rel="canonical" href="${profile.siteUrl}${m.path}">
<meta property="og:title" content="${esc(m.ogTitle)}">
<meta property="og:description" content="${esc(m.ogDescription)}">
<meta property="og:type" content="profile">
<meta property="og:locale" content="${m.locale}">
<meta property="og:url" content="${profile.siteUrl}${m.path}">
<meta property="og:image" content="${profile.siteUrl}/${profile.photo.src}">
<meta name="theme-color" content="#0b5f55">
<script type="application/ld+json">${JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  url: profile.siteUrl + '/',
  image: `${profile.siteUrl}/${profile.photo.src}`,
  jobTitle: 'Research Assistant',
  affiliation: { '@type': 'CollegeOrUniversity', name: 'Jashore University of Science and Technology' },
  knowsAbout: ['Microplastics', 'Environmental contamination', 'Environmental management'],
  sameAs: profile.links.map((l) => l.url),
}).replace(/</g, '\\u003c')}</script>
<script>try{var m=localStorage.getItem('theme');if(m==='dark'||m==='light')document.documentElement.setAttribute('data-theme',m)}catch(e){}</script>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,500;12..96,650;12..96,750&family=Source+Sans+3:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="${base}assets/css/site.css?v=${ver('assets/css/site.css')}">
</head>`;
}

function header(t) {
  const n = t.nav;
  const links = ['interests', 'about', 'experience', 'publications', 'conferences', 'training', 'skills', 'education', 'contact']
    .map((k) => `      <li><a href="#${k}">${esc(n[k])}</a></li>`)
    .join('\n');
  return `
<div class="progress" id="progress" aria-hidden="true"></div>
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
      <button class="theme-btn" id="theme-btn" type="button" aria-label="${esc(n.themeLabel)}" title="${esc(n.themeLabel)}">
        <svg class="i-moon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>
        <svg class="i-sun" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>
      </button>
      <button class="menu-btn" id="menu-btn" aria-label="${esc(n.menuOpen)}" aria-expanded="false" aria-controls="nav-links"><span></span><span></span><span></span></button>
    </div>
  </nav>
</header>`;
}

function hero(t, base) {
  const h = t.hero;
  const facts = h.facts.map((f) => `<div><b data-count="${esc(f.value)}">${esc(f.value)}</b><span>${esc(f.label)}</span></div>`).join('\n          ');
  return `
  <section class="hero" id="home" aria-labelledby="hero-title">
    <div class="wrap hero-grid">
      <div class="hero-copy">
        <span class="eyebrow mono">${esc(h.eyebrow)}</span>
        <h1 id="hero-title">${esc(profile.name)}<span class="thin">${esc(h.tagline)} <span class="rotator" data-words="${esc(JSON.stringify(h.taglineWords))}"><span class="rot-word">${esc(h.taglineWords[0])}</span></span></span></h1>
        <p class="hero-lede">${h.ledeHtml}</p>
        <div class="actions">
          <a class="btn btn-primary" href="#publications">${ICON.book} ${esc(h.ctaPublications)}</a>
          <a class="btn btn-ghost" href="${base}${profile.cvFile}" download="${profile.cvFile.split('/').pop()}" id="cv-btn">${ICON.download} ${esc(h.ctaCv)}</a>
          <a class="btn btn-ghost" href="#contact">${ICON.mail} ${esc(h.ctaContact)}</a>
        </div>
        <ul class="profile-links" aria-label="${esc(h.profilesLabel)}">
          ${profile.links.map((l) => `<li><a href="${l.url}" target="_blank" rel="noopener">${esc(h.links[l.id])} ${ICON.out}</a></li>`).join('\n          ')}
          <li><a href="mailto:${profile.email}">${esc(h.links.email)} ${ICON.out}</a></li>
        </ul>
        <p class="hero-now"><span class="mono hero-now-label">${esc(h.currentLabel)}</span><span>${fill(h.currentHtml, { title: esc(profile.current) })}</span></p>
        <div class="facts">
          ${facts}
        </div>
      </div>

      <div class="hero-glow" aria-hidden="true"><span></span><span></span></div>
      <figure class="scope" aria-label="${esc(h.portraitLabel)}" style="margin:0">
        <div class="scope-lens"><img src="${base}${profile.photo.src}" alt="${esc(h.portraitAlt)}" width="${profile.photo.width}" height="${profile.photo.height}" fetchpriority="high"></div>
      </figure>
    </div>
  </section>`;
}

function about(t, base) {
  const a = t.about;
  return `${sectionOpen('about', '01', a.label, 'about-title', a.heading)}
        <div class="about-grid no-photo">
          <div>
            <div class="about-text">
              ${a.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('\n              ')}
            </div>
            <ul class="focus-list" aria-label="${esc(a.focusLabel)}">
              ${a.focus.map((f) => `<li>${esc(f)}</li>`).join('\n              ')}
            </ul>
          </div>
        </div>${sectionClose}`;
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
                ${item.statusClass ? `<span class="status ${item.statusClass}">${esc(r.status[item.statusClass])}</span>` : ''}
                <span class="mono">${esc(r.role[item.role])}</span>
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
  const vol = volunteering
    .map(
      (v) => `
          <article class="study">
            <div class="study-level" aria-hidden="true">${esc(r.volunteerLevel)}</div>
            <div>
              <h3>${esc(r.volunteerRole)}, ${esc(v.org)}</h3>
              <div class="study-meta"><span class="mono">${esc(v.place)}</span></div>
            </div>
          </article>`
    )
    .join('');
  return `${sectionOpen('experience', '', r.label, 'research-title', r.heading)}
        <p class="sec-intro">${esc(r.intro)}</p>
        <div class="research">${items}
        </div>
        <h3 class="sub-title mono">${esc(r.volunteerHeading)}</h3>
        <div class="research vol">${vol}
        </div>${sectionClose}`;
}

function interestsSection(t) {
  const it = t.interests;
  const cards = interests
    .map((k) => {
      const c = it.items[k.id];
      return `
          <li class="interest">
            <span class="interest-layer mono">${esc(c.layer)}</span>
            <h3>${esc(c.title)}</h3>
            <p>${esc(c.text)}</p>
            <a class="link-arrow" href="${k.link}">${esc(it.related)} ${ICON.out}</a>
          </li>`;
    })
    .join('');
  return `${sectionOpen('interests', '', it.label, 'interests-title', it.heading)}
        <p class="sec-intro">${esc(it.intro)}</p>
        <ul class="interests">${cards}
        </ul>${sectionClose}`;
}

function publicationsSection(t) {
  const p = t.publications;
  const cards = publications
    .map((pub) => {
      const doiUrl = pub.doi ? `https://doi.org/${pub.doi}` : null;
      const viewUrl = doiUrl || pub.url;
      const role = pub.authors && pub.authors.includes(profile.name) ? ` · ${p.coAuthor}` : '';
      const type = `${p.type}${role}${pub.openAccess ? ` · ${p.openAccess}` : ''}`;
      const authors = pub.authors
        ? `
            <p class="pub-authors">${pub.authors
              .map((a) => (a === profile.name ? `<span class="me">${esc(a)}</span>` : esc(a)))
              .join(', ')}</p>`
        : '';
      const rows = [
        pub.journal && `<dt>${esc(p.fields.journal)}</dt><dd class="pub-venue" lang="en">${esc(pub.journal)}</dd>`,
        !pub.journal && pub.publisher && `<dt>${esc(p.fields.publisher)}</dt><dd lang="en">${esc(pub.publisher)}</dd>`,
        pub.volume && `<dt>${esc(p.fields.volume)}</dt><dd>${esc(fill(pub.pages ? p.pagesText : p.volumeText, { volume: pub.volume, article: pub.article, pages: pub.pages }))}</dd>`,
        p.year[pub.id] && `<dt>${esc(p.fields.year)}</dt><dd>${esc(p.year[pub.id])}</dd>`,
        pub.doi && `<dt>${esc(p.fields.doi)}</dt><dd><a href="${doiUrl}" target="_blank" rel="noopener" class="mono">${esc(pub.doi)}</a></dd>`,
      ].filter(Boolean);
      const publisherLink = pub.publisherUrl
        ? `
              <a class="link-arrow" href="${pub.publisherUrl}" target="_blank" rel="noopener">${esc(p.publisherPage)} ${ICON.out}</a>`
        : '';
      return `
          <article class="pub${pub.featured ? ' featured' : ''}" data-topics="${(pub.topics || []).join(' ')}">
            <div class="pub-head">
              <span class="status published">${esc(p.published)}</span>
              <span class="pub-type mono">${esc(type)}</span>
            </div>
            <h3 lang="en">${esc(pub.title)}</h3>${authors}
            <dl>
              ${rows.join('\n              ')}
            </dl>
            <div class="pub-foot">
              <a class="btn btn-primary" href="${viewUrl}" target="_blank" rel="noopener">${esc(p.view)} ${ICON.out}</a>${publisherLink}
            </div>
          </article>`;
    })
    .join('\n');
  return `${sectionOpen('publications', '03', p.label, 'pubs-title', p.heading)}
        <p class="sec-intro">${esc(p.intro)}</p>
        <div class="pub-filters" role="group" aria-label="${esc(p.filterLabel)}">
          ${Object.entries(p.filters)
            .filter(([k]) => k === 'all' || publications.some((x) => (x.topics || []).includes(k)))
            .map(([k, v]) => `<button type="button" class="pf" data-filter="${k}" aria-pressed="${k === 'all'}">${esc(v)}</button>`)
            .join('\n          ')}
        </div>
        <p class="pub-count mono" id="pub-count" aria-live="polite" data-tpl="${esc(p.countText)}">${esc(fill(p.countText, { n: publications.length, total: publications.length }))}</p>
        <div class="pubs">${cards}
        </div>${sectionClose}`;
}

function conferencesSection(t, base) {
  const c = t.conferences;
  const list = conferences
    .map((k) => {
      const poster = k.poster
        ? `
              <p class="conf-poster">${fill(c.posterHtml, { code: esc(k.poster.code), title: esc(k.poster.title), authors: esc(k.poster.authors) })}</p>`
        : '';
      const host = k.host ? `
              <p class="conf-host">${esc(k.host)}</p>` : '';
      return `
            <li class="conf">
              <span class="status ${k.kind === 'poster' ? 'published' : 'event'}">${esc(c.kind[k.kind])}</span>
              <h3>${esc(k.title)}</h3>${host}${poster}
            </li>`;
    })
    .join('');
  const shots = gallery
    .map((g) => {
      const ph = c.photos[g.id];
      const ar = (g.width / g.height).toFixed(3);
      return `
          <figure class="shot" style="--ar: ${ar}">
            <button type="button" class="shot-btn" data-full="${base}${g.src}" aria-label="${esc(fill(c.enlarge, { name: ph.name }))}">
              <img src="${base}${g.src}" width="${g.width}" height="${g.height}" loading="lazy" decoding="async" alt="${esc(ph.alt)}">
            </button>
            <figcaption><span class="mono cap-kind">${esc(ph.kind)}</span>${esc(ph.caption)}</figcaption>
          </figure>`;
    })
    .join('');
  return `${sectionOpen('conferences', '04', c.label, 'conf-title', c.heading)}
        <p class="sec-intro">${esc(c.intro)}</p>
        <ol class="confs">${list}
        </ol>
        <h3 class="sub-title mono">${esc(c.presentationsHeading)}</h3>
        <div class="gallery" id="gallery">${shots}
        </div>${sectionClose}`;
}

function trainingSection(t) {
  const tr = t.training;
  const cards = training
    .map(
      (k) => `
          <li class="course">
            <div class="course-main">
              <h3>${esc(k.title)}</h3>
              <p class="course-host"><span class="sr">${esc(tr.hostLabel)}: </span>${esc(k.host)}</p>
            </div>
            <span class="course-days mono"><span class="sr">${esc(tr.durationLabel)}: </span>${esc(tr.days[k.days])}</span>
          </li>`
    )
    .join('');
  return `${sectionOpen('training', '05', tr.label, 'training-title', tr.heading)}
        <p class="sec-intro">${esc(tr.intro)}</p>
        <ul class="courses">${cards}
        </ul>${sectionClose}`;
}

function skillsSection(t) {
  const sk = t.skills;
  const groups = skills
    .map(
      (g) => `
          <div class="skill-group">
            <h3 class="mono">${esc(sk.groups[g.id])}</h3>
            <ul>${g.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>
          </div>`
    )
    .join('');
  return `${sectionOpen('skills', '06', sk.label, 'skills-title', sk.heading)}
        <div class="skills">${groups}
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
  return `${sectionOpen('education', '07', e.label, 'edu-title', e.heading)}
        <ol class="timeline">${items}
        </ol>${sectionClose}`;
}

function contact(t) {
  const c = t.contact;
  return `${sectionOpen('contact', '08', c.label, 'contact-title', c.heading)}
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
            ${profile.links
              .map(
                (l) => `<div class="contact-row">
              ${ICON.out}
              <div><span class="label">${esc(c.profilesLabel)}</span><a href="${l.url}" target="_blank" rel="noopener">${esc(t.hero.links[l.id])}</a></div>
            </div>`
              )
              .join('\n            ')}
            <div class="contact-row">
              ${ICON.phone}
              <div><span class="label">${esc(c.phoneLabel)}</span><a href="${profile.phoneHref}">${esc(profile.phoneDisplay)}</a></div>
              <button class="copy" type="button" data-copy="${profile.phoneHref.replace('tel:', '')}" id="copy-phone">${esc(t.ui.copy)}</button>
            </div>
          </div>
        </div>${sectionClose}`;
}

export function renderPage(t) {
  const base = t.meta.path === '/' ? '' : '../'.repeat(t.meta.path.split('/').filter(Boolean).length);
  // Only the strings the page script needs at runtime, as JSON (every "<" escaped).
  const runtime = JSON.stringify({ ui: t.ui }).replace(/</g, '\\u003c');
  return `${head(t, base)}
<body>
${header(t)}

<main id="main">${hero(t, base)}
${interestsSection(t)}
${about(t, base)}
${researchSection(t)}
${publicationsSection(t)}
${conferencesSection(t, base)}
${trainingSection(t)}
${skillsSection(t)}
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

<button type="button" class="to-top" id="to-top" aria-label="${esc(t.ui.toTop)}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="m5 12 7-7 7 7"/></svg></button>

<div class="toast" id="toast" role="status" aria-live="polite"></div>

<script>window.SITE_COPY = ${runtime};</script>
<script src="${base}assets/js/site.js?v=${ver('assets/js/site.js')}" defer></script>
</body>
</html>
`;
}
