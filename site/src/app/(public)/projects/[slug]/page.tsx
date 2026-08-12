import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { PROJECTS } from "@/data/projects";
import type { TechnicalSection, ChallengeEntry, TechnicalDecision, DevelopmentStatusItem } from "@/data/projects";
import { DEV_STATUS_CONFIG } from "@/data/status";
import { ProjectGallery } from "@/components/sections/project-gallery";
import { FadeIn, FadeInStagger, FadeInItem } from "@/components/ui/animate";

// ============================================================
// METADATA
// ============================================================

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = PROJECTS[slug];
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.name,
    description: project.overview.slice(0, 155) + "…",
    alternates: { canonical: `/projects/${slug}` },
  };
}

export function generateStaticParams() {
  return Object.keys(PROJECTS).map((slug) => ({ slug }));
}

// ============================================================
// STATUS COLORS
// ============================================================

const devStatusColor = DEV_STATUS_CONFIG;

// ============================================================
// PAGE
// ============================================================

export default async function ProjectCaseStudy({ params }: Props) {
  const { slug } = await params;
  const project = PROJECTS[slug];
  if (!project) notFound();

  const sectionCount = [
    project.technicalBreakdown?.length > 0,
    project.challengesDetailed?.length > 0,
    project.technicalDecisions?.length > 0,
    true, // deployment always present
    project.learnings?.length > 0,
    project.futureImprovements?.length > 0,
  ].filter(Boolean).length;

  void sectionCount;

  const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://rajeshgandhar.dev";

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.name,
    description: project.overview,
    url: `${SITE_URL}/projects/${slug}`,
    applicationCategory: "WebApplication",
    operatingSystem: "Web",
    author: {
      "@type": "Person",
      name: "Rajesh Gandhar",
      url: SITE_URL,
    },
    ...(project.liveUrl && { installUrl: project.liveUrl }),
    keywords: project.technologies.join(", "),
  };

  return (
    <div className="pt-24">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* ── Back ── */}
      <div className="container-site pt-8 mb-10">
        <Button variant="ghost" size="sm" asChild>
          <Link href="/projects" className="flex items-center gap-2">
            <ArrowLeft size={14} /> All Projects
          </Link>
        </Button>
      </div>

      {/* ── Hero Header ── */}
      <FadeIn as="div" className="container-site mb-10">
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <p className="label-mono">{project.category}</p>
          <StatusBadge status={project.status} />
        </div>

        <h1 className="heading-lg text-[#f0f4f8] mb-5">{project.name}</h1>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#8b95a1] mb-6">
          <span>
            <span className="text-[#4a5568] mr-2">Role</span>
            {project.role}
          </span>
          <span>
            <span className="text-[#4a5568] mr-2">Period</span>
            {project.period}
          </span>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#a8ff3e] hover:text-[#bfff6b] transition-colors"
            >
              <ExternalLink size={13} />
              {"Live Site"}
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 text-[#8b95a1] hover:text-[#a8ff3e] transition-colors"
            >
              <FaGithub size={13} /> Source
            </a>
          )}
        </div>

        {/* Qualifies what the live link actually serves */}
        {project.liveNote && (
          <p className="text-xs text-[#4a5568] mb-6 -mt-2">{project.liveNote}</p>
        )}

        {/* Status note for IN_DEVELOPMENT */}
        {project.statusNote && (
          <div className="p-4 rounded-xl border border-[rgba(245,158,11,0.2)] bg-[rgba(245,158,11,0.04)] max-w-2xl">
            <p className="text-sm text-[#f59e0b] leading-relaxed">
              <span className="font-semibold">Status Note: </span>
              {project.statusNote}
            </p>
          </div>
        )}
      </FadeIn>

      {/* ── Tech strip ── */}
      <FadeIn delay={0.1} className="border-t border-b border-[rgba(255,255,255,0.06)]">
        <div className="container-site py-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 rounded-lg text-xs font-mono text-[#8b95a1] bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)]"
            >
              {tech}
            </span>
          ))}
        </div>
      </FadeIn>

      {/* ── Main content ── */}
      <div className="container-site max-w-4xl">

        {/* ── 01 Overview ── */}
        <CaseSection number="01" label="Overview" title="Project Overview">
          <p className="body-lg text-[#8b95a1] leading-relaxed">{project.overview}</p>
        </CaseSection>

        <Divider />

        {/* ── Visual proof, placed early: a recruiter should see the
              product before reading three sections about it. ── */}
        <CaseSection
          number="02"
          label="Screenshots"
          title={project.media.length > 0 ? "What it looks like" : "Visual proof"}
        >
          <ProjectGallery
            media={project.media}
            pending={project.mediaPending}
            projectName={project.name}
            liveUrl={project.liveUrl}
            liveNote={project.liveNote}
          />
        </CaseSection>

        <Divider />

        {/* ── 03 Problem ── */}
        <CaseSection number="03" label="Problem" title="The Problem">
          <p className="body-lg text-[#8b95a1] leading-relaxed">{project.problem}</p>
        </CaseSection>

        <Divider />

        {/* ── 03 Role ── */}
        <CaseSection number="04" label="Role" title="What I Built">
          <FadeInStagger as="ul" className="space-y-3">
            {project.myRole.map((item) => (
              <FadeInItem key={item} as="li" className="flex items-start gap-3 text-[#8b95a1] body-lg">
                <span className="text-[#a8ff3e] mt-1 shrink-0 text-sm">↗</span>
                {item}
              </FadeInItem>
            ))}
          </FadeInStagger>
        </CaseSection>

        <Divider />

        {/* ── 04 Architecture ── */}
        <CaseSection number="05" label="Architecture" title="System Architecture">
          <p className="text-[#8b95a1] leading-relaxed mb-6">{project.architecture.description}</p>

          {/* Flow diagram */}
          <div className="glass rounded-xl p-6 font-mono mb-6">
            {project.architecture.diagram.map((node, i) => (
              <div key={node.layer} className="flex items-start gap-4">
                <div className="flex flex-col items-center shrink-0">
                  <div className="w-2 h-2 rounded-full bg-[#a8ff3e] mt-1.5" />
                  {i < project.architecture.diagram.length - 1 && (
                    <div className="w-px flex-1 bg-[rgba(168,255,62,0.2)] my-1 min-h-[16px]" />
                  )}
                </div>
                <div className="pb-4">
                  <span className="text-xs text-[#a8ff3e] uppercase tracking-wider">
                    {node.layer}
                  </span>
                  <p className="text-sm text-[#8b95a1] mt-0.5 leading-relaxed">
                    {node.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Key architectural decisions */}
          {project.architecture.keyDecisions && project.architecture.keyDecisions.length > 0 && (
            <div>
              <p className="text-xs font-mono text-[#4a5568] uppercase tracking-wider mb-3">
                Key Architectural Decisions
              </p>
              <ul className="space-y-2">
                {project.architecture.keyDecisions.map((d) => (
                  <li key={d} className="flex items-start gap-2.5 text-sm text-[#8b95a1]">
                    <span className="text-[#a8ff3e] mt-0.5 shrink-0">·</span>
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CaseSection>

        <Divider />

        {/* ── 05 Development Status (IN_DEVELOPMENT only) ── */}
        {project.developmentStatus && project.developmentStatus.length > 0 && (
          <>
            <CaseSection number="06" label="Build Status" title="What's Built vs In Progress">
              <p className="text-sm text-[#8b95a1] leading-relaxed mb-6">
                This project is in active development. The table below shows the current implementation
                status of each system area.
              </p>
              <DevelopmentStatusTable items={project.developmentStatus} />
            </CaseSection>
            <Divider />
          </>
        )}

        {/* ── 05 / 06 Technical Breakdown ── */}
        {project.technicalBreakdown && project.technicalBreakdown.length > 0 && (
          <>
            <CaseSection
              number={project.developmentStatus ? "07" : "06"}
              label="Technical Breakdown"
              title="System-by-System Engineering"
            >
              <p className="text-sm text-[#8b95a1] leading-relaxed mb-8">
                A detailed look at each layer and subsystem — decisions made, how it was built, and
                why it was built that way.
              </p>
              <TechnicalBreakdownList sections={project.technicalBreakdown} />
            </CaseSection>
            <Divider />
          </>
        )}

        {/* ── Challenges & Solutions ── */}
        {project.challengesDetailed && project.challengesDetailed.length > 0 && (
          <>
            <CaseSection
              number={project.developmentStatus ? "08" : "07"}
              label="Challenges"
              title="Engineering Challenges & Solutions"
            >
              <ChallengeList challenges={project.challengesDetailed} />
            </CaseSection>
            <Divider />
          </>
        )}

        {/* ── Technical Decisions ── */}
        {project.technicalDecisions && project.technicalDecisions.length > 0 && (
          <>
            <CaseSection
              number={project.developmentStatus ? "09" : "08"}
              label="Decisions"
              title="Technical Decisions"
            >
              <p className="text-sm text-[#8b95a1] leading-relaxed mb-8">
                Key technology and architecture choices — what was chosen, what was considered, and why.
              </p>
              <DecisionList decisions={project.technicalDecisions} />
            </CaseSection>
            <Divider />
          </>
        )}

        {/* ── Deployment ── */}
        {project.deployment && (
          <>
            <CaseSection
              number={project.developmentStatus ? "10" : "09"}
              label="Deployment"
              title="Deployment & Infrastructure"
            >
              <p className="text-sm text-[#8b95a1] leading-relaxed mb-6">
                {project.deployment.description}
              </p>
              <ul className="space-y-2">
                {project.deployment.points.map((p) => (
                  <li key={p} className="flex items-start gap-2.5 text-sm text-[#8b95a1]">
                    <span className="text-[#a8ff3e] mt-0.5 shrink-0">·</span>
                    {p}
                  </li>
                ))}
              </ul>
            </CaseSection>
            <Divider />
          </>
        )}

        {/* ── Learnings ── */}
        {project.learnings && project.learnings.length > 0 && (
          <>
            <CaseSection
              number={project.developmentStatus ? "11" : "10"}
              label="Learnings"
              title="What I Learned"
            >
              <FadeInStagger as="div" className="space-y-4">
                {project.learnings.map((l, i) => (
                  <FadeInItem
                    key={i}
                    className="p-4 rounded-xl border-l-2 border-[rgba(168,255,62,0.35)] bg-[rgba(168,255,62,0.03)] text-sm text-[#8b95a1] leading-relaxed"
                  >
                    {l}
                  </FadeInItem>
                ))}
              </FadeInStagger>
            </CaseSection>
            <Divider />
          </>
        )}

        {/* ── Future Improvements ── */}
        {project.futureImprovements && project.futureImprovements.length > 0 && (
          <>
            <CaseSection
              number={project.developmentStatus ? "12" : "11"}
              label="Next Steps"
              title="What I Would Build Next"
            >
              <FadeInStagger as="ul" className="space-y-3">
                {project.futureImprovements.map((item) => (
                  <FadeInItem key={item} as="li" className="flex items-start gap-3 text-sm text-[#8b95a1] leading-relaxed">
                    <span className="text-[#4a5568] mt-0.5 shrink-0">→</span>
                    {item}
                  </FadeInItem>
                ))}
              </FadeInStagger>
            </CaseSection>
          </>
        )}

      </div>

      {/* ── Footer nav ── */}
      <div className="border-t border-[rgba(255,255,255,0.06)] mt-16">
        <div className="container-site py-8 flex items-center justify-between gap-4">
          <Button variant="ghost" size="md" asChild>
            <Link href="/projects" className="flex items-center gap-2">
              <ArrowLeft size={14} /> All Projects
            </Link>
          </Button>
          <div className="flex items-center gap-3">
            {project.githubUrl && (
              <Button variant="secondary" size="md" asChild>
                <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <FaGithub size={14} /> View Source
                </a>
              </Button>
            )}
            {project.liveUrl && (
              <Button variant="accent" size="md" asChild>
                <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
                  <ExternalLink size={14} />
                  {"Visit Live Site"}
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// SHARED COMPONENTS
// ============================================================

function Divider() {
  return <hr className="divider my-12" />;
}

function CaseSection({
  number,
  label,
  title,
  children,
}: {
  number: string;
  label: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <FadeIn as="section" className="py-12" aria-label={title}>
      <div className="flex items-start gap-4 mb-6">
        <span className="text-xs font-mono text-[#4a5568] mt-1 shrink-0 w-6">{number}</span>
        <div>
          <p className="label-mono mb-2">{label}</p>
          <h2 className="heading-md text-[#f0f4f8]">{title}</h2>
        </div>
      </div>
      <div className="pl-10">{children}</div>
    </FadeIn>
  );
}

function DevelopmentStatusTable({ items }: { items: DevelopmentStatusItem[] }) {
  return (
    <FadeInStagger as="div" className="space-y-2">
      {items.map((item) => {
        const config = devStatusColor[item.status];
        return (
          <FadeInItem
            key={item.section}
            className="flex items-center justify-between gap-4 p-3 rounded-lg border border-[rgba(255,255,255,0.04)] bg-[rgba(255,255,255,0.02)]"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: config.color }}
              />
              <span className="text-sm text-[#8b95a1]">{item.section}</span>
              {item.note && (
                <span className="text-xs text-[#4a5568] hidden sm:inline">— {item.note}</span>
              )}
            </div>
            <span
              className="text-xs font-mono shrink-0 px-2 py-0.5 rounded"
              style={{
                color: config.color,
                backgroundColor: config.bg,
              }}
            >
              {config.label}
            </span>
          </FadeInItem>
        );
      })}
    </FadeInStagger>
  );
}

function TechnicalBreakdownList({ sections }: { sections: TechnicalSection[] }) {
  return (
    <FadeInStagger as="div" className="space-y-6" stagger={0.1}>
      {sections.map((section) => {
        const statusConfig = section.status ? devStatusColor[section.status] : null;
        return (
          <FadeInItem
            key={section.name}
            className={cn(
              "rounded-xl border p-5 sm:p-6 transition-colors duration-150",
              section.status === "PLANNED"
                ? "border-[rgba(255,255,255,0.04)] opacity-70"
                : "border-[rgba(255,255,255,0.07)] hover:border-[rgba(255,255,255,0.1)]"
            )}
          >
            {/* Section header */}
            <div className="flex items-start justify-between gap-3 mb-3">
              <h3 className="text-base font-semibold text-[#f0f4f8]">{section.name}</h3>
              {statusConfig && (
                <span
                  className="text-xs font-mono shrink-0 px-2 py-0.5 rounded"
                  style={{ color: statusConfig.color, backgroundColor: statusConfig.bg }}
                >
                  {statusConfig.label}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-sm text-[#8b95a1] leading-relaxed mb-4">{section.description}</p>

            {/* Points */}
            <ul className="space-y-1.5">
              {section.points.map((point) => (
                <li key={point} className="flex items-start gap-2 text-sm text-[#8b95a1]">
                  <span className="text-[#a8ff3e] mt-0.5 shrink-0 text-xs">·</span>
                  {point}
                </li>
              ))}
            </ul>
          </FadeInItem>
        );
      })}
    </FadeInStagger>
  );
}

function ChallengeList({ challenges }: { challenges: ChallengeEntry[] }) {
  return (
    <FadeInStagger as="div" className="space-y-8" stagger={0.12}>
      {challenges.map((entry, i) => (
        <FadeInItem key={i} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Challenge */}
          <div className="p-5 rounded-xl bg-[rgba(239,68,68,0.04)] border border-[rgba(239,68,68,0.12)]">
            <p className="text-xs font-mono text-[#ef4444] uppercase tracking-wider mb-2">
              Challenge
            </p>
            <h3 className="text-sm font-semibold text-[#f0f4f8] mb-2">{entry.challenge}</h3>
            <p className="text-sm text-[#8b95a1] leading-relaxed">{entry.context}</p>
          </div>

          {/* Solution */}
          <div className="p-5 rounded-xl bg-[rgba(168,255,62,0.04)] border border-[rgba(168,255,62,0.12)]">
            <p className="text-xs font-mono text-[#a8ff3e] uppercase tracking-wider mb-2">
              Solution
            </p>
            <p className="text-sm text-[#8b95a1] leading-relaxed">{entry.solution}</p>
          </div>
        </FadeInItem>
      ))}
    </FadeInStagger>
  );
}

function DecisionList({ decisions }: { decisions: TechnicalDecision[] }) {
  return (
    <FadeInStagger as="div" className="space-y-4" stagger={0.1}>
      {decisions.map((d, i) => (
        <FadeInItem
          key={i}
          className="glass rounded-xl p-5 sm:p-6"
        >
          <p className="text-xs font-mono text-[#4a5568] uppercase tracking-wider mb-3">
            Decision — {d.decision}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <p className="text-xs text-[#a8ff3e] font-mono mb-1">Chosen</p>
              <p className="text-sm font-semibold text-[#f0f4f8]">{d.chosen}</p>
            </div>
            <div>
              <p className="text-xs text-[#4a5568] font-mono mb-1">Considered</p>
              <p className="text-sm text-[#4a5568] line-through">{d.alternative}</p>
            </div>
          </div>

          <div className="border-t border-[rgba(255,255,255,0.06)] pt-4">
            <p className="text-xs font-mono text-[#4a5568] mb-1">Reason</p>
            <p className="text-sm text-[#8b95a1] leading-relaxed">{d.reason}</p>
          </div>
        </FadeInItem>
      ))}
    </FadeInStagger>
  );
}
