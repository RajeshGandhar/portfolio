import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Package,
  Search,
  ShoppingCart,
  CreditCard,
  Wallet,
  ClipboardList,
  Warehouse,
  Tag,
  Settings,
  Shield,
  AlertTriangle,
  Layers,
  GitBranch,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/ui/animate";
import {
  COMMERCE_MODULES,
  MODULE_STATUS_CONFIG,
  ENGINEERING_CHALLENGES,
  ARCHITECTURE_LAYERS,
  ENGINEERING_PRINCIPLES,
  type ModuleStatus,
} from "@/data/commerce-stack";
import { CommerceStackClient, CommerceStackJourney } from "./client";
import { vedaglows, gharbazaar } from "@/data/projects";

// ── Metadata ────────────────────────────────────────────────

export const metadata: Metadata = {
  title: "Commerce Stack — Rajesh Gandhar | Full Stack Commerce Engineer",
  description:
    "Explore how Rajesh Gandhar approaches eCommerce and marketplace engineering across catalog, search, cart, checkout, payments, orders, inventory and operations.",
  alternates: {
    canonical: "/engineering/commerce-stack",
  },
};

// ── Breadcrumb JSON-LD ──────────────────────────────────────

const jsonLdBreadcrumb = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://rajeshgandhar.dev",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Engineering",
      item: "https://rajeshgandhar.dev/engineering",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Commerce Stack",
      item: "https://rajeshgandhar.dev/engineering/commerce-stack",
    },
  ],
};

// ── Icon map (server component — can't dynamically import) ──

const CHALLENGE_ICONS: Record<string, React.ReactNode> = {
  "Inventory Overselling": <Warehouse size={16} />,
  "Payment Idempotency": <Wallet size={16} />,
  "Pricing Consistency": <Tag size={16} />,
  "Coupon Race Conditions": <Tag size={16} />,
  "Order State Management": <ClipboardList size={16} />,
  "Refund Handling": <CreditCard size={16} />,
  "Database Consistency": <Layers size={16} />,
  "Search Scalability": <Search size={16} />,
  "Authentication Security": <Shield size={16} />,
  "Cache Invalidation": <GitBranch size={16} />,
};

// ── Experience mapping ──────────────────────────────────────

// Derived from the canonical project records so this page cannot
// drift from the case studies. Systems listed are those verified
// in each repository — see the truth reports.

interface ExperienceProject {
  name: string;
  description: string;
  status: ModuleStatus;
  href: string;
  systems: string[];
}

const EXPERIENCE_PROJECTS: ExperienceProject[] = [
  {
    name: vedaglows.name,
    description: vedaglows.tagline,
    status: "BUILT",
    href: `/projects/${vedaglows.slug}`,
    systems: [
      "Product Catalog",
      "Cart Engine",
      "Checkout Flow",
      "Payment Gateway",
      "Order Management",
      "Pricing & Coupons",
      "Customer Accounts",
      "Authentication",
      "Notifications",
      "Admin & Operations",
    ],
  },
  {
    name: gharbazaar.name,
    description: gharbazaar.tagline,
    status: "IN_DEVELOPMENT",
    href: `/projects/${gharbazaar.slug}`,
    systems: [
      "Search & Discovery",
      "Authentication",
      "Admin & Operations",
      "Notifications",
      "Analytics",
    ],
  },
];

// ── Page ─────────────────────────────────────────────────────

export default function CommerceStackPage() {
  return (
    <div className="relative pt-24">
      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLdBreadcrumb) }}
      />

      {/* Grid background */}
      <div className="fixed inset-0 grid-bg opacity-30 pointer-events-none z-0" aria-hidden="true" />

      {/* ============================================================
          1. HERO
          ============================================================ */}
      <section className="section relative" aria-labelledby="cs-hero-heading">
        <div className="container-site">
          <FadeIn>
            <nav className="flex items-center gap-2 text-xs font-mono text-[#4a5568] mb-8" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-[#8b95a1] transition-colors">Home</Link>
              <span>/</span>
              <Link href="/engineering" className="hover:text-[#8b95a1] transition-colors">Engineering</Link>
              <span>/</span>
              <span className="text-[#8b95a1]">Commerce Stack</span>
            </nav>
          </FadeIn>

          <FadeIn delay={0.1}>
            <p className="label-mono mb-4">Commerce Architecture</p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <h1 id="cs-hero-heading" className="heading-xl text-[#f0f4f8] mb-6 max-w-4xl">
              Commerce Stack
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="body-lg text-[#8b95a1] max-w-2xl mb-8 leading-relaxed">
              From catalog to checkout, I build systems that connect the entire commerce lifecycle.
              This page maps how modern commerce systems work — and which ones I&apos;ve built.
            </p>
          </FadeIn>

          <FadeIn delay={0.25}>
            <div className="flex flex-wrap items-center gap-6">
              {/* Status legend */}
              {(Object.entries(MODULE_STATUS_CONFIG) as [ModuleStatus, typeof MODULE_STATUS_CONFIG[ModuleStatus]][]).map(
                ([key, config]) => (
                  <div key={key} className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full" style={{ background: config.color }} />
                    <span className="text-xs font-mono text-[#8b95a1]">{config.label}</span>
                  </div>
                )
              )}
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <a
              href="#system-overview"
              className="inline-flex items-center gap-2 mt-8 text-sm font-mono text-[#a8ff3e] hover:gap-3 transition-all"
            >
              Explore the System <ArrowRight size={14} />
            </a>
          </FadeIn>
        </div>
      </section>

      <div className="section-divider" />

      {/* ============================================================
          2. SYSTEM OVERVIEW — Interactive Map (Client Component)
          ============================================================ */}
      <section id="system-overview" className="section bg-[#0f1318]" aria-labelledby="cs-system-heading">
        <div className="container-site">
          <FadeIn>
            <p className="label-mono mb-4">System Architecture</p>
            <h2 id="cs-system-heading" className="heading-lg text-[#f0f4f8] mb-4">
              How the systems connect.
            </h2>
            <p className="body-lg text-[#8b95a1] max-w-2xl mb-12 leading-relaxed">
              Each module is a self-contained system. Hover to see connections. Click for engineering details.
            </p>
          </FadeIn>

          <CommerceStackClient />
        </div>
      </section>

      <div className="section-divider" />

      {/* ============================================================
          3. CORE SYSTEMS — Detailed Grid
          ============================================================ */}
      <section className="section" aria-labelledby="cs-core-heading">
        <div className="container-site">
          <FadeIn>
            <p className="label-mono mb-4">Core Systems</p>
            <h2 id="cs-core-heading" className="heading-lg text-[#f0f4f8] mb-4">
              The building blocks of commerce.
            </h2>
            <p className="body-lg text-[#8b95a1] max-w-2xl mb-12 leading-relaxed">
              Nine core systems that every commerce platform needs.
              Each one has its own data model, business rules, and engineering challenges.
            </p>
          </FadeIn>

          <FadeInStagger as="div" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {COMMERCE_MODULES.filter((m) =>
              [
                "product-catalog", "search-discovery", "cart-engine",
                "checkout-flow", "payment-gateway", "order-management",
                "inventory-system", "pricing-engine", "admin-operations",
              ].includes(m.id)
            ).map((mod) => {
              const status = MODULE_STATUS_CONFIG[mod.status];
              return (
                <FadeInItem key={mod.id}>
                  <div className="glass rounded-xl p-5 h-full">
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center"
                        style={{ background: status.bg, border: `1px solid ${status.border}` }}
                      >
                        <span style={{ color: status.color }}>
                          {mod.icon === "Package" && <Package size={16} />}
                          {mod.icon === "Search" && <Search size={16} />}
                          {mod.icon === "ShoppingCart" && <ShoppingCart size={16} />}
                          {mod.icon === "CreditCard" && <CreditCard size={16} />}
                          {mod.icon === "Wallet" && <Wallet size={16} />}
                          {mod.icon === "ClipboardList" && <ClipboardList size={16} />}
                          {mod.icon === "Warehouse" && <Warehouse size={16} />}
                          {mod.icon === "Tag" && <Tag size={16} />}
                          {mod.icon === "Settings" && <Settings size={16} />}
                        </span>
                      </div>
                      <div>
                        <h3 className="text-sm font-semibold text-[#f0f4f8]">{mod.name}</h3>
                        <span className="text-[10px] font-mono" style={{ color: status.color }}>
                          {status.label}
                          {mod.builtIn && ` — ${mod.builtIn}`}
                        </span>
                      </div>
                    </div>
                    <p className="text-xs text-[#8b95a1] leading-relaxed mb-4">
                      {mod.shortDescription}
                    </p>
                    <div className="space-y-1">
                      {mod.responsibilities.slice(0, 4).map((r) => (
                        <div key={r} className="flex items-center gap-2 text-xs text-[#4a5568]">
                          <span className="w-1 h-1 rounded-full bg-[rgba(168,255,62,0.3)] shrink-0" />
                          {r}
                        </div>
                      ))}
                      {mod.responsibilities.length > 4 && (
                        <span className="text-[10px] text-[#4a5568] font-mono">
                          +{mod.responsibilities.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>
                </FadeInItem>
              );
            })}
          </FadeInStagger>
        </div>
      </section>

      <div className="section-divider" />

      {/* ============================================================
          4. CUSTOMER JOURNEY — Scroll-animated timeline
          ============================================================ */}
      <section className="section bg-[#0f1318]" aria-labelledby="cs-journey-heading">
        <div className="container-site">
          <FadeIn>
            <p className="label-mono mb-4">Customer Journey</p>
            <h2 id="cs-journey-heading" className="heading-lg text-[#f0f4f8] mb-4">
              From discovery to fulfillment.
            </h2>
            <p className="body-lg text-[#8b95a1] max-w-2xl mb-12 leading-relaxed">
              Every commerce interaction follows a path. Understanding this journey shapes how each system is designed.
            </p>
          </FadeIn>

          <CommerceStackJourney />
        </div>
      </section>

      <div className="section-divider" />

      {/* ============================================================
          5. ENGINEERING CHALLENGES
          ============================================================ */}
      <section className="section" aria-labelledby="cs-challenges-heading">
        <div className="container-site">
          <FadeIn>
            <p className="label-mono mb-4">Engineering Challenges</p>
            <h2 id="cs-challenges-heading" className="heading-lg text-[#f0f4f8] mb-4">
              The hard problems in commerce.
            </h2>
            <p className="body-lg text-[#8b95a1] max-w-2xl mb-12 leading-relaxed">
              Commerce systems deal with real money, real inventory, and real customers.
              These are the engineering challenges that separate toy projects from production systems.
            </p>
          </FadeIn>

          <FadeInStagger as="div" className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ENGINEERING_CHALLENGES.map((challenge) => (
              <FadeInItem key={challenge.title}>
                <div className="glass rounded-xl p-5 h-full border-l-2 border-l-[rgba(168,255,62,0.2)]">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 rounded-lg flex items-center justify-center bg-[rgba(168,255,62,0.06)] border border-[rgba(168,255,62,0.1)]">
                      <span className="text-[#a8ff3e]">
                        {CHALLENGE_ICONS[challenge.title] ?? <AlertTriangle size={16} />}
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-[#f0f4f8]">{challenge.title}</h3>
                  </div>
                  <p className="text-xs text-[#8b95a1] leading-relaxed mb-3">
                    {challenge.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {challenge.relatedModules.map((modId) => (
                      <span
                        key={modId}
                        className="px-2 py-0.5 rounded text-[10px] font-mono text-[#4a5568] bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.04)]"
                      >
                        {modId.replace(/-/g, " ")}
                      </span>
                    ))}
                  </div>
                </div>
              </FadeInItem>
            ))}
          </FadeInStagger>
        </div>
      </section>

      <div className="section-divider" />

      {/* ============================================================
          6. ARCHITECTURE
          ============================================================ */}
      <section className="section bg-[#0f1318]" aria-labelledby="cs-arch-heading">
        <div className="container-site">
          <FadeIn>
            <p className="label-mono mb-4">Architecture</p>
            <h2 id="cs-arch-heading" className="heading-lg text-[#f0f4f8] mb-4">
              How the layers connect.
            </h2>
            <p className="body-lg text-[#8b95a1] max-w-2xl mb-12 leading-relaxed">
              A modern commerce platform is built in layers. Each layer has clear responsibilities and communicates through defined interfaces.
            </p>
          </FadeIn>

          <FadeInStagger as="div" className="max-w-3xl mx-auto space-y-3">
            {ARCHITECTURE_LAYERS.map((layer, i) => (
              <FadeInItem key={layer.label}>
                <div className="glass rounded-xl p-5">
                  <div className="flex items-center gap-3 mb-3">
                    <div
                      className="w-1 h-8 rounded-full"
                      style={{ background: layer.color }}
                    />
                    <div>
                      <h3 className="text-sm font-semibold text-[#f0f4f8]">{layer.label}</h3>
                      <p className="text-xs text-[#4a5568]">{layer.description}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2 pl-4">
                    {layer.items.map((item) => (
                      <span
                        key={item}
                        className="px-2.5 py-1 rounded-md text-xs font-mono border"
                        style={{
                          color: layer.color,
                          background: `${layer.color}08`,
                          borderColor: `${layer.color}20`,
                        }}
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                  {/* Arrow between layers */}
                  {i < ARCHITECTURE_LAYERS.length - 1 && (
                    <div className="flex justify-center mt-3">
                      <div className="w-px h-4 bg-[rgba(255,255,255,0.08)]" />
                    </div>
                  )}
                </div>
              </FadeInItem>
            ))}
          </FadeInStagger>
        </div>
      </section>

      <div className="section-divider" />

      {/* ============================================================
          7. MY EXPERIENCE
          ============================================================ */}
      <section className="section" aria-labelledby="cs-exp-heading">
        <div className="container-site">
          <FadeIn>
            <p className="label-mono mb-4">My Experience</p>
            <h2 id="cs-exp-heading" className="heading-lg text-[#f0f4f8] mb-4">
              Where I&apos;ve applied these systems.
            </h2>
            <p className="body-lg text-[#8b95a1] max-w-2xl mb-12 leading-relaxed">
              This page represents my commerce engineering knowledge and architecture thinking.
              Where something comes from an actual project, it&apos;s clearly identified.
            </p>
          </FadeIn>

          <FadeInStagger as="div" className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {EXPERIENCE_PROJECTS.map((project) => {
              const status = MODULE_STATUS_CONFIG[project.status];
              return (
                <FadeInItem key={project.name}>
                  <div className="glass rounded-xl p-6 h-full">
                    <div className="flex items-center gap-3 mb-4">
                      <h3 className="text-lg font-semibold text-[#f0f4f8] font-[family-name:var(--font-display)]">
                        {project.name}
                      </h3>
                      <span
                        className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-[10px] font-mono"
                        style={{
                          background: status.bg,
                          color: status.color,
                          border: `1px solid ${status.border}`,
                        }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full" style={{ background: status.color }} />
                        {status.label}
                      </span>
                    </div>
                    <p className="text-sm text-[#8b95a1] leading-relaxed mb-4">
                      {project.description}
                    </p>
                    <h4 className="text-[10px] font-mono text-[#a8ff3e] uppercase tracking-widest mb-3">
                      Systems {project.status === "BUILT" ? "Implemented" : "In Development"}
                    </h4>
                    <div className="flex flex-wrap gap-1.5">
                      {project.systems.map((sys) => (
                        <span
                          key={sys}
                          className="px-2 py-0.5 rounded text-xs font-mono"
                          style={{
                            background: status.bg,
                            color: status.color,
                            border: `1px solid ${status.border}`,
                          }}
                        >
                          {sys}
                        </span>
                      ))}
                    </div>
                  </div>
                </FadeInItem>
              );
            })}
          </FadeInStagger>
        </div>
      </section>

      <div className="section-divider" />

      {/* ============================================================
          8. ENGINEERING PRINCIPLES
          ============================================================ */}
      <section className="section bg-[#0f1318]" aria-labelledby="cs-principles-heading">
        <div className="container-site">
          <FadeIn>
            <p className="label-mono mb-4">Engineering Principles</p>
            <h2 id="cs-principles-heading" className="heading-lg text-[#f0f4f8] mb-4">
              How I think about commerce systems.
            </h2>
            <p className="body-lg text-[#8b95a1] max-w-2xl mb-12 leading-relaxed">
              These are the principles I follow when building commerce software. They come from building real products and learning from real mistakes.
            </p>
          </FadeIn>

          <FadeInStagger as="div" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {ENGINEERING_PRINCIPLES.map((principle) => (
              <FadeInItem key={principle.title}>
                <div className="glass rounded-xl p-5 h-full border-l-2 border-l-[rgba(168,255,62,0.15)]">
                  <h3 className="text-sm font-semibold text-[#f0f4f8] mb-2">{principle.title}</h3>
                  <p className="text-xs text-[#8b95a1] leading-relaxed">{principle.description}</p>
                </div>
              </FadeInItem>
            ))}
          </FadeInStagger>
        </div>
      </section>

      <div className="section-divider" />

      {/* ============================================================
          9. CTA
          ============================================================ */}
      <section className="section" aria-labelledby="cs-cta-heading">
        <div className="container-site text-center">
          <FadeIn>
            <p className="label-mono mb-4">See It in Action</p>
            <h2 id="cs-cta-heading" className="heading-lg text-[#f0f4f8] mb-4 mx-auto">
              Want to see these systems in a real product?
            </h2>
            <p className="body-lg text-[#8b95a1] max-w-xl mx-auto mb-8 leading-relaxed">
              These aren&apos;t theoretical concepts — they&apos;re patterns I&apos;ve built, debugged, and shipped.
            </p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="flex flex-wrap justify-center gap-4">
              <Button variant="primary" size="lg" asChild>
                <Link href={`/projects/${vedaglows.slug}`}>
                  View {vedaglows.name} <ArrowRight size={14} className="ml-1" />
                </Link>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <Link href={`/projects/${gharbazaar.slug}`}>
                  View {gharbazaar.name}
                </Link>
              </Button>
              <Button variant="ghost" size="lg" asChild>
                <a
                  href="https://github.com/RajeshGandhar"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View GitHub
                </a>
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}

