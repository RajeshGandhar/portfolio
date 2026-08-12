"use client";

import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import Image from "next/image";
import { FEATURED_PROJECTS } from "@/data/projects";
import { FadeInStagger, FadeInItem, TiltCard } from "@/components/ui/animate";
import { HorizontalSlide } from "@/components/ui/text-reveal";

export function FeaturedProjects() {
  return (
    <section className="section" aria-labelledby="projects-heading">
      <div className="container-site">
        {/* Statement heading */}
        <HorizontalSlide direction="left" className="mb-4">
          <p className="label-mono">Selected Work</p>
        </HorizontalSlide>
        <HorizontalSlide direction="right" className="mb-6">
          <h2 id="projects-heading" className="heading-lg text-[#f0f4f8]">
            Real-world products,{" "}
            <span className="text-gradient">not demo apps.</span>
          </h2>
        </HorizontalSlide>
        <div className="flex items-end justify-between mb-12 gap-4">
          <p className="body-lg text-[#8b95a1] max-w-2xl leading-relaxed">
            Every project here is a real system built to solve a real problem.
          </p>
          <Button variant="ghost" size="md" asChild className="shrink-0 hidden sm:flex">
            <Link href="/projects" className="flex items-center gap-2">
              All projects <ArrowRight size={14} />
            </Link>
          </Button>
        </div>

        <FadeInStagger as="div" className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {FEATURED_PROJECTS.map((project) => (
            <FadeInItem key={project.slug} as="article">
              <TiltCard className="group relative glass rounded-2xl p-6 hover:border-[rgba(168,255,62,0.15)] transition-all duration-300 flex flex-col h-full">
                {/* Glow on hover */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                  style={{
                    background: `radial-gradient(circle at top left, rgba(168,255,62,0.04) 0%, transparent 60%)`,
                  }}
                  aria-hidden="true"
                />

                {/* Real screenshot where one exists. A recruiter
                    scanning for 30 seconds looks for a picture of a
                    working thing before they read anything. */}
                {project.cardImage && (
                  <div className="relative -mx-6 -mt-6 mb-5 overflow-hidden rounded-t-2xl border-b border-[rgba(255,255,255,0.06)]">
                    <Image
                      src={project.cardImage.src}
                      alt={project.cardImage.alt}
                      width={project.cardImage.width}
                      height={project.cardImage.height}
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className="w-full h-[190px] object-cover object-top"
                    />
                  </div>
                )}

                {/* Header */}
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div>
                    <p className="label-mono text-[#4a5568] mb-1">{project.category}</p>
                    <h3 className="text-xl font-semibold text-[#f0f4f8] group-hover:text-[#a8ff3e] transition-colors duration-200">
                      {project.name}
                    </h3>
                  </div>
                  <StatusBadge status={project.status} />
                </div>

                {/* Description */}
                <p className="text-sm text-[#8b95a1] leading-relaxed mb-5">
                  {project.overview}
                </p>

                {/* Highlights */}
                <ul className="space-y-1.5 mb-6">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2 text-sm text-[#8b95a1]">
                      <span className="text-[#a8ff3e] mt-0.5 shrink-0">↗</span>
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Tech stack */}
                <div className="flex flex-wrap gap-1.5 mb-6">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-0.5 rounded-md text-xs font-mono text-[#4a5568] bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Footer actions */}
                <div className="flex items-center gap-3 mt-auto">
                  <Button variant="accent" size="sm" asChild>
                    <Link href={`/projects/${project.slug}`}>
                      Read Case Study
                    </Link>
                  </Button>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-[#8b95a1] hover:text-[#a8ff3e] transition-colors"
                      aria-label={
                        project.liveNote
                          ? `Visit ${project.name} — ${project.liveNote}`
                          : `Visit ${project.name} live site`
                      }
                      title={project.liveNote}
                    >
                      <ExternalLink size={12} />
                      {"Live Site"}
                    </a>
                  )}
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-[#8b95a1] hover:text-[#a8ff3e] transition-colors"
                      aria-label={`View ${project.name} source on GitHub`}
                    >
                      <FaGithub size={12} />
                      Source
                    </a>
                  )}
                </div>
              </TiltCard>
            </FadeInItem>
          ))}
        </FadeInStagger>

        <div className="mt-8 sm:hidden">
          <Button variant="secondary" size="md" asChild className="w-full">
            <Link href="/projects" className="flex items-center justify-center gap-2">
              View all projects <ArrowRight size={14} />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
