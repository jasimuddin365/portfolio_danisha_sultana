// Facts, not prose: names, titles of published
// work, journals, identifiers, contact details and image files.
// Wording that visitors read as prose lives in en.js.

export const profile = {
  name: 'Danisha Sultana',
  initials: 'DS',
  email: 'danishasultana@gmail.com',
  phoneDisplay: '+880 1304-141204',
  phoneHref: 'tel:+8801304141204',
  cvFile: 'assets/Danisha-Sultana-CV.pdf',
  photo: { src: 'assets/danisha-sultana.jpg', width: 720, height: 864 },
  siteUrl: 'https://portfoliodanishasultana.vercel.app',
  // What I am working on now, shown in the hero.
  current:
    'Microplastics on the Hands of Informal Plastic Recycling Workers in Jashore, Bangladesh: Exposure Assessment, Worker Awareness and Implications for a Safe Circular Economy',
  // Public profiles, in the order they are shown.
  links: [
    { id: 'scholar', url: 'https://scholar.google.com/citations?user=SlG5B0oAAAAJ&hl=en' },
    { id: 'linkedin', url: 'https://www.linkedin.com/in/danisha-sultana-2587191b9' },
  ],
};

// Research interests; `link` is the section that holds the related work.
export const interests = [
  { id: 'food', link: '#publications' },
  { id: 'sediments', link: '#publications' },
  { id: 'health', link: '#publications' },
  { id: 'management', link: '#training' },
];

export const volunteering = [
  { id: 'bloodbank', org: 'JUST Blood Bank', place: 'Jashore University of Science and Technology' },
];

// Peer-reviewed articles, newest first. `id` links each entry to its
// translated labels in the language files.
export const publications = [
  {
    id: 'enceco2026',
    featured: false,
    topics: ['sediments', 'metals'],
    title:
      'Co-occurrence and wet–dry season contrasts in microplastic and heavy metal ecological risk in urban river sediments of Dhaka, Bangladesh',
    authors: [
      'Md Hasibuzzaman', 'Mahfuz Ahmmed', 'Ismail M Rahman', 'Sojib Islam', 'Md. Rajoun Ahmed',
      'Sadia Sultana Mitu', 'Jarin Tasnim Asha', 'Danisha Sultana', 'Md Tauhiduzzaman',
      'Tapos Kumar Chakraborty', 'Gopal Chandra Ghosh',
    ],
    journal: 'Environmental Chemistry and Ecotoxicology (Elsevier)',
    volume: '8',
    pages: '2834–2849',
    doi: '10.1016/j.enceco.2026.09.002',
    publisherUrl: 'https://www.sciencedirect.com/science/article/pii/S2590182626001578',
    openAccess: true,
  },
  {
    id: 'crfs2026',
    featured: false,
    topics: ['food', 'health'],
    title:
      'Microplastic contamination in commercial and traditional dairy products: occurrence, characteristics, and potential risk',
    authors: [
      'Sadia Sultana Mitu', 'Gopal Chandra Ghosh', 'Tapos Kumar Chakraborty', 'Samina Zaman',
      'Seiya Hanamoto', 'Yongkui Yang', 'Marfiah Ab Wahid', 'Ismail M. Rahman',
      'Md Hasibuzzaman', 'Jarin Tasnim Asha', 'Sojib Islam', 'Danisha Sultana', 'Mahfuz Ahmmed',
    ],
    journal: 'Current Research in Food Science (Elsevier)',
    volume: '12',
    article: '101330',
    doi: '10.1016/j.crfs.2026.101330',
    publisherUrl: 'https://www.sciencedirect.com/science/article/pii/S2665927126000304',
    openAccess: true,
  },
  {
    id: 'jhm2026',
    featured: false,
    topics: ['food', 'health'],
    title:
      'Tracing surface-adhered and internalized microplastics in leafy vegetables across urban and rural agroecosystems: Occurrence, characteristics, pollution indices, and exposure assessment',
    authors: [
      'Ismail M. Rahman', 'Gopal Chandra Ghosh', 'Sadia Sultana Mitu', 'Mahfuz Ahmmed',
      'Md Hasibuzzaman', 'Danisha Sultana', 'Jarin Tasnim Asha', 'Sojib Islam',
      'Md. Tauhiduzzaman', 'Tapos Kumar Chakraborty', 'Samina Zaman', 'Seiya Hanamoto',
      'Yongkui Yang', 'Marfiah Ab Wahid',
    ],
    journal: 'Journal of Hazardous Materials (Elsevier)',
    volume: '501',
    article: '140785',
    doi: '10.1016/j.jhazmat.2025.140785',
    publisherUrl: 'https://www.sciencedirect.com/science/article/abs/pii/S0304389425037057',
    openAccess: false,
  },
];

// Thesis titles are kept in the language they were written in.
export const research = [
  {
    id: 'msc',
    level: 'RA',
    title:
      'Microplastics on the Hands of Informal Plastic Recycling Workers in Jashore, Bangladesh: Exposure Assessment, Worker Awareness and Implications for a Safe Circular Economy',
    role: 'ra',
    statusClass: 'ongoing',
  },
  {
    id: 'bsc',
    level: 'B.Sc',
    role: 'bsc',
    title: 'Assessing Microplastics Contamination in Commercial Poultry Feed: A Study from Bangladesh',
    poster: {
      title: 'Contaminated Feed, Contaminated Food: Microplastics Detected in Poultry Feed Across Bangladesh',
      authors: 'Danisha Sultana, Tapos Kumar Chakraborty and Gopal Chandra Ghosh',
    },
  },
];

// Conference names are proper names, as printed on the CV and the poster.
export const conferences = [
  {
    id: 'challenges',
    title: '1st National Conference on Challenges in Environmental Science and Technology',
    host: 'Department of Environmental Science and Technology, Jashore University of Science and Technology',
    kind: 'poster',
    poster: {
      code: 'P-11',
      title: 'Assessing Microplastics in Commercial Poultry Feeds: A Study of Bangladesh',
      authors: 'Danisha Sultana*, Tapos Kumar Chakraborty and Gopal Chandra Ghosh',
    },
  },
  { id: 'chemsafety', title: 'National Seminar and Workshop on Chemical Safety and Laboratory Management', kind: 'participant' },
];

const CSIRL = 'Centre for Sophisticated Instrumentation & Research Laboratory (CSIRL), Jashore University of Science and Technology, Jashore-7408';
const EST = 'Department of Environmental Science and Technology, Jashore University of Science and Technology, Jashore-7408';
export const training = [
  { id: 'gcms', title: 'Hands-on training on GC-MS (Gas Chromatography and Mass Spectrometry)', short: 'GC-MS', host: CSIRL, days: 2 },
  { id: 'ftir', title: 'Hands-on training on FT-IR (Fourier Transform Infrared Spectroscopy)', short: 'FT-IR', host: CSIRL, days: 2 },
  { id: 'ems', title: 'Training in Environmental Management Systems', short: 'EMS', host: EST, days: 1 },
  { id: 'ohs', title: 'Training in Occupational Health, Safety, and Environmental Management Systems', short: 'OHS', host: EST, days: 1 },
];

export const skills = [
  { id: 'analysis', items: ['ArcGIS', 'OriginPro', 'SPSS'] },
  { id: 'office', items: ['MS Word', 'MS Excel', 'PowerPoint', 'Photoshop'] },
  { id: 'lab', items: ['GC-MS', 'FT-IR'] },
];

// Conference and presentation photos, shown in the Conferences section.
export const gallery = [
  { id: 'conference', src: 'assets/gallery/conference-poster-p11.jpg', width: 960, height: 1280 },
  { id: 'talk', src: 'assets/gallery/thesis-presentation.jpg', width: 1600, height: 1205 },
  { id: 'poster', src: 'assets/gallery/poster-crop.jpg', width: 470, height: 940 },
];

// Institutions keep their official English names.
export const education = [
  { id: 'ra', institution: 'Jashore University of Science and Technology', current: true },
  { id: 'bsc', institution: 'Jashore University of Science and Technology', score: { value: '3.54', max: '4.00' } },
  { id: 'hsc', institution: 'Sammilani Mohila Degree College, Jhikargacha, Jashore', score: { value: '4.75', max: '5.00' } },
  { id: 'ssc', institution: 'Jhikargacha Pilot Girls High School, Jhikargacha, Jashore', score: { value: '5.00', max: '5.00' } },
];
