export type ProjectCategory =
  | 'All'
  | 'Full-Stack'
  | 'Frontend'
  | 'Backend & API'
  | 'AI & Data';

export type ProjectVisualKey =
  | 'cinevault-2'
  | 'evently'
  | 'expense-tracker'
  | 'medi-mitra'
  | 'ecommerce-api'
  | 'task-manager'
  | 'cinevault-1'
  | 'abtalk';

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  url: string;
  kind: 'github' | 'linkedin' | 'leetcode' | 'codechef' | 'email';
}

export interface HeroStat {
  value: string;
  label: string;
}

export interface NavItem {
  id: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  summary: string;
  tools: string[];
  icon: 'layers' | 'layout' | 'server' | 'code';
}

export interface JourneyItem {
  period: string;
  title: string;
  organization: string;
  location: string;
  description: string;
  highlights: string[];
}

export type TechCategory = 'All' | 'Languages' | 'Frontend' | 'Backend & DB' | 'Data & Tools';

export interface TechItem {
  name: string;
  category: Exclude<TechCategory, 'All'>;
  level: string;
  accent: string;
  iconKey:
    | 'cpp'
    | 'ts'
    | 'js'
    | 'python'
    | 'sql'
    | 'react'
    | 'tailwind'
    | 'vite'
    | 'framer'
    | 'html'
    | 'node'
    | 'express'
    | 'mongo'
    | 'supabase'
    | 'git'
    | 'postman'
    | 'vercel'
    | 'gemini';
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All'>;
  year: string;
  role: string;
  description: string;
  highlights: string[];
  stack: string[];
  repoUrl: string;
  liveUrl?: string;
  badge?: string;
  visual: ProjectVisualKey;
}

export interface CompetitiveProfile {
  platform: string;
  handle: string;
  url: string;
  focus: string;
  note: string;
  kind: 'leetcode' | 'codechef';
}
