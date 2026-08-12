// ============================================================
// CANONICAL PROJECT DATA — single source of truth
//
// Every project-related surface imports from here:
//   homepage · /projects · /projects/[slug] · /engineering ·
//   /engineering/commerce-stack · /resume · sitemap
//
// Records are validated with Zod at module load. Because all of
// these surfaces are statically rendered, invalid content fails
// `next build` instead of reaching a visitor.
// ============================================================

import { vedaglows } from "./vedaglows";
import { gharbazaar } from "./gharbazaar";
import { assertValidProject, assertValidExperiment } from "./schema";
import type { ProjectRecord, ExperimentProject } from "./types";

export type {
  ProjectRecord,
  ExperimentProject,
  TechnicalSection,
  ChallengeEntry,
  TechnicalDecision,
  DevelopmentStatusItem,
  ArchitectureNode,
  ProjectMedia,
  PendingMedia,
  MediaCategory,
} from "./types";

// ── Validate ────────────────────────────────────────────────

assertValidProject(vedaglows, "vedaglows");
assertValidProject(gharbazaar, "gharbazaar");

// ── Registry ────────────────────────────────────────────────
// Keyed by slug. Order here is the order projects appear on the
// homepage and the projects index.

const ORDERED: ProjectRecord[] = [vedaglows, gharbazaar];

export const PROJECTS: Record<string, ProjectRecord> = Object.fromEntries(
  ORDERED.map((p) => [p.slug, p])
);

/** Guard against two records claiming the same slug. */
if (Object.keys(PROJECTS).length !== ORDERED.length) {
  throw new Error("Duplicate project slug detected in src/data/projects/index.ts");
}

// ── Derived views ───────────────────────────────────────────
// Listing surfaces take a narrow projection so a card cannot
// accidentally depend on case-study-only fields.

export interface ProjectSummary {
  slug: string;
  name: string;
  category: string;
  status: ProjectRecord["status"];
  tagline: string;
  overview: string;
  technologies: string[];
  highlights: string[];
  liveUrl?: string;
  liveNote?: string;
  githubUrl?: string;
  /** First non-mobile capture, used as the card thumbnail. */
  cardImage?: { src: string; alt: string; width: number; height: number };
}

export const ALL_PROJECTS: ProjectSummary[] = ORDERED.map(
  ({
    slug,
    name,
    category,
    status,
    tagline,
    overview,
    technologies,
    highlights,
    liveUrl,
    liveNote,
    githubUrl,
  }) => ({
    slug,
    name,
    category,
    status,
    tagline,
    overview,
    technologies,
    highlights,
    liveUrl,
    liveNote,
    githubUrl,
  })
).map((p) => {
  const record = PROJECTS[p.slug];
  const lead = [...record.media]
    .filter((m) => !m.mobile)
    .sort((a, b) => a.order - b.order)[0];
  return {
    ...p,
    cardImage: lead
      ? { src: lead.src, alt: lead.alt, width: lead.width, height: lead.height }
      : undefined,
  };
});

export const FEATURED_PROJECTS = ALL_PROJECTS;

/** Resume projection — the resume must not restate project facts. */
export const RESUME_PROJECTS = ORDERED.map((p) => ({
  name: p.name,
  slug: p.slug,
  href: `/projects/${p.slug}`,
  description: p.tagline,
  tech: p.resumeTech,
  status: p.status,
  liveUrl: p.liveUrl,
  githubUrl: p.githubUrl,
}));

/** Project names, for surfaces that attribute a capability to a project. */
export const PROJECT_NAMES = {
  vedaglows: vedaglows.name,
  gharbazaar: gharbazaar.name,
} as const;

export { vedaglows, gharbazaar };

// ============================================================
// EXPERIMENTS & EARLY WORK
// ============================================================

export const EXPERIMENTS: ExperimentProject[] = [
  {
    title: "Early Web Experiments",
    description:
      "HTML, CSS and JavaScript experiments from early in my learning path — resume pages, portfolio iterations and frontend explorations.",
    status: "ARCHIVED",
    technologies: ["HTML", "CSS", "JavaScript"],
    githubUrl: "https://github.com/RajeshGandhar",
  },
];

EXPERIMENTS.forEach(assertValidExperiment);
