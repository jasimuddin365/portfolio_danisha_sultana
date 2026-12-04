// All visible copy on the site: SEO metadata, navigation, every section, buttons,
// captions, footer and the messages the page script shows. Written in the first person.
// Fields ending in `Html` may contain <strong>/<em>; everything else is plain text.
// Shared facts (names, paper titles, DOIs, contact details) live in profile.js.

export default {
  meta: {
    lang: 'en',
    locale: 'en_US',
    path: '/',
    title: 'Danisha Sultana',
    description:
      'Danisha Sultana, early-career researcher and research assistant in Environmental Science and Technology at Jashore University of Science and Technology, Bangladesh, working on microplastic contamination in the environment and food.',
    ogTitle: 'Danisha Sultana · Early-Career Environmental Researcher',
    ogDescription:
      'Research assistant in Environmental Science and Technology at JUST, Bangladesh, working on microplastics, environmental contamination and environmental management.',
  },

  nav: {
    skip: 'Skip to content',
    brandLabel: 'Danisha Sultana, back to top',
    menuOpen: 'Open menu',
    themeLabel: 'Switch between light and dark mode',
    mainLabel: 'Main',
    interests: 'Research',
    about: 'About',
    experience: 'Experience',
    publications: 'Publications',
    conferences: 'Conferences',
    training: 'Training',
    skills: 'Skills',
    education: 'Education',
    contact: 'Contact',
  },

  hero: {
    eyebrow: 'Early-career researcher · Research Assistant · JUST',
    tagline: 'Tracing microplastics through',
    // Rotate after the tagline; the first one shows when scripts are off.
    taglineWords: ['the environment', 'our food', 'river sediments', 'workers’ hands'],
    ledeHtml:
      'I study how microplastics contaminate the environment and the food chain in Bangladesh, from river sediments, poultry feed, leafy vegetables and dairy products to the hands of informal plastic recycling workers, at <strong>Jashore University of Science and Technology</strong>.',
    ctaPublications: 'Read my publications',
    ctaCv: 'Download CV',
    ctaContact: 'Get in touch',
    profilesLabel: 'Profiles',
    links: { scholar: 'Google Scholar', linkedin: 'LinkedIn', email: 'Email' },
    currentLabel: 'Currently',
    // {title} is the current project from profile.js
    currentHtml: 'Research Assistant on “<em>{title}</em>”',
    facts: [
      { value: '3', label: 'Journal articles' },
      { value: '2', label: 'National conferences' },
      { value: '4', label: 'Trainings completed' },
    ],
    portraitLabel: 'Portrait of Danisha Sultana',
    portraitAlt: 'Portrait of Danisha Sultana',
  },

  interests: {
    label: 'Research',
    heading: 'Research interests',
    intro: 'I follow microplastics and other contaminants from the environment into food, and ask what they mean for people.',
    related: 'Related work',
    items: {
      food: {
        layer: 'Food chain',
        title: 'Microplastics in food',
        text: 'How many microplastics reach poultry feed, dairy products and leafy vegetables, and what kinds they are.',
      },
      sediments: {
        layer: 'Rivers & sediments',
        title: 'Microplastics and heavy metals',
        text: 'How microplastics and heavy metals occur together in urban river sediments, and how their ecological risk shifts between wet and dry seasons.',
      },
      health: {
        layer: 'People',
        title: 'Exposure and health risk',
        text: 'Turning contamination data into exposure estimates and health risk assessments, from people who eat these foods to informal plastic recycling workers.',
      },
      management: {
        layer: 'Practice',
        title: 'Environmental management',
        text: 'Environmental management systems, occupational health and safety, and safe laboratory practice.',
      },
    },
  },

  about: {
    label: 'About',
    heading: 'Focused on environmental contamination and environmental management',
    paragraphs: [
      'I am an early-career researcher and Environmental Science graduate with a Bachelor of Science degree from Jashore University of Science and Technology (JUST). My work centres on environmental contamination and environmental management.',
      'I am currently working as a research assistant in Environmental Science and Technology at JUST. My research looks at microplastic contamination in the environment: how much is present, what it is made of, and what it means for human health.',
      'I aim to secure a master’s fellowship in a relevant discipline, so I can strengthen my research expertise and contribute to impactful research.',
    ],
    focusLabel: 'Research focus',
    focus: [
      'Microplastics',
      'Environmental contamination',
      'Environmental management',
      'Heavy metals',
      'Food safety',
      'Health risk assessment',
    ],
  },

  research: {
    label: 'Experience',
    heading: 'Research experience',
    intro: 'My research follows microplastics through food, the environment and people’s working lives in Bangladesh.',
    status: { ongoing: 'Ongoing', completed: 'Completed' },
    role: {
      ra: 'Research Assistant · Department of Environmental Science and Technology, JUST',
      bsc: 'B.Sc research · Department of Environmental Science and Technology, JUST',
    },
    // {title} and {authors} are filled from profile.js
    volunteerHeading: 'Volunteer experience',
    volunteerLevel: 'Vol',
    volunteerRole: 'Volunteer',
    posterNoteHtml: 'Presented as the poster <em>“{title}”</em> ({authors}); I am the corresponding author.',
  },

  publications: {
    label: 'Publications',
    heading: 'Journal Publications',
    intro: 'Peer-reviewed articles on microplastics and heavy metals in food and the environment, newest first.',
    published: 'Published',
    type: 'Journal article',
    coAuthor: 'Co-author',
    openAccess: 'Open access',
    fields: { journal: 'Journal', publisher: 'Published on', volume: 'Volume', year: 'Year', doi: 'DOI' },
    // {volume}, {article} and {pages} are filled from profile.js
    volumeText: '{volume}, Article {article}',
    pagesText: '{volume}, pp. {pages}',
    year: {
      jhm2026: '2026 (issue of 1 January 2026; online December 2025)',
      crfs2026: '2026 (online 28 January 2026)',
      enceco2026: '2026 (online 13 September 2026)',
    },
    filterLabel: 'Filter publications by topic',
    filters: { all: 'All', food: 'Food', sediments: 'Rivers & sediments', metals: 'Heavy metals', health: 'Health risk' },
    // {n} and {total} are counts
    countText: 'Showing {n} of {total} articles',
    view: 'View Publication',
    publisherPage: 'ScienceDirect page',
  },

  conferences: {
    label: 'Conferences',
    heading: 'Conferences & Presentations',
    intro: 'National conferences I have taken part in, and moments from presenting my research.',
    kind: { poster: 'Poster presentation', participant: 'Participant' },
    // {code}, {title} and {authors} are filled from profile.js
    posterHtml: 'Poster {code}: <em>“{title}”</em> ({authors})',
    presentationsHeading: 'Presentations',
    enlarge: 'Enlarge photo: {name}',
    photos: {
      conference: {
        name: 'poster presentation at the national conference',
        kind: 'Poster presentation',
        caption:
          'Discussing my poster P-11 on microplastics in commercial poultry feed at the 1st National Conference on Challenges in Environmental Science and Technology.',
        alt: 'Danisha Sultana and a visitor discussing poster P-11 on microplastics in commercial poultry feed',
      },
      talk: {
        name: 'research presentation',
        kind: 'Oral presentation',
        caption: 'Presenting research results in the Department of Environmental Science and Technology, JUST.',
        alt: 'Danisha Sultana at the lectern presenting a results slide to faculty and students in a classroom',
      },
      poster: {
        name: 'poster session',
        kind: 'Poster session',
        caption: 'With my poster on microplastics in poultry feed at a graduate poster session.',
        alt: 'Danisha Sultana standing beside a research poster on microplastics in poultry feed',
      },
    },
  },

  training: {
    label: 'Training',
    heading: 'Training & Courses',
    intro: 'Hands-on instrument training and courses in environmental and safety management.',
    durationLabel: 'Duration',
    days: { 1: '1 day', 2: '2 days' },
    hostLabel: 'Held by',
  },

  skills: {
    label: 'Skills',
    heading: 'Skills',
    groups: {
      analysis: 'Data analysis & GIS',
      office: 'Office & design',
      lab: 'Laboratory instruments (hands-on training)',
    },
  },

  education: {
    label: 'Education',
    heading: 'Academic credentials',
    items: {
      ra: { title: 'Research Assistant in Environmental Science and Technology', date: '2025 – Ongoing' },
      bsc: { title: 'B.Sc in Environmental Science and Technology', date: '2020 – 2023', scoreLabel: 'CGPA' },
      hsc: { title: 'Higher Secondary Certificate (Science)', date: '2017 – 2019', scoreLabel: 'GPA' },
      ssc: { title: 'Secondary School Certificate (Science)', date: '2017', scoreLabel: 'GPA' },
    },
  },

  contact: {
    label: 'Contact',
    heading: 'Let’s connect',
    cardTitle: 'Open to research fellowships and collaboration',
    cardText:
      'For research opportunities, fellowships or collaboration on microplastics, environmental contamination and environmental management, reach me by email or phone.',
    address: [
      'Department of Environmental Science and Technology',
      'Jashore University of Science and Technology',
      'Jashore 7408, Bangladesh',
    ],
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    profilesLabel: 'Profile',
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
    themeToDark: 'Switch to dark mode',
    themeToLight: 'Switch to light mode',
    photoViewer: 'Photo viewer',
    closePhoto: 'Close photo',
    toTop: 'Back to top',
  },
};
