import type { JourneyItem, ServiceItem } from '@/types/portfolio';

export const SERVICES: ServiceItem[] = [
  {
    id: 'fullstack',
    index: '01',
    title: 'Web apps, start to finish',
    subtitle: 'Full-stack builds',
    summary:
      'Taking an idea from a rough sketch to a deployed app — UI state, login flows, database rules, and hosting wired together cleanly.',
    tools: ['React', 'TypeScript', 'Supabase', 'Node.js', 'Express', 'MongoDB', 'Vercel'],
    icon: 'layers',
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Interfaces that feel calm',
    subtitle: 'Frontend craft',
    summary:
      'Layouts with good spacing, readable type, gentle motion, and proper phone support — without burying the page in noise.',
    tools: ['Tailwind CSS', 'Vite', 'Framer Motion', 'GSAP', 'React Router', 'Zustand', 'CSS3'],
    icon: 'layout',
  },
  {
    id: 'backend',
    index: '03',
    title: 'APIs & structured data',
    subtitle: 'Backend fundamentals',
    summary:
      'Plain, predictable REST endpoints in Node and Express, Mongoose schemas, clean status codes, and SQL models that make sense six months later.',
    tools: ['Node.js', 'Express 5', 'Mongoose', 'MongoDB', 'SQLite', 'Oracle SQL', 'Postman'],
    icon: 'server',
  },
  {
    id: 'dsa',
    index: '04',
    title: 'Logic, DSA & data notebooks',
    subtitle: 'C++ & analytics',
    summary:
      'Daily C++ practice on data structures and college OOP labs, plus Python and SQL notebooks for cleaning messy datasets.',
    tools: ['C++', 'OOP', 'DSA', 'Python', 'Pandas', 'Power BI', 'LeetCode', 'CodeChef'],
    icon: 'code',
  },
];

export const JOURNEY: JourneyItem[] = [
  {
    period: '2025 – 2029',
    title: 'B.Tech in Computer Science',
    organization: 'ABES Engineering College',
    location: 'Ghaziabad, UP',
    description:
      'Currently in my second year (CSE-15). Most of my classroom hours go into C++ OOP, DBMS, data structures, and web labs.',
    highlights: ['CSE-15', 'Core labs', 'Team projects'],
  },
  {
    period: 'Late 2026',
    title: 'Rebuilt CineVault & shipped the expense tracker',
    organization: 'Self-driven work',
    location: 'Vercel & GitHub Pages',
    description:
      'Outgrew my first movie site and rewrote it as CineVault 2.0 with Supabase RLS, command-palette search, and 121 Vitest tests. Finished the HCL finance tracker around the same stretch.',
    highlights: ['121 Vitest tests', 'Supabase RLS', 'Finance analytics'],
  },
  {
    period: 'Mid 2026',
    title: 'Hackathon sprints & late-night prototypes',
    organization: 'Campus & friend teams',
    location: 'Ghaziabad, UP',
    description:
      'Teamed up with classmates to ship Medi Mitra (medicine lookup using Gemini AI) and redesigned ABTalk on a tight weekend clock.',
    highlights: ['Medi Mitra', 'ABTalk UI', 'Evently'],
  },
  {
    period: 'Right now',
    title: 'Sharpening fundamentals in public',
    organization: 'LeetCode & CodeChef',
    location: 'One problem at a time',
    description:
      'Keeping a steady rhythm in C++ problem solving while pushing cleaner React and Node code to GitHub every week.',
    highlights: ['devansh_codex', 'devansh_codex0', 'Open to intern'],
  },
];
