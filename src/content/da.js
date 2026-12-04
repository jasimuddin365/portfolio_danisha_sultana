// Dansk tekst til alle synlige strenge på sitet.
// Felter der ender på `Html` må indeholde <strong>/<em>; alt andet er ren tekst.
// Fælles fakta (navne, artikeltitler, DOI'er, kontaktoplysninger) ligger i profile.js
// og oversættes ikke: titler på publiceret forskning og officielle navne står på originalsproget.

export default {
  meta: {
    lang: 'da',
    locale: 'da_DK',
    path: '/da/',
    title: 'Danisha Sultana',
    description:
      'Danisha Sultana er forsker i miljøvidenskab og -teknologi ved Jashore University of Science and Technology i Bangladesh og undersøger mikroplastforurening i fødevarer og landbrug.',
    ogTitle: 'Danisha Sultana · Forsker i miljøvidenskab',
    ogDescription:
      'Kandidatstuderende og forsker i miljøvidenskab og -teknologi ved JUST i Bangladesh, med fokus på mikroplast i fødevarer og agroøkosystemer.',
  },

  nav: {
    skip: 'Gå til indhold',
    brandLabel: 'Danisha Sultana, til toppen',
    menuOpen: 'Åbn menu',
    mainLabel: 'Hovedmenu',
    about: 'Om',
    research: 'Forskning',
    publications: 'Publikationer',
    activities: 'Aktiviteter',
    education: 'Uddannelse',
    contact: 'Kontakt',
    languageLabel: 'Sprog',
  },

  hero: {
    eyebrow: 'Miljøvidenskab og -teknologi · JUST, Bangladesh',
    tagline: 'Sporer mikroplast fra jord til bord',
    ledeHtml:
      'Kandidatstuderende og forsker ved <strong>Jashore University of Science and Technology</strong>, der undersøger, hvordan mikroplast forurener fødevarekæden i Bangladesh, fra fjerkræfoder og bladgrøntsager til hvedemel og bagværk.',
    ctaPublications: 'Se publikationer',
    ctaCv: 'Hent CV',
    ctaContact: 'Kontakt',
    facts: [
      { value: 'B.Sc', label: 'CGPA 3,54 / 4,00' },
      { value: 'M.Sc', label: 'I gang' },
      { value: '2 tidsskriftartikler', label: 'Elsevier, 2026' },
    ],
    portraitLabel: 'Portræt af Danisha Sultana',
    portraitAlt: 'Portræt af Danisha Sultana',
    specimenTag: 'Prøve · DS-01',
  },

  about: {
    label: 'Om',
    heading: 'Miljøforsker med fokus på fødevaresikkerhed',
    paragraphs: [
      'Danisha Sultana er en yderst motiveret dimittend i miljøvidenskab med en bachelorgrad (B.Sc) fra Jashore University of Science and Technology (JUST).',
      'Hun læser i øjeblikket sin kandidatuddannelse (M.Sc) i miljøvidenskab og -teknologi ved JUST. Hendes forskning handler om mikroplast i fødevarer: hvor meget der findes, hvad det består af, og hvad det betyder for menneskers sundhed.',
      'Hendes mål er at opnå et kandidatstipendium inden for et relevant fagområde, så hun kan styrke sin forskningsmæssige ekspertise og bidrage til forskning, der gør en forskel.',
    ],
    focusLabel: 'Forskningsområder',
    focus: ['Mikroplast', 'Fødevareforurening', 'Agroøkosystemer', 'Sundhedsrisikovurdering', 'Miljøforurening'],
  },

  research: {
    label: 'Forskning',
    heading: 'Forskningserfaring',
    intro: 'Specialeprojekter på bachelor- og kandidatniveau, begge om mikroplast i den bangladeshiske fødevarekæde.',
    status: { ongoing: 'I gang', submitted: 'Indsendt' },
    meta: { msc: 'Kandidatspeciale · JUST', bsc: 'Bachelorprojekt · JUST' },
    posterNoteHtml: 'Præsenteret som posteren <em>“{title}”</em> ({authors}), med Danisha som korresponderende forfatter.',
  },

  publications: {
    label: 'Publikationer',
    heading: 'Konference- og tidsskriftpublikationer',
    intro:
      'Fagfællebedømte tidsskriftartikler om mikroplast i fødevarer og miljøet, efterfulgt af nationale seminarer, hun har deltaget i.',
    published: 'Udgivet',
    type: 'Tidsskriftartikel · Medforfatter',
    openAccess: 'Open access',
    fields: { journal: 'Tidsskrift', volume: 'Bind', year: 'År', doi: 'DOI' },
    volumeText: '{volume}, artikel {article}',
    year: {
      jhm2026: '2026 (nummer af 1. januar 2026; online december 2025)',
      crfs2026: '2026 (online 28. januar 2026)',
    },
    view: 'Se publikation',
    publisherPage: 'Side på ScienceDirect',
    seminarsHeading: 'Seminarer og kurser',
    seminarKind: { training: 'Seminar og kursus', workshop: 'Seminar og workshop' },
  },

  activities: {
    label: 'Aktiviteter',
    heading: 'Forsknings- og studieaktiviteter',
    intro: 'Præsentation af forskning ved Jashore University of Science and Technology.',
    enlarge: 'Forstør billede: {name}',
    items: {
      talk: {
        name: 'forskningspræsentation',
        kind: 'Mundtlig præsentation',
        caption: 'Præsenterer forskningsresultater på Institut for Miljøvidenskab og -teknologi, JUST.',
        alt: 'Danisha Sultana ved talerstolen, hvor hun præsenterer et resultatslide for undervisere og studerende i et klasselokale',
      },
      poster: {
        name: 'posterpræsentation',
        kind: 'Postersession',
        caption: 'Ved sin poster om mikroplast i fjerkræfoder til en postersession for kandidatstuderende.',
        alt: 'Danisha Sultana står ved sin forskningsposter om mikroplast i fjerkræfoder',
      },
      mural: {
        name: 'portræt foran et vægmaleri om biodiversitet',
        kind: 'Portræt',
        caption: 'Foran et vægmaleri om natur og biodiversitet.',
        alt: 'Danisha Sultana står foran et vægmaleri om natur og biodiversitet',
      },
    },
  },

  education: {
    label: 'Uddannelse',
    heading: 'Uddannelse',
    items: {
      msc: { title: 'M.Sc i miljøvidenskab og -teknologi', date: '2026 · I gang', extra: 'Årgang 2023–24' },
      bsc: { title: 'B.Sc i miljøvidenskab og -teknologi', date: '2020 – 2023', scoreLabel: 'CGPA' },
      hsc: { title: 'Higher Secondary Certificate (naturvidenskab)', date: '2017 – 2019', scoreLabel: 'GPA' },
      ssc: { title: 'Secondary School Certificate (naturvidenskab)', date: '2017', scoreLabel: 'GPA' },
    },
  },

  contact: {
    label: 'Kontakt',
    heading: 'Kontakt',
    cardTitle: 'Åben for forskningsstipendier og samarbejde',
    cardText:
      'Kontakt Danisha på e-mail eller telefon om forskningsmuligheder, stipendier eller samarbejde om mikroplast og miljøsundhed.',
    address: [
      'Department of Environmental Science and Technology',
      'Jashore University of Science and Technology',
      'Jashore 7408, Bangladesh',
    ],
    emailLabel: 'E-mail',
    phoneLabel: 'Telefon',
  },

  footer: {
    copyright: '© 2026 Danisha Sultana · Jashore, Bangladesh',
    backToTop: 'Til toppen ↑',
  },

  ui: {
    menuOpen: 'Åbn menu',
    menuClose: 'Luk menu',
    copy: 'Kopiér',
    copied: 'Kopieret',
    copiedToast: '{value} er kopieret',
    copySelected: 'Markeret. Tryk Ctrl+C eller ⌘C for at kopiere.',
    cvSaved: 'CV gemt',
    cvBusy: 'Der er allerede en download i gang.',
    cvError: 'CV’et kunne ikke hentes her. Prøv igen i en browser.',
    photoViewer: 'Billedfremviser',
    closePhoto: 'Luk billede',
  },
};
