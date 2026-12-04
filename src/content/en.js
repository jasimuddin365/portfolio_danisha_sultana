// All visible copy on the site: SEO metadata, navigation, every section, buttons,
// captions, footer and the messages the page script shows.
// Fields ending in `Html` may contain <strong>/<em>; everything else is plain text.
// Shared facts (names, paper titles, DOIs, contact details) live in profile.js.

export default {
  meta: {
    lang: 'en',
    locale: 'en_US',
    path: '/',
    title: 'Danisha Sultana',
    description:
      'Danisha Sultana is an Environmental Science and Technology researcher at Jashore University of Science and Technology, Bangladesh, studying microplastic contamination in food and agriculture.',
    ogTitle: 'Danisha Sultana · Environmental Science Researcher',
    ogDescription:
      'M.Sc researcher in Environmental Science and Technology at JUST, Bangladesh, working on microplastics in food and agroecosystems.',
  },

  nav: {
    skip: 'Skip to content',
    brandLabel: 'Danisha Sultana, back to top',
    menuOpen: 'Open menu',
    mainLabel: 'Main',
    about: 'About',
    research: 'Research',
    publications: 'Publications',
    activities: 'Activities',
    education: 'Education',
    contact: 'Contact',
  },

  hero: {
    eyebrow: 'Environmental Science & Technology · JUST, Bangladesh',
    tagline: 'Tracing microplastics from farm to food',
    ledeHtml:
      'M.Sc researcher at <strong>Jashore University of Science and Technology</strong>, studying how microplastics contaminate the food chain in Bangladesh, from poultry feed and leafy vegetables to wheat flour and bakery products.',
    ctaPublications: 'View publications',
    ctaCv: 'Download CV',
    ctaContact: 'Get in touch',
    facts: [
      { value: 'B.Sc', label: 'CGPA 3.54 / 4.00' },
      { value: 'M.Sc', label: 'In progress' },
      { value: '3 journal articles', label: 'Elsevier, 2025–26' },
    ],
    portraitLabel: 'Portrait of Danisha Sultana',
    portraitAlt: 'Portrait of Danisha Sultana',
    specimenTag: 'Sample · DS-01',
  },

  about: {
    label: 'About',
    heading: 'An environmental scientist focused on food safety',
    paragraphs: [
      'Danisha Sultana is a highly motivated Environmental Science graduate who holds a Bachelor of Science degree from Jashore University of Science and Technology (JUST).',
      'She is currently pursuing her M.Sc in Environmental Science and Technology at JUST. Her research looks at microplastic contamination in the food supply: how much is present, what it is made of, and what it means for human health.',
      'She aims to secure a master’s fellowship in a relevant discipline, so she can strengthen her research expertise and contribute to impactful scientific research.',
    ],
    focusLabel: 'Research focus',
    focus: ['Microplastics', 'Food contamination', 'Agroecosystems', 'Health risk assessment', 'Environmental pollution'],
  },

  research: {
    label: 'Research',
    heading: 'Research experience',
    intro: 'Thesis research at undergraduate and graduate level, both on microplastics in the Bangladeshi food chain.',
    status: { ongoing: 'Ongoing', submitted: 'Submitted' },
    meta: { msc: 'M.Sc research · JUST', bsc: 'B.Sc research · JUST' },
    // {title} and {authors} are filled from profile.js
    posterNoteHtml: 'Presented as the poster <em>“{title}”</em> ({authors}), with Danisha as corresponding author.',
  },

  publications: {
    label: 'Publications',
    heading: 'Conference & Journal Publications',
    intro:
      'Peer-reviewed journal articles on microplastics in food and the environment, followed by national seminars she has taken part in.',
    published: 'Published',
    type: 'Journal article',
    coAuthor: 'Co-author',
    openAccess: 'Open access',
    fields: { journal: 'Journal', publisher: 'Published on', volume: 'Volume', year: 'Year', doi: 'DOI' },
    // {volume} and {article} are filled from profile.js
    volumeText: '{volume}, Article {article}',
    pagesText: '{volume}, pp. {pages}',
    year: {
      jhm2026: '2026 (issue of 1 January 2026; online December 2025)',
      crfs2026: '2026 (online 28 January 2026)',
      enceco2026: '2026 (online 13 September 2026)',
    },
    view: 'View Publication',
    publisherPage: 'ScienceDirect page',
    seminarsHeading: 'Seminars & training',
    seminarKind: { training: 'Seminar & training', workshop: 'Seminar & workshop' },
  },

  activities: {
    label: 'Activities',
    heading: 'Research & Academic Activities',
    intro: 'Presenting research at Jashore University of Science and Technology.',
    enlarge: 'Enlarge photo: {name}',
    items: {
      talk: {
        name: 'research presentation',
        kind: 'Oral presentation',
        caption: 'Presenting research results in the Department of Environmental Science and Technology, JUST.',
        alt: 'Danisha Sultana at the lectern presenting a results slide to faculty and students in a classroom',
      },
      poster: {
        name: 'poster presentation',
        kind: 'Poster session',
        caption: 'With her poster on microplastics in poultry feed at a postgraduate poster session.',
        alt: 'Danisha Sultana standing beside her research poster on microplastics in poultry feed',
      },
      mural: {
        name: 'portrait beside a biodiversity mural',
        kind: 'Portrait',
        caption: 'Beside a mural on nature and biodiversity.',
        alt: 'Danisha Sultana standing in front of a painted mural about nature and biodiversity',
      },
    },
  },

  education: {
    label: 'Education',
    heading: 'Academic credentials',
    items: {
      msc: { title: 'M.Sc in Environmental Science and Technology', date: '2026 · Ongoing', extra: 'Session 2023–24' },
      bsc: { title: 'B.Sc in Environmental Science and Technology', date: '2020 – 2023', scoreLabel: 'CGPA' },
      hsc: { title: 'Higher Secondary Certificate (Science)', date: '2017 – 2019', scoreLabel: 'GPA' },
      ssc: { title: 'Secondary School Certificate (Science)', date: '2017', scoreLabel: 'GPA' },
    },
  },

  contact: {
    label: 'Contact',
    heading: 'Get in touch',
    cardTitle: 'Open to research fellowships and collaboration',
    cardText:
      'For research opportunities, fellowships or collaboration on microplastics and environmental health, reach Danisha by email or phone.',
    address: [
      'Department of Environmental Science and Technology',
      'Jashore University of Science and Technology',
      'Jashore 7408, Bangladesh',
    ],
    emailLabel: 'Email',
    phoneLabel: 'Phone',
  },

  footer: {
    copyright: '© 2026 Danisha Sultana · Jashore, Bangladesh',
    backToTop: 'Back to top ↑',
  },

  // Strings the page script shows after an interaction.
  ui: {
    menuOpen: 'Open menu',
    menuClose: 'Close menu',
    copy: 'Copy',
    copied: 'Copied',
    copiedToast: 'Copied {value}',
    copySelected: 'Selected. Press Ctrl+C or ⌘C to copy.',
    cvSaved: 'CV saved',
    cvBusy: 'A download prompt is already open.',
    cvError: 'The CV could not be downloaded here. Please try again in a browser.',
    photoViewer: 'Photo viewer',
    closePhoto: 'Close photo',
  },
};
