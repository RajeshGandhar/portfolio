import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Download, ExternalLink, FileText } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/ui/animate";

export const metadata: Metadata = {
  title: "Resume — Rajesh Gandhar",
  description:
    "Resume of Rajesh Gandhar, Full Stack Commerce Engineer. Download PDF or view online.",
  alternates: {
    canonical: "/resume",
  },
};

// ============================================================
// RESUME DATA — keep in sync with /experience page
// ============================================================

const SUMMARY =
  "Full Stack Commerce Engineer focused on building scalable eCommerce and marketplace platforms. Founder of VedaGlow — a D2C eCommerce platform built end-to-end. Studying BCA at Amity University. Targeting Full Stack Commerce Engineer roles in India by 2027.";

const EXPERIENCE = [
  {
    role: "Founder & Full Stack Engineer",
    company: "VedaGlow",
    period: "March 2026 – Present",
    location: "Greater Delhi Area, India · Remote",
    type: "Product",
    highlights: [
      "Built complete D2C eCommerce platform end-to-end (product catalog, cart, checkout, order management, admin)",
      "Designed and implemented custom cart engine with session persistence, product-level validation, and stock checks",
      "Built secure checkout with address management and order confirmation flow",
      "Implemented UPI-first payment workflow with order status tracking",
      "Developed role-based admin panel for product, order, and customer management",
      "Deployed on Vercel (frontend) + Railway (backend) with PostgreSQL via Neon",
    ],
  },
  {
    role: "Web Development Intern",
    company: "Next Gen Software Hub Pvt. Ltd.",
    period: "March 2025 – April 2025",
    location: "India · Remote",
    type: "Internship",
    highlights: [
      "Gained professional team-based development experience",
      "Worked on frontend components and web application features",
      "Exposed to agile workflow and professional code review practices",
    ],
  },
];

const PROJECTS = [
  {
    name: "VedaGlow",
    url: "/projects/vedaglows",
    description:
      "D2C eCommerce platform — product catalog, cart, checkout, order management, UPI payments, admin panel.",
    tech: ["Next.js", "Node.js", "PostgreSQL", "Prisma", "Razorpay"],
    status: "Live",
  },
  {
    name: "Real Estate Marketplace",
    url: "/projects/real-estate-marketplace",
    description:
      "Property marketplace with university-based student housing discovery, multi-role auth, listing lifecycle management.",
    tech: ["Next.js", "Node.js", "PostgreSQL", "Prisma", "JWT"],
    status: "In Development",
  },
];

const SKILLS = [
  { category: "Frontend", items: "React, Next.js, TypeScript, Tailwind CSS" },
  { category: "Backend", items: "Node.js, Express.js, REST API design" },
  { category: "Database", items: "PostgreSQL, Prisma ORM, data modeling" },
  { category: "Commerce", items: "Cart engines, checkout flows, order management, UPI/Razorpay" },
  { category: "DevOps", items: "Vercel, Railway, Neon, Git, GitHub" },
];

const EDUCATION = {
  degree: "Bachelor of Computer Applications (BCA)",
  institution: "Amity University",
  location: "Greater Delhi Area, India",
  period: "2023 – Present (Expected 2026)",
};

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

            {/* Download button */}
            <div className="flex gap-3 shrink-0">
              <Button variant="accent" size="sm" asChild>
                <a
                  href="/resume.pdf"
                  download="Rajesh_Gandhar_Resume.pdf"
                  className="flex items-center gap-2"
                >
                  <Download size={13} /> Download PDF
                </a>
              </Button>
              <Button variant="secondary" size="sm" asChild>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2"
                >
                  <FileText size={13} /> View PDF
                </a>
              </Button>
            </div>
          </div>
        </FadeIn>

        {/* PDF notice — shown only if the file doesn't exist yet */}
        <FadeIn delay={0.05} className="mb-6 p-4 rounded-xl border border-[rgba(245,158,11,0.2)] bg-[rgba(245,158,11,0.04)]">
          <p className="text-xs text-[#f59e0b] leading-relaxed">
            <span className="font-semibold">PDF version: </span>
            Place your resume PDF at{" "}
            <code className="font-mono bg-[rgba(255,255,255,0.05)] px-1.5 py-0.5 rounded">
              /public/resume.pdf
            </code>{" "}
            to enable the download and view buttons above. The web version below is always current.
          </p>
        </FadeIn>

        {/* ── Summary ────────────────────────────────────── */}
        <FadeIn delay={0.1}>
        <ResumeSection label="Summary">
          <p className="text-sm text-[#8b95a1] leading-relaxed">{SUMMARY}</p>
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
                  {job.highlights.map((h) => (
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
            {PROJECTS.map((p) => (
              <div key={p.name}>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-3">
                    <h3 className="text-base font-semibold text-[#f0f4f8]">{p.name}</h3>
                    <span className="text-xs font-mono px-2 py-0.5 rounded border border-[rgba(168,255,62,0.2)] text-[#a8ff3e]">
                      {p.status}
                    </span>
                  </div>
                  <Link
                    href={p.url}
                    className="text-xs text-[#4a5568] hover:text-[#a8ff3e] transition-colors flex items-center gap-1"
                  >
                    Case Study <ExternalLink size={10} />
                  </Link>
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
            <p className="text-xs font-mono text-[#4a5568] shrink-0">{EDUCATION.period}</p>
          </div>
        </ResumeSection>
        </FadeIn>

        {/* Bottom CTA */}
        <div className="mt-10 flex flex-wrap gap-3">
          <Button variant="accent" size="md" asChild>
            <a
              href="/resume.pdf"
              download="Rajesh_Gandhar_Resume.pdf"
              className="flex items-center gap-2"
            >
              <Download size={14} /> Download PDF
            </a>
          </Button>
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
