// ============================================================
// EXPERIENCE — canonical source
//
// Consumed by /experience, the homepage preview and /resume.
// No page may restate these facts locally.
//
// Project-engineering entries are typed "product" and titled so
// they read as independent work, never as employment. Nothing
// here asserts an employer relationship that does not exist.
//
// Technical claims are drawn from the verified repository
// evidence in VEDAGLOW_TRUTH_REPORT.md and
// REAL_ESTATE_TRUTH_REPORT.md.
// ============================================================

import { vedaglows, gharbazaar } from "@/data/projects";

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  period: string;
  isCurrent: boolean;
  location?: string;
  description: string;
  technologies: string[];
  responsibilities?: string[];
  /** Condensed bullets for the resume layout. */
  resumeHighlights: string[];
  /** Slug of the related project, if any — used to link to the case study. */
  projectSlug?: string;
  type: "product" | "employment" | "freelance";
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: "vedaglows-founder",
    role: "Founder & Full Stack Commerce Engineer",
    company: vedaglows.name,
    period: "March 2026 — Present",
    isCurrent: true,
    location: "Greater Delhi Area, India (Remote)",
    description:
      "Built and run a live D2C skincare eCommerce platform end to end — storefront, database schema, payment integration, order operations and admin tooling.",
    technologies: vedaglows.technologies,
    projectSlug: vedaglows.slug,
    responsibilities: [
      "Built the storefront in React 19 with Vite and TanStack Start",
      "Designed a 10-table PostgreSQL schema on Supabase across 11 migrations",
      "Wrote 27 Row-Level Security policies so authorization is enforced at the database",
      "Integrated Razorpay with server-side payment signature verification",
      "Implemented split advance-payment and cash-on-delivery checkout",
      "Built the six-state order lifecycle and role-guarded admin panel",
      "Built WhatsApp order-status notifications with Indian phone normalisation",
      "Deployed and maintain the platform on Vercel",
    ],
    resumeHighlights: [
      "Built and shipped a live D2C eCommerce platform end to end — catalog, cart, checkout, orders and admin",
      "Integrated Razorpay with server-side signature verification before an order is marked paid",
      "Implemented split advance-payment plus cash-on-delivery to fit Indian D2C conversion behaviour",
      "Designed a 10-table PostgreSQL schema on Supabase with 27 Row-Level Security policies",
      "Built a six-state order lifecycle with independent, refund-aware payment status",
      "Built WhatsApp order-status notifications and a storefront settings CMS for non-technical operation",
    ],
    type: "product",
  },
  {
    id: "gharbazaar-project",
    role: "Independent Project — Full Stack Product Engineer",
    company: gharbazaar.name,
    period: "2025 — Present",
    isCurrent: true,
    location: "Greater Delhi Area, India (Remote)",
    description:
      "Designing and building a property marketplace with university-proximity search for student housing, tiered identity verification and database-enforced authorization.",
    technologies: gharbazaar.technologies,
    projectSlug: gharbazaar.slug,
    responsibilities: [
      "Designed a 58-table PostgreSQL schema with 67 indexes, 16 functions and 21 triggers",
      "Wrote 128 Row-Level Security policies covering every table",
      "Modelled campus proximity with PostGIS, computed by database triggers rather than user input",
      "Built three-tier KYC verification with private document storage",
      "Built the property lifecycle: moderation, publication and automated expiry",
      "Implemented a transactional outbox for notifications, drained by a scheduled job",
      "Built the multi-role architecture spanning students, sellers, dealers and admins",
      "Wrote 196 Vitest unit tests and 23 Playwright end-to-end specs, wired into a GitHub Actions pipeline",
    ],
    resumeHighlights: [
      "Designed a 58-table PostgreSQL schema hardened by 128 Row-Level Security policies",
      "Built PostGIS campus-proximity search with trigger-computed distances that users cannot falsify",
      "Built three-tier KYC verification (identity, property, trusted) with private document storage",
      "Implemented a transactional outbox so notification delivery cannot fail a business action",
      "Built multi-role access for students, sellers, property dealers and admins across 59 API routes",
      "Wrote 196 passing unit tests plus 23 end-to-end specs, with a CI pipeline running lint, typecheck, tests, build and E2E",
    ],
    type: "product",
  },
  {
    id: "nextgen-intern",
    role: "Web Development Intern",
    company: "Next Gen Software Hub Pvt. Ltd.",
    period: "March 2025 — April 2025",
    isCurrent: false,
    location: "India (Remote)",
    description:
      "First professional development experience — contributed to web application features and worked within a team delivery process.",
    technologies: ["HTML", "CSS", "JavaScript", "React"],
    resumeHighlights: [
      "Contributed to frontend components and web application features",
      "First exposure to team-based delivery and code review",
    ],
    type: "employment",
  },
];

/** Résumé summary — kept here so /resume and /about cannot drift apart. */
export const PROFILE_SUMMARY =
  "Full Stack Commerce Engineer building eCommerce and marketplace systems. Founder of VedaGlow, a live D2C store with Razorpay payments and database-enforced authorization, and builder of GharBazaar, a property marketplace with PostGIS proximity search and a tested, CI-wired codebase. Studying BCA at Amity University. Targeting Full Stack Commerce Engineer roles in India by 2027.";

/**
 * Path to the downloadable resume PDF, or null when none exists.
 *
 * There is deliberately no placeholder file: shipping a fake or
 * stale PDF is worse than shipping none. While this is null the
 * resume page hides the download actions and says so plainly.
 *
 * To enable downloads: drop the real file at `public/resume.pdf`
 * and set this to "/resume.pdf". No other change is required —
 * every button reads this constant.
 */
export const RESUME_PDF_PATH: string | null = null;

/** Education — single source for /experience and /resume. */
export const EDUCATION = {
  degree: "Bachelor of Computer Applications (BCA)",
  institution: "Amity University",
  location: "Greater Delhi Area, India",
  period: "2023 — Present",
  status: "In Progress",
};
