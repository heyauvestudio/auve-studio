export type RoutePage =
  | 'home'
  | 'about'
  | 'portfolio'
  | 'case-study'
  | 'services'
  | 'service-brand'
  | 'service-uiux'
  | 'service-social'
  | 'blogs'
  | 'shop'
  | 'contact';

export interface SwatchItem {
  name: string;
  hex: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  tagline: string;
  cardCaption: string;
  status: 'Featured' | 'Currently Building' | 'Case Study';
  industry: string;
  scope: string;
  timeline: string;
  year: string;
  pullQuote: string;
  closingQuote: string;
  challenge: string;
  approach: string;
  palette: SwatchItem[];
  primaryFont: {
    name: string;
    familyClass: string;
    sampleNote: string;
  };
  accentBg: string;
  accentFg: string;
  applications: {
    title: string;
    subtitle: string;
    image?: string;
    imageClassName?: string;
  }[];
  visualTheme:
    | 'ambers'
    | 'almost'
    | 'herbelle'
    | 'bnoire'
    | 'almost-valentine'
    | 'soleva'
    | 'vorea'
    | 'aelia'
    | 'nazakat';
}

export interface BlogPost {
  id: string;
  title: string;
  subtitle: string;
  mostRead?: boolean;
  readTime: string;
  date: string;
  category: string;
  excerpt: string;
  paragraphs: string[];
  keyTakeaway: string;
  visualPattern: 'studio' | 'pricing' | 'business' | 'taste' | 'ai' | 'auve';
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  project: string;
}

export interface InquiryContext {
  open: boolean;
  presetService?: string;
}
