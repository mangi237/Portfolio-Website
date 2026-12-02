export type PageId = 'portfolio' | 'stories' | 'trophies' | 'football' | 'admin';

export type StoryCategory = 'all' | 'healthtech' | 'tactics' | 'dev' | 'community';

export interface Article {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: Exclude<StoryCategory, 'all'>;
  categoryLabel: string;
  date: string;
  readTime: string;
  badgeText?: string;
  cornerTag?: string;
  imageUrl?: string;
  imageAlt: string;
  featured?: boolean;
  slug: string;
}

export interface TrophyItem {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  category: string;
  badgeText: string;
  badgeVariant: 'primary' | 'secondary' | 'tertiary';
  verified: boolean;
}

export interface WebLinkItem {
  id: string;
  name: string;
  url: string;
  icon: string;
  accentColor: 'primary' | 'secondary' | 'tertiary';
  active: boolean;
}

export interface PitchTelemetry {
  appearances: number;
  assists: number;
  cleanSheets: number;
  topSprintKmh: number;
  derbyLabel: string;
}

export interface OperationalStatus {
  contractsActive: boolean;
  keynoteOpen: boolean;
  matchdayAvailable: boolean;
}

export interface SkillItem {
  id: string;
  abbr: string;
  name: string;
  subtitle: string;
  categories: Array<'languages' | 'frontend' | 'backend' | 'pitch'>;
  colorClass: string;
}

export interface PressArticle {
  id: string;
  outlet: string;
  headline: string;
  summary: string;
  fullText: string;
  metaLeft: string;
  ctaLabel: string;
  accent: 'primary' | 'secondary';
  icon: string;
}
