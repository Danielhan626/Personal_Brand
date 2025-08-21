import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { LifestyleContent, SocialMediaPost, lifestyleContent, socialMediaPosts } from '@/mocks/settings';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// Local storage utilities
export const LocalStorage = {
  get: <T>(key: string): T | null => {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  },
  
  set: <T>(key: string, value: T): void => {
    localStorage.setItem(key, JSON.stringify(value));
  },
  
  remove: (key: string): void => {
    localStorage.removeItem(key);
  },
  
  // Format year placeholder in strings
  formatWithYear: (str: string): string => {
    const year = new Date().getFullYear().toString();
    return str.replace(/{year}/g, year);
  },
  
  clear: (): void => {
    localStorage.clear();
  },
  
  // Get lifestyle content
  getLifestyleContent: (): LifestyleContent[] => {
    const value = localStorage.getItem('lifestyleContent');
    return value ? JSON.parse(value) : lifestyleContent;
  },
  
  setLifestyleContent: (content: LifestyleContent[]): void => {
    localStorage.setItem('lifestyleContent', JSON.stringify(content));
  },
  
  // Get social media posts
  getSocialMediaPosts: (): SocialMediaPost[] => {
    const value = localStorage.getItem('socialMediaPosts');
    return value ? JSON.parse(value) : socialMediaPosts;
  },
  
  setSocialMediaPosts: (posts: SocialMediaPost[]): void => {
    localStorage.setItem('socialMediaPosts', JSON.stringify(posts));
  }
}

// Format currency
export const formatCurrency = (amount: number, currency: string = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
  }).format(amount);
}
