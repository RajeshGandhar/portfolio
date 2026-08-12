import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink, FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/animate";
import { RESUME_PROJECTS } from "@/data/projects";
import { EXPERIENCE, PROFILE_SUMMARY, EDUCATION, RESUME_PDF_PATH } from "@/data/experience";
import { PROJECT_STATUS_CONFIG } from "@/data/status";

export const metadata: Metadata = {
  title: "Resume — Rajesh Gandhar",
  description:
    "Resume of Rajesh Gandhar — Full Stack Commerce Engineer. Experience, projects, technical skills and education.",
  alternates: {
    canonical: "/resume",
  },
};

// ============================================================
// RESUME DATA
//
// Experience, projects and education all come from the canonical
// modules. Only the skills grouping — a resume-specific
// presentation of data that lives in skills.ts — is declared here.
// ============================================================

const SKILLS = [
  { category: "Frontend", items: "React 19, Next.js 16, TanStack Start, TypeScript, Tailwind CSS v4" },
  { category: "Backend", items: "Next.js route handlers, server functions, REST API design, Zod validation" },
  { category: "Database", items: "PostgreSQL, Supabase, PostGIS, Row-Level Security, SQL migrations" },
  { category: "Commerce", items: "Cart engines, checkout flows, Razorpay integration, order lifecycle, coupon engines" },
  { category: "Quality", items: "Vitest, Playwright, GitHub Actions CI" },
  { category: "Cloud", items: "Vercel, Supabase, Git, GitHub" },
];

// ============================================================
// PAGE
// ============================================================

export default function ResumePage() {
  return (
    <div className="pt-24 pb-24">
      {/* Back nav */}
      <div className="container-site mb-8">
        <Link
          href="/about"
          className="inline-flex items-center gap-2 text-sm text-[#8b95a1] hover:text-[#a8ff3e] transition-colors"
        >
          <ArrowLeft size={14} /> Back to About
        </Link>
      </div>

      <div className="container-site max-w-4xl">
        {/* Header card */}
        <FadeIn className="glass rounded-2xl p-8 sm:p-10 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="w-9 h-9 rounded-xl bg-[#a8ff3e] flex items-center justify-center text-[#080b0f] font-bold text-base">
                  R
                </span>
                <div>
                  <h1 className="text-xl font-semibold text-[#f0f4f8]">Rajesh Gandhar</h1>
                  <p className="text-sm text-[#8b95a1]">Full Stack Commerce Engineer</p>
                </div>
              </div>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 mt-4 text-xs text-[#4a5568]">
                <span>Greater Delhi Area, India</span>
                <a
                  href="mailto:rajeshgandhar303@gmail.com"
                  className="hover:text-[#a8ff3e] transition-colors"
                >
                  rajeshgandhar303@gmail.com
                </a>
                <a
                  href="https://github.com/RajeshGandhar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-[#a8ff3e] transition-colors"
                >
                  <FaGithub size={11} /> github.com/RajeshGandhar
                </a>
                <a
                  href="https://www.linkedin.com/in/rajesh-gandhar-405463274/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 hover:text-[#a8ff3e] transition-colors"
                >
                  <FaLinkedin size={11} /> LinkedIn
                </a>
              </div>
            </div>

            {/* Download actions — only rendered when a PDF exists */}
            {RESUME_PDF_PATH && (
              <div className="flex gap-3 shrink-0">
                <Button variant="accent" size="sm" asChild>
                  <a
                    href={RESUME_PDF_PATH}
                    download="Rajesh_Gandhar_Resume.pdf"
                    className="flex items-center gap-2"
                  >
                    <Download size={13} /> Download PDF
                  </a>
                </Button>
                <Button variant="secondary" size="sm" asChild>
                  <a
                    href={RESUME_PDF_PATH}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    <FileText size={13} /> View PDF
                  </a>
                </Button>
              </div>
            )}
          </div>
        </FadeIn>

        {/* Status note — replaces the download actions until a PDF exists */}
        {!RESUME_PDF_PATH && (
          <FadeIn delay={0.05} className="mb-6 p-4 rounded-xl border border-[rgba(255,255,255,0.08)] bg-[rgba(255,255,255,0.02)]">
            <p className="text-xs text-[#8b95a1] leading-relaxed">
              <span className="font-semibold text-[#f0f4f8]">
                A downloadable PDF is being prepared.
              </span>{" "}
              The version below is complete and always current — it is generated
              from the same data as the rest of this site. If you need a PDF copy
              in the meantime,{" "}
              <Link href="/contact" className="text-[#a8ff3e] hover:underline">
                ask me directly
              </Link>{" "}
              and I&apos;ll send one over.
            </p>
          </FadeIn>
        )}

        {/* ── Summary ────────────────────────────────────── */}
        <FadeIn delay={0.1}>
        <ResumeSection label="Summary">
          <p className="text-sm text-[#8b95a1] leading-relaxed">{PROFILE_SUMMARY}</p>
        </ResumeSection>
        </FadeIn>

        {/* ── Experience ─────────────────────────────────── */}
        <FadeIn delay={0.15}>
        <ResumeSection label="Experience">
          <div className="space-y-8">
            {EXPERIENCE.map((job) => (
              <div key={job.role + job.company}>
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-3">
                  <div>
                    <h3 className="text-base font-semibold text-[#f0f4f8]">{job.role}</h3>
                    <p className="text-sm text-[#a8ff3e]">{job.company}</p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs font-mono text-[#4a5568]">{job.period}</p>
                    <p className="text-xs text-[#4a5568]">{job.location}</p>
                  </div>
                </div>
                <ul className="space-y-1.5">
                  {job.resumeHighlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-[#8b95a1]">
                      <span className="text-[#a8ff3e] mt-0.5 shrink-0">·</span>
                      {h}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </ResumeSection>
        </FadeIn>

        {/* ── Projects ───────────────────────────────────── */}
        <FadeIn delay={0.2}>
        <ResumeSection label="Projects">
          <div className="space-y-6">
            {RESUME_PROJECTS.map((p) => (
              <div key={p.name}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-3">
                    <h3 className="text-base font-semibold text-[#f0f4f8]">{p.name}</h3>
                    <span className="text-xs font-mono px-2 py-0.5 rounded border border-[rgba(168,255,62,0.2)] text-[#a8ff3e]">
                      {PROJECT_STATUS_CONFIG[p.status].label}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <Link
                      href={p.href}
                      className="text-xs text-[#4a5568] hover:text-[#a8ff3e] transition-colors flex items-center gap-1"
                    >
                      Case Study <ExternalLink size={10} />
                    </Link>
                    {p.githubUrl && (
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-[#4a5568] hover:text-[#a8ff3e] transition-colors flex items-center gap-1"
                        aria-label={`View ${p.name} source on GitHub`}
                      >
                        <FaGithub size={11} /> Source
                      </a>
                    )}
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs text-[#4a5568] hover:text-[#a8ff3e] transition-colors flex items-center gap-1"
                        aria-label={`Visit ${p.name}`}
                      >
                        <ExternalLink size={10} /> Live
                      </a>
                    )}
                  </div>
                </div>
                <p className="text-sm text-[#8b95a1] mb-2 leading-relaxed">{p.description}</p>
                <div className="flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs font-mono px-2 py-0.5 rounded border border-[rgba(255,255,255,0.06)] text-[#4a5568]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </ResumeSection>
        </FadeIn>

        {/* ── Skills ─────────────────────────────────────── */}
        <FadeIn delay={0.22}>
        <ResumeSection label="Technical Skills">
          <div className="space-y-3">
            {SKILLS.map((s) => (
              <div key={s.category} className="flex flex-col sm:flex-row gap-2 sm:gap-6">
                <span className="text-xs font-mono text-[#4a5568] uppercase tracking-wider shrink-0 w-28">
                  {s.category}
                </span>
                <span className="text-sm text-[#8b95a1]">{s.items}</span>
              </div>
            ))}
          </div>
        </ResumeSection>
        </FadeIn>

        {/* ── Education ──────────────────────────────────── */}
        <FadeIn delay={0.28}>
        <ResumeSection label="Education">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <div>
              <h3 className="text-base font-semibold text-[#f0f4f8]">{EDUCATION.degree}</h3>
              <p className="text-sm text-[#a8ff3e]">{EDUCATION.institution}</p>
              <p className="text-xs text-[#4a5568] mt-0.5">{EDUCATION.location}</p>
            </div>
            <p className="text-xs font-mono text-[#4a5568] shrink-0">{`${EDUCATION.period} · ${EDUCATION.status}`}</p>
          </div>
        </ResumeSection>
        </FadeIn>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-wrap gap-3">
          {RESUME_PDF_PATH && (
            <Button variant="accent" size="md" asChild>
              <a
                href={RESUME_PDF_PATH}
                download="Rajesh_Gandhar_Resume.pdf"
                className="flex items-center gap-2"
              >
                <Download size={14} /> Download PDF
              </a>
            </Button>
          )}
          <Button variant="secondary" size="md" asChild>
            <Link href="/contact" className="flex items-center gap-2">
              Get in Touch
            </Link>
          </Button>
          <Button variant="secondary" size="md" asChild>
            <Link href="/projects" className="flex items-center gap-2">
              View Projects
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

// ============================================================
// HELPER
// ============================================================

function ResumeSection({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="glass rounded-2xl p-6 sm:p-8 mb-4">
      <p className="label-mono mb-5">{label}</p>
      {children}
    </div>
  );
}
