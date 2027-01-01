import type { HeroStat, NavItem, SocialLink } from '@/types/portfolio';

export const PROFILE = {
  brand: 'DEVANSH',
  name: 'Devansh Tyagi',
  shortName: 'Devansh',
  greeting: 'HI, I’M',
  roles: [
    'FULL-STACK BUILDER.',
    'REACT & NODE DEV.',
    'C++ & DSA CODER.',
  ],
  heroNote:
    '2nd-year CSE student @ ABES Engineering College. Building web apps, APIs & C++ DSA.',
  location: 'Ghaziabad, UP, India',
  college: 'ABES Engineering College, Ghaziabad',
  degree: 'B.Tech — Computer Science Engineering',
  batch: '2025 – 2029 · 2nd Year',
  email: 'devansh.25b01011314@abes.ac.in',
  availability: 'Available for internships & student builds',
  portraitSrc: '/images/devansh-portrait.jpg',
  resumePath: '/resume.html',
  aboutHeadline: 'LEARNING BY BUILDING.',
  aboutParagraphs: [
    '2nd-year B.Tech CSE student at ABES Engineering College, Ghaziabad. I focus on React, TypeScript, Node.js backends, and C++ DSA — learning best by shipping real projects.',
  ],
  currentlyFocusedOn: [],
};

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Practice' },
  { id: 'about', label: 'Story' },
  { id: 'portfolio', label: 'Archive' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_STATS: HeroStat[] = [
  { value: '18', label: 'Public repositories' },
  { value: '08', label: 'Projects worth showing' },
  { value: '04', label: 'Live on the web' },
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
