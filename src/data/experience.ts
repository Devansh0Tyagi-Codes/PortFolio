import type { JourneyItem, ServiceItem } from '@/types/portfolio';

export const SERVICES: ServiceItem[] = [
  {
    id: 'fullstack',
    index: '01',
    title: 'Full-Stack Web Apps',
    subtitle: 'End-to-End Product Builds',
    summary:
      'Complete web applications combining clean React + TypeScript frontends with authentication, persistent databases, and live cloud deployments.',
    tools: ['React', 'TypeScript', 'Supabase', 'Node.js', 'Express', 'MongoDB', 'Vercel'],
    icon: 'layers',
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend & UI Engineering',
    subtitle: 'Minimal, Responsive & Animated',
    summary:
      'Pixel-sharp, mobile-first interfaces built with thoughtful typography, subtle motion, keyboard accessibility, and smooth performance.',
    tools: ['Tailwind CSS', 'Vite', 'Framer Motion', 'GSAP', 'React Router', 'Zustand', 'CSS3'],
    icon: 'layout',
  },
  {
    id: 'backend',
    index: '03',
    title: 'Backend & REST APIs',
    subtitle: 'Structured Data & CRUD Services',
    summary:
      'Reliable Express.js and core Node.js REST APIs with proper validation, Mongoose schemas, status codes, and relational SQL modeling.',
    tools: ['Node.js', 'Express 5', 'Mongoose', 'MongoDB', 'SQLite', 'Oracle SQL', 'Postman'],
    icon: 'server',
  },
  {
    id: 'dsa',
    index: '04',
    title: 'DSA & Problem Solving',
    subtitle: 'C++ Core & Competitive Coding',
    summary:
      'Consistent practice in data structures, algorithms, object-oriented programming in C++, and analytics pipelines using Python & Pandas.',
    tools: ['C++', 'OOP', 'DSA', 'Python', 'Pandas', 'Power BI', 'LeetCode', 'CodeChef'],
    icon: 'code',
  },
];

export const JOURNEY: JourneyItem[] = [
  {
    period: '2025 – 2029',
    title: 'B.Tech — Computer Science Engineering',
    organization: 'ABES Engineering College',
    location: 'Ghaziabad, UP',
    description:
      'Currently in 2nd year (CSE-15), building strong foundations in Data Structures, Object-Oriented Programming (C++), DBMS, and Full-Stack Development.',
    highlights: ['CSE Core Track', 'Lab & Project Builds', 'Peer Collaboration'],
  },
  {
    period: 'Late 2026',
    title: 'CineVault 2.0 & Analytics Engineering',
    organization: 'Independent Projects',
    location: 'Remote / Vercel & GitHub Pages',
    description:
      'Shipped CineVault 2.0 with live TMDB v3 integration, Supabase Auth + RLS, Command Palette search, and 121 Vitest tests, alongside the Personal Expense Tracker analytics suite.',
    highlights: ['121 Unit Tests', 'Supabase RLS', 'Star-Schema Pipeline'],
  },
  {
    period: 'Mid 2026',
    title: 'Hackathon Builder & Team Collaborator',
    organization: 'Campus & Team Hackathons',
    location: 'Ghaziabad, UP',
    description:
      'Built rapid prototypes under tight deadlines including Medi Mitra (AI medicine verification with Gemini) and the ABTalk platform redesign using React and Vite.',
    highlights: ['Medi Mitra', 'ABTalk Redesign', 'Evently UI'],
  },
  {
    period: 'NOW',
    title: 'DSA, Backend Depth & Open Collaboration',
    organization: 'LeetCode & CodeChef',
    location: 'Always Learning',
    description:
      'Solving algorithmic challenges consistently in C++ while sharpening Node.js, Express, MongoDB, and clean frontend architecture.',
    highlights: ['devansh_codex', 'devansh_codex0', 'Open to Internships'],
  },
];
