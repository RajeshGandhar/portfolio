import type { Metadata } from "next";
import { StatusBadge } from "@/components/ui/badge";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { ALL_PROJECTS, EXPERIMENTS } from "@/data/projects";
import { FadeIn, FadeInStagger, FadeInItem, TiltCard } from "@/components/ui/animate";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Real-world eCommerce and marketplace projects by Rajesh Gandhar — VedaGlow, a live D2C commerce platform, and GharBazaar, a property marketplace.",
};

export default function ProjectsPage() {
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="section-sm border-b border-[rgba(255,255,255,0.06)]">
        <div className="container-site">
          <SectionHeading
            eyebrow="Projects"
            title="Real products. Real systems."
            subtitle="I build for production, not portfolios. Every project here was designed, developed, and deployed to serve actual users."
          />
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section">
        <div className="container-site">
          <FadeIn><p className="label-mono mb-8">Featured Work</p></FadeIn>
          <FadeInStagger as="div" className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-16">
            {ALL_PROJECTS.map((project) => (
              <FadeInItem key={project.slug} as="article">
                <TiltCard className="glass rounded-2xl p-6 group hover:border-[rgba(168,255,62,0.15)] transition-all duration-300 flex flex-col h-full">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <p className="label-mono text-[#4a5568] mb-1">{project.category}</p>
                      <h2 className="text-xl font-semibold text-[#f0f4f8] group-hover:text-[#a8ff3e] transition-colors">
                        {project.name}
                      </h2>
                    </div>
                    <StatusBadge status={project.status} />
                  </div>
                  <p className="text-sm text-[#8b95a1] leading-relaxed mb-5 flex-1">
                    {project.overview}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md text-xs font-mono text-[#4a5568] bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <div className="flex items-center gap-3">
                    <Button variant="accent" size="sm" asChild>
                      <Link href={`/projects/${project.slug}`}>Case Study</Link>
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
                        <ExternalLink size={12} />{" "}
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
                        <FaGithub size={12} /> Source
                      </a>
                    )}
                  </div>
                </TiltCard>
              </FadeInItem>
            ))}
          </FadeInStagger>

          {/* Experiments */}
          <FadeIn as="div">
            <p className="label-mono mb-6">Experiments & Earlier Builds</p>
            <div className="glass rounded-2xl p-6">
              <p className="text-xs font-mono text-[#4a5568] mb-3 uppercase tracking-wider">
                Context
              </p>
              <p className="text-sm text-[#8b95a1] leading-relaxed mb-6 max-w-2xl">
                Before VedaGlow, I built HTML experiments, resume pages, and frontend
                explorations while learning. These are not production products — they are
                the progression that led to building real systems. Shown here for
                transparency, not as featured work.
              </p>
              {EXPERIMENTS.map((exp) => (
                <div key={exp.title} className="border-t border-[rgba(255,255,255,0.06)] pt-4">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <h3 className="text-sm font-medium text-[#4a5568]">{exp.title}</h3>
                    <StatusBadge status={exp.status} />
                  </div>
                  <p className="text-xs text-[#4a5568] leading-relaxed mb-3">
                    {exp.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded-md text-xs font-mono text-[#4a5568] border border-[rgba(255,255,255,0.06)]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <a
                    href={exp.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#4a5568] hover:text-[#a8ff3e] transition-colors flex items-center gap-1"
                  >
                    <ExternalLink size={11} /> View on GitHub
                  </a>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
