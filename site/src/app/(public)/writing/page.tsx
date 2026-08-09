import type { Metadata } from "next";
import { SectionHeading } from "@/components/ui/section-heading";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/ui/animate";

export const metadata: Metadata = {
  title: "Writing",
  description:
    "Technical writing by Rajesh Gandhar — eCommerce architecture, marketplace systems, order management, payments, performance, and system design. Coming soon.",
  alternates: {
    canonical: "/writing",
  },
};

const PLANNED_TOPICS = [
  {
    category: "eCommerce Architecture",
    topics: [
      "How I built VedaGlow's checkout flow — decisions and tradeoffs",
      "Building a cart engine: persistence, validation, and edge cases",
      "UPI payment flows for Indian D2C brands — what Shopify doesn't tell you",
    ],
  },
  {
    category: "Marketplace Systems",
    topics: [
      "Designing the university ↔ property data model for student housing",
      "Listing lifecycle in a marketplace: draft → approved → live",
      "Multi-role systems: how to separate buyer, seller, and admin cleanly",
    ],
  },
  {
    category: "System Design",
    topics: [
      "Multi-vendor marketplace architecture — vendor isolation patterns",
      "Order management system design from scratch",
      "Designing an inventory system that survives high concurrency",
    ],
  },
  {
    category: "Performance & Engineering",
    topics: [
      "Optimizing a React eCommerce frontend for Core Web Vitals",
      "API design patterns I've learned building commerce products",
      "PostgreSQL vs MongoDB for eCommerce — a real-world comparison",
    ],
  },
];

export default function WritingPage() {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="section-sm border-b border-[rgba(255,255,255,0.06)]">
        <div className="container-site">
          <SectionHeading
            eyebrow="Writing"
            title="Technical writing on commerce engineering."
            subtitle="I plan to write about real decisions, tradeoffs, and lessons from building eCommerce and marketplace systems. No generic tutorials — only things I've actually encountered."
          />
        </div>
      </section>

      {/* Empty state */}
      <section className="section">
        <div className="container-site max-w-3xl">
          {/* Status */}
          <FadeIn className="glass rounded-2xl p-8 text-center mb-12">
            <div className="w-12 h-12 rounded-xl border border-[rgba(255,255,255,0.08)] flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">✍️</span>
            </div>
            <h2 className="text-lg font-semibold text-[#f0f4f8] mb-2">
              No articles published yet.
            </h2>
            <p className="text-sm text-[#8b95a1] leading-relaxed max-w-md mx-auto">
              I&apos;m focused on building VedaGlow and the Real Estate Marketplace right now.
              Writing will follow once I have more real-world experience and decisions worth sharing.
            </p>
          </FadeIn>

          {/* Planned topics */}
          <FadeIn delay={0.1}>
            <p className="label-mono mb-8">Planned Articles</p>
            <FadeInStagger as="div" className="space-y-8" stagger={0.1}>
              {PLANNED_TOPICS.map((group) => (
                <FadeInItem key={group.category} as="div">
                  <p className="text-xs font-mono text-[#4a5568] uppercase tracking-widest mb-4">
                    {group.category}
                  </p>
                  <div className="space-y-2">
                    {group.topics.map((topic) => (
                      <div
                        key={topic}
                        className="flex items-start gap-3 p-4 rounded-xl border border-dashed border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.01)]"
                      >
                        <span className="text-[#4a5568] text-xs mt-0.5 shrink-0 font-mono">
                          PLANNED
                        </span>
                        <span className="text-sm text-[#4a5568]">{topic}</span>
                      </div>
                    ))}
                  </div>
                </FadeInItem>
              ))}
            </FadeInStagger>
          </FadeIn>

          {/* Note */}
          <div className="mt-10 p-4 rounded-xl border border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)]">
            <p className="text-xs text-[#4a5568] leading-relaxed">
              Articles will only be published when I have genuine insights to share — based on
              actual engineering decisions made in real projects, not paraphrased tutorials.
              Follow me on{" "}
              <a
                href="https://github.com/RajeshGandhar"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#a8ff3e] hover:underline"
              >
                GitHub
              </a>{" "}
              or{" "}
              <a
                href="https://www.linkedin.com/in/rajesh-gandhar-405463274/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#a8ff3e] hover:underline"
              >
                LinkedIn
              </a>{" "}
              to be notified when new articles are published.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
