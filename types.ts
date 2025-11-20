import React from 'react';

export enum Page {
  Home = 'Home',
  Free = 'All Prompts',
  Blog = 'Blog',
  BlogPost = 'BlogPost',
  About = 'About',
  Account = 'Account',
  Search = 'Search',
}

export interface User {
  id: string;
  name: string;
  photoUrl: string;
  likedImageIds: Set<string>;
  savedImageIds: Set<string>;
}

export interface ImageStats {
    likes: number;
    saves: number;
    shares: number;
}

export interface ImagePrompt {
  id: string;
  url:string;
  prompt: string;
  isPremium?: boolean;
  categories: {
    main: string;
    subCategory?: string;
    demographic?: string;
  };
  tags?: string[];
  stats: ImageStats;
}

export interface Author {
  name: string;
  avatar: string;
  role: string;
  }

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string; // HTML content
  coverImage: string;
  author: Author;
  publishedAt: string;
  readTime: string;
  tags: string[];
}

export interface Category {
    name: string;
    subCategories?: Category[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  city: string;
  quote: string;
  rating: number;
}

export interface SocialLink {
    name: 'YouTube' | 'Instagram' | 'Facebook' | 'X';
    url: string;
    icon: ({ className }: { className?: string }) => React.JSX.Element;
}

// For Toast context
export type ToastType = 'success' | 'error' | 'info';

export interface ToastMessage {
  id: number;
  message: string;
  type: ToastType;
}