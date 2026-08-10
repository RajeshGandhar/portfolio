"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EXPERIENCE } from "@/data/experience";
import { FadeInStagger, FadeInItem } from "@/components/ui/animate";
import { HorizontalSlide, LineReveal } from "@/components/ui/text-reveal";

export function ExperiencePreview() {
  return (
    <section className="section" aria-labelledby="experience-heading">
      <div className="container-site">
        <HorizontalSlide direction="left" className="mb-4">
          <p className="label-mono">Experience</p>
        </HorizontalSlide>
        <div className="flex items-end justify-between mb-12 gap-4">
          <LineReveal>
            <h2 id="experience-heading" className="heading-lg text-[#f0f4f8]">
              Where I&apos;ve <span className="text-gradient">built.</span>
            </h2>
          </LineReveal>
          <Button variant="ghost" size="md" asChild className="shrink-0 hidden sm:flex">
            <Link href="/experience" className="flex items-center gap-2">
              Full timeline <ArrowRight size={14} />
            </Link>
          </Button>
        </div>

        <FadeInStagger as="div" className="space-y-4">
          {EXPERIENCE.map((exp, i) => (
            <FadeInItem
              key={exp.id}
              as="article"
              className="glass rounded-2xl p-6 group hover:border-[rgba(255,255,255,0.1)] transition-all duration-200"
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-base font-semibold text-[#f0f4f8]">
                      {exp.role}
                    </h3>
                    {exp.isCurrent && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-mono bg-[rgba(168,255,62,0.1)] text-[#a8ff3e] border border-[rgba(168,255,62,0.2)]">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#a8ff3e] animate-pulse" />
                        Current
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-[#a8ff3e] font-medium mb-3">{exp.company}</p>
                  <p className="text-sm text-[#8b95a1] leading-relaxed mb-4">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md text-xs font-mono text-[#4a5568] bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="shrink-0">
                  <span className="text-xs font-mono text-[#4a5568]">{exp.period}</span>
                </div>
              </div>
            </FadeInItem>
          ))}
        </FadeInStagger>
      </div>
    </section>
  );
}
