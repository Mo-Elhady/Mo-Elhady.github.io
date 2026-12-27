/** Shared TypeScript types used across the app (public data structures). */

export type ProjectStatus = "Completed" | "In Progress" | "Planned" | "Archived";

export interface Project {
  _id: string;
  title: string;
  description: string; // short card description
  details?: string; // longer text shown in the detail modal
  image: string; // image path/URL
  tags: string[];
  status: string;
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
  order: number;
  createdAt: string;
}

export interface Technology {
  _id: string;
  name: string;
  category: string; // e.g. "Mobile & Backend"
  iconUrl?: string;
  order: number;
}

export interface SiteConfig {
  name: string;
  professionalTitle: string;
  tagline: string;
  intro: string;
  mission: string;
  coreValues: string[];
  currently: string[];
  interests: string[];
  quote: string;
  email: string;
  linkedin: string;
  github: string;
  portfolioUrl: string;
  profileImage: string;
  educationTitle: string;
  university: string;
  graduationStatus: string;
  educationDescription: string;
  goalTitle: string;
  goalDescription: string;
}

export interface ContactMessage {
  _id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  read: boolean;
  createdAt: string;
}

export interface TechCategory {
  category: string;
  items: Technology[];
}
