// ============================================================
// CANONICAL PROJECT RECORD
//
// One shape, consumed by every project-related surface:
//   homepage · /projects · /projects/[slug] · /engineering ·
//   /engineering/commerce-stack · /resume
//
// No page may declare project facts of its own. If a surface
// needs a fact, it belongs here.
// ============================================================

import type { ProjectStatus } from "@/types";
import type { DevStatus } from "@/data/status";

export interface ArchitectureNode {
  layer: string;
  description: string;
}

export interface TechnicalSection {
  name: string;
  description: string;
  points: string[];
  status?: DevStatus;
}

export interface ChallengeEntry {
  challenge: string;
  context: string;
  solution: string;
}

export interface TechnicalDecision {
  decision: string;
  chosen: string;
  alternative: string;
  reason: string;
}

export interface DevelopmentStatusItem {
  section: string;
  status: DevStatus;
  note?: string;
}

export type MediaCategory =
  | "storefront"
  | "commerce"
  | "admin"
  | "discovery"
  | "verification"
  | "engineering"
  | "mobile";

export interface ProjectMedia {
  /** Path under /public. */
  src: string;
  /** Required. Describes what the image shows, not that it is a screenshot. */
  alt: string;
  /** Shown beneath the image — say what it proves, not what it depicts. */
  caption: string;
  category: MediaCategory;
  /** Ascending display order within the gallery. */
  order: number;
  width: number;
  height: number;
  /** True for phone-viewport captures, which render narrower. */
  mobile?: boolean;
}

/**
 * A capture that is known to be missing, kept in the record so the
 * gap is tracked rather than forgotten. Never rendered as an image —
 * fabricating a placeholder would defeat the point.
 */
export interface PendingMedia {
  label: string;
  category: MediaCategory;
  /** Why it cannot be captured yet. */
  blockedBy: string;
}

export interface ProjectRecord {
  // ── Identity ──────────────────────────────────────────────
  slug: string;
  /** Canonical display name. Never hardcode a project name in a component. */
  name: string;
  category: string;
  status: ProjectStatus;
  role: string;
  period: string;
  accentColor?: string;

  // ── Links ─────────────────────────────────────────────────
  liveUrl?: string;
  githubUrl?: string;
  /**
   * Qualifies what liveUrl actually serves, when the deployed
   * artefact is narrower than the repository. Rendered next to
   * the live link so the distinction is never implied away.
   */
  liveNote?: string;

  // ── Summary ───────────────────────────────────────────────
  /** One line, used on the resume. */
  tagline: string;
  overview: string;
  highlights: string[];
  /** Full verified stack, shown on cards and the case study. */
  technologies: string[];
  /** Condensed stack for the resume's tighter layout. */
  resumeTech: string[];

  // ── Visual proof ──────────────────────────────────────────
  /** Real captures only. Never a mockup, never a stock image. */
  media: ProjectMedia[];
  /** Captures not yet obtainable, with the reason. */
  mediaPending: PendingMedia[];

  // ── Case study ────────────────────────────────────────────
  problem: string;
  myRole: string[];
  architecture: {
    description: string;
    diagram: ArchitectureNode[];
    keyDecisions?: string[];
  };
  technicalBreakdown: TechnicalSection[];
  challengesDetailed: ChallengeEntry[];
  technicalDecisions: TechnicalDecision[];
  deployment: {
    description: string;
    points: string[];
  };
  learnings: string[];
  futureImprovements: string[];

  // ── In-progress projects only ─────────────────────────────
  developmentStatus?: DevelopmentStatusItem[];
  statusNote?: string;

  // ── Listing helpers ───────────────────────────────────────
  features: string[];
  challenges: string[];
}

export interface ExperimentProject {
  title: string;
  description: string;
  status: ProjectStatus;
  technologies: string[];
  githubUrl: string;
}
