import type {
  CompetitiveProfile,
  ProjectCategory,
  ProjectItem,
  TechCategory,
  TechItem,
} from '@/types/portfolio';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'Full-Stack',
  'Frontend',
  'Backend & API',
  'AI & Data',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'cinevault-2',
    index: '01',
    title: 'CineVault 2.0',
    tagline: 'A quiet, dark place to track films and shows.',
    category: 'Full-Stack',
    year: '2026',
    role: 'Solo build',
    description:
      'A full rewrite of my very first movie website. Pulls live metadata from TMDB v3, handles watchlists and reviews through Supabase with Row-Level Security, and lets you jump anywhere using Ctrl+K.',
    highlights: [
      'Debounced Ctrl+K search across movies and TV shows via React Query',
      'Supabase Auth, personal watchlists, favorites, and spoiler-safe reviews',
      'Trailers, cast rails, and India/global streaming provider links',
      'Covered by 121 Vitest tests across 14 files in strict TypeScript',
    ],
    stack: ['React', 'TypeScript', 'Supabase', 'TanStack Query', 'Zustand', 'Tailwind CSS', 'Framer Motion', 'Vitest'],
    repoUrl: 'https://github.com/Devansh0Tyagi-Codes/cinevault-2.0',
    liveUrl: 'https://cinevault-2-0.vercel.app',
    badge: 'Main build',
    visual: 'cinevault-2',
  },
  {
    id: 'evently',
    index: '02',
    title: 'Evently',
    tagline: 'Browse campus and city events, book a seat.',
    category: 'Frontend',
    year: '2026',
    role: 'Frontend',
    description:
      'Built to make browsing and saving events straightforward — fast category filtering, dedicated detail pages, a simple ticket booking flow, and a favorites list.',
    highlights: [
      'Multi-page client navigation built with React Router v6',
      'Quick search bar and category pills that work smoothly on phones',
      'Ticket booking view, saved events list, and basic profile screen',
    ],
    stack: ['React', 'JavaScript', 'React Router', 'Tailwind CSS', 'Vite', 'Lucide Icons'],
    repoUrl: 'https://github.com/Devansh0Tyagi-Codes/Evently',
    liveUrl: 'https://evently-urcai.vercel.app',
    badge: 'Live',
    visual: 'evently',
  },
  {
    id: 'expense-tracker',
    index: '03',
    title: 'Personal Expense Tracker',
    tagline: 'Turning messy monthly sheets into a clean ledger.',
    category: 'AI & Data',
    year: '2026',
    role: 'Code & analysis',
    description:
      'My HCL Tech Project #9 build. Cleans duplicate and invalid spending rows with Python and Pandas, checks budgets in SQLite and Oracle PL/SQL, and serves a live web dashboard on GitHub Pages.',
    highlights: [
      'Automated cleanup of duplicate rows, casing issues, and bad dates',
      'Browser dashboard deployed straight to GitHub Pages for quick checks',
      'Star-schema Python notebook backed by SQL audit queries and Power BI',
    ],
    stack: ['JavaScript', 'HTML/CSS', 'Python', 'Pandas', 'SQLite', 'Oracle SQL', 'Power BI'],
    repoUrl: 'https://github.com/Devansh0Tyagi-Codes/Personal_Expense_Tracker',
    liveUrl: 'https://devansh0tyagi-codes.github.io/Personal_Expense_Tracker/',
    badge: 'Project #9',
    visual: 'expense-tracker',
  },
  {
    id: 'medi-mitra',
    index: '04',
    title: 'Medi Mitra',
    tagline: 'Plain-language medicine checks for patients.',
    category: 'AI & Data',
    year: '2026',
    role: 'Hackathon team',
    description:
      'Put together during a hackathon sprint with React 19, TypeScript, and the Gemini SDK so patients and caregivers can verify medicine details clearly in English or Hindi.',
    highlights: [
      'Gemini (@google/genai) integration for quick medicine explanations',
      'Simple English / Hindi layout aimed at readability first',
      'Lean TypeScript component setup built under hackathon time pressure',
    ],
    stack: ['React 19', 'TypeScript', 'Gemini AI', 'Vite'],
    repoUrl: 'https://github.com/Devansh0Tyagi-Codes/hackathon-project',
    badge: 'Hackathon',
    visual: 'medi-mitra',
  },
  {
    id: 'ecommerce-api',
    index: '05',
    title: 'E-Commerce REST API',
    tagline: 'Products, cart state, and proper status codes.',
    category: 'Backend & API',
    year: '2026',
    role: 'Backend',
    description:
      'A clean Express 5 and MongoDB backend for handling product listings and shopping carts, organized into separate config, model, controller, and route files.',
    highlights: [
      'Straightforward MVC folder split that stays easy to follow',
      'Full CRUD routes for /api/products and /api/cart with ID checks',
      'Consistent 200, 201, 400, 404, and 500 JSON responses',
    ],
    stack: ['Node.js', 'Express 5', 'MongoDB', 'Mongoose', 'CORS', 'dotenv'],
    repoUrl: 'https://github.com/Devansh0Tyagi-Codes/FSD-MT2_CSE15_2500320100441',
    badge: 'API',
    visual: 'ecommerce-api',
  },
  {
    id: 'task-manager',
    index: '06',
    title: 'Employee Task Manager',
    tagline: 'Learning Node from raw http up to Express.',
    category: 'Backend & API',
    year: '2026',
    role: 'Full-stack lab',
    description:
      'Two servers inside one repo: the first serves static files with Node’s built-in http and fs modules, and the second implements the same task workflow as an Express CRUD API.',
    highlights: [
      'Hand-rolled routing and static HTML serving via core http & fs',
      'Express 5 CRUD endpoints with basic validation and test script',
      'EchoAPI request snapshots saved right inside the repo',
    ],
    stack: ['Node.js', 'Express 5', 'HTTP / FS', 'JavaScript', 'REST API'],
    repoUrl: 'https://github.com/Devansh0Tyagi-Codes/MT1-LABEXAM',
    visual: 'task-manager',
  },
  {
    id: 'cinevault-1',
    index: '07',
    title: 'CineVault v1',
    tagline: 'Where the whole movie-app idea first began.',
    category: 'Frontend',
    year: '2026',
    role: 'Solo build',
    description:
      'No frameworks, no build step — just HTML, CSS, and Vanilla JavaScript. Live search, IMDb and Rotten Tomatoes scores, a detail popup, and watched tracking saved in localStorage.',
    highlights: [
      'Instant filtering across films and web series in plain JS',
      'Favorites and watched marks saved directly in the browser',
      'The rough draft that taught me why I wanted TypeScript next',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage'],
    repoUrl: 'https://github.com/Devansh0Tyagi-Codes/CineVault',
    liveUrl: 'https://cinevault-project-three.vercel.app/',
    visual: 'cinevault-1',
  },
  {
    id: 'abtalk',
    index: '08',
    title: 'ABTalk Redesign',
    tagline: 'A calmer rethink of a campus talk platform.',
    category: 'Frontend',
    year: '2026',
    role: 'Frontend',
    description:
      'A weekend redesign exploring cleaner page hierarchy, simpler navigation, and fast route switches with React Router and Vite.',
    highlights: [
      'Trimmed down navigation to the links visitors actually use',
      'Fast multi-view switching powered by React Router',
      'Packaged cleanly with Vite for one-click Vercel deployment',
    ],
    stack: ['React', 'JavaScript', 'React Router', 'Vite'],
    repoUrl: 'https://github.com/Devansh0Tyagi-Codes/abtalk-redesign-hackathon',
    visual: 'abtalk',
  },
];

export const TECH_CATEGORIES: TechCategory[] = [
  'All',
  'Languages',
  'Frontend',
  'Backend & DB',
  'Data & Tools',
];

export const TECH_STACK: TechItem[] = [
  { name: 'C++', category: 'Languages', level: 'DSA & OOP', accent: '#60A5FA', iconKey: 'cpp' },
  { name: 'TypeScript', category: 'Languages', level: 'Typed apps', accent: '#3B82F6', iconKey: 'ts' },
  { name: 'JavaScript', category: 'Languages', level: 'ES2024', accent: '#FACC15', iconKey: 'js' },
  { name: 'Python', category: 'Languages', level: 'Notebooks', accent: '#38BDF8', iconKey: 'python' },
  { name: 'SQL / PL/SQL', category: 'Languages', level: 'Queries', accent: '#F97316', iconKey: 'sql' },

  { name: 'React', category: 'Frontend', level: 'Hooks & SPA', accent: '#22D3EE', iconKey: 'react' },
  { name: 'Tailwind CSS', category: 'Frontend', level: 'Styling', accent: '#38BDF8', iconKey: 'tailwind' },
  { name: 'Vite', category: 'Frontend', level: 'Bundler', accent: '#A855F7', iconKey: 'vite' },
  { name: 'Framer Motion', category: 'Frontend', level: 'Transitions', accent: '#F472B6', iconKey: 'framer' },
  { name: 'HTML5 / CSS3', category: 'Frontend', level: 'Markup', accent: '#FB923C', iconKey: 'html' },

  { name: 'Node.js', category: 'Backend & DB', level: 'Runtime', accent: '#4ADE80', iconKey: 'node' },
  { name: 'Express.js', category: 'Backend & DB', level: 'APIs', accent: '#E5E5E5', iconKey: 'express' },
  { name: 'MongoDB', category: 'Backend & DB', level: 'Documents', accent: '#22C55E', iconKey: 'mongo' },
  { name: 'Supabase', category: 'Backend & DB', level: 'Auth & RLS', accent: '#34D399', iconKey: 'supabase' },

  { name: 'Git & GitHub', category: 'Data & Tools', level: 'History', accent: '#F97316', iconKey: 'git' },
  { name: 'Postman', category: 'Data & Tools', level: 'Testing', accent: '#FB923C', iconKey: 'postman' },
  { name: 'Vercel', category: 'Data & Tools', level: 'Hosting', accent: '#F5F5F5', iconKey: 'vercel' },
  { name: 'Gemini AI', category: 'Data & Tools', level: 'SDK', accent: '#60A5FA', iconKey: 'gemini' },
];

export const COMPETITIVE_PROFILES: CompetitiveProfile[] = [
  {
    platform: 'LeetCode',
    handle: 'devansh_codex',
    url: 'https://leetcode.com/u/devansh_codex/',
    focus: 'Daily DSA',
    note: 'Working steadily through arrays, strings, recursion, and common patterns in C++.',
    kind: 'leetcode',
  },
  {
    platform: 'CodeChef',
    handle: 'devansh_codex0',
    url: 'https://www.codechef.com/users/devansh_codex0',
    focus: 'Contests',
    note: 'Short timed contests to get faster at reading constraints and catching edge cases.',
    kind: 'codechef',
  },
];
