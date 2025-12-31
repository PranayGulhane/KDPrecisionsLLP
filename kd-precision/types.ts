export interface Product {
  id: string;
  name: string;
  category: 'CNC Components' | 'Job Work' | 'Industrial Bolts' | 'Flanges' | 'Other';
  description: string;
  image: string;
  specs: string[];
  detailedSpecs?: { label: string; value: string }[];
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  sources?: { title: string; uri: string }[];
}

export interface QuoteRequest {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  projectDetails: string;
  date: string;
  status: 'New' | 'Reviewed' | 'Contacted';
}

export interface SiteConfig {
  heroTitle: string;
  heroSubtitle: string;
  heroImage: string;
  showOfferBar: boolean;
  offerText: string;
  showReview: boolean;
  reviewText: string;
  reviewAuthor: string;
  reviewRole: string;
}

export enum Page {
  HOME = '/',
  ABOUT = '/about',
  PRODUCTS = '/products',
  CONTACT = '/contact',
  ADMIN = '/admin',
  LOGIN = '/login'
}