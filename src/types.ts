export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  longDescription: string;
  benefits: string[];
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: 'renovasi' | 'kanopi' | 'plafon' | 'roster' | 'interior' | 'fasad' | 'laundry' | 'carport';
  image: string;
  description: string;
  location: string;
  duration: string;
  scope: string[];
}

export interface TestimonialItem {
  id: string;
  name: string;
  location: string;
  projectType: string;
  rating: number;
  comment: string;
  date: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface RABInput {
  projectType: 'bangun' | 'renovasi';
  areaSize: number;
  floorsCount: number;
  materialQuality: 'sederhana' | 'standar' | 'premium';
}

export interface RABResult {
  minCost: number;
  maxCost: number;
  duration: string;
  breakdown: {
    category: string;
    percentage: number;
    estimatedCost: number;
  }[];
}

export interface SurveyState {
  projectType: string;
  areaSize: string;
  location: string;
  budget: string;
  targetStart: string;
  clientName: string;
  clientWhatsApp: string;
}
