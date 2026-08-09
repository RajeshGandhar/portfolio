// ============================================================
// SKILLS DATA
// Levels are based on actual project experience.
// Do not inflate — accuracy matters for credibility.
//
// BUILT          — Used in production (VedaGlow or Real Estate)
// EXPERIENCED    — Used in a real project or professional context
// LEARNING       — Actively studying/building with
// PLANNED        — Intend to learn next
// ============================================================

export type SkillStatus = "BUILT" | "EXPERIENCED" | "LEARNING" | "PLANNED";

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

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Frontend",
    description: "UI engineering and browser-side development",
    skills: [
      { name: "React", status: "BUILT", note: "VedaGlow + Real Estate" },
      { name: "Vite", status: "BUILT", note: "VedaGlow" },
      { name: "Next.js", status: "EXPERIENCED", note: "This portfolio" },
      { name: "TanStack Router", status: "BUILT", note: "VedaGlow" },
      { name: "TypeScript", status: "EXPERIENCED" },
      { name: "JavaScript (ES6+)", status: "BUILT" },
      { name: "HTML5 / CSS3", status: "BUILT" },
      { name: "Tailwind CSS", status: "BUILT" },
      { name: "React Hook Form", status: "EXPERIENCED" },
      { name: "Framer Motion", status: "LEARNING" },
    ],
  },
  {
    category: "Backend",
    description: "Server-side engineering and API design",
    skills: [
      { name: "Node.js", status: "BUILT", note: "VedaGlow API" },
      { name: "Express.js", status: "BUILT", note: "VedaGlow API" },
      { name: "REST API Design", status: "BUILT" },
      { name: "JWT Authentication", status: "BUILT" },
      { name: "Zod (Validation)", status: "EXPERIENCED" },
      { name: "bcrypt", status: "BUILT" },
    ],
  },
  {
    category: "Database",
    description: "Data modeling and storage",
    skills: [
      { name: "MongoDB", status: "BUILT", note: "VedaGlow" },
      { name: "PostgreSQL", status: "EXPERIENCED", note: "Real Estate + this portfolio" },
      { name: "Prisma ORM", status: "EXPERIENCED" },
      { name: "Supabase", status: "EXPERIENCED" },
    ],
  },
  {
    category: "Commerce Systems",
    description: "eCommerce and marketplace engineering",
    skills: [
      { name: "Product Catalog", status: "BUILT", note: "VedaGlow" },
      { name: "Cart Engine", status: "BUILT", note: "VedaGlow" },
      { name: "Checkout Flow", status: "BUILT", note: "VedaGlow" },
      { name: "Order Management", status: "BUILT", note: "VedaGlow" },
      { name: "Coupon / Pricing Engine", status: "BUILT", note: "VedaGlow" },
      { name: "UPI Payment Flow", status: "BUILT", note: "VedaGlow" },
      { name: "Admin Dashboard", status: "BUILT", note: "VedaGlow + Portfolio" },
      { name: "Property Marketplace", status: "EXPERIENCED", note: "Real Estate" },
      { name: "Multi-Vendor Architecture", status: "PLANNED" },
      { name: "Payment Gateway (Razorpay)", status: "LEARNING" },
    ],
  },
  {
    category: "Cloud & Deployment",
    description: "Infrastructure and deployment",
    skills: [
      { name: "Vercel", status: "BUILT", note: "VedaGlow" },
      { name: "Supabase (Storage)", status: "EXPERIENCED" },
      { name: "MongoDB Atlas", status: "BUILT" },
      { name: "Git / GitHub", status: "BUILT" },
      { name: "Docker", status: "LEARNING" },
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
  {
    category: "Tools",
    description: "Development tooling and workflow",
    skills: [
      { name: "VS Code", status: "BUILT" },
      { name: "Postman / API Testing", status: "BUILT" },
      { name: "ESLint / Prettier", status: "BUILT" },
      { name: "npm / pnpm", status: "BUILT" },
    ],
  },
];

// Flat list of featured skills for homepage/quick-view
export const FEATURED_SKILLS: { name: string; category: string }[] = [
  { name: "React", category: "Frontend" },
  { name: "Node.js", category: "Backend" },
  { name: "TypeScript", category: "Frontend" },
  { name: "MongoDB", category: "Database" },
  { name: "PostgreSQL", category: "Database" },
  { name: "Next.js", category: "Frontend" },
  { name: "REST APIs", category: "Backend" },
  { name: "Vercel", category: "Cloud" },
];
