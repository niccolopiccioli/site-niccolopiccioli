export type Language = 'it' | 'en';

export interface Skill {
  title: string;
  items: string;
  level: number;
  levelLabel: string;
}

export interface ExperienceItem {
  date: string;
  title: string;
  desc: string;
  tag?: string;
}

export type ProjectCategory =
  | 'SaaS'
  | 'E-commerce'
  | 'Booking'
  | 'Siti web'
  | 'Tool'
  | 'Game'
  | 'Dashboard';

export interface ProjectItem {
  slug: string;
  title: string;
  desc: string;
  tags: string[];
  demo: string | null;
  github: string | null;
  category: ProjectCategory;
  featured?: boolean;
  /** Screenshot del sito live in public/previews (960x600 WebP). */
  preview: string;
}

export interface HeroStrings {
  kicker: string;
  badge: string;
  title: string;
  lead: string;
  ctaProjects: string;
  ctaContact: string;
}

export interface AboutStrings {
  kicker: string;
  titleMuted: string;
  title: string;
  lead: string;
  p1: string;
  p2: string;
  p3: string;
  stats: { num: string; label: string }[];
  principles: { title: string; desc: string }[];
}

export interface ServicePlan {
  size: string;
  name: string;
  tagline: string;
  time: string;
  ideal: string;
  includesLabel: string;
  includes: string[];
  example: string;
}

export interface ServicesStrings {
  kicker: string;
  titleMuted: string;
  title: string;
  lead: string;
  idealLabel: string;
  cta: string;
  plans: ServicePlan[];
  custom: {
    kicker: string;
    title: string;
    question: string;
    examplesLabel: string;
    examples: string[];
    talk: string;
    emailLabel: string;
    cta: string;
  };
}

type ShowcaseDevice = 'laptop' | 'monitor' | 'phone' | 'tablet';

export interface ShowcaseStrings {
  kicker: string;
  titleMuted: string;
  title: string;
  lead: string;
  steps: Record<ShowcaseDevice, { title: string; desc: string }>;
  alts: Record<ShowcaseDevice, string>;
}

export interface ProcessStrings {
  kicker: string;
  titleMuted: string;
  title: string;
  lead: string;
  steps: { title: string; desc: string }[];
}

export interface FaqStrings {
  kicker: string;
  title: string;
  lead: string;
  items: { q: string; a: string }[];
  more: string;
  moreCta: string;
}

export interface TranslationSchema {
  nav: Record<string, string>;
  hero: HeroStrings;
  stackLabel: string;
  ticker: string[];
  about: AboutStrings;
  services: ServicesStrings;
  showcase: ShowcaseStrings;
  process: ProcessStrings;
  faq: FaqStrings;
  skills: { title: string; kicker: string; lead: string; list: Skill[] };
  experience: { title: string; kicker: string; lead: string; items: ExperienceItem[] };
  projects: {
    kicker: string;
    titleMuted: string;
    title: string;
    lead: string;
    searchPlaceholder: string;
    all: string;
    featuredLabel: string;
    allLabel: string;
    count: string;
    live: string;
    demo: string;
    code: string;
    empty: string;
    nextTitle: string;
    nextDesc: string;
    nextCta: string;
  };
  contact: Record<string, string>;
  footer: Record<string, string>;
}
