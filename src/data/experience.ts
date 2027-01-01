import type { JourneyItem, ServiceItem } from '@/types/portfolio';

export const SERVICES: ServiceItem[] = [
  {
    id: 'fullstack',
    index: '01',
    title: 'Web apps, start to finish',
    subtitle: 'Full-stack',
    summary: 'React + TypeScript frontends wired with auth, databases, and hosting.',
    tools: ['React', 'TypeScript', 'Supabase', 'Node.js', 'Express', 'MongoDB', 'Vercel'],
    icon: 'layers',
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Interfaces that feel calm',
    subtitle: 'Frontend',
    summary: 'Clean, responsive layouts with subtle motion and sharp typography.',
    tools: ['Tailwind CSS', 'Vite', 'Framer Motion', 'GSAP', 'React Router', 'Zustand', 'CSS3'],
    icon: 'layout',
  },
  {
    id: 'backend',
    index: '03',
    title: 'APIs & structured data',
    subtitle: 'Backend',
    summary: 'Node.js & Express REST APIs backed by MongoDB and SQL schemas.',
    tools: ['Node.js', 'Express 5', 'Mongoose', 'MongoDB', 'SQLite', 'Oracle SQL', 'Postman'],
    icon: 'server',
  },
  {
    id: 'dsa',
    index: '04',
    title: 'DSA & data notebooks',
    subtitle: 'C++ & analytics',
    summary: 'Daily C++ problem solving, OOP labs, and Python/SQL analytics.',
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
    description: '2nd year (CSE-15) — DSA, C++ OOP, DBMS, and web labs.',
    highlights: ['CSE-15', 'Core labs'],
  },
  {
    period: 'Late 2026',
    title: 'CineVault 2.0 & Expense Tracker',
    organization: 'Independent builds',
    location: 'Vercel & GH Pages',
    description: 'Rebuilt CineVault with Supabase + 121 Vitest tests and shipped the HCL finance dashboard.',
    highlights: ['121 tests', 'Supabase RLS'],
  },
  {
    period: 'Mid 2026',
    title: 'Hackathon sprints',
    organization: 'Team builds',
    location: 'Ghaziabad, UP',
    description: 'Shipped Medi Mitra (Gemini AI), ABTalk redesign, and Evently.',
    highlights: ['Medi Mitra', 'Evently'],
  },
  {
    period: 'Right now',
    title: 'Daily DSA & shipping code',
    organization: 'LeetCode & CodeChef',
    location: 'In progress',
    description: 'Practicing C++ problem solving while building cleaner React & Node apps.',
    highlights: ['devansh_codex', 'devansh_codex0'],
  },
];
