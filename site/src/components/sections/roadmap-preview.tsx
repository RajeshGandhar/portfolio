"use client";

import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ROADMAP_ITEMS } from "@/data/roadmap";
import { FadeInStagger, FadeInItem } from "@/components/ui/animate";
import { HorizontalSlide, LineReveal } from "@/components/ui/text-reveal";

export function RoadmapPreview() {
  return (
    <section className="section bg-[#0f1318]" aria-labelledby="roadmap-heading">
      <div className="container-site">
        <HorizontalSlide direction="left" className="mb-4">
          <p className="label-mono">Engineering Roadmap</p>
        </HorizontalSlide>
        <div className="flex items-end justify-between mb-12 gap-4">
          <div className="max-w-2xl">
            <LineReveal>
              <h2 id="roadmap-heading" className="heading-lg text-[#f0f4f8] mb-4">
                What I&apos;m <span className="text-gradient">building next.</span>
              </h2>
            </LineReveal>
            <LineReveal delay={0.1}>
              <p className="body-lg text-[#8b95a1] leading-relaxed">
                These are planned projects — not yet built. Listed here to communicate direction, not inflate claims.
              </p>
            </LineReveal>
          </div>
          <Button variant="ghost" size="md" asChild className="shrink-0 hidden sm:flex">
            <Link href="/roadmap" className="flex items-center gap-2">
              Full roadmap <ArrowRight size={14} />
            </Link>
          </Button>
        </div>

        <FadeInStagger as="div" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {ROADMAP_ITEMS.map((item) => (
            <FadeInItem
              key={item.id}
              className="glass rounded-2xl p-6 border-dashed opacity-80 hover:opacity-100 transition-opacity duration-300"
            >
              <div className="flex items-start justify-between gap-4 mb-3">
                <h3 className="text-lg font-semibold text-[#8b95a1]">{item.title}</h3>
                <StatusBadge status={item.status} />
              </div>
              <p className="text-sm text-[#4a5568] leading-relaxed mb-4">
                {item.description}
              </p>
              <ul className="space-y-1.5 mb-5">
                {item.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs text-[#4a5568]">
                    <span className="mt-0.5 shrink-0">·</span>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="flex flex-wrap gap-1.5">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2 py-0.5 rounded-md text-xs font-mono text-[#4a5568] border border-[rgba(255,255,255,0.06)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </FadeInItem>
          ))}
        </FadeInStagger>
      </div>
    </section>
  );
}
