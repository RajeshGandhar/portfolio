import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { EXPERIENCE } from "@/data/experience";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/ui/animate";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Professional experience of Rajesh Gandhar — Founder & Full Stack Commerce Engineer at VedaGlow, Web Development Intern at Next Gen Software Hub.",
  alternates: {
    canonical: "/experience",
  },
};

export default function ExperiencePage() {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="section-sm border-b border-[rgba(255,255,255,0.06)]">
        <div className="container-site">
          <SectionHeading
            eyebrow="Experience"
            title="Where I've built real things."
            subtitle="My professional journey — from first internship to founding and building a live eCommerce product."
          />
        </div>
      </section>

      {/* Experience timeline */}
      <section className="section">
        <div className="container-site max-w-4xl">
          <FadeInStagger as="div" className="space-y-6" stagger={0.12}>
            {EXPERIENCE.map((exp, index) => (
              <FadeInItem
                key={exp.id}
                as="article"
                className="glass rounded-2xl p-6 sm:p-8 group hover:border-[rgba(255,255,255,0.1)] transition-all duration-200"
                aria-label={`${exp.role} at ${exp.company}`}
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-1.5">
                      <h2 className="text-lg font-semibold text-[#f0f4f8]">{exp.role}</h2>
                      {exp.isCurrent && (
                        <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-mono bg-[rgba(168,255,62,0.1)] text-[#a8ff3e] border border-[rgba(168,255,62,0.2)]">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#a8ff3e] animate-pulse" />
                          Current
                        </span>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-[#a8ff3e] mb-1">{exp.company}</p>
                    <div className="flex flex-wrap items-center gap-3 text-xs text-[#4a5568] font-mono">
                      <span>{exp.period}</span>
                      {exp.location && (
                        <>
                          <span>·</span>
                          <span>{exp.location}</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Type badge */}
                  <span className="text-xs font-mono px-2.5 py-1 rounded-lg border border-[rgba(255,255,255,0.06)] text-[#4a5568] shrink-0 self-start">
                    {exp.type === "product" ? "Product" : exp.type === "freelance" ? "Freelance" : "Employment"}
                  </span>
                </div>

                {/* Description */}
                <p className="text-sm text-[#8b95a1] leading-relaxed mb-6">
                  {exp.description}
                </p>

                {/* Responsibilities */}
                {exp.responsibilities && exp.responsibilities.length > 0 && (
                  <div className="mb-6">
                    <p className="text-xs font-mono text-[#4a5568] uppercase tracking-wider mb-3">
                      What I built
                    </p>
                    <ul className="space-y-2">
                      {exp.responsibilities.map((r) => (
                        <li key={r} className="flex items-start gap-2.5 text-sm text-[#8b95a1]">
                          <span className="text-[#a8ff3e] mt-0.5 shrink-0 text-xs">↗</span>
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Tech stack */}
                {exp.technologies.length > 0 && (
                  <div className="mb-5">
                    <p className="text-xs font-mono text-[#4a5568] uppercase tracking-wider mb-3">
                      Technology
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
                )}

                {/* Case study link for VedaGlow */}
                {index === 0 && (
                  <div className="pt-4 border-t border-[rgba(255,255,255,0.06)] flex flex-wrap gap-3">
                    <Button variant="accent" size="sm" asChild>
                      <Link href="/projects/vedaglows" className="flex items-center gap-1.5">
                        Read Case Study <ArrowRight size={13} />
                      </Link>
                    </Button>
                    <a
                      href="https://vedaglows.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-[#8b95a1] hover:text-[#a8ff3e] transition-colors self-center"
                    >
                      <ExternalLink size={12} /> Live Site
                    </a>
                  </div>
                )}
              </FadeInItem>
            ))}
          </FadeInStagger>
        </div>
      </section>

      {/* Education — placeholder */}
      <section className="section bg-[#0f1318]" aria-labelledby="education-heading">
        <div className="container-site max-w-4xl">
          <SectionHeading
            eyebrow="Education"
            title="Academic background."
            id="education-heading"
          />
          <FadeIn className="mt-8">
            <div className="glass rounded-2xl p-6 sm:p-8">
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-xl bg-[rgba(168,255,62,0.08)] border border-[rgba(168,255,62,0.15)] flex items-center justify-center text-[#a8ff3e] font-bold text-sm shrink-0"
                >
                  B
                </div>
                <div className="flex-1">
                  <p className="text-xs font-mono text-[#4a5568] uppercase tracking-wider mb-1">
                    Degree
                  </p>
                  <h3 className="text-base font-semibold text-[#f0f4f8] mb-1">
                    Bachelor of Computer Applications (BCA)
                  </h3>
                  <p className="text-sm text-[#a8ff3e] mb-1">
                    Amity University — Greater Delhi Area, India
                  </p>
                  <p className="text-xs font-mono text-[#4a5568]">
                    2023 — Present · In Progress
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* What I'm building toward */}
      <section className="section" aria-labelledby="goal-heading">
        <div className="container-site max-w-4xl">
          <SectionHeading
            eyebrow="2027 Goal"
            title="Where I'm headed."
            id="goal-heading"
          />
          <FadeInStagger as="div" className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                label: "Target Role",
                value: "Full Stack Commerce Engineer",
                sub: "eCommerce or marketplace company",
                color: "#a8ff3e",
              },
              {
                label: "Target Market",
                value: "India",
                sub: "Open to remote-first companies",
                color: "#39ff8e",
              },
              {
                label: "Target Timeline",
                value: "2027",
                sub: "Building toward this now",
                color: "#f59e0b",
              },
            ].map((item) => (
              <FadeInItem
                key={item.label}
                className="glass rounded-xl p-5"
              >
                <p className="text-xs font-mono text-[#4a5568] uppercase tracking-wider mb-2">
                  {item.label}
                </p>
                <p
                  className="text-lg font-semibold mb-1"
                  style={{ color: item.color }}
                >
                  {item.value}
                </p>
                <p className="text-xs text-[#4a5568]">{item.sub}</p>
              </FadeInItem>
            ))}
          </FadeInStagger>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button variant="primary" size="md" asChild>
              <Link href="/projects" className="flex items-center gap-2">
                View Projects <ArrowRight size={14} />
              </Link>
            </Button>
            <Button variant="secondary" size="md" asChild>
              <Link href="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
