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
    tagline: 'Editorial Cinema & TV Discovery Platform',
    category: 'Full-Stack',
    year: '2026',
    role: 'Creator & Full-Stack Developer',
    description:
      'Next-generation movie and TV discovery platform engineered with an Obsidian Studio aesthetic, live TMDB v3 integration, Supabase persistence, and real-time regional streaming availability.',
    highlights: [
      'Global Ctrl+K Omni-Search command palette with debounced React Query caching',
      'Supabase Auth, Row-Level Security (RLS) watchlists, favorites, and community reviews',
      'Dynamic YouTube trailer embeds, cast & crew carousels, and India/global streaming providers',
      'Backed by 121 automated Vitest tests across 14 test suites and strict TypeScript',
    ],
    stack: ['React', 'TypeScript', 'Supabase', 'TanStack Query', 'Zustand', 'Tailwind CSS', 'Framer Motion', 'Vitest'],
    repoUrl: 'https://github.com/Devansh0Tyagi-Codes/cinevault-2.0',
    liveUrl: 'https://cinevault-2-0.vercel.app',
    badge: 'Flagship',
    visual: 'cinevault-2',
  },
  {
    id: 'evently',
    index: '02',
    title: 'Evently',
    tagline: 'Event Discovery & Digital Ticket Booking',
    category: 'Frontend',
    year: '2026',
    role: 'Frontend Developer',
    description:
      'Modern React event discovery and booking platform where users browse curated events, filter by category, explore detailed pages, book tickets, and save favorites.',
    highlights: [
      'Fast multi-page routing with React Router v6 and responsive mobile layout',
      'Category filtering, instant search, and detailed event preview pages',
      'Interactive ticket booking flow, profile management, and saved favorites list',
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
    tagline: 'Budget Dashboard & Analytics Pipeline',
    category: 'AI & Data',
    year: '2026',
    role: 'Developer & Data Analyst',
    description:
      'Comprehensive personal finance and budget variance suite combining a live web dashboard with a reproducible Python/Pandas Star-Schema pipeline, SQLite/Oracle PL/SQL audits, Excel, and Power BI reporting.',
    highlights: [
      'Cleaned & validated financial facts ledger with automated duplicate & anomaly checks',
      'Interactive web dashboard deployed live on GitHub Pages for budget monitoring',
      'Multi-layer SQLite + Oracle SQL/PL/SQL auditing paired with Jupyter Notebook analysis',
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
    tagline: 'AI Medicine Verification & Safety Assistant',
    category: 'AI & Data',
    year: '2026',
    role: 'Hackathon Team Developer',
    description:
      'Patient-friendly hackathon application built with React 19, TypeScript, and the Gemini AI SDK to simplify medicine verification, bilingual explanations, and caregiver safety guidance.',
    highlights: [
      'Integrated Google Gemini (@google/genai) for intelligent medicine information lookup',
      'Bilingual accessibility-focused UX designed for patients and caregivers',
      'Clean component architecture built rapidly with React 19 and strict TypeScript',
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
    tagline: 'Backend Product & Cart Management Service',
    category: 'Backend & API',
    year: '2026',
    role: 'Backend Developer',
    description:
      'Structured E-Commerce Management System REST API built with Node.js, Express 5, MongoDB, and Mongoose covering modular product CRUD and shopping cart workflows.',
    highlights: [
      'Clean MVC structure separating config, models, controllers, and route modules',
      'Full CRUD operations for /api/products and /api/cart with ObjectId validation',
      'Proper REST status codes (200, 201, 400, 404, 500) and environment-driven config',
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
    tagline: 'Core Node.js HTTP & Express CRUD App',
    category: 'Backend & API',
    year: '2026',
    role: 'Full-Stack Developer',
    description:
      'Dual-architecture task management application demonstrating raw Node.js built-in http/fs static serving alongside a clean Express.js RESTful CRUD API and automated test script.',
    highlights: [
      'Part A: Custom request routing and static file serving via Node core http & fs modules',
      'Part B: Full Express 5 REST CRUD API (GET, POST, PUT, DELETE) with validation',
      'Includes automated verification script and EchoAPI endpoint test documentation',
    ],
    stack: ['Node.js', 'Express 5', 'HTTP / FS', 'JavaScript', 'REST API'],
    repoUrl: 'https://github.com/Devansh0Tyagi-Codes/MT1-LABEXAM',
    visual: 'task-manager',
  },
  {
    id: 'cinevault-1',
    index: '07',
    title: 'CineVault v1',
    tagline: 'Vanilla JS Movie & Series Explorer',
    category: 'Frontend',
    year: '2026',
    role: 'Solo Developer',
    description:
      'The original CineVault web app built from scratch with HTML, CSS, and Vanilla JavaScript — featuring live search, IMDb & Rotten Tomatoes scores, detail modals, and localStorage tracking.',
    highlights: [
      'Zero-framework responsive UI with instant live search across movies and shows',
      'Favorites, watched tracking, and saved user profile persisted via localStorage',
      'Clean modal detail view that inspired the full-stack CineVault 2.0 rewrite',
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
    tagline: 'Hackathon Campus Community UI Redesign',
    category: 'Frontend',
    year: '2026',
    role: 'Frontend Developer',
    description:
      'A sleek hackathon redesign built with React, React Router, and Vite focused on cleaner navigation hierarchy, modern visual rhythm, and fast client-side page transitions.',
    highlights: [
      'Re-architected multi-view navigation flow using React Router',
      'Streamlined dark editorial UI crafted rapidly during a hackathon sprint',
      'Deployed-ready Vite bundle configured for instant Vercel hosting',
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
  { name: 'TypeScript', category: 'Languages', level: 'Strict Types', accent: '#3B82F6', iconKey: 'ts' },
  { name: 'JavaScript', category: 'Languages', level: 'ES2024', accent: '#FACC15', iconKey: 'js' },
  { name: 'Python', category: 'Languages', level: 'Analytics', accent: '#38BDF8', iconKey: 'python' },
  { name: 'SQL / PL/SQL', category: 'Languages', level: 'Queries & Audit', accent: '#F97316', iconKey: 'sql' },

  { name: 'React', category: 'Frontend', level: 'Hooks & SPA', accent: '#22D3EE', iconKey: 'react' },
  { name: 'Tailwind CSS', category: 'Frontend', level: 'Design Systems', accent: '#38BDF8', iconKey: 'tailwind' },
  { name: 'Vite', category: 'Frontend', level: 'Fast Builds', accent: '#A855F7', iconKey: 'vite' },
  { name: 'Framer Motion', category: 'Frontend', level: 'UI Motion', accent: '#F472B6', iconKey: 'framer' },
  { name: 'HTML5 / CSS3', category: 'Frontend', level: 'Semantic UI', accent: '#FB923C', iconKey: 'html' },

  { name: 'Node.js', category: 'Backend & DB', level: 'Core Runtime', accent: '#4ADE80', iconKey: 'node' },
  { name: 'Express.js', category: 'Backend & DB', level: 'REST APIs', accent: '#E5E5E5', iconKey: 'express' },
  { name: 'MongoDB', category: 'Backend & DB', level: 'NoSQL & Mongoose', accent: '#22C55E', iconKey: 'mongo' },
  { name: 'Supabase', category: 'Backend & DB', level: 'Auth & RLS', accent: '#34D399', iconKey: 'supabase' },

  { name: 'Git & GitHub', category: 'Data & Tools', level: 'Version Control', accent: '#F97316', iconKey: 'git' },
  { name: 'Postman', category: 'Data & Tools', level: 'API Testing', accent: '#FB923C', iconKey: 'postman' },
  { name: 'Vercel', category: 'Data & Tools', level: 'Deployments', accent: '#F5F5F5', iconKey: 'vercel' },
  { name: 'Gemini AI', category: 'Data & Tools', level: '@google/genai', accent: '#60A5FA', iconKey: 'gemini' },
];

export const COMPETITIVE_PROFILES: CompetitiveProfile[] = [
  {
    platform: 'LeetCode',
    handle: 'devansh_codex',
    url: 'https://leetcode.com/u/devansh_codex/',
    focus: 'DSA & Problem Solving',
    note: 'Consistent practice on arrays, strings, recursion, and interview patterns in C++.',
    kind: 'leetcode',
  },
  {
    platform: 'CodeChef',
    handle: 'devansh_codex0',
    url: 'https://www.codechef.com/users/devansh_codex0',
    focus: 'Competitive Programming',
    note: 'Timed contests strengthening algorithmic thinking, speed, and edge-case precision.',
    kind: 'codechef',
  },
];
