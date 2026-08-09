import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, MapPin, Mail, Star, GitFork, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { SKILL_GROUPS } from "@/data/skills";
import { getPublicRepos, formatRepoDate, getLangColor } from "@/lib/github";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/ui/animate";

export const metadata: Metadata = {
  title: "About",
  description:
    "Rajesh Gandhar — Full Stack Commerce Engineer. Building scalable eCommerce and marketplace systems. Based in Greater Delhi Area, India.",
  alternates: {
    canonical: "/about",
  },
};

const STATUS_STYLES = {
  BUILT: { label: "Built", color: "#a8ff3e", bg: "rgba(168,255,62,0.08)", border: "rgba(168,255,62,0.2)" },
  EXPERIENCED: { label: "Experienced", color: "#39ff8e", bg: "rgba(57,255,142,0.08)", border: "rgba(57,255,142,0.2)" },
  LEARNING: { label: "Learning", color: "#f59e0b", bg: "rgba(245,158,11,0.08)", border: "rgba(245,158,11,0.2)" },
  PLANNED: { label: "Planned", color: "#4a5568", bg: "rgba(74,85,104,0.08)", border: "rgba(74,85,104,0.15)" },
};

export default async function AboutPage() {
  const repos = await getPublicRepos();
  return (
    <div className="pt-24">
      {/* Header */}
      <section className="section-sm border-b border-[rgba(255,255,255,0.06)]">
        <div className="container-site">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            {/* Left — Identity */}
            <FadeIn as="div">
              <p className="label-mono mb-6">About</p>
              <h1 className="heading-lg text-[#f0f4f8] mb-6">
                Full Stack Commerce Engineer.
              </h1>
              <div className="flex items-center gap-4 text-sm text-[#4a5568] mb-8">
                <span className="flex items-center gap-1.5">
                  <MapPin size={13} />
                  Greater Delhi Area, India
                </span>
                <span className="w-1 h-1 rounded-full bg-[#4a5568]" />
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#a8ff3e] animate-pulse" />
                  <span className="text-[#8b95a1]">Open to opportunities</span>
                </span>
              </div>

              {/* Social row */}
              <div className="flex items-center gap-3 mb-10">
                <a
                  href="https://github.com/RajeshGandhar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[rgba(255,255,255,0.08)] text-sm text-[#8b95a1] hover:text-[#a8ff3e] hover:border-[rgba(168,255,62,0.3)] transition-all duration-150"
                >
                  <FaGithub size={14} /> GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/rajesh-gandhar-405463274/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[rgba(255,255,255,0.08)] text-sm text-[#8b95a1] hover:text-[#a8ff3e] hover:border-[rgba(168,255,62,0.3)] transition-all duration-150"
                >
                  <FaLinkedin size={14} /> LinkedIn
                </a>
                <a
                  href="mailto:rajeshgandhar303@gmail.com"
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-[rgba(255,255,255,0.08)] text-sm text-[#8b95a1] hover:text-[#a8ff3e] hover:border-[rgba(168,255,62,0.3)] transition-all duration-150"
                >
                  <Mail size={14} /> Email
                </a>
              </div>

              <div className="space-y-4 text-[#8b95a1] body-lg leading-relaxed">
                <p>
                  I&apos;m a Full Stack Commerce Engineer focused on building scalable
                  eCommerce and marketplace applications. I enjoy solving real-world business
                  problems by developing modern web applications and commerce systems.
                </p>
                <p>
                  I built{" "}
                  <a
                    href="https://vedaglows.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#a8ff3e] hover:underline"
                  >
                    VedaGlow
                  </a>
                  , a real-world D2C eCommerce product end-to-end — covering product catalog,
                  cart, checkout, payment workflow, order management, and admin panel. I&apos;m
                  currently developing a real estate marketplace platform with university-based
                  student housing discovery.
                </p>
                <p>
                  My interests include eCommerce &amp; marketplace systems, full-stack product
                  engineering, system design, performance optimization, and AI-powered commerce.
                  I&apos;m continuously learning, building, and improving my engineering skills
                  to create high-quality digital products.
                </p>
              </div>
            </FadeIn>

            {/* Right — Quick facts */}
            <FadeIn delay={0.1} as="div" className="space-y-6">
              {/* Focus areas */}
              <div className="glass rounded-2xl p-6">
                <p className="label-mono mb-4">Focus Areas</p>
                <ul className="space-y-2.5">
                  {[
                    "eCommerce & Marketplace Systems",
                    "Full Stack Product Engineering",
                    "System Design & Architecture",
                    "Performance Optimization",
                    "AI-powered Commerce",
                    "Modern Web Architecture",
                  ].map((area) => (
                    <li key={area} className="flex items-center gap-2.5 text-sm text-[#8b95a1]">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#a8ff3e] shrink-0" />
                      {area}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Currently */}
              <div className="glass rounded-2xl p-6">
                <p className="label-mono mb-4">Currently</p>
                <div className="space-y-3 text-sm">
                  <div className="flex items-start gap-2.5">
                    <span className="text-[#a8ff3e] mt-0.5 shrink-0">↗</span>
                    <span className="text-[#8b95a1]">
                      Building VedaGlow — D2C eCommerce platform (live at{" "}
                      <a
                        href="https://vedaglows.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#a8ff3e] hover:underline"
                      >
                        vedaglows.com
                      </a>
                      )
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-[#f59e0b] mt-0.5 shrink-0">↗</span>
                    <span className="text-[#8b95a1]">
                      Developing a Real Estate Marketplace with university-based student housing
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="text-[#4a5568] mt-0.5 shrink-0">↗</span>
                    <span className="text-[#8b95a1]">
                      Targeting Full Stack Commerce Engineer roles — 2027
                    </span>
                  </div>
                </div>
              </div>

              {/* CTAs */}
              <div className="flex flex-col gap-3">
                <Button variant="primary" size="md" asChild>
                  <Link href="/projects" className="flex items-center gap-2">
                    View Projects <ArrowRight size={14} />
                  </Link>
                </Button>
                <Button variant="secondary" size="md" asChild>
                  <Link href="/contact" className="flex items-center gap-2">
                    Get in Touch <ArrowRight size={14} />
                  </Link>
                </Button>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="section" aria-labelledby="skills-heading">
        <div className="container-site">
          <div className="flex items-end justify-between mb-10 gap-4">
            <SectionHeading
              eyebrow="Skills"
              title="Technologies & systems I work with."
              id="skills-heading"
            />
            {/* Legend */}
            <div className="hidden sm:flex items-center gap-5 shrink-0">
              {(Object.entries(STATUS_STYLES) as [keyof typeof STATUS_STYLES, typeof STATUS_STYLES[keyof typeof STATUS_STYLES]][]).map(
                ([, config]) => (
                  <div key={config.label} className="flex items-center gap-2">
                    <div
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{ backgroundColor: config.color }}
                    />
                    <span className="text-xs font-mono text-[#4a5568]">{config.label}</span>
                  </div>
                )
              )}
            </div>
          </div>

          <FadeInStagger as="div" className="space-y-8" stagger={0.06}>
            {SKILL_GROUPS.map((group) => (
              <FadeInItem key={group.category} as="div">
                <div className="flex items-center gap-3 mb-4">
                  <p className="text-xs font-mono text-[#4a5568] uppercase tracking-widest">
                    {group.category}
                  </p>
                  <div className="flex-1 h-px bg-[rgba(255,255,255,0.04)]" />
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => {
                    const style = STATUS_STYLES[skill.status];
                    return (
                      <div
                        key={skill.name}
                        className="flex items-center gap-2 px-3 py-1.5 rounded-lg border text-sm transition-colors duration-150"
                        style={{
                          backgroundColor: style.bg,
                          borderColor: style.border,
                        }}
                        title={skill.note}
                      >
                        <span
                          className="w-1.5 h-1.5 rounded-full shrink-0"
                          style={{ backgroundColor: style.color }}
                        />
                        <span
                          className="font-medium"
                          style={{ color: skill.status === "PLANNED" ? "#4a5568" : "#f0f4f8" }}
                        >
                          {skill.name}
                        </span>
                        {skill.note && (
                          <span
                            className="text-xs font-mono hidden sm:inline"
                            style={{ color: style.color, opacity: 0.7 }}
                          >
                            {skill.note}
                          </span>
                        )}
                      </div>
                    );
                  })}
                </div>
              </FadeInItem>
            ))}
          </FadeInStagger>

          {/* Mobile legend */}
          <div className="flex sm:hidden items-center gap-5 mt-8 pt-6 border-t border-[rgba(255,255,255,0.06)]">
            {(Object.entries(STATUS_STYLES) as [keyof typeof STATUS_STYLES, typeof STATUS_STYLES[keyof typeof STATUS_STYLES]][]).map(
              ([, config]) => (
                <div key={config.label} className="flex items-center gap-2">
                  <div
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ backgroundColor: config.color }}
                  />
                  <span className="text-xs font-mono text-[#4a5568]">{config.label}</span>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* GitHub Repos */}
      <section className="section bg-[#0f1318]" aria-labelledby="github-heading">
        <div className="container-site">
          <div className="flex items-end justify-between mb-10 gap-4">
            <SectionHeading
              eyebrow="GitHub"
              title="What I've been building."
              id="github-heading"
            />
            <a
              href="https://github.com/RajeshGandhar"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-2 text-xs font-mono text-[#8b95a1] hover:text-[#a8ff3e] transition-colors shrink-0"
            >
              <FaGithub size={13} /> View all repos <ExternalLink size={11} />
            </a>
          </div>

          {repos.length > 0 ? (
            <FadeInStagger as="div" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {repos.map((repo) => (
                <FadeInItem key={repo.id} as="div">
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass rounded-xl p-5 flex flex-col gap-3 hover:border-[rgba(168,255,62,0.15)] transition-all duration-200 group"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <FaGithub size={13} className="text-[#4a5568] shrink-0" />
                      <span className="text-sm font-medium text-[#f0f4f8] group-hover:text-[#a8ff3e] transition-colors truncate">
                        {repo.name}
                      </span>
                    </div>
                    <ExternalLink size={11} className="text-[#4a5568] shrink-0 group-hover:text-[#a8ff3e] transition-colors" />
                  </div>

                  <p className="text-xs text-[#8b95a1] leading-relaxed flex-1 line-clamp-2">
                    {repo.description ?? "No description."}
                  </p>

                  <div className="flex items-center gap-4 text-xs text-[#4a5568]">
                    {repo.language && (
                      <span className="flex items-center gap-1.5">
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ backgroundColor: getLangColor(repo.language) }}
                        />
                        {repo.language}
                      </span>
                    )}
                    {repo.stargazers_count > 0 && (
                      <span className="flex items-center gap-1">
                        <Star size={10} /> {repo.stargazers_count}
                      </span>
                    )}
                    {repo.forks_count > 0 && (
                      <span className="flex items-center gap-1">
                        <GitFork size={10} /> {repo.forks_count}
                      </span>
                    )}
                    <span className="ml-auto font-mono">{formatRepoDate(repo.updated_at)}</span>
                  </div>
                </a>
                </FadeInItem>
              ))}
            </FadeInStagger>
          ) : (
            <div className="glass rounded-xl p-8 text-center">
              <FaGithub size={24} className="text-[#4a5568] mx-auto mb-3" />
              <p className="text-sm text-[#8b95a1] mb-4">
                View my repositories on GitHub.
              </p>
              <a
                href="https://github.com/RajeshGandhar"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs text-[#a8ff3e] hover:underline"
              >
                github.com/RajeshGandhar <ExternalLink size={11} />
              </a>
            </div>
          )}
        </div>
      </section>

      {/* Journey */}
      <section className="section bg-[#0f1318]" aria-labelledby="journey-heading">
        <div className="container-site">
          <SectionHeading
            eyebrow="Engineering Journey"
            title="How I got here."
            id="journey-heading"
          />
          <div className="mt-10 relative">
            {/* Timeline line */}
            <div className="absolute left-3 top-0 bottom-0 w-px bg-[rgba(255,255,255,0.06)] hidden sm:block" />

            <FadeInStagger as="div" className="space-y-8" stagger={0.1}>
              {[
                {
                  period: "2026 — Present",
                  label: "Product",
                  title: "Building VedaGlow",
                  description:
                    "Took the leap from learning to shipping. Built a complete D2C eCommerce product end-to-end — every layer of the stack, every commerce system.",
                  color: "#a8ff3e",
                },
                {
                  period: "2025",
                  label: "Professional",
                  title: "First professional experience",
                  description:
                    "Web Development Internship at Next Gen Software Hub Pvt. Ltd. First exposure to professional development workflows and team-based delivery.",
                  color: "#39ff8e",
                },
                {
                  period: "2024–2025",
                  label: "Learning",
                  title: "Web development foundations",
                  description:
                    "Deep study of React, Node.js, JavaScript, and full-stack development. Building small projects and exploring the frontend/backend stack.",
                  color: "#f59e0b",
                },
                {
                  period: "Earlier",
                  label: "Start",
                  title: "HTML, CSS & first experiments",
                  description:
                    "Started with HTML/CSS basics, built portfolio pages, and small JS experiments. The foundation everything else was built on.",
                  color: "#4a5568",
                },
              ].map((item) => (
                <FadeInItem key={item.title} as="div" className="flex items-start gap-6 sm:gap-8">
                  <div className="flex flex-col items-center shrink-0 hidden sm:flex">
                    <div
                      className="w-7 h-7 rounded-full border-2 flex items-center justify-center shrink-0 bg-[#080b0f]"
                      style={{ borderColor: item.color }}
                    >
                      <div
                        className="w-2 h-2 rounded-full"
                        style={{ backgroundColor: item.color }}
                      />
                    </div>
                  </div>
                  <div className="flex-1 pb-2">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <span className="text-xs font-mono text-[#4a5568]">{item.period}</span>
                      <span
                        className="text-xs font-mono px-2 py-0.5 rounded"
                        style={{
                          color: item.color,
                          backgroundColor: `${item.color}12`,
                          border: `1px solid ${item.color}25`,
                        }}
                      >
                        {item.label}
                      </span>
                    </div>
                    <h3 className="text-base font-semibold text-[#f0f4f8] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#8b95a1] leading-relaxed">{item.description}</p>
                  </div>
                </FadeInItem>
              ))}
            </FadeInStagger>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section">
        <div className="container-site">
          <div className="glass rounded-2xl p-8 sm:p-12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <h2 className="heading-md text-[#f0f4f8] mb-2">Want to work together?</h2>
              <p className="text-[#8b95a1]">
                Open to Full Stack Commerce Engineer roles in India — especially eCommerce,
                marketplace, and commerce-tech companies.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Button variant="primary" size="md" asChild>
                <Link href="/contact">Get in Touch</Link>
              </Button>
              <Button variant="secondary" size="md" asChild>
                <Link href="/resume" className="flex items-center gap-2">
                  <Download size={14} /> Resume
                </Link>
              </Button>
              <Button variant="secondary" size="md" asChild>
                <a
                  href="https://github.com/RajeshGandhar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <FaGithub size={14} /> GitHub
                  <ExternalLink size={12} />
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
