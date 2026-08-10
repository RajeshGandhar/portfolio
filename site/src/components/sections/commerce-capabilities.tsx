"use client";

import { SectionHeading } from "@/components/ui/section-heading";
import { cn } from "@/lib/utils";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/ui/animate";
import { HorizontalSlide, LineReveal } from "@/components/ui/text-reveal";

type DomainStatus = "BUILT" | "EXPERIENCED" | "LEARNING" | "PLANNED";

interface CommerceDomain {
  name: string;
  description: string;
  status: DomainStatus;
  tags?: string[];
}

const STATUS_CONFIG: Record<DomainStatus, { label: string; color: string; bg: string }> = {
  BUILT: {
    label: "Built",
    color: "#a8ff3e",
    bg: "rgba(168,255,62,0.08)",
  },
  EXPERIENCED: {
    label: "Experienced",
    color: "#39ff8e",
    bg: "rgba(57,255,142,0.08)",
  },
  LEARNING: {
    label: "Learning",
    color: "#f59e0b",
    bg: "rgba(245,158,11,0.08)",
  },
  PLANNED: {
    label: "Planned",
    color: "#4a5568",
    bg: "rgba(74,85,104,0.08)",
  },
};

const COMMERCE_DOMAINS: CommerceDomain[] = [
  {
    name: "Product Catalog",
    description: "Product listings, variants, categories, images, and SEO-friendly product pages.",
    status: "BUILT",
    tags: ["VedaGlow"],
  },
  {
    name: "Cart Engine",
    description: "Add to cart, update quantities, persistent cart state, and cart totals.",
    status: "BUILT",
    tags: ["VedaGlow"],
  },
  {
    name: "Checkout Flow",
    description: "Multi-step checkout, address collection, order summary, and confirmation.",
    status: "BUILT",
    tags: ["VedaGlow"],
  },
  {
    name: "Payment Workflows",
    description: "UPI payment flow, WhatsApp payment confirmation, webhook handling.",
    status: "BUILT",
    tags: ["VedaGlow"],
  },
  {
    name: "Order Management",
    description: "Order lifecycle — placed, confirmed, shipped, delivered. Admin order views.",
    status: "BUILT",
    tags: ["VedaGlow"],
  },
  {
    name: "Admin Dashboard",
    description: "Product, order, and customer management with role-based access.",
    status: "BUILT",
    tags: ["VedaGlow"],
  },
  {
    name: "Coupon & Pricing Engine",
    description: "Discount codes, percentage and flat discounts, validity rules.",
    status: "BUILT",
    tags: ["VedaGlow"],
  },
  {
    name: "Property Marketplace",
    description: "Listing lifecycle, search, filters, leads, and university-based discovery.",
    status: "EXPERIENCED",
    tags: ["Real Estate Platform"],
  },
  {
    name: "Inventory System",
    description: "Stock tracking, low-stock alerts, variant-level inventory.",
    status: "LEARNING",
  },
  {
    name: "Search & Discovery",
    description: "Full-text product search, faceted filtering, relevance ranking.",
    status: "LEARNING",
  },
  {
    name: "Multi-Vendor Platform",
    description: "Vendor onboarding, dashboards, commissions, and separated catalogs.",
    status: "PLANNED",
  },
  {
    name: "AI Commerce Engine",
    description: "Natural language search, product recommendations, review summarization.",
    status: "PLANNED",
  },
];

export function CommerceCapabilities() {
  return (
    <section className="section bg-[#0f1318]" aria-labelledby="capabilities-heading">
      <div className="container-site">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
          <div className="lg:w-1/3 shrink-0">
            <HorizontalSlide direction="left">
              <p className="label-mono mb-4">Commerce Engineering</p>
            </HorizontalSlide>
            <LineReveal>
              <h2 id="capabilities-heading" className="heading-lg text-[#f0f4f8] mb-4">
                What I understand about{" "}
                <span className="text-gradient">commerce systems.</span>
              </h2>
            </LineReveal>
            <LineReveal delay={0.15}>
              <p className="body-lg text-[#8b95a1] leading-relaxed">
                Not just features — systems. Each domain represents real engineering decisions.
              </p>
            </LineReveal>
            {/* Legend */}
            <div className="mt-8 space-y-3">
              {(Object.keys(STATUS_CONFIG) as DomainStatus[]).map((status) => (
                <div key={status} className="flex items-center gap-3">
                  <div
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: STATUS_CONFIG[status].color }}
                  />
                  <span className="text-sm font-mono text-[#8b95a1]">
                    {STATUS_CONFIG[status].label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <FadeInStagger as="div" className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {COMMERCE_DOMAINS.map((domain) => {
              const config = STATUS_CONFIG[domain.status];
              return (
                <FadeInItem
                  key={domain.name}
                  className={cn(
                    "rounded-xl p-4 border border-[rgba(255,255,255,0.06)] transition-all duration-200 hover:border-[rgba(255,255,255,0.1)]",
                    domain.status === "PLANNED" && "opacity-60"
                  )}
                  style={{ background: config.bg }}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3
                      className="text-sm font-semibold"
                      style={{ color: domain.status === "PLANNED" ? "#4a5568" : "#f0f4f8" }}
                    >
                      {domain.name}
                    </h3>
                    <span
                      className="text-xs font-mono shrink-0 mt-0.5"
                      style={{ color: config.color }}
                    >
                      {config.label}
                    </span>
                  </div>
                  <p className="text-xs text-[#4a5568] leading-relaxed mb-2">
                    {domain.description}
                  </p>
                  {domain.tags && (
                    <div className="flex flex-wrap gap-1">
                      {domain.tags.map((tag) => (
                        <span
                          key={tag}
                          className="text-xs font-mono px-1.5 py-0.5 rounded border"
                          style={{
                            color: config.color,
                            borderColor: `${config.color}30`,
                            background: `${config.color}08`,
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                </FadeInItem>
              );
            })}
          </FadeInStagger>
        </div>
      </div>
    </section>
  );
}
