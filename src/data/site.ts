// ─────────────────────────────────────────────────────────────
//  Edit this file to change almost everything on the site.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  name: 'Muqeet ur Rehman',
  short: 'muqeet',
  title: 'Muqeet — full-stack & AI engineering, explained',
  description:
    'Full-stack developer in Brisbane building AI-powered web apps — and breaking down how they work in short videos and posts.',
  tagline: 'Build in silence · Arrive loud',
  location: 'Brisbane, Australia',
  email: 'muqeetkhan050@gmail.com',
};

export const SOCIALS_ALL = [
  { label: 'GitHub', href: 'https://github.com/muqeetkhan050' },
  { label: 'LinkedIn', href: '' }, // TODO: paste your LinkedIn URL — hidden until set
  { label: 'X / Twitter', href: 'https://twitter.com/itsmuqeetkhan' },
  { label: 'Instagram', href: 'https://www.instagram.com/muqeet.archive/' },
];

// Only links that are filled in are shown on the site.
export const SOCIALS = SOCIALS_ALL.filter((s) => s.href && s.href !== '#');

export const STACK = [
  'Python', 'React', 'JavaScript', 'Node.js', 'Flask', 'Django', 'Redux',
  'Tailwind CSS', 'SQL Server', 'Firebase', 'RAG', 'Embeddings', 'Docker', 'Claude API',
];

export type Project = {
  name: string;
  blurb: string;
  tags: string[];
  status: 'Live' | 'In progress' | 'Open source';
  live?: string;
  code?: string;
};

export const PROJECTS: Project[] = [
  {
    name: 'InvestIQ',
    blurb:
      'AI analyst for financial filings. Upload a 10-Q or 10-K and get revenue, risks and key takeaways — plus a chat to interrogate the document.',
    tags: ['Python', 'PyMuPDF', 'Claude API', 'React'],
    status: 'In progress',
    live: '',
    code: '',
  },
  {
    name: 'InsightAI',
    blurb:
      'Upload any PDF and ask it questions. Uses a Qdrant vector store and Google APIs to retrieve the right passages and answer instantly.',
    tags: ['RAG', 'Qdrant', 'Google APIs', 'React'],
    status: 'Live',
    live: 'https://insight-ai-eight.vercel.app',
    code: 'https://github.com/muqeetkhan050/Insight.AI',
  },
  {
    name: 'BrieflyAI',
    blurb:
      'Paste any article URL — it scrapes the page and returns a concise summary with the key insights and actionable highlights.',
    tags: ['React', 'NLP', 'Scraping'],
    status: 'Live',
    live: 'https://brieflyai-nine.vercel.app',
    code: 'https://github.com/muqeetkhan050/brieflyai',
  },
  {
    name: 'MyGym',
    blurb:
      'Log exercises in seconds instead of tracking by hand. Workouts are stored securely in Firebase for easy access anywhere.',
    tags: ['React', 'Firebase', 'Context API'],
    status: 'Live',
    live: 'https://mygym-nine.vercel.app',
    code: 'https://github.com/muqeetkhan050/mygym',
  },
];

export const EXPERIENCE = [
  {
    role: 'Junior Software Developer',
    org: 'ZF Consulting Services',
    where: 'Brisbane',
    when: 'Oct 2025 — Present',
    points: [
      'Full-stack apps with React on the front and Node.js / Python (Flask, Django) on the back.',
      'Designed RESTful APIs and JWT auth; state management with Context API and Redux (+25% interaction speed).',
      'Shipped in Agile sprints with 95% on-time feature delivery.',
    ],
  },
  {
    role: 'Frontend Software Intern',
    org: 'Gelomics',
    where: 'Brisbane',
    when: 'May — Jun 2025',
    points: [
      'Built React + Redux Toolkit + Tailwind interfaces, improving page load speed by 40%.',
      '20+ reusable components from Figma designs, cutting duplicated code by 35%.',
      'GitHub Actions CI/CD took deployments from hours to under 10 minutes.',
    ],
  },
  {
    role: 'Design Lead · Executive Member',
    org: 'SoftDesk & GDSC, UET Taxila',
    where: 'Pakistan',
    when: '2020 — 2023',
    points: [
      'Ran design resources for the Google Developer Student Club chapter.',
      'Organised competitions, conferences and two education programmes per semester.',
    ],
  },
];

export const EDUCATION = {
  degree: 'Master of Information Technology',
  school: 'Queensland University of Technology',
  when: '2025 — 2026',
};

// Add `poster` (image path in /public) and `src` (mp4 in /public) to get hover previews.
export const VIDEOS = [
  { title: 'Why do we need Docker?', href: 'https://www.instagram.com/reel/DcilRF-PGec/', poster: '', src: '' },
  { title: 'RAG loaders, explained', href: 'https://www.instagram.com/reel/DcddXinhE4S/', poster: '', src: '' },
  { title: 'What are background jobs?', href: 'https://www.instagram.com/reel/Dcaya2yRVTz/', poster: '', src: '' },
  { title: 'Embeddings vs vectors in AI', href: 'https://www.instagram.com/reel/Dbsp80uPqIK/', poster: '', src: '' },
  { title: 'How RAG works', href: 'https://www.instagram.com/reel/DbNQn9WxWGc/', poster: '', src: '' },
];
