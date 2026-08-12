import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Please enter a valid email address"),
  company: z.string().max(100).optional(),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message must be under 2000 characters"),
  // Deliberately unconstrained: a filled honeypot must not fail
  // validation, or the bot learns it was detected from the 400.
  // The route accepts it silently and discards it instead.
  honeypot: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email"),
  password: z.string().min(1, "Password is required"),
});

export const projectSchema = z.object({
  slug: z.string().min(1).max(120),
  title: z.string().min(1).max(200),
  shortDescription: z.string().min(1).max(500),
  longDescription: z.string().optional(),
  category: z.string().min(1),
  status: z.enum(["PLANNED", "IN_DEVELOPMENT", "COMPLETED", "ARCHIVED"]),
  featured: z.boolean().default(false),
  sortOrder: z.number().int().default(0),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  role: z.string().optional(),
  responsibilities: z.array(z.string()).default([]),
  technologies: z.array(z.string()).default([]),
  problem: z.string().optional(),
  solution: z.string().optional(),
  features: z.array(z.string()).default([]),
  challenges: z.array(z.string()).default([]),
  learnings: z.array(z.string()).default([]),
  results: z.array(z.string()).default([]),
  githubUrl: z.string().url().optional().or(z.literal("")),
  liveUrl: z.string().url().optional().or(z.literal("")),
  coverImage: z.string().optional(),
  gallery: z.array(z.string()).default([]),
  screenshots: z.array(z.string()).default([]),
  futureRoadmap: z.string().optional(),
});

export const experienceSchema = z.object({
  company: z.string().min(1).max(200),
  role: z.string().min(1).max(200),
  startDate: z.string().min(1),
  endDate: z.string().optional(),
  isCurrent: z.boolean().default(false),
  location: z.string().optional(),
  description: z.string().optional(),
  responsibilities: z.array(z.string()).default([]),
  technologies: z.array(z.string()).default([]),
  achievements: z.array(z.string()).default([]),
  sortOrder: z.number().int().default(0),
});

export const skillSchema = z.object({
  name: z.string().min(1).max(100),
  category: z.enum([
    "FRONTEND",
    "BACKEND",
    "DATABASE",
    "CLOUD",
    "DEVOPS",
    "AI",
    "COMMERCE",
    "TOOLS",
    "OTHER",
  ]),
  level: z.enum(["PRIMARY", "ADVANCED", "WORKING_KNOWLEDGE", "EXPLORING"]),
  logoUrl: z.string().optional(),
  featured: z.boolean().default(false),
  sortOrder: z.number().int().default(0),
});

export const blogPostSchema = z.object({
  slug: z.string().min(1).max(200),
  title: z.string().min(1).max(300),
  excerpt: z.string().min(1).max(500),
  content: z.string().min(1),
  coverImage: z.string().optional(),
  tags: z.array(z.string()).default([]),
  category: z.string().optional(),
  status: z.enum(["DRAFT", "PUBLISHED", "SCHEDULED", "ARCHIVED"]),
  seoTitle: z.string().max(70).optional(),
  seoDescription: z.string().max(160).optional(),
  publishedAt: z.string().optional(),
  scheduledAt: z.string().optional(),
});

export type ContactFormData = z.infer<typeof contactSchema>;
export type LoginFormData = z.infer<typeof loginSchema>;
export type ProjectFormData = z.infer<typeof projectSchema>;
export type ExperienceFormData = z.infer<typeof experienceSchema>;
export type SkillFormData = z.infer<typeof skillSchema>;
export type BlogPostFormData = z.infer<typeof blogPostSchema>;
