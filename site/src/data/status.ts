// ============================================================
// SHARED STATUS VOCABULARY
//
// Single source of truth for every status enum and status colour
// used across the portfolio. Before this module the same four
// labels and hex values were redeclared in five places, which is
// how the content contradictions documented in
// CANONICAL_TRUTH_MAP.md were able to drift apart unnoticed.
//
// The colour values here are copied verbatim from the previous
// per-file maps. Consolidating them must not change a single
// rendered pixel — surfaces that used different alpha values keep
// them via the SOFT / SOLID variants below.
// ============================================================

import type { ProjectStatus } from "@/types";

// ── Capability status ───────────────────────────────────────
// Applies to skills, commerce domains and system modules —
// "how well do I know this", as opposed to ProjectStatus which
// answers "what state is this project in".

export type CapabilityStatus = "BUILT" | "EXPERIENCED" | "LEARNING" | "PLANNED";

/** Per-section build state inside a case study. */
export type DevStatus = "COMPLETED" | "IN_DEVELOPMENT" | "PLANNED";

// ── Base hues ───────────────────────────────────────────────

export const STATUS_HUE = {
  BUILT: "#a8ff3e",
  EXPERIENCED: "#39ff8e",
  LEARNING: "#f59e0b",
  PLANNED: "#4a5568",
  COMPLETED: "#22c55e",
  IN_DEVELOPMENT: "#f59e0b",
} as const;

export interface StatusToken {
  label: string;
  color: string;
  bg: string;
  border: string;
  /** Longer explanation, shown in legends on /engineering. */
  description?: string;
}

// ── Capability status — SOFT variant ────────────────────────
// alpha 0.06 background / 0.15 border.
// Used by: /engineering domain cards, commerce-stack modules.

export const CAPABILITY_SOFT: Record<CapabilityStatus, StatusToken> = {
  BUILT: {
    label: "Built",
    color: STATUS_HUE.BUILT,
    bg: "rgba(168,255,62,0.06)",
    border: "rgba(168,255,62,0.15)",
    description: "Implemented in a real, shipped project",
  },
  EXPERIENCED: {
    label: "Working Knowledge",
    color: STATUS_HUE.EXPERIENCED,
    bg: "rgba(57,255,142,0.06)",
    border: "rgba(57,255,142,0.15)",
    description: "Used in a real project or studied in depth",
  },
  LEARNING: {
    label: "Learning",
    color: STATUS_HUE.LEARNING,
    bg: "rgba(245,158,11,0.06)",
    border: "rgba(245,158,11,0.15)",
    description: "Actively studying and building with",
  },
  PLANNED: {
    label: "Planned",
    color: STATUS_HUE.PLANNED,
    bg: "rgba(74,85,104,0.04)",
    border: "rgba(74,85,104,0.12)",
    description: "On my learning and building roadmap",
  },
};

// ── Capability status — SOLID variant ───────────────────────
// alpha 0.08 background / 0.2 border.
// Used by: homepage commerce capabilities, /about skill chips.

export const CAPABILITY_SOLID: Record<CapabilityStatus, StatusToken> = {
  BUILT: {
    label: "Built",
    color: STATUS_HUE.BUILT,
    bg: "rgba(168,255,62,0.08)",
    border: "rgba(168,255,62,0.2)",
  },
  EXPERIENCED: {
    label: "Experienced",
    color: STATUS_HUE.EXPERIENCED,
    bg: "rgba(57,255,142,0.08)",
    border: "rgba(57,255,142,0.2)",
  },
  LEARNING: {
    label: "Learning",
    color: STATUS_HUE.LEARNING,
    bg: "rgba(245,158,11,0.08)",
    border: "rgba(245,158,11,0.2)",
  },
  PLANNED: {
    label: "Planned",
    color: STATUS_HUE.PLANNED,
    bg: "rgba(74,85,104,0.08)",
    border: "rgba(74,85,104,0.15)",
  },
};

// ── Project status ──────────────────────────────────────────
// Used by StatusBadge on cards and case-study headers.

export const PROJECT_STATUS_CONFIG: Record<
  ProjectStatus,
  { label: string; variant: "success" | "warning" | "muted"; dot: string }
> = {
  COMPLETED: { label: "Live", variant: "success", dot: "bg-[#22c55e]" },
  IN_DEVELOPMENT: { label: "In Development", variant: "warning", dot: "bg-[#f59e0b]" },
  PLANNED: { label: "Planned", variant: "muted", dot: "bg-[#4a5568]" },
  ARCHIVED: { label: "Archived", variant: "muted", dot: "bg-[#4a5568]" },
};

// ── Per-section development status ──────────────────────────
// Used inside case studies for the build-status table and the
// technical breakdown badges.

export const DEV_STATUS_CONFIG: Record<DevStatus, StatusToken> = {
  COMPLETED: {
    label: "Completed",
    color: STATUS_HUE.COMPLETED,
    bg: "rgba(34,197,94,0.08)",
    border: "rgba(34,197,94,0.2)",
  },
  IN_DEVELOPMENT: {
    label: "In Development",
    color: STATUS_HUE.IN_DEVELOPMENT,
    bg: "rgba(245,158,11,0.08)",
    border: "rgba(245,158,11,0.2)",
  },
  PLANNED: {
    label: "Planned",
    color: STATUS_HUE.PLANNED,
    bg: "rgba(74,85,104,0.08)",
    border: "rgba(74,85,104,0.2)",
  },
};
