import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/ui/animate";
import { EngineeringStats } from "@/components/ui/engineering-stats";
import { FloatingShapesBg } from "@/components/3d/floating-shapes-bg";

export const metadata: Metadata = {
  title: "Commerce Engineering",
  description:
    "Rajesh Gandhar's commerce engineering knowledge — eCommerce systems, marketplace architecture, catalog, search, cart, checkout, payments, orders, and AI commerce. Honest breakdown of what's built, learned, and planned.",
  alternates: {
    canonical: "/engineering",
  },
};

// ============================================================
// TYPES
// ============================================================

type DomainLevel = "BUILT" | "WORKING_KNOWLEDGE" | "LEARNING" | "PLANNED";

interface CommerceDomain {
  name: string;
  level: DomainLevel;
  description: string;
  details: string[];
  builtIn?: string[];
  notes?: string;
}

interface DomainGroup {
  category: string;
  eyebrow: string;
  description: string;
  domains: CommerceDomain[];
}

interface PipelineNode {
  name: string;
  level: DomainLevel;
  note: string;
}

interface StackLayer {
  label: string;
  items: { name: string; detail?: string }[];
  color: string;
}

// ============================================================
// LEVEL CONFIG
// ============================================================

const LEVEL_CONFIG: Record<
  DomainLevel,
  { label: string; color: string; bg: string; border: string; description: string }
> = {
  BUILT: {
    label: "Built",
    color: "#a8ff3e",
    bg: "rgba(168,255,62,0.06)",
    border: "rgba(168,255,62,0.15)",
    description: "Implemented in a real, production project",
  },
  WORKING_KNOWLEDGE: {
    label: "Working Knowledge",
    color: "#39ff8e",
    bg: "rgba(57,255,142,0.06)",
    border: "rgba(57,255,142,0.15)",
    description: "Used in a real project or studied in depth",
  },
  LEARNING: {
    label: "Learning",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.06)",
    border: "rgba(245,158,11,0.15)",
    description: "Actively studying and building with",
  },
  PLANNED: {
    label: "Planned",
    color: "#4a5568",
    bg: "rgba(74,85,104,0.04)",
    border: "rgba(74,85,104,0.12)",
    description: "On my learning and building roadmap",
  },
};

// ============================================================
// COMMERCE PIPELINE — visual system map
// ============================================================

const PIPELINE_NODES: PipelineNode[] = [
  { name: "Product Catalog", level: "BUILT", note: "VedaGlow" },
  { name: "Search & Discovery", level: "BUILT", note: "GharBazaar" },
  { name: "Cart Engine", level: "BUILT", note: "VedaGlow" },
  { name: "Checkout Flow", level: "BUILT", note: "VedaGlow" },
  { name: "Payment", level: "BUILT", note: "Razorpay verified" },
  { name: "Order Management", level: "BUILT", note: "VedaGlow" },
  { name: "Inventory", level: "LEARNING", note: "In progress" },
  { name: "Analytics", level: "BUILT", note: "GharBazaar events" },
];

// ============================================================
// SUPPORTING SYSTEMS
// ============================================================

const SUPPORTING_SYSTEMS: { name: string; level: DomainLevel; note: string }[] = [
  { name: "Supabase Auth", level: "BUILT", note: "Both products" },
  { name: "Row-Level Security", level: "BUILT", note: "155 policies" },
  { name: "Admin Panel", level: "BUILT", note: "Both products" },
  { name: "REST API Design", level: "BUILT", note: "All projects" },
  { name: "PostgreSQL / Supabase", level: "BUILT", note: "Both products" },
  { name: "PostGIS", level: "BUILT", note: "GharBazaar" },
  { name: "Payment Gateway", level: "BUILT", note: "Razorpay verified" },
  { name: "Automated Testing", level: "BUILT", note: "196 unit tests" },
];

// ============================================================
// TECHNICAL STACK LAYERS
// ============================================================

const STACK_LAYERS: StackLayer[] = [
  {
    label: "Frontend",
    color: "#a8ff3e",
    items: [
      { name: "React 19", detail: "Server and client components" },
      { name: "Next.js 16 (App Router)", detail: "GharBazaar + this portfolio" },
      { name: "TanStack Start", detail: "SSR + server functions (VedaGlow)" },
      { name: "TypeScript 5", detail: "Strict typing across every project" },
    ],
  },
  {
    label: "API Layer",
    color: "#39ff8e",
    items: [
      { name: "Next.js Route Handlers", detail: "59 endpoints in GharBazaar" },
      { name: "TanStack server functions", detail: "Typed server calls with auth middleware" },
      { name: "Zod", detail: "Runtime schema validation" },
      { name: "Supabase Auth", detail: "Session and identity management" },
    ],
  },
  {
    label: "Data",
    color: "#60a5fa",
    items: [
      { name: "PostgreSQL", detail: "Primary database in both products" },
      { name: "Supabase", detail: "Managed Postgres, Auth and Storage" },
      { name: "Row-Level Security", detail: "155 policies across both products" },
      { name: "PostGIS", detail: "Geospatial proximity (GharBazaar)" },
    ],
  },
  {
    label: "Commerce Logic",
    color: "#f59e0b",
    items: [
      { name: "Cart Engine", detail: "Persistence, validation, totals" },
      { name: "Order Management", detail: "Six-state lifecycle" },
      { name: "Coupon Engine", detail: "Discount rules + usage caps" },
      { name: "Razorpay", detail: "Server-side signature verification" },
    ],
  },
  {
    label: "Quality & Delivery",
    color: "#c084fc",
    items: [
      { name: "Vitest + Playwright", detail: "196 unit + 23 e2e specs" },
      { name: "GitHub Actions", detail: "Lint, test, build, e2e on every push" },
      { name: "Vercel", detail: "Deployment + scheduled jobs" },
      { name: "Git + GitHub", detail: "Version control" },
    ],
  },
];

// ============================================================
// DOMAIN GROUPS
// ============================================================

const DOMAIN_GROUPS: DomainGroup[] = [
  {
    category: "core-commerce",
    eyebrow: "Core Commerce",
    description: "The fundamental systems that every eCommerce platform must have",
    domains: [
      {
        name: "Product Catalog",
        level: "BUILT",
        description:
          "Product listings, variants, categories, images, SEO-friendly URLs, and schema.org structured data.",
        details: [
          "Product model design with variants (size, colour, SKU)",
          "Category and collection hierarchies",
          "Image upload, storage, and WebP optimization",
          "Schema.org Product markup for SEO rich results",
          "Admin product management interface — CRUD + publish workflow",
          "Slug-based SEO URLs with canonical tags",
        ],
        builtIn: ["VedaGlow"],
      },
      {
        name: "Cart Engine",
        level: "BUILT",
        description:
          "Add to cart, quantity management, persistent cart state across sessions, and cart totals with discount application.",
        details: [
          "Add, update, and remove items",
          "Persistent cart state surviving refresh and tab closure",
          "Real-time cart totals and subtotal calculation",
          "Coupon/discount code application with eligibility checks",
          "Cart validation before checkout — stock, price, availability",
          "Server-side re-validation of line items and totals at order creation",
        ],
        builtIn: ["VedaGlow"],
      },
      {
        name: "Checkout Flow",
        level: "BUILT",
        description:
          "Multi-step checkout covering address collection, order summary, payment selection, and order confirmation.",
        details: [
          "Multi-step checkout UX (address → review → payment → confirm)",
          "Address form with validation and PIN-code auto-fill",
          "Order summary with full line-item breakdown",
          "Payment method selection UI",
          "Order ID generation and confirmation page",
          "WhatsApp order-status notifications on state change",
        ],
        builtIn: ["VedaGlow"],
      },
      {
        name: "Order Management",
        level: "BUILT",
        description:
          "Full order lifecycle — order placement, status tracking, admin order views, and customer order history.",
        details: [
          "Server-authoritative order placement with verified payment state",
          "Six-state lifecycle: pending → confirmed → processing → shipped → delivered, plus cancelled",
          "Admin order list with filtering, search, and status update",
          "Payment status tracked independently: pending, paid, failed, refunded",
          "Order notes and internal admin comments",
          "Guest and account orders share one model",
        ],
        builtIn: ["VedaGlow"],
      },
      {
        name: "Coupon & Pricing Engine",
        level: "BUILT",
        description:
          "Discount codes, percentage and flat discounts, validity windows, minimum order rules, and single-use enforcement.",
        details: [
          "Percentage and flat-amount discount types",
          "Coupon code validation against database",
          "Minimum order value rules",
          "Global usage cap enforced via used_count against max_uses",
          "Validity window (start / expiry dates)",
          "Admin coupon CRUD and usage tracking",
        ],
        builtIn: ["VedaGlow"],
      },
      {
        name: "Admin Dashboard",
        level: "BUILT",
        description:
          "Product, order, and user management with role-based access, secure authentication, and operational views.",
        details: [
          "Product CRUD — create, edit, delete, publish/unpublish",
          "Order list with status update controls",
          "Dashboard with operational KPIs",
          "Role-based access control (admin only)",
          "Secure admin auth — separate session, httpOnly cookies",
          "Media management and image uploader",
        ],
        builtIn: ["VedaGlow", "GharBazaar", "This Portfolio"],
      },
    ],
  },
  {
    category: "payments-auth",
    eyebrow: "Payments & Auth",
    description: "Payment workflows and user authentication systems",
    domains: [
      {
        name: "Payment Workflows",
        level: "BUILT",
        description:
          "Razorpay integration covering order creation, checkout, server-side verification and failure handling — plus a split advance-payment and cash-on-delivery path built for Indian D2C.",
        details: [
          "Razorpay order created server-side; the client never sets the amount",
          "Razorpay Checkout for cards, UPI and netbanking in one integration",
          "Payment id, order id and signature verified server-side before an order is marked paid",
          "Payment identifiers and timestamp persisted on the order for reconciliation",
          "Payment failures surfaced without losing the customer's cart or address",
          "Cash on delivery and split advance payment as first-class methods",
        ],
        builtIn: ["VedaGlow"],
        notes:
          "Payment state is never taken on trust from the browser — the signature is verified on the server before an order is treated as paid.",
      },
      {
        name: "Authentication & Session Management",
        level: "BUILT",
        description:
          "Supabase Auth manages customer and admin identity in both products. This portfolio additionally runs a hand-built JWT flow, so I have implemented both the managed and the from-scratch version.",
        details: [
          "Supabase Auth for customer sessions in both products",
          "Guest checkout preserved alongside accounts — signing in is never a purchase gate",
          "Hand-built JWT with jose, bcrypt hashing and httpOnly cookies in this portfolio",
          "Role model backed by a user_roles table and an app_role enum",
          "Shared admin assertion guarding every privileged server function",
          "Rate limiting on the login endpoint",
        ],
        builtIn: ["VedaGlow", "GharBazaar", "This Portfolio"],
      },
      {
        name: "RBAC — Role-Based Access Control",
        level: "BUILT",
        description:
          "Multi-role system with permission-based route and action gating — separating buyers, sellers, and platform admins.",
        details: [
          "Roles: student, seller, dealer and admin",
          "128 Row-Level Security policies in GharBazaar; 27 in VedaGlow",
          "Authorization enforced at the database, not only in route handlers",
          "Role-aware route groups and dashboards per user type",
          "A forgotten filter returns nothing rather than another user's data",
        ],
        builtIn: ["GharBazaar", "VedaGlow"],
      },
      {
        name: "Refunds & Payment Reconciliation",
        level: "LEARNING",
        description:
          "Automated refund processing and financial reconciliation on top of a live payment integration.",
        details: [
          "Refund initiation and status tracking via the Razorpay refund API",
          "Idempotency keys to prevent duplicate refund processing",
          "Reconciling captured payments against order totals",
          "Partial refunds and store credit",
        ],
        notes:
          "The refunded payment state already exists in the VedaGlow schema; automating the refund path itself is the next step.",
      },
    ],
  },
  {
    category: "marketplace",
    eyebrow: "Marketplace Systems",
    description: "Multi-sided platforms — buyers, sellers, and platform operators",
    domains: [
      {
        name: "Property Marketplace",
        level: "BUILT",
        description:
          "Listing lifecycle, location-based discovery, university-based student housing search, and multi-role workflows.",
        details: [
          "Property listing model — flats, PGs, hostels, shared rooms",
          "University-property association for student housing discovery",
          "Location and category-based filtering",
          "Listing lifecycle: DRAFT → SUBMITTED → APPROVED → LIVE → DEACTIVATED",
          "Lead management for student inquiry capture",
          "Seller (owner) and buyer (student) user roles",
          "Admin moderation and listing approval workflow",
        ],
        builtIn: ["GharBazaar"],
        notes:
          "Implemented across 58 tables and 59 API routes, and deployed on Vercel with the database connected. Pre-launch: seller onboarding is still in progress.",
      },
      {
        name: "Multi-Vendor Architecture",
        level: "PLANNED",
        description:
          "Vendor isolation, separate catalogs, order routing to correct vendor, commission calculation, and payout systems.",
        details: [
          "Vendor data isolation — each vendor manages own catalog",
          "Order splitting and routing to correct vendor",
          "Commission calculation and vendor ledger",
          "Vendor onboarding and KYC workflow",
          "Vendor-level inventory and fulfillment tracking",
          "Returns and refunds scoped per vendor",
          "Financial reconciliation and payout reporting",
        ],
      },
    ],
  },
  {
    category: "data-search",
    eyebrow: "Data & Search",
    description: "Product discovery, search, and inventory systems",
    domains: [
      {
        name: "Database Design",
        level: "BUILT",
        description:
          "PostgreSQL schema design across a commerce store and a marketplace platform — 68 tables and 155 Row-Level Security policies in total.",
        details: [
          "10-table commerce schema on Supabase (VedaGlow), 11 migrations",
          "PostgreSQL relational schema for marketplace and portfolio",
          "Relational modeling — normalized with strategic denormalization",
          "Index design aligned to common query patterns",
          "Prisma ORM for type-safe, migration-tracked data access",
          "Soft-delete and audit timestamp patterns",
        ],
        builtIn: ["VedaGlow", "GharBazaar", "This Portfolio"],
      },
      {
        name: "REST API Design",
        level: "BUILT",
        description:
          "Structured, validated, and authenticated REST APIs with consistent response shapes and pagination.",
        details: [
          "Resource-based URL structure — /products, /orders, /users",
          "Zod schema validation on all input payloads",
          "Consistent success/error response envelope",
          "Cursor and offset-based pagination for list endpoints",
          "Authentication middleware — route-level protection",
          "Request logging and error tracking patterns",
        ],
        builtIn: ["VedaGlow", "GharBazaar", "This Portfolio"],
      },
      {
        name: "Inventory Management",
        level: "LEARNING",
        description:
          "Stock tracking, variant-level inventory, low-stock alerts, and reservation during checkout.",
        details: [
          "Stock level tracking per SKU / variant",
          "Optimistic stock reservation during checkout (with timeout)",
          "Atomic decrement on order placement",
          "Low-stock threshold and admin alert",
          "Inventory audit log — who changed what and when",
          "Backorder and pre-order handling (planned)",
        ],
      },
      {
        name: "Search & Discovery",
        level: "BUILT",
        description:
          "Filtered property discovery with saved searches and a nightly job that matches new listings against them.",
        details: [
          "Filtering across property type, room type, amenities and area",
          "Proximity ordering backed by an index on (university_id, computed_distance_m)",
          "Saved searches persisted per user",
          "A scheduled alert-matcher pairs new listings against saved searches",
          "Search events recorded for relevance and zero-result analysis",
          "Full-text and typo-tolerant search is the next step, not yet built",
        ],
        builtIn: ["GharBazaar"],
        notes:
          "Built for property discovery. Product search over a large catalog — relevance tuning, synonyms, typo tolerance — is a different problem I have not yet solved.",
      },
    ],
  },
  {
    category: "ai-performance",
    eyebrow: "AI & Performance",
    description: "AI-powered features and engineering performance practices",
    domains: [
      {
        name: "Frontend Performance",
        level: "LEARNING",
        description:
          "Code splitting, lazy loading, image optimization, caching, and Core Web Vitals engineering.",
        details: [
          "React.lazy and dynamic imports for code splitting",
          "next/image with WebP/AVIF format negotiation",
          "Bundle size analysis and tree-shaking",
          "CDN-first deployment via Vercel edge network",
          "LCP, CLS, INP optimization patterns",
          "Reduced motion support (prefers-reduced-motion)",
        ],
        builtIn: ["VedaGlow", "This Portfolio"],
      },
      {
        name: "AI Commerce Engine",
        level: "PLANNED",
        description:
          "Natural-language product search, semantic recommendations, review summarization, and RAG-based product Q&A.",
        details: [
          "Semantic search using vector embeddings",
          "Hybrid retrieval — keyword + vector (BM25 + ANN)",
          "LLM-powered product recommendations",
          "Review summarization and sentiment analysis",
          "RAG-based product knowledge Q&A",
          "Personalised ranking using purchase history",
        ],
      },
      {
        name: "Semantic Search / RAG",
        level: "PLANNED",
        description:
          "Vector database, embedding generation, and retrieval-augmented generation for commerce queries.",
        details: [
          "Embedding generation — OpenAI text-embedding-3 or Cohere",
          "Vector storage — Pinecone or pgvector",
          "Retrieval-augmented generation pipeline",
          "Hybrid retrieval (BM25 + approximate nearest neighbour)",
          "Re-ranking layer for result quality",
        ],
      },
    ],
  },
  {
    category: "advanced-commerce",
    eyebrow: "Advanced Commerce",
    description: "Order operations, returns, and marketplace financials",
    domains: [
      {
        name: "Analytics & Reporting",
        level: "BUILT",
        description:
          "First-party event capture across the listing funnel, plus platform performance monitoring.",
        details: [
          "Listing events captured across eight types: view, gallery open, contact reveal, WhatsApp click, call click, share, favourite and visit request",
          "Search events recorded separately for query analysis",
          "Contact reveals stored in their own table, making the funnel step countable",
          "Vercel Analytics and Speed Insights instrumented",
          "Reporting dashboards over this data are not built yet",
        ],
        builtIn: ["GharBazaar"],
        notes:
          "The event capture is built and the data model supports funnel analysis. Turning it into admin-facing dashboards is still ahead.",
      },
    ],
  },
];

// ============================================================
// ENGINEERING INSIGHTS — honest lessons from real builds
// ============================================================

const ENGINEERING_INSIGHTS = [
  {
    topic: "Never trust the browser about money",
    insight:
      "A payment confirmation arriving from client-side code proves nothing — anything the browser sends can be forged. Verifying the Razorpay signature on the server before marking an order paid is the line between a payment system and a hopeful one. Building that in VedaGlow changed how I think about every client-supplied value.",
    from: "VedaGlow",
  },
  {
    topic: "Payment method is a market decision",
    insight:
      "Card-first checkout underperforms in Indian D2C. Cash on delivery converts, but exposes the seller to refused deliveries. Splitting the difference — a small advance captured online, balance on delivery — took real design work and did more for conversion than any UI change I made.",
    from: "VedaGlow",
  },
  {
    topic: "Authorization belongs in the database",
    insight:
      "With four roles and 58 tables, enforcing access only in route handlers means every new endpoint is a fresh chance to leak someone's KYC document. Moving the rules into 128 Row-Level Security policies changed the failure mode: a forgotten filter now returns nothing instead of returning another user's data.",
    from: "GharBazaar",
  },
  {
    topic: "Derived data should be computed by the database",
    insight:
      "Campus distance is the entire product promise, so it cannot be something a seller types in. Making it a PostGIS value computed by a trigger — and recomputed whenever a property's pin moves — removed a whole class of drift bugs that application-side calculation would have kept reintroducing.",
    from: "GharBazaar",
  },
  {
    topic: "Cart state is harder than it looks",
    insight:
      "Persistence across refreshes, price changes while an item sits in the cart, coupon eligibility recalculated on every mutation — each is a distinct edge case. Persisting locally keeps guest checkout frictionless, but only because totals and line items are re-validated server-side before an order exists.",
    from: "VedaGlow",
  },
  {
    topic: "Tests changed the schema, not just the code",
    insight:
      "Several Row-Level Security gaps in GharBazaar surfaced because a test asserted a user could not read something and it turned out they could. Writing the tests alongside the features caught design problems, not just regressions.",
    from: "GharBazaar",
  },
];

// ============================================================
// PAGE
// ============================================================

export default function EngineeringPage() {
  const totalDomains = DOMAIN_GROUPS.reduce((sum, g) => sum + g.domains.length, 0);
  const builtCount = DOMAIN_GROUPS.reduce(
    (sum, g) => sum + g.domains.filter((d) => d.level === "BUILT").length,
    0
  );
  const wkCount = DOMAIN_GROUPS.reduce(
    (sum, g) => sum + g.domains.filter((d) => d.level === "WORKING_KNOWLEDGE").length,
    0
  );
  const learningCount = DOMAIN_GROUPS.reduce(
    (sum, g) => sum + g.domains.filter((d) => d.level === "LEARNING").length,
    0
  );
  const plannedCount = DOMAIN_GROUPS.reduce(
    (sum, g) => sum + g.domains.filter((d) => d.level === "PLANNED").length,
    0
  );

  void totalDomains; // used in subtitle if needed

  return (
    <div className="pt-24 relative">
      {/* 3D floating shapes background */}
      <FloatingShapesBg />

      {/* ── Header ─────────────────────────────────────────────── */}
      <section className="section-sm border-b border-[rgba(255,255,255,0.06)]">
        <div className="container-site">
          <SectionHeading
            eyebrow="Commerce Engineering"
            title="What I understand about eCommerce systems."
            subtitle="An honest breakdown of my commerce engineering knowledge — what I've built in production, what I'm actively learning, and what's on my roadmap. No inflation."
          />

          {/* Stats — GSAP CountUp on scroll */}
          <EngineeringStats
            stats={[
              { label: "Built", value: builtCount, color: "#a8ff3e" },
              { label: "Working Knowledge", value: wkCount, color: "#39ff8e" },
              { label: "Learning", value: learningCount, color: "#f59e0b" },
              { label: "Planned", value: plannedCount, color: "#4a5568" },
            ]}
          />

          {/* Entry point to the dedicated system map. The commerce-stack
              page previously had no link from its own parent route — its
              only path in was a hero card hidden below 1024px. */}
          <div className="mt-8">
            <Link
              href="/engineering/commerce-stack"
              className="group inline-flex items-center gap-3 rounded-xl border border-[rgba(168,255,62,0.2)] bg-[rgba(168,255,62,0.04)] px-5 py-4 transition-colors hover:border-[rgba(168,255,62,0.4)] hover:bg-[rgba(168,255,62,0.07)]"
            >
              <span>
                <span className="block text-sm font-semibold text-[#f0f4f8]">
                  Explore the Commerce Stack
                </span>
                <span className="block text-xs text-[#8b95a1] mt-0.5">
                  An interactive map of all 14 systems and how they connect
                </span>
              </span>
              <ArrowRight
                size={16}
                className="shrink-0 text-[#a8ff3e] transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* Level legend */}
          <div className="mt-6 p-4 rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)] max-w-2xl">
            <p className="text-xs font-mono text-[#4a5568] uppercase tracking-wider mb-3">
              Level definitions
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {(Object.entries(LEVEL_CONFIG) as [DomainLevel, (typeof LEVEL_CONFIG)[DomainLevel]][]).map(
                ([, config]) => (
                  <div key={config.label} className="flex items-start gap-2">
                    <div
                      className="w-2 h-2 rounded-full shrink-0 mt-1"
                      style={{ backgroundColor: config.color }}
                    />
                    <div>
                      <span className="text-xs font-mono font-medium" style={{ color: config.color }}>
                        {config.label}
                      </span>
                      <span className="text-xs text-[#4a5568]"> — {config.description}</span>
                    </div>
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── Commerce Pipeline — System Map ─────────────────────── */}
      <section className="section bg-[#0f1318]" aria-labelledby="pipeline-heading">
        <div className="container-site">
          <SectionHeading
            eyebrow="Commerce System Map"
            title="The eCommerce lifecycle."
            subtitle="Every eCommerce system is a pipeline. This is the full lifecycle — from product discovery through to post-purchase analytics — and where I am in understanding each stage."
            id="pipeline-heading"
          />

          {/* Main pipeline flow */}
          <FadeIn className="mt-10 overflow-x-auto pb-4">
            <div className="flex items-stretch gap-0 min-w-max">
              {PIPELINE_NODES.map((node, i) => {
                const config = LEVEL_CONFIG[node.level];
                return (
                  <div key={node.name} className="flex items-center">
                    {/* Node */}
                    <div
                      className="relative flex flex-col items-center justify-center px-4 py-5 rounded-xl border text-center w-[118px] shrink-0"
                      style={{ backgroundColor: config.bg, borderColor: config.border }}
                    >
                      {/* Status dot */}
                      <div
                        className="w-2 h-2 rounded-full mb-2 shrink-0"
                        style={{ backgroundColor: config.color }}
                      />
                      {/* Node number */}
                      <span className="text-xs font-mono text-[#4a5568] mb-1">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {/* Name */}
                      <span
                        className="text-xs font-semibold leading-tight mb-2 text-center"
                        style={{ color: node.level === "PLANNED" ? "#4a5568" : "#f0f4f8" }}
                      >
                        {node.name}
                      </span>
                      {/* Note */}
                      <span
                        className="text-[10px] font-mono leading-tight"
                        style={{ color: config.color, opacity: 0.8 }}
                      >
                        {node.note}
                      </span>
                    </div>
                    {/* Arrow connector */}
                    {i < PIPELINE_NODES.length - 1 && (
                      <div className="flex items-center px-1 shrink-0">
                        <div className="w-6 h-px bg-[rgba(255,255,255,0.08)]" />
                        <div
                          className="w-0 h-0 shrink-0"
                          style={{
                            borderTop: "4px solid transparent",
                            borderBottom: "4px solid transparent",
                            borderLeft: "5px solid rgba(255,255,255,0.12)",
                          }}
                        />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </FadeIn>

          {/* Supporting systems */}
          <FadeIn delay={0.1} className="mt-8">
            <p className="text-xs font-mono text-[#4a5568] uppercase tracking-wider mb-4">
              Supporting Systems
            </p>
            <div className="flex flex-wrap gap-2">
              {SUPPORTING_SYSTEMS.map((sys) => {
                const config = LEVEL_CONFIG[sys.level];
                return (
                  <div
                    key={sys.name}
                    className="flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs"
                    style={{ backgroundColor: config.bg, borderColor: config.border }}
                  >
                    <div
                      className="w-1.5 h-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: config.color }}
                    />
                    <span
                      className="font-medium"
                      style={{ color: sys.level === "PLANNED" ? "#4a5568" : "#f0f4f8" }}
                    >
                      {sys.name}
                    </span>
                    <span className="font-mono" style={{ color: config.color, opacity: 0.7 }}>
                      {sys.note}
                    </span>
                  </div>
                );
              })}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Technical Stack Architecture ─────────────────────── */}
      <section className="section" aria-labelledby="stack-heading">
        <div className="container-site">
          <SectionHeading
            eyebrow="Technical Stack"
            title="The technology layer by layer."
            subtitle="How the technical stack is organized across my projects — from browser to database."
            id="stack-heading"
          />

          <FadeInStagger as="div" className="mt-10 space-y-3" stagger={0.08}>
            {STACK_LAYERS.map((layer) => (
              <FadeInItem
                key={layer.label}
                className="glass rounded-xl overflow-hidden"
              >
                <div
                  className="px-5 py-2.5 flex items-center gap-3 border-b border-[rgba(255,255,255,0.04)]"
                  style={{ backgroundColor: `${layer.color}08` }}
                >
                  <div
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: layer.color }}
                  />
                  <span
                    className="text-xs font-mono font-medium uppercase tracking-wider"
                    style={{ color: layer.color }}
                  >
                    {layer.label}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y divide-[rgba(255,255,255,0.04)]">
                  {layer.items.map((item) => (
                    <div key={item.name} className="px-4 py-3">
                      <p className="text-sm font-medium text-[#f0f4f8] mb-0.5">{item.name}</p>
                      {item.detail && (
                        <p className="text-xs text-[#4a5568] leading-snug">{item.detail}</p>
                      )}
                    </div>
                  ))}
                </div>
              </FadeInItem>
            ))}
          </FadeInStagger>
        </div>
      </section>

      {/* ── Domain Deep Dive ─────────────────────────────────── */}
      <div>
        {DOMAIN_GROUPS.map((group, gi) => (
          <section
            key={group.category}
            className={cn("section", gi % 2 === 0 && "bg-[#0f1318]")}
            aria-labelledby={`group-${group.category}`}
          >
            <div className="container-site">
              {/* Group header */}
              <div className="mb-8">
                <p className="label-mono mb-2">{group.eyebrow}</p>
                <p className="text-[#4a5568] text-sm max-w-lg">{group.description}</p>
              </div>

              {/* Domains */}
              <FadeInStagger as="div" className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {group.domains.map((domain) => {
                  const config = LEVEL_CONFIG[domain.level];
                  return (
                    <FadeInItem
                      key={domain.name}
                      as="article"
                      className={cn(
                        "rounded-2xl p-5 sm:p-6 border transition-all duration-200",
                        domain.level === "PLANNED" && "opacity-70"
                      )}
                      style={{
                        backgroundColor: config.bg,
                        borderColor: config.border,
                      }}
                    >
                      {/* Domain header */}
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <h3
                          className="text-base font-semibold"
                          style={{
                            color: domain.level === "PLANNED" ? "#4a5568" : "#f0f4f8",
                          }}
                        >
                          {domain.name}
                        </h3>
                        <span
                          className="text-xs font-mono shrink-0 px-2 py-0.5 rounded-md"
                          style={{
                            color: config.color,
                            backgroundColor: `${config.color}12`,
                            border: `1px solid ${config.color}25`,
                          }}
                        >
                          {config.label}
                        </span>
                      </div>

                      {/* Description */}
                      <p className="text-sm text-[#8b95a1] leading-relaxed mb-4">
                        {domain.description}
                      </p>

                      {/* Details */}
                      <ul className="space-y-1.5 mb-4">
                        {domain.details.map((detail) => (
                          <li key={detail} className="flex items-start gap-2 text-xs text-[#4a5568]">
                            <span className="mt-0.5 shrink-0" style={{ color: config.color }}>
                              ·
                            </span>
                            {detail}
                          </li>
                        ))}
                      </ul>

                      {/* Built in tags */}
                      {domain.builtIn && domain.builtIn.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mb-3">
                          {domain.builtIn.map((tag) => (
                            <span
                              key={tag}
                              className="text-xs font-mono px-2 py-0.5 rounded border"
                              style={{
                                color: config.color,
                                borderColor: `${config.color}30`,
                                backgroundColor: `${config.color}08`,
                              }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {/* Notes */}
                      {domain.notes && (
                        <p className="text-xs text-[#4a5568] italic border-t border-[rgba(255,255,255,0.04)] pt-3 mt-2">
                          {domain.notes}
                        </p>
                      )}
                    </FadeInItem>
                  );
                })}
              </FadeInStagger>
            </div>
          </section>
        ))}
      </div>

      {/* ── Engineering Insights ─────────────────────────────── */}
      <section className="section bg-[#0f1318]" aria-labelledby="insights-heading">
        <div className="container-site max-w-3xl">
          <SectionHeading
            eyebrow="Engineering Insights"
            title="What real builds taught me."
            subtitle="Specific lessons from VedaGlow and GharBazaar — things I didn't understand until I built them."
            id="insights-heading"
          />
          <FadeInStagger as="div" className="mt-10 space-y-6" stagger={0.1}>
            {ENGINEERING_INSIGHTS.map((insight) => (
              <FadeInItem
                key={insight.topic}
                className="glass rounded-xl p-6"
              >
                <div className="flex items-start justify-between gap-4 mb-3">
                  <h3 className="text-base font-semibold text-[#f0f4f8]">
                    {insight.topic}
                  </h3>
                  <span className="text-xs font-mono px-2 py-0.5 rounded border border-[rgba(168,255,62,0.2)] text-[#a8ff3e] shrink-0">
                    {insight.from}
                  </span>
                </div>
                <p className="text-sm text-[#8b95a1] leading-relaxed">{insight.insight}</p>
              </FadeInItem>
            ))}
          </FadeInStagger>
        </div>
      </section>

      {/* ── Philosophy ───────────────────────────────────────── */}
      <section className="section" aria-labelledby="philosophy-heading">
        <div className="container-site max-w-3xl">
          <SectionHeading
            eyebrow="Engineering Philosophy"
            title="How I think about commerce systems."
            id="philosophy-heading"
          />
          <FadeInStagger as="div" className="mt-8 space-y-6" stagger={0.1}>
            {[
              {
                title: "Real problems over perfect code",
                body: "Commerce systems need to work reliably under real-world conditions — incomplete data, edge cases, user errors. I prioritize correctness and resilience over technical elegance.",
              },
              {
                title: "Honest about what I haven't built yet",
                body: "There's a lot I'm still learning. The most dangerous engineer is one who overstates their experience. I clearly separate what I've shipped, what I'm studying, and what's planned.",
              },
              {
                title: "The full stack matters",
                body: "eCommerce is a full-stack problem. UX, API design, data modeling, and deployment all affect the outcome. I care about every layer because they're all part of the user's experience.",
              },
              {
                title: "Commerce is a systems problem",
                body: "Great eCommerce is not about features — it's about systems. Catalog, cart, checkout, payments, orders, and inventory are all interconnected. Understanding how they compose is what separates a developer from a commerce engineer.",
              },
            ].map((item) => (
              <FadeInItem key={item.title} className="border-l-2 border-[rgba(168,255,62,0.3)] pl-5 py-1">
                <h3 className="text-base font-semibold text-[#f0f4f8] mb-2">{item.title}</h3>
                <p className="text-sm text-[#8b95a1] leading-relaxed">{item.body}</p>
              </FadeInItem>
            ))}
          </FadeInStagger>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <section className="section bg-[#0f1318]">
        <div className="container-site">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="heading-md text-[#f0f4f8] mb-2">See it in practice.</h2>
              <p className="text-[#8b95a1] text-sm max-w-lg">
                The best way to evaluate my commerce engineering is to read the actual case studies — architectural decisions, challenges, and tradeoffs.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Button variant="primary" size="md" asChild>
                <Link href="/projects/vedaglows" className="flex items-center gap-2">
                  VedaGlow Case Study <ArrowRight size={14} />
                </Link>
              </Button>
              <Button variant="secondary" size="md" asChild>
                <Link href="/engineering/commerce-stack">Commerce Stack</Link>
              </Button>
              <Button variant="secondary" size="md" asChild>
                <Link href="/roadmap">Engineering Roadmap</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
