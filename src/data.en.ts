// ============================================================
//  ENGLISH VERSION OF THE SITE
//  Same structure as data.ts (the French version).
//  If you change something in data.ts, change it here too.
// ============================================================

import type { Project, SkillGroup, Step } from './data'

export type { Project, SkillGroup, Step } from './data'

export const TODO = '[to complete]'

export const profile = {
  firstName: 'Marie',
  lastName: 'Peretti',
  role: 'Digital marketing & event communications',
  tagline:
    'Graduate of a Master’s in Digital Strategy & Innovation, with 2 years of work-study experience at Airbus. I am looking for a marketing role in Australia, a country I already know from four months living and working in Canberra.',
  location: 'Brive-la-Gaillarde, France · relocating to Australia',
  email: 'peretti.marie19@gmail.com',
  availability: 'open to roles in Australia',
  photo: '/photo.jpg',
  cvUrl: '/cv-marie-peretti-en.pdf',
  socials: {
    linkedin: 'https://www.linkedin.com/in/marie-peretti-147476269',
  },
}

export const about = {
  paragraphs: [
    'After a Bachelor’s in Marketing & Communication at PPA Business School, I completed a Master’s in Digital Strategy & Innovation Communication at the École Supérieure de Publicité in Toulouse.',
    'For 2 years, as a work-study student at the Airbus Quality Academy, I led projects, created video content and organised internal events, including Airbus Quality Day for 300 attendees. I now want to bring these project management and content creation skills to a team in Australia.',
    'I spent four months living and working in Australia, in a pub in Canberra, and fell in love with the country. I speak native French and fluent English. Outside work: rugby, travel and music.',
  ],
  values: [
    { title: 'Creative', text: 'Video, visuals, email: I love turning ideas into something real.' },
    { title: 'Positive', text: 'Energetic and good-humoured, every day.' },
    { title: 'Project management', text: '2 years leading projects at the Airbus Quality Academy.' },
  ],
}

export const skillGroups: SkillGroup[] = [
  {
    title: 'Strategy & projects',
    tone: 'butter',
    items: [
      '360° communication strategy',
      'Influencer marketing & UGC',
      'Customer journey',
      'TOFU / MOFU / BOFU funnels',
      'Lead scoring',
      'Event communications',
      'Project management',
      'Airbus tools (EDap, Momindum)',
    ],
  },
  {
    title: 'AI & content creation',
    tone: 'sky',
    items: [
      'Canva Pro & Magic Studio',
      'Midjourney / Adobe Firefly',
      'Gemini',
      'DaVinci Resolve',
      'CapCut',
      'Figma',
      'Photoshop & Illustrator (basics)',
    ],
  },
  {
    title: 'Social media',
    tone: 'butter',
    items: ['Meta Business Suite', 'Post scheduling tools', 'Instagram', 'TikTok', 'LinkedIn', 'Facebook'],
  },
  {
    title: 'CRM & email',
    tone: 'sky',
    items: ['HubSpot', 'Brevo', 'Mailchimp', 'Newsletters', 'Automated sequences'],
  },
  {
    title: 'Ads & data',
    tone: 'butter',
    items: ['Google Ads', 'Meta Ads Manager', 'Google Analytics 4', 'Looker Studio', 'Excel', 'Data analysis'],
  },
  { title: 'Soft skills', tone: 'burgundy', items: ['Creative', 'Positive', 'Energetic', 'Good-humoured', 'Fluent English'] },
]

export const projects: Project[] = [
  {
    slug: 'bonjour-brissie',
    slides: 0,
    title: 'Bonjour Brissie: live blog & SEO case study',
    context: 'Personal project · Live website · 2026',
    description:
      'A French recipe blog for Australian home cooks, built from scratch as a live digital marketing case study. Keyword strategy and topic clusters, on-page SEO and recipe structured data, GA4 event tracking, diet filters (vegan, gluten-free, dairy-free) and monthly “Behind the blog” reports with real numbers.',
    role: 'Everything: strategy, content, design and launch',
    tags: ['SEO', 'Content strategy', 'GA4 tracking', 'Web design', 'Copywriting'],
    image: '/projets/bonjour-brissie.jpg',
    link: 'https://perettimarie19-ux.github.io/bonjour-brissie/',
  },
  {
    slug: 'alchimiste',
    slides: 68,
    title: 'L’Alchimiste',
    context: 'Project · 2026',
    description:
      'Launching a premium monthly mixology box, with or without alcohol, for women aged 30 to 45. Project management, market research, personas, brand platform, visual identity and packaging, then a 3-phase campaign: pre-launch, launch party and post-launch.',
    role: 'The whole strategy, design, video and graphic creation',
    tags: ['Launch strategy', 'Visual identity', 'Graphic design', 'Video', 'Events'],
    image: '/projets/alchimiste.jpg',
    link: '#',
  },
  {
    slug: 'midica',
    slides: 42,
    title: 'Midica communication strategy',
    context: 'School project · ESP · 2026',
    description:
      'Bringing new life to a long-standing Toulouse homeware store with a younger audience, while keeping its appeal across generations. Concept “Midica, always close to the people of Toulouse”: brand platform, street marketing, competition, in-store event, influencer marketing, newsletter and a 9-month social media plan.',
    role: 'Digital marketing lead, influencer and event management',
    tags: ['360° strategy', 'Events', 'Influencer marketing', 'Social media'],
    image: '/projets/midica.jpg',
    link: '#',
  },
  {
    slug: 'serenis-crm',
    slides: 62,
    title: 'CRM Week — Sérénis',
    context: 'School project · ESP × ESD · 2026',
    description:
      'In a team of 6 (marketing and data), turning an insurer’s customer base into a profit engine. Segment analysis, small-business acquisition strategy (Google Ads, Meta, LinkedIn), landing page, social media strategy, email sequences and lead scoring.',
    role: 'Content manager',
    tags: ['CRM', 'Email marketing', 'Paid media', 'Social media'],
    image: '/projets/serenis-crm.jpg',
    link: '#',
  },
  {
    slug: 'loom-kids',
    slides: 14,
    title: 'Loom Kids launch',
    context: 'School project · ESP · 2026',
    description:
      'Planning the launch of a kids’ range for a sustainable fashion brand. Key idea: “durability becomes heritage”. Persona, 3 content pillars, redesigned product page, the “Unbreakable” campaign, a documentary series, video crash tests and an influencer strategy.',
    role: 'Customer journey lead',
    tags: ['Content strategy', 'Video', 'Influencer marketing', 'Sustainable fashion'],
    image: '/projets/loom-kids.jpg',
    link: '#',
  },
]

export const experience: Step[] = [
  {
    period: '2024 – 2026 · Work-study',
    title: 'Learning Project Leader & communications support',
    place: 'Airbus — Quality Academy, Toulouse (Blagnac)',
    text: [
      'Project management (CoC MAKE, authoring tool)',
      'Video content for the Quality Academy website',
      'Event management: team building, Airbus Quality Day (300 attendees)',
      'Digital support for training design (BMS, Problem Solving)',
    ],
  },
  {
    period: '2024',
    title: 'Event project',
    place: 'Toulouse en Cœur',
    text: ['Created an event from start to finish'],
  },
  {
    period: '2023 – 2024 · Work-study',
    title: 'Marketing & communications project manager',
    place: 'Flower Campings (holiday parks), Balma',
    text: [
      'Managed commercial activities',
      'Created content for social media and the website',
      'Worked with campsite managers on day-to-day operations',
    ],
  },
  {
    period: '2023 · Internship',
    title: 'Operational marketing & events',
    place: 'Paris-Normandie (regional newspaper), Rouen',
    text: [
      'Managed events during the Armada, an international tall-ships festival',
      'Created content for print, email and conferences',
      'Tracked the event’s media coverage',
    ],
  },
  {
    period: 'Australia · 4 months',
    title: 'Bar & floor staff',
    place: 'Pub, Canberra, ACT',
    text: ['Customer service in a busy Australian pub, in English every day'],
  },
]

export const education: Step[] = [
  {
    period: '2024 – 2026',
    title: 'Master’s in Digital Strategy & Innovation Communication',
    place: 'École Supérieure de Publicité (ESP), Toulouse',
    text: 'Master’s degree (5 years of higher education)',
  },
  {
    period: '2020 – 2024',
    title: 'Bachelor’s in Marketing & Communication',
    place: 'PPA Business School',
    text: '',
  },
]

export const nav = [
  { href: '#a-propos', label: 'About' },
  { href: '#competences', label: 'Skills' },
  { href: '#projets', label: 'Projects' },
  { href: '#parcours', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
]

export const ui = {
  lang: 'en',
  langSwitch: { href: '../', label: 'FR', aria: 'Voir le site en français' },
  skipLink: 'Skip to content',
  mainNav: 'Main navigation',
  mobileNav: 'Mobile navigation',
  openMenu: 'Open menu',
  closeMenu: 'Close menu',
  availability: 'Availability',
  hello: 'Hi, I’m',
  portraitOf: 'Portrait of',
  writeTo: 'Email',
  contactMe: 'Contact me',
  seeProjects: 'See my projects',
  myCv: 'My CV',
  socials: 'Social links',
  goToAbout: 'Go to the About section',
  aboutEyebrow: 'About',
  aboutTitle: 'Who am I?',
  skillsEyebrow: 'Skills',
  skillsTitle: 'My toolbox',
  skillsIntro: 'Strategy, AI, social media, CRM, ads and data: the tools of modern marketing.',
  projectsEyebrow: 'Projects',
  projectsTitle: 'Selected work',
  coverOf: 'Cover of the project',
  myRole: 'My role: ',
  seeProject: 'See the full project',
  journeyEyebrow: 'Background',
  journeyTitle: 'Experience and education',
  experience: 'Experience',
  education: 'Education',
  backToProjects: 'Back to projects',
  seeOnline: 'See the project online',
  presentationLabel: 'Project presentation',
  presentation: 'The presentation',
  slides: 'slides',
  slideHint: 'Tap or click a slide to enlarge it.',
  slidesNote: 'The slides were created in French. I am happy to walk you through them in English.',
  enlargeSlide: (n: number, total: number) => `Enlarge slide ${n} of ${total}`,
  slideAlt: 'slide',
  otherProjects: 'Other projects',
  prevProject: 'Previous project',
  nextProject: 'Next project',
  talkTitle: 'Want to talk about it?',
  talkText: 'I would be glad to present this project to you in more detail.',
  contactEyebrow: 'Contact',
  contactTitle: 'Let’s work together',
  writeMe: 'Get in touch',
  contactText: 'A role, a question, or just want to chat? I would love to hear from you.',
  emailLabel: 'Email',
  locationLabel: 'Location',
  nameLabel: 'Name',
  namePlaceholder: 'Your name',
  emailPlaceholder: 'you@example.com',
  messageLabel: 'Message',
  messagePlaceholder: 'Your message',
  send: 'Send',
  sent: 'Your email app will open with the message ready to send.',
  backToTop: 'Back to top ↑',
}
