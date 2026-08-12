"use client";

import { cn } from "@/lib/utils";
import { FadeInStagger, FadeInItem } from "@/components/ui/animate";
import { CAPABILITY_SOLID, type CapabilityStatus } from "@/data/status";
import { PROJECT_NAMES } from "@/data/projects";
import { HorizontalSlide, LineReveal } from "@/components/ui/text-reveal";

type DomainStatus = CapabilityStatus;

interface CommerceDomain {
  name: string;
  description: string;
  status: DomainStatus;
  tags?: string[];
}

const STATUS_CONFIG = CAPABILITY_SOLID;

const COMMERCE_DOMAINS: CommerceDomain[] = [
  {
    name: "Product Catalog",
    description: "SKU-keyed products with admin-editable pricing, stock and visibility.",
    status: "BUILT",
    tags: [PROJECT_NAMES.vedaglows],
  },
  {
    name: "Cart Engine",
    description: "Persistent cart state with server-side re-validation before an order exists.",
    status: "BUILT",
    tags: [PROJECT_NAMES.vedaglows],
  },
  {
    name: "Checkout Flow",
    description: "Multi-step checkout with PIN-code address auto-fill and server-authoritative totals.",
    status: "BUILT",
    tags: [PROJECT_NAMES.vedaglows],
  },
  {
    name: "Payment Gateway",
    description: "Razorpay with server-side signature verification, plus split advance and cash on delivery.",
    status: "BUILT",
    tags: [PROJECT_NAMES.vedaglows],
  },
  {
    name: "Order Management",
    description: "Six-state lifecycle with independent, refund-aware payment status.",
    status: "BUILT",
    tags: [PROJECT_NAMES.vedaglows],
  },
  {
    name: "Coupon & Pricing Engine",
    description: "Percentage and flat discounts with expiry, activation and global usage caps.",
    status: "BUILT",
    tags: [PROJECT_NAMES.vedaglows],
  },
  {
    name: "Authorization",
    description: "155 Row-Level Security policies — the database is the final authority on access.",
    status: "BUILT",
    tags: [PROJECT_NAMES.vedaglows, PROJECT_NAMES.gharbazaar],
  },
  {
    name: "Admin & Operations",
    description: "Role-guarded admin surfaces for orders, catalog, moderation and settings.",
    status: "BUILT",
    tags: [PROJECT_NAMES.vedaglows, PROJECT_NAMES.gharbazaar],
  },
  {
    name: "Search & Discovery",
    description: "PostGIS proximity search, filtering and saved searches with alert matching.",
    status: "BUILT",
    tags: [PROJECT_NAMES.gharbazaar],
  },
  {
    name: "Marketplace Systems",
    description: "Multi-role access, tiered KYC verification, listing moderation and lead gating.",
    status: "BUILT",
    tags: [PROJECT_NAMES.gharbazaar],
  },
  {
    name: "Inventory System",
    description: "Stock reservation, atomic decrement and overselling prevention under concurrency.",
    status: "LEARNING",
  },
  {
    name: "Returns & Refunds",
    description: "Automated refund processing, reconciliation and inventory restoration.",
    status: "LEARNING",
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
