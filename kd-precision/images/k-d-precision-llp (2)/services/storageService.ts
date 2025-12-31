import { QuoteRequest, SiteConfig } from '../types';

const QUOTES_KEY = 'apex_quotes';
const VISITS_KEY = 'apex_visits';
const CONFIG_KEY = 'apex_config';

const DEFAULT_CONFIG: SiteConfig = {
  heroTitle: 'PRECISION CNC MANUFACTURING & INDUSTRIAL BOLTS',
  heroSubtitle: 'K D Precision LLP is a Pune-based manufacturer specializing in CNC Turned Components, Job Work, and Industrial Fasteners.',
  // UPDATED: Points to local image file in public/images/
  heroImage: '/images/home-hero.jpg',
  showOfferBar: true,
  offerText: 'MSME Certified Small Enterprise - GSTIN: 27AATFK1697E1ZU',
  showReview: false, 
  reviewText: "Excellent quality and timely delivery for our CNC turned components requirements.",
  reviewAuthor: "Satisfied Client",
  reviewRole: "Procurement Manager",
};

export const getQuotes = (): QuoteRequest[] => {
  const data = localStorage.getItem(QUOTES_KEY);
  return data ? JSON.parse(data) : [];
};

export const addQuote = (quote: Omit<QuoteRequest, 'id' | 'date' | 'status'>) => {
  const quotes = getQuotes();
  const newQuote: QuoteRequest = {
    ...quote,
    id: Math.random().toString(36).substr(2, 9),
    date: new Date().toISOString(),
    status: 'New',
  };
  localStorage.setItem(QUOTES_KEY, JSON.stringify([newQuote, ...quotes]));
  return newQuote;
};

export const updateQuoteStatus = (id: string, status: QuoteRequest['status']) => {
  const quotes = getQuotes();
  const updated = quotes.map(q => q.id === id ? { ...q, status } : q);
  localStorage.setItem(QUOTES_KEY, JSON.stringify(updated));
  return updated;
};

export const getVisits = (): number => {
  const visits = localStorage.getItem(VISITS_KEY);
  return visits ? parseInt(visits, 10) : 0;
};

export const incrementVisits = () => {
  const current = getVisits();
  localStorage.setItem(VISITS_KEY, (current + 1).toString());
};

export const getSiteConfig = (): SiteConfig => {
  const data = localStorage.getItem(CONFIG_KEY);
  return data ? JSON.parse(data) : DEFAULT_CONFIG;
};

export const updateSiteConfig = (config: SiteConfig) => {
  localStorage.setItem(CONFIG_KEY, JSON.stringify(config));
};