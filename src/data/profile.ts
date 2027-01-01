import type { HeroStat, NavItem, SocialLink } from '@/types/portfolio';

export const PROFILE = {
  brand: 'DEVANSH',
  name: 'Devansh Tyagi',
  shortName: 'Devansh',
  greeting: 'Hi I am',
  roles: [
    'Full-Stack Developer',
    'React & Node Builder',
    'C++ & DSA Enthusiast',
  ],
  location: 'Ghaziabad, UP, India',
  college: 'ABES Engineering College, Ghaziabad',
  degree: 'B.Tech — Computer Science Engineering',
  batch: '2025 – 2029 (2nd Year)',
  email: 'devansh.25b01011314@abes.ac.in',
  availability: 'Open to internships, hackathons & web dev collaborations',
  portraitSrc: '/images/devansh-portrait.jpg',
  resumePath: '/resume.html',
  aboutHeadline:
    'I build clean, fast, and practical web experiences — learning every layer from pixels to databases.',
  aboutParagraphs: [
    'I am a 2nd-year Computer Science Engineering student at ABES Engineering College, Ghaziabad. I focus on full-stack web development with React, TypeScript, Node.js, and modern databases while sharpening my problem-solving fundamentals in C++ and DSA.',
    'Rather than staying stuck in tutorials, I like shipping real products — from CineVault 2.0 (a full-stack cinema discovery platform with Supabase & TMDB) to Evently, Medi Mitra, REST APIs, and data analytics dashboards.',
  ],
  currentlyFocusedOn: [
    'Data Structures & Algorithms in C++ (arrays, strings, recursion, core patterns)',
    'Production React architecture, TypeScript strictness, and accessible UI motion',
    'Backend REST APIs with Node.js, Express, MongoDB, and Supabase RLS',
    'Shipping clean, responsive projects that solve real everyday problems',
  ],
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About me' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact me' },
];

export const HERO_STATS: HeroStat[] = [
  { value: '18+', label: 'Public Repos' },
  { value: '8+', label: 'Key Projects' },
  { value: '4', label: 'Live Deployed' },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    handle: '@Devansh0Tyagi-Codes',
    url: 'https://github.com/Devansh0Tyagi-Codes',
    kind: 'github',
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    handle: 'devansh-tyagi',
    url: 'https://www.linkedin.com/in/devansh-tyagi-4a1012428/',
    kind: 'linkedin',
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    handle: 'devansh_codex',
    url: 'https://leetcode.com/u/devansh_codex/',
    kind: 'leetcode',
  },
  {
    id: 'codechef',
    label: 'CodeChef',
    handle: 'devansh_codex0',
    url: 'https://www.codechef.com/users/devansh_codex0',
    kind: 'codechef',
  },
  {
    id: 'email',
    label: 'Email',
    handle: 'devansh.25b01011314@abes.ac.in',
    url: 'mailto:devansh.25b01011314@abes.ac.in',
    kind: 'email',
  },
];
