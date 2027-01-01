import type { HeroStat, NavItem, SocialLink } from '@/types/portfolio';

export const PROFILE = {
  brand: 'devansh—tyagi',
  name: 'Devansh Tyagi',
  shortName: 'Devansh',
  greeting: 'Hello, I am',
  roles: [
    'Code with quiet clarity.',
    'Full-stack builder.',
    'C++ problem solver.',
  ],
  heroNote:
    'Second-year CS student at ABES Engineering College. I spend most evenings shipping small web apps, figuring out databases, and working through DSA in C++.',
  location: 'Ghaziabad, UP, India',
  college: 'ABES Engineering College, Ghaziabad',
  degree: 'B.Tech — Computer Science Engineering',
  batch: '2025 – 2029 · 2nd Year',
  email: 'devansh.25b01011314@abes.ac.in',
  availability: 'Available for internships & student builds',
  portraitSrc: '/images/devansh-portrait.jpg',
  resumePath: '/resume.html',
  aboutHeadline:
    'Most of what I know came from breaking a side project and figuring out how to fix it properly.',
  aboutParagraphs: [
    'I started with plain HTML, CSS, and JavaScript on a movie app called CineVault. When localStorage stopped being enough, I rebuilt the whole thing in TypeScript, React, and Supabase — tests and all.',
    'Outside coursework at ABES Engineering College, I split my time between frontend interfaces, Express and MongoDB backends, and C++ DSA problems. I prefer honest code that reads simply over flashy tricks that fall apart later.',
  ],
  currentlyFocusedOn: [
    'Working through arrays, recursion, and core DSA patterns in C++',
    'Writing calmer React interfaces with strict TypeScript',
    'Getting sharper at Node.js, Express routing, and database rules',
    'Shipping finished projects instead of leaving half-built demos',
  ],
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
