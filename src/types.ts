export type LanguageCode =
  | 'en' // English
  | 'hi' // Hindi
  | 'es' // Spanish
  | 'fr' // French
  | 'de' // German
  | 'ar' // Arabic (RTL)
  | 'zh' // Chinese
  | 'ja' // Japanese
  | 'pt' // Portuguese
  | 'ru' // Russian
  | 'ko' // Korean
  | 'it'; // Italian

export interface Program {
  id: string;
  titleKey: string; // key for translations
  descKey: string;
  image: string;
  intensity: 'High' | 'Medium' | 'Extreme';
  duration: string;
  calories: string;
  category: string;
}

export interface Trainer {
  id: string;
  name: string;
  roleKey: string;
  bioKey: string;
  image: string;
  specialties: string[];
  instagram: string;
}

export interface PricingTier {
  id: string;
  nameKey: string;
  priceMonthly: number;
  priceYearly: number;
  featuresKeys: string[];
  popular: boolean;
  color: string;
}

export interface ClassScheduleItem {
  id: string;
  classNameKey: string;
  time: string;
  trainer: string;
  spots: number;
  room: string;
  day: 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';
}

export interface BlogPost {
  id: string;
  titleKey: string;
  categoryKey: string;
  image: string;
  date: string;
  readTime: string;
  author: string;
  summaryKey: string;
}

export interface Testimonial {
  id: string;
  name: string;
  roleKey: string;
  quoteKey: string;
  rating: number;
  image: string;
  stat: string;
  statLabelKey: string;
}

export interface TransformationItem {
  id: string;
  name: string;
  beforeImg: string;
  afterImg: string;
  duration: string;
  lossGain: string;
  statLabel: string;
  category: 'weight' | 'muscle' | 'endurance';
}
