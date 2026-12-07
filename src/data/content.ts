// ─────────────────────────────────────────────────────────────
//  All portfolio copy lives here. Edit this file to update the site.
//  Sources: Sachin's résumé, and his public GitHub repositories
//  (github.com/sachinpanchal1170-bhip), checked December 2026. Keep it truthful.
// ─────────────────────────────────────────────────────────────

export const GITHUB_USER = 'sachinpanchal1170-bhip';

export const profile = {
  name: 'Sachin Panchal',
  /** Professional name used everywhere on the site. */
  fullName: 'Sachin Panchal',
  title: 'Web Developer',
  focus: ['Shopify & E‑commerce', 'PHP · MySQL', 'React', 'AI‑assisted workflows'],
  location: 'Gandhinagar, Gujarat — India',
  email: 'Sachin.shiva635@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sachin-panchal-a371802a8/',
  github: `https://github.com/${GITHUB_USER}`,
  resume: '/Sachin-Panchal-Resume-Dec-2026.pdf',
  /** Previous role. Sachin has left PrintDeed; never describe it as current. */
  previously: 'Store Setup Intern at PrintDeed',
  languages: ['English', 'Hindi', 'Gujarati'],
};

export const hero = {
  lines: ['Building the web.', 'Shipping commerce.', 'Automating the rest.'],
  intro:
    'I’m a Computer Engineering graduate, previously a Store Setup Intern at PrintDeed. I set up and customise Shopify stores, build PHP & MySQL applications and responsive websites, and use AI‑assisted workflows to ship faster.',
};

export const about = {
  lead: 'I like software that earns its place — practical, reliable, and quietly fast.',
  paragraphs: [
    'I’m a Computer Engineering graduate from Gandhinagar. I earned a Diploma at VPMP Polytechnic, then a Bachelor’s degree at Vidush Somany Institute of Technology and Research, and completed two web development internships along the way.',
    'From April 2026 to December 2026 I was a Store Setup Intern at PrintDeed. I set up and maintained client‑facing Shopify stores, customised storefront sections with HTML, CSS and JavaScript, and fixed the layout, pricing and display issues that get between a product and a customer.',
    'Outside the storefront I build database‑driven PHP & MySQL applications and responsive websites. I use AI‑assisted, prompt‑based development to get from idea to working code faster.',
  ],
  facts: [
    { k: 'Based in', v: 'Gandhinagar, Gujarat' },
    { k: 'Previously', v: 'Store Setup Intern · PrintDeed' },
    { k: 'Degree', v: 'BE, Computer Engineering' },
    { k: 'Languages', v: 'English · Hindi · Gujarati' },
  ],
  interests: ['AI automation', 'Prompt‑based development', 'Practical software', 'E‑commerce experiences'],
};

export type SkillGroup = { id: string; title: string; blurb: string; items: string[]; note?: string };

export const skills: SkillGroup[] = [
  {
    id: 'web',
    title: 'Web Development',
    blurb: 'From markup and styling to server‑side logic and relational data.',
    items: ['HTML', 'CSS', 'JavaScript', 'PHP', 'MySQL', 'Responsive UI'],
  },
  {
    id: 'shopify',
    title: 'E‑commerce & Shopify',
    blurb: 'Setting up and maintaining live stores, from catalogue structure to theme sections.',
    items: ['Store setup', 'Product management', 'Theme customisation', 'Pricing & variants', 'Collections & content'],
  },
  {
    id: 'frontend',
    title: 'Modern Front‑end',
    blurb: 'Component‑based sites with build tooling, shown in my public GitHub projects.',
    items: ['React', 'Vite', 'Tailwind CSS', 'SEO metadata', 'Static deployment (Vercel)'],
    note: 'Demonstrated in GitHub projects',
  },
  {
    id: 'ai',
    title: 'AI & Automation',
    blurb: 'Using AI tools and scripts to cut repetitive work and ship faster.',
    items: ['AI‑assisted development', 'Prompt‑based workflows', 'Basic AI automation', 'Data collection automation'],
  },
  {
    id: 'tools',
    title: 'Tools & Data',
    blurb: 'My everyday toolkit for writing, versioning and running code, and for modelling data.',
    items: ['Git', 'GitHub', 'VS Code', 'XAMPP', 'Database management'],
  },
  {
    id: 'soft',
    title: 'Working Style',
    blurb: 'How I work in a team and on a problem.',
    items: ['Teamwork', 'Problem solving', 'Troubleshooting', 'English · Hindi · Gujarati'],
  },
];

export type Role = {
  company: string;
  title: string;
  period: string;
  location?: string;
  kind: 'role' | 'internship';
  summary: string;
  points: string[];
  tags: string[];
};

export const experience: Role[] = [
  {
    company: 'PrintDeed',
    title: 'Store Setup Intern',
    // Matches the résumé: April 2026 – December 2026.
    period: 'April 2026 — December 2026',
    location: 'Gandhinagar, Gujarat',
    kind: 'role',
    summary:
      'Previously at PrintDeed. I was part of the team that set up, customised and maintained client‑facing Shopify stores: the catalogue, the storefront and the fixes in between.',
    points: [
      'Set up and managed Shopify stores: products, pricing, variants, images, collections and content updates.',
      'Customised storefront sections and page layouts using HTML, CSS, JavaScript and theme customisation.',
      'Identified and resolved UI, layout, responsive‑design, product‑configuration, pricing and display issues.',
      'Shipped responsive front‑end improvements and supported e‑commerce maintenance against project requirements.',
      'Used AI‑assisted development and prompt‑based workflows to speed up coding, content updates, troubleshooting and repetitive tasks.',
    ],
    tags: ['Shopify', 'HTML', 'CSS', 'JavaScript', 'AI workflows'],
  },
  {
    company: 'Cybernet IT Solution',
    title: 'Web Development Internship',
    period: '2025',
    kind: 'internship',
    summary: 'Completed web development internship — certificate awarded.',
    points: [],
    tags: ['Web development'],
  },
  {
    company: 'Krutanic',
    title: 'Full Stack Web Development Internship',
    period: '2024',
    kind: 'internship',
    summary: 'Completed full stack web development internship — certificate awarded.',
    points: [],
    tags: ['Full stack'],
  },
];

// ── Projects (case studies) ─────────────────────────────────
//  Every statement below comes from one of two sources, named in each project's `source`:
//  the résumé, or the project's public repository (code read December 2026). Don't add outcomes,
//  numbers or features that those sources don't show.

export type Shot = { src: string; alt: string; device: 'desktop' | 'mobile'; caption?: string };

export type ProjectGroup = 'professional' | 'personal' | 'independent';

export const projectGroups: { id: ProjectGroup; label: string; blurb: string }[] = [
  {
    id: 'professional',
    label: 'Professional Experience',
    blurb: 'Work done in a role, on a team, for real clients.',
  },
  {
    id: 'personal',
    label: 'Personal Projects',
    blurb: 'Projects I designed and built myself. Live demos and code where they’re public.',
  },
  {
    id: 'independent',
    label: 'Independent Work',
    blurb: 'Self‑directed automation work.',
  },
];

export type Project = {
  id: string;
  group: ProjectGroup;
  name: string;
  /** Short name for navigation and labels. */
  short: string;
  category: string;
  period?: string;
  summary: string;
  overview: string;
  objective: string;
  problem: string;
  role: string;
  responsibilities: string[];
  tools: string[];
  features: string[];
  implementation: string[];
  challenges: { title: string; approach: string }[];
  /** Known limits, stated openly. */
  limitations?: string[];
  /** Real screenshots only. First desktop = cover, first mobile = phone frame, the rest = gallery. */
  shots: Shot[];
  /** Words shown on the typographic cover when there are no screenshots. */
  coverWords?: string[];
  /** Why there are no screenshots or code, shown instead of links. */
  privacyNote?: string;
  /** Where the facts on this page come from. */
  source: string;
  repo?: string;
  live?: string;
  /** Tint used behind this project's visuals, so each case study keeps its own character. */
  tint: string;
};

const GH = 'https://github.com/sachinpanchal1170-bhip';

export const projects: Project[] = [
  {
    id: 'printdeed-shopify',
    group: 'professional',
    name: 'Shopify Store Setup at PrintDeed',
    short: 'PrintDeed · Shopify',
    category: 'E‑commerce · Shopify',
    period: 'April 2026 — December 2026',
    summary:
      'Store setup and storefront customisation for client‑facing Shopify stores: catalogue, layout, and the pricing and display details that customers notice.',
    overview:
      'As a Store Setup Intern at PrintDeed (Gandhinagar), I worked on the team that set up and maintained client‑facing Shopify stores. The work covered the catalogue in the Shopify admin and the storefront itself: sections, layouts and responsive fixes.',
    objective:
      'Get each store’s products, prices and variants right, and make its pages look and work as intended on every screen, in line with the project’s requirements.',
    problem:
      'An online store loses trust when a variant shows the wrong price, an image is missing or a section breaks on a phone. Each of these sits between a product and a sale.',
    role: 'Store Setup Intern, team member',
    responsibilities: [
      'Set up and managed Shopify stores: products, pricing, variants, images, collections and content updates',
      'Customised storefront sections and page layouts with HTML, CSS, JavaScript and theme customisation',
      'Identified and resolved UI, layout, responsive‑design, product‑configuration, pricing and display issues',
      'Supported client‑facing store maintenance and the implementation of project requirements',
    ],
    tools: ['Shopify', 'Theme customisation', 'HTML', 'CSS', 'JavaScript', 'AI‑assisted development'],
    features: [
      'Product catalogues with prices, variants, images and collections set up in the Shopify admin',
      'Storefront sections and page layouts customised to each store’s requirements',
      'Responsive front‑end updates for layouts that didn’t hold up on smaller screens',
    ],
    implementation: [
      'Catalogue, collections and content managed in the Shopify admin',
      'Theme customisation with HTML, CSS and JavaScript for sections and layouts',
      'AI‑assisted, prompt‑based workflows to speed up coding, content updates, troubleshooting and repetitive tasks',
    ],
    challenges: [
      {
        title: 'Configuration errors customers can see',
        approach:
          'Product configuration, pricing and display issues were part of the job. I helped find them and fix them at the source, in the product and variant setup, so the storefront showed the right thing.',
      },
      {
        title: 'Layouts that break on small screens',
        approach:
          'I worked on UI improvements and responsive front‑end updates in HTML, CSS and JavaScript, customising theme sections instead of working around them.',
      },
      {
        title: 'A lot of repetitive work',
        approach:
          'Catalogue and content updates repeat. I used AI‑assisted, prompt‑based workflows to speed up coding, content updates and troubleshooting.',
      },
    ],
    shots: [],
    coverWords: ['Catalogue', 'Variants', 'Pricing', 'Sections', 'Responsive'],
    privacyNote:
      'Client work done on a team. The stores belong to PrintDeed’s clients, so no store names, links or screenshots are published here, and I didn’t own these platforms end to end.',
    source: 'Résumé (PrintDeed role, April 2026 — December 2026)',
    tint: '#e9b13b',
  },
  {
    id: 'ev-booking',
    group: 'personal',
    name: 'EV Two‑Wheeler Booking System',
    short: 'EV Booking',
    category: 'Web application · PHP & MySQL',
    summary:
      'An online booking platform for electric two‑wheelers: pick a vehicle and model, place a booking, and follow its status.',
    overview:
      'A database‑driven web application for booking electric two‑wheelers, built with PHP and MySQL on the back end and HTML, CSS and JavaScript on the front end.',
    objective:
      'Let a customer choose a vehicle and model, book it online and check where the booking stands, with the booking data handled on the server.',
    problem:
      'Without an online flow, booking a vehicle means a visit or a phone call, and the customer has no easy way to see where the booking stands.',
    role: 'Developer',
    responsibilities: [
      'Developed the booking platform with PHP and MySQL',
      'Implemented vehicle and model selection, booking management and booking status tracking',
      'Built the interactive front‑end interfaces with HTML, CSS and JavaScript',
      'Implemented session management and the back‑end handling of booking data',
    ],
    tools: ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript', 'Sessions'],
    features: ['Vehicle and model selection', 'Booking management', 'Booking status tracking'],
    implementation: [
      'PHP back end with booking data stored in MySQL',
      'Session management on the server',
      'Interactive front end in HTML, CSS and JavaScript',
    ],
    challenges: [
      {
        title: 'Keeping state across a multi‑step flow',
        approach: 'Session management in PHP, with booking data handled on the back end rather than in the browser.',
      },
      {
        title: 'Showing a booking’s progress',
        approach: 'Booking status tracking, backed by the booking records in MySQL.',
      },
    ],
    shots: [],
    coverWords: ['Select', 'Book', 'Track'],
    privacyNote: 'The code and screenshots aren’t public yet, so this page describes the project from my résumé only.',
    source: 'Résumé (Projects section)',
    tint: '#7fb59a',
  },
  {
    id: 'landing-pages',
    group: 'personal',
    name: 'Business Landing Pages: Nova Networks & Evo Systems',
    short: 'Landing Pages',
    category: 'Front‑end · HTML & CSS',
    period: 'May 2026',
    summary:
      'Two long‑form landing pages for fictional digital‑services companies, each one self‑contained HTML file with no framework and no JavaScript.',
    overview:
      'Nova Networks is a digital agency page and Evo Systems a business‑solutions page. Each is a single HTML file with embedded CSS, deployed as static files on Vercel with a small hub page that links to both.',
    objective:
      'Show a complete agency‑style marketing site, from structure and typography to responsive behaviour, using only HTML and CSS.',
    problem:
      'A service business needs one page that explains what it does, shows proof and gets people to make contact. A page that long, with services, pricing, team, FAQs and reviews, also has to stay readable and easy to move around on a phone.',
    role: 'Sole developer: structure, styling and deployment',
    responsibilities: [
      'Planned the section structure of both pages',
      'Wrote all of the HTML and CSS',
      'Built the responsive layouts and breakpoints',
      'Deployed both pages and the hub page to Vercel',
    ],
    tools: ['HTML', 'CSS Grid', 'Flexbox', 'Vercel'],
    features: [
      'Nova Networks: hero, about, five services with their own sub‑service cards, portfolio, FAQs, testimonials, call to action, contact form and footer',
      'Evo Systems: hero with headline stats, services, process, industry solutions, team, stats, client logos, three‑tier pricing, reviews and a newsletter sign‑up',
      'Sticky header and smooth scrolling to in‑page sections on both pages',
      'A hub page that links to both templates',
    ],
    implementation: [
      'Pure HTML and CSS. Each page is one file, so there is no build step',
      'CSS Grid for card layouts (three‑, four‑ and five‑column grids) and Flexbox for navigation and rows',
      'position: sticky for the header and scroll-behavior: smooth for anchor links',
      'CSS keyframe animations (float, fade) on Evo Systems',
    ],
    challenges: [
      {
        title: 'Wide grids on narrow screens',
        approach:
          'Nova Networks’ portfolio uses fixed 340px columns. It steps from three columns to two at 1150px and to one at 768px, with a third breakpoint at 992px for the other sections. Evo Systems collapses its grids at 992px.',
      },
      {
        title: 'Getting around a long page',
        approach: 'A sticky header keeps the navigation in reach, and smooth scrolling makes jumps between sections easy to follow.',
      },
      {
        title: 'Two identities from one toolset',
        approach:
          'Each brand is its own file with its own section order and rhythm. Evo Systems leans on pricing, stats and team blocks; Nova Networks on services and portfolio.',
      },
    ],
    limitations: [
      'The brands, statistics, testimonials and client lists are placeholder content for the templates.',
      'The contact forms have no action, so they don’t send anything yet.',
      'One source image is about 13 MB and slows the first load. Compressing it is the next fix.',
    ],
    shots: [
      { src: '/images/projects/nova-networks-desktop.webp', alt: 'Nova Networks landing page hero on desktop', device: 'desktop', caption: 'Nova Networks · desktop' },
      { src: '/images/projects/nova-networks-mobile.webp', alt: 'Nova Networks landing page on a phone', device: 'mobile', caption: 'Nova Networks · mobile' },
      { src: '/images/projects/evo-systems-desktop.webp', alt: 'Evo Systems landing page hero on desktop', device: 'desktop', caption: 'Evo Systems · desktop' },
      { src: '/images/projects/evo-systems-mobile.webp', alt: 'Evo Systems landing page on a phone', device: 'mobile', caption: 'Evo Systems · mobile' },
      { src: '/images/projects/nova-networks-desktop-2.webp', alt: 'Nova Networks about and services sections', device: 'desktop', caption: 'Nova Networks · further down the page' },
      { src: '/images/projects/evo-systems-desktop-2.webp', alt: 'Evo Systems services sections', device: 'desktop', caption: 'Evo Systems · further down the page' },
    ],
    source: 'Public repository and live demo (code read December 2026)',
    repo: `${GH}/Projects`,
    live: 'https://projects-hhxf.vercel.app/',
    tint: '#4c7bd9',
  },
  {
    id: 'pixelcraft-faq',
    group: 'personal',
    name: 'PixelCraft FAQ Page',
    short: 'FAQ Page',
    category: 'Front‑end · Accessible HTML & CSS',
    period: 'May 2026',
    summary:
      'A help‑centre FAQ for a printing business (a fictional brand): 50 questions in 10 topics, with topic switching and accordions built without JavaScript.',
    overview:
      'A single FAQ page for a print‑services business. A topic sidebar switches between 10 sections, and each question opens and closes as a native accordion. Layout and behaviour are HTML and CSS only.',
    objective: 'Make a long list of customer questions quick to scan and easy to use with a keyboard, on desktop and on a phone.',
    problem:
      'Print customers ask about many different things: orders, file formats, shipping, pricing, returns, privacy. Fifty answers on one long page are hard to scan, and accordions built from div elements often don’t work with a keyboard or a screen reader.',
    role: 'Sole developer: structure, styling and deployment',
    responsibilities: [
      'Grouped the questions into 10 topics',
      'Built the page in semantic HTML and CSS',
      'Made the layout responsive',
      'Deployed it to Vercel',
    ],
    tools: ['HTML', 'CSS', ':target', ':has()', '<details>', 'Vercel'],
    features: [
      '10 topics: General, Accounts & Orders, Products & Materials, Printing Process, Shipping & Delivery, Pricing & Payments, Customer Support, Returns & Refunds, Privacy & Security, Eco‑Friendly Printing',
      '50 questions as native <details> / <summary> accordions',
      'Topic sidebar that shows one topic at a time, with a “+” toggle that reveals the rest of the list',
      'Responsive two‑column layout that stacks on smaller screens',
    ],
    implementation: [
      'Topic switching with .faq-section:target. A body:has(...) rule hides the default General section when another topic is selected',
      'The sidebar’s show‑more toggle is a checkbox and label (the “checkbox hack”), so it needs no script',
      'scroll-padding-top: 80px so a selected topic’s heading doesn’t end up under the top of the window',
      'Breakpoints at 992px and 768px',
    ],
    challenges: [
      {
        title: 'Tabs without JavaScript',
        approach:
          'Each topic is a section with an id. The sidebar links to it, :target shows that section, and :has() hides the default one. The URL changes too, so a topic can be linked to directly.',
      },
      {
        title: 'Accessible accordions',
        approach:
          'The questions use <details> and <summary>, which work with the keyboard and screen readers out of the box. A custom “+ / −” marker replaces the default triangle.',
      },
      {
        title: 'A long topic list on a small screen',
        approach: 'Five topics show by default. A checkbox‑driven “+” control reveals the other five without any script.',
      },
    ],
    limitations: ['The keyword search, Reset and Expand All controls are layout only and aren’t wired up yet.'],
    shots: [
      { src: '/images/projects/pixelcraft-faq-desktop.webp', alt: 'PixelCraft FAQ page with topic sidebar and General FAQs on desktop', device: 'desktop', caption: 'Default view · General FAQs' },
      { src: '/images/projects/pixelcraft-faq-mobile.webp', alt: 'PixelCraft FAQ page on a phone', device: 'mobile', caption: 'Mobile' },
      { src: '/images/projects/pixelcraft-faq-desktop-2.webp', alt: 'Shipping & Delivery topic selected, with the first answer open', device: 'desktop', caption: 'Shipping & Delivery selected from the sidebar, first answer open' },
    ],
    source: 'Public repository and live demo (code read December 2026)',
    repo: `${GH}/generalfaq`,
    live: 'https://generalfaq.vercel.app/generalfaq.html',
    tint: '#2493ad',
  },
  {
    id: 'data-scraping',
    group: 'independent',
    name: 'Business Data Scraping Automation',
    short: 'Data Automation',
    category: 'Automation · Data collection',
    summary:
      'An automation solution that collects structured business information (company names, locations and contact details) for market and lead research.',
    overview:
      'An automation that collects business listings and organises them into structured data, filtered by company name, location and contact details.',
    objective: 'Replace slow manual collection with an automated process that produces a clean dataset ready for analysis.',
    problem:
      'Collecting business information by hand for market or lead research is slow and error‑prone, and the result is hard to analyse unless it is organised consistently.',
    role: 'Developer',
    responsibilities: [
      'Developed the automation for collecting structured business information',
      'Implemented data collection and filtering logic for company names, locations and contact details',
      'Automated the organisation of the collected data for business analysis and lead research',
    ],
    tools: ['Automation', 'Data collection', 'Data filtering'],
    features: [
      'Automated collection of structured business information',
      'Filtering by company name, location and contact details',
      'Organised output for analysis and lead research',
    ],
    implementation: ['Automated collection and filtering logic', 'Automated organisation of the results into a structured format'],
    challenges: [
      {
        title: 'Raw data isn’t ready to use',
        approach: 'Filtering logic for names, locations and contact details, so only the fields that matter make it into the results.',
      },
      {
        title: 'Results need to be analysable',
        approach: 'The organisation of the collected data is automated too, so the output is consistent from run to run.',
      },
    ],
    shots: [],
    coverWords: ['Collect', 'Filter', 'Organise'],
    privacyNote:
      'The code isn’t public, and screenshots would show collected business contact details, so neither is published. This page describes the project from my résumé.',
    source: 'Résumé (Projects section)',
    tint: '#c97b4a',
  },
];

export const projectById = (id: string) => projects.find((p) => p.id === id);

// ── GitHub ──────────────────────────────────────────────────

export type Repo = {
  name: string;
  title: string;
  description: string;
  tech: string[];
  live?: string;
  /** Links to a case study above, if there is one. */
  caseStudy?: string;
};

/**
 * Allowlist of repositories approved for display in the GitHub section. Only these are shown; any other
 * public repository on the account is left out. Add an entry here only once it is cleared to publish.
 */
export const repos: Repo[] = [
  {
    name: 'Projects',
    title: 'Business Landing Pages',
    description: 'Nova Networks and Evo Systems: two long‑form landing pages in plain HTML and CSS.',
    tech: ['HTML', 'CSS'],
    live: 'https://projects-hhxf.vercel.app/',
    caseStudy: 'landing-pages',
  },
  {
    name: 'generalfaq',
    title: 'PixelCraft FAQ Page',
    description: 'A 10‑topic FAQ with topic switching and accordions built without JavaScript.',
    tech: ['HTML', 'CSS'],
    live: 'https://generalfaq.vercel.app/generalfaq.html',
    caseStudy: 'pixelcraft-faq',
  },
];

export const process = [
  { n: '01', title: 'Understand', text: 'Clarify the requirement, the users and what “done” looks like before writing a line.' },
  { n: '02', title: 'Structure', text: 'Plan the data, pages and flow: products and variants, tables and sessions.' },
  { n: '03', title: 'Build', text: 'Write clean HTML, CSS, JavaScript and PHP, customising themes and components to fit.' },
  { n: '04', title: 'Test & fix', text: 'Check layouts on every screen and track down UI, pricing and display issues.' },
  { n: '05', title: 'Automate', text: 'Use AI‑assisted, prompt‑based workflows and scripts to remove repetitive work.' },
  { n: '06', title: 'Deliver & maintain', text: 'Ship, then keep it healthy through updates and changing requirements.' },
];

export const principles = [
  {
    title: 'Practical first',
    text: 'I build things people use every day: booking flows, dashboards, stores that sell.',
  },
  {
    title: 'Details are the work',
    text: 'A wrong variant price or a broken mobile layout costs trust. Finding and fixing those is part of the job, not an afterthought.',
  },
  {
    title: 'Automate the repetitive',
    text: 'If a task repeats, it’s a candidate for a script or an AI‑assisted workflow. That frees time for the problems that need thinking.',
  },
];

export const education = [
  {
    degree: 'Bachelor of Engineering (BE), Computer Engineering',
    school: 'Vidush Somany Institute of Technology and Research',
    place: 'Gandhinagar',
    period: '2023 — 2026',
    note: 'Completed',
  },
  {
    degree: 'Diploma in Computer Engineering',
    school: 'VPMP Polytechnic',
    place: 'Gandhinagar',
    period: '2020 — 2023',
    note: 'CGPA 7.35',
  },
  {
    degree: 'Class X — Gujarat Board',
    school: 'Raj Madhav Vidhya Vihar',
    place: 'Vastral, Ahmedabad',
    period: '2020',
    note: '',
  },
];

export const certificates = [
  { name: 'Web Development Internship', issuer: 'Cybernet IT Solution', year: '2025' },
  { name: 'Python for Data Science', issuer: 'NPTEL', year: '2025' },
  { name: 'Full Stack Web Development Internship', issuer: 'Krutanic', year: '2024' },
];

export const nav = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'github', label: 'GitHub' },
  { id: 'contact', label: 'Contact' },
];
