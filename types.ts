import { LucideIcon } from 'lucide-react';

export interface NavItem {
  label: string;
  path: string;
}

export interface ArticleSection {
  heading: string;
  body: string;
}

export interface Article {
  id: string;
  title: string;
  category: string;
  summary: string;
  icon: LucideIcon;
  image?: string;
  tags: string[];
  sections?: ArticleSection[];
}

export interface Principle {
  id: string;
  title: string;
  description: string;
  complexity: 'Basique' | 'Intermédiaire' | 'Avancé';
  icon: LucideIcon;
  image: string;
  sections: ArticleSection[];
}

export interface NewsItem {
  id: string;
  date: string;
  title: string;
  snippet: string;
  category: string;
  source: string;
  image: string;
  content: ArticleSection[];
  impactLevel: 'Faible' | 'Moyen' | 'Élevé' | 'Critique';
}

export enum PageRoute {
  HOME = '/',
  PHENOMENA = '/phenomena',
  PRINCIPLES = '/principles',
  WATCH = '/watch',
  ABOUT = '/about',
  LEGAL = '/legal',
  TERMS = '/terms',
}