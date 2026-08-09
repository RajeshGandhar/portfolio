// ============================================================
// EXPERIENCE DATA
// Source of truth for all professional experience.
// When DB is connected, public pages will query Prisma instead.
// ============================================================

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
  achievements?: string[];
  type: "product" | "employment" | "freelance";
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: "vedaglow-founder",
    role: "Founder & Full Stack Commerce Engineer",
    company: "VedaGlow",
    period: "March 2026 — Present",
    isCurrent: true,
    location: "Greater Delhi Area, India (Remote)",
    description:
      "Built a real-world D2C eCommerce platform end-to-end. Responsible for product development, frontend architecture, backend API, database design, admin panel, checkout flow, payment integration, and production deployment.",
    technologies: ["React", "Vite", "TanStack Router", "Node.js", "Express", "MongoDB", "Supabase", "Vercel"],
    responsibilities: [
      "Designed and built the complete frontend application from scratch",
      "Built the backend REST API using Node.js and Express",
      "Designed and implemented the MongoDB database schema",
      "Built the admin panel for product and order management",
      "Implemented cart, checkout, and UPI + WhatsApp payment workflow",
      "Deployed and maintained the application on Vercel",
      "Iterated on product based on user feedback",
    ],
    type: "product",
  },
  {
    id: "nextgen-intern",
    role: "Web Development Intern",
    company: "Next Gen Software Hub Pvt. Ltd.",
    period: "March 2025 — April 2025",
    isCurrent: false,
    description:
      "Contributed to web development projects. Gained experience in professional development workflows and real-world project delivery.",
    technologies: ["Web Development"],
    type: "employment",
  },
];
