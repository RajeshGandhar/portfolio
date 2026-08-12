// ============================================================
// SKILLS
//
// Levels are graded against verified repository evidence, not
// self-assessment. See CANONICAL_TRUTH_MAP.md §3 for the
// evidence behind each entry.
//
// BUILT        — shipped in VedaGlow, GharBazaar or this portfolio
// EXPERIENCED  — used in a real project, not yet load-bearing
// LEARNING     — actively studying and building with
// PLANNED      — intend to learn next
//
// Anything not evidenced in a repository must not be marked BUILT.
// ============================================================

import type { CapabilityStatus } from "@/data/status";
import { PROJECT_NAMES } from "@/data/projects";

export type SkillStatus = CapabilityStatus;

export interface Skill {
  name: string;
  status: SkillStatus;
  note?: string;
}

export interface SkillGroup {
  category: string;
  description?: string;
  skills: Skill[];
}

const VG = PROJECT_NAMES.vedaglows;
const GB = PROJECT_NAMES.gharbazaar;
const BOTH = `${VG} + ${GB}`;

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend",
    description: "UI engineering and browser-side development",
    skills: [
      { name: "React 19", status: "BUILT", note: BOTH },
      { name: "Next.js 16", status: "BUILT", note: `${GB} + portfolio` },
      { name: "TanStack Start", status: "BUILT", note: VG },
      { name: "TypeScript", status: "BUILT", note: BOTH },
      { name: "Vite", status: "BUILT", note: VG },
      { name: "Tailwind CSS v4", status: "BUILT", note: BOTH },
      { name: "Radix UI / shadcn", status: "BUILT", note: BOTH },
      { name: "React Hook Form", status: "BUILT", note: BOTH },
      { name: "Framer Motion", status: "BUILT", note: `${GB} + portfolio` },
      { name: "Zustand", status: "BUILT", note: VG },
      { name: "TanStack Query", status: "EXPERIENCED", note: VG },
    ],
  },
  {
    category: "Backend",
    description: "Server-side engineering and API design",
    skills: [
      { name: "Node.js", status: "BUILT" },
      { name: "Next.js Route Handlers", status: "BUILT", note: `${GB} — 59 routes` },
      { name: "TanStack server functions", status: "BUILT", note: VG },
      { name: "REST API design", status: "BUILT", note: BOTH },
      { name: "Zod validation", status: "BUILT", note: BOTH },
      { name: "JWT (jose)", status: "BUILT", note: "This portfolio" },
      { name: "bcrypt", status: "BUILT", note: "This portfolio" },
      { name: "Scheduled jobs / crons", status: "BUILT", note: GB },
    ],
  },
  {
    category: "Database",
    description: "Data modelling, security and storage",
    skills: [
      { name: "PostgreSQL", status: "BUILT", note: "68 tables across both products" },
      { name: "Supabase", status: "BUILT", note: `${BOTH} — Postgres, Auth, Storage` },
      { name: "Row-Level Security", status: "BUILT", note: "155 policies" },
      { name: "SQL migrations", status: "BUILT", note: "19 migrations across both" },
      { name: "PostGIS", status: "BUILT", note: GB },
      { name: "Database triggers & functions", status: "BUILT", note: GB },
      { name: "Prisma ORM", status: "LEARNING", note: "This portfolio" },
    ],
  },
  {
    category: "Commerce Systems",
    description: "eCommerce and marketplace engineering",
    skills: [
      { name: "Product Catalog", status: "BUILT", note: VG },
      { name: "Cart Engine", status: "BUILT", note: VG },
      { name: "Checkout Flow", status: "BUILT", note: VG },
      { name: "Razorpay Integration", status: "BUILT", note: `${VG} — signature verified` },
      { name: "Order Management", status: "BUILT", note: `${VG} — six-state lifecycle` },
      { name: "Coupon / Pricing Engine", status: "BUILT", note: VG },
      { name: "Admin Dashboard", status: "BUILT", note: BOTH },
      { name: "Marketplace Architecture", status: "BUILT", note: `${GB} — multi-role, KYC` },
      { name: "Subscriptions & Billing", status: "BUILT", note: GB },
      { name: "Inventory Concurrency", status: "LEARNING" },
      { name: "Returns & Refunds", status: "LEARNING" },
      { name: "Multi-Vendor Architecture", status: "PLANNED" },
    ],
  },
  {
    category: "Quality & Delivery",
    description: "Testing, automation and release engineering",
    skills: [
      { name: "Vitest", status: "BUILT", note: `${GB} — 196 unit tests` },
      { name: "Playwright (E2E)", status: "BUILT", note: GB },
      { name: "GitHub Actions CI", status: "EXPERIENCED", note: `${GB} — pipeline configured` },
      { name: "ESLint / Prettier", status: "BUILT" },
      { name: "Docker", status: "PLANNED" },
    ],
  },
  {
    category: "Cloud & Deployment",
    description: "Infrastructure and deployment",
    skills: [
      { name: "Vercel", status: "BUILT", note: BOTH },
      { name: "Supabase Storage", status: "BUILT", note: BOTH },
      { name: "Git / GitHub", status: "BUILT" },
      { name: "Vercel Analytics", status: "BUILT", note: GB },
    ],
  },
  {
    category: "AI & Search",
    description: "AI-powered product features",
    skills: [
      { name: "LLM APIs (OpenAI / Anthropic)", status: "LEARNING" },
      { name: "Vector Search", status: "PLANNED" },
      { name: "RAG (Retrieval-Augmented Gen)", status: "PLANNED" },
      { name: "Semantic Search", status: "PLANNED" },
    ],
  },
];

/** Flat list for compact surfaces. */
export const FEATURED_SKILLS: { name: string; category: string }[] = [
  { name: "React 19", category: "Frontend" },
  { name: "Next.js 16", category: "Frontend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Supabase", category: "Database" },
  { name: "PostGIS", category: "Database" },
  { name: "Razorpay", category: "Commerce" },
  { name: "Vitest", category: "Quality" },
];
