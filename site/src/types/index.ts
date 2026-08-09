// ============================================================
// ENUMS
// ============================================================

export type ProjectStatus = "PLANNED" | "IN_DEVELOPMENT" | "COMPLETED" | "ARCHIVED";

export type SkillLevel = "PRIMARY" | "ADVANCED" | "WORKING_KNOWLEDGE" | "EXPLORING";

export type SkillCategory =
  | "FRONTEND"
  | "BACKEND"
  | "DATABASE"
  | "CLOUD"
  | "DEVOPS"
  | "AI"
  | "COMMERCE"
  | "TOOLS"
  | "OTHER";

export type BlogStatus = "DRAFT" | "PUBLISHED" | "SCHEDULED" | "ARCHIVED";

export type ContactStatus = "UNREAD" | "READ" | "REPLIED" | "ARCHIVED";

// ============================================================
// CORE ENTITIES
// ============================================================

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  longDescription?: string;
  category: string;
  status: ProjectStatus;
  featured: boolean;
  sortOrder: number;
  startDate?: string;
  endDate?: string;
  role?: string;
  responsibilities: string[];
  technologies: string[];
  problem?: string;
  solution?: string;
  architecture?: Record<string, unknown>;
  features: string[];
  challenges: string[];
  learnings: string[];
  results: string[];
  githubUrl?: string;
  liveUrl?: string;
  caseStudyUrl?: string;
  coverImage?: string;
  gallery: string[];
  screenshots: string[];
  videos: string[];
  futureRoadmap?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  location?: string;
  description?: string;
  responsibilities: string[];
  technologies: string[];
  achievements: string[];
  media: string[];
  externalLinks: string[];
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface Skill {
  id: string;
  name: string;
  category: SkillCategory;
  level: SkillLevel;
  logoUrl?: string;
  featured: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  grade?: string;
  description?: string;
  achievements: string[];
  sortOrder: number;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  logoUrl?: string;
  featured: boolean;
  sortOrder: number;
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  coverImage?: string;
  tags: string[];
  category?: string;
  readingTime?: number;
  status: BlogStatus;
  seoTitle?: string;
  seoDescription?: string;
  publishedAt?: string;
  scheduledAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Achievement {
  id: string;
  title: string;
  description?: string;
  date?: string;
  category?: string;
  url?: string;
  icon?: string;
  featured: boolean;
  sortOrder: number;
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  title?: string;
  company?: string;
  avatar?: string;
  featured: boolean;
  sortOrder: number;
}

export interface SocialLink {
  id: string;
  platform: string;
  url: string;
  label: string;
  icon?: string;
  featured: boolean;
  sortOrder: number;
}

export interface MediaItem {
  id: string;
  filename: string;
  originalName: string;
  url: string;
  thumbnailUrl?: string;
  mimeType: string;
  size: number;
  width?: number;
  height?: number;
  alt?: string;
  caption?: string;
  tags: string[];
  createdAt: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  company?: string;
  message: string;
  status: ContactStatus;
  createdAt: string;
}

export interface SiteSettings {
  id: string;
  key: string;
  value: string;
  type: "TEXT" | "IMAGE" | "URL" | "JSON";
  description?: string;
  updatedAt: string;
}

// ============================================================
// API RESPONSE TYPES
// ============================================================

export interface ApiResponse<T> {
  data: T;
  message?: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ApiError {
  error: string;
  details?: unknown;
}

// ============================================================
// FORM TYPES
// ============================================================

export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  message: string;
  honeypot?: string;
}

export interface LoginFormData {
  email: string;
  password: string;
}
