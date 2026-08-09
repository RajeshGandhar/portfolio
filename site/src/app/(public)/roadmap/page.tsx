import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatusBadge } from "@/components/ui/badge";
import { ROADMAP_ITEMS } from "@/data/roadmap";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/ui/animate";

export const metadata: Metadata = {
  title: "Engineering Roadmap",
  description:
    "Rajesh Gandhar's engineering roadmap — planned projects including a Multi-Vendor Commerce Platform and AI Commerce Engine. Transparent about what's built vs planned.",
  alternates: {
    canonical: "/roadmap",
  },
};

export default function RoadmapPage() {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="section-sm border-b border-[rgba(255,255,255,0.06)]">
        <div className="container-site">
          <SectionHeading
            eyebrow="Engineering Roadmap"
            title="What I'm planning to build next."
            subtitle="These are planned engineering projects — not yet built, not yet started. Listed here to communicate my engineering direction and what I'm working toward by 2027."
          />

          {/* Honesty note */}
          <div className="mt-8 p-4 rounded-xl border border-[rgba(245,158,11,0.2)] bg-[rgba(245,158,11,0.04)] max-w-2xl">
            <p className="text-sm text-[#f59e0b] leading-relaxed">
              <span className="font-semibold">Transparency note: </span>
              Everything on this page is PLANNED or EXPLORING — not completed work. I believe in
              being clear about the distinction between what I&apos;ve shipped and what I aspire to build.
            </p>
          </div>
        </div>
      </section>

      {/* Roadmap items */}
      <section className="section">
        <div className="container-site">
          <FadeInStagger as="div" className="space-y-8" stagger={0.15}>
            {ROADMAP_ITEMS.map((item, index) => (
              <FadeInItem
                key={item.id}
                as="article"
                className="glass rounded-2xl p-6 sm:p-8 border border-dashed border-[rgba(255,255,255,0.08)] hover:border-[rgba(255,255,255,0.12)] transition-all duration-300"
                aria-label={item.title}
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-mono text-[#4a5568]">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <StatusBadge status={item.status} />
                    </div>
                    <h2 className="text-xl font-semibold text-[#8b95a1]">{item.title}</h2>
                    {item.targetYear && (
                      <p className="text-xs font-mono text-[#4a5568] mt-1">
                        Target: {item.targetYear}
                      </p>
                    )}
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 sm:max-w-xs sm:justify-end">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-2 py-0.5 rounded-md border border-[rgba(255,255,255,0.06)] text-[#4a5568]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Description */}
                <p className="text-sm text-[#4a5568] leading-relaxed mb-6 max-w-2xl">
                  {item.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Planned features */}
                  <div>
                    <p className="text-xs font-mono text-[#4a5568] uppercase tracking-wider mb-3">
                      Planned Features
                    </p>
                    <ul className="space-y-2">
                      {item.features.map((f) => (
                        <li key={f} className="flex items-start gap-2 text-sm text-[#4a5568]">
                          <span className="mt-0.5 shrink-0 text-[#4a5568]">·</span>
                          {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* System areas */}
                  {item.systemAreas && (
                    <div>
                      <p className="text-xs font-mono text-[#4a5568] uppercase tracking-wider mb-3">
                        System Areas
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {item.systemAreas.map((area) => (
                          <span
                            key={area}
                            className="text-xs px-2.5 py-1 rounded-lg border border-[rgba(255,255,255,0.04)] bg-[rgba(255,255,255,0.02)] text-[#4a5568]"
                          >
                            {area}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </FadeInItem>
            ))}
          </FadeInStagger>
        </div>
      </section>

      {/* Context */}
      <section className="section bg-[#0f1318]" aria-labelledby="context-heading">
        <div className="container-site max-w-3xl">
          <SectionHeading
            eyebrow="Context"
            title="Why these projects?"
            id="context-heading"
          />
          <FadeIn className="mt-8 space-y-5 text-sm text-[#8b95a1] leading-relaxed">
            <p>
              My current work — VedaGlow and the Real Estate Marketplace — covers the core of
              single-vendor eCommerce and marketplace systems. The next natural step is to
              understand the complexity that emerges when you scale: multiple vendors, more
              sophisticated inventory, commission systems, and AI-driven discovery.
            </p>
            <p>
              The Multi-Vendor Commerce Platform is about understanding marketplace architecture at
              a deeper level — vendor isolation, order routing, financial reconciliation. These are
              the problems that platforms like Meesho, Myntra, and Amazon Seller Central solve at
              scale. I want to understand these patterns from the inside.
            </p>
            <p>
              The AI Commerce Engine is about the intersection of LLMs and commerce — specifically
              how natural language search, semantic recommendations, and RAG-based product knowledge
              can improve discovery and conversion. This is the direction commerce engineering is
              moving in the next 3–5 years.
            </p>
            <p className="text-[#4a5568] italic">
              Both projects are PLANNED. I will update this page as they move to IN DEVELOPMENT and
              eventually to completed work.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Current focus */}
      <section className="section" aria-labelledby="current-heading">
        <div className="container-site max-w-3xl">
          <SectionHeading
            eyebrow="Current Focus"
            title="What's actually in progress right now."
            id="current-heading"
          />
          <FadeInStagger as="div" className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FadeInItem className="glass rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-[#22c55e] animate-pulse" />
                <span className="text-xs font-mono text-[#22c55e]">Live</span>
              </div>
              <h3 className="text-base font-semibold text-[#f0f4f8] mb-1">VedaGlow</h3>
              <p className="text-sm text-[#8b95a1] mb-3">
                D2C eCommerce platform — shipped and live. Ongoing iteration and improvement.
              </p>
              <Button variant="accent" size="sm" asChild>
                <Link href="/projects/vedaglows" className="flex items-center gap-1.5">
                  Case Study <ArrowRight size={12} />
                </Link>
              </Button>
            </FadeInItem>
            <FadeInItem className="glass rounded-xl p-5">
              <div className="flex items-center gap-2 mb-3">
                <span className="w-2 h-2 rounded-full bg-[#f59e0b] animate-pulse" />
                <span className="text-xs font-mono text-[#f59e0b]">In Development</span>
              </div>
              <h3 className="text-base font-semibold text-[#f0f4f8] mb-1">
                Real Estate Marketplace
              </h3>
              <p className="text-sm text-[#8b95a1] mb-3">
                Property marketplace with university-based student housing discovery.
              </p>
              <Button variant="accent" size="sm" asChild>
                <Link href="/projects/real-estate-marketplace" className="flex items-center gap-1.5">
                  Case Study <ArrowRight size={12} />
                </Link>
              </Button>
            </FadeInItem>
          </FadeInStagger>
        </div>
      </section>
    </div>
  );
}
