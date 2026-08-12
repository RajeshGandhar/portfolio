// ============================================================
// BUILD-TIME CONTENT VALIDATION
//
// Parsed at module load in ./index.ts. Because every project
// surface is statically rendered, a validation failure throws
// during `next build` rather than reaching a visitor.
//
// This exists to stop content drift: the portfolio previously
// carried four independent descriptions of the same project that
// disagreed on stack, payment and status (see
// CANONICAL_TRUTH_MAP.md). Nothing here can catch a claim that is
// merely *untrue* — only a human checking the source can do that
// — but it does guarantee that every project is complete, uses a
// legal status, and links somewhere real.
// ============================================================

import { z } from "zod";

const devStatus = z.enum(["COMPLETED", "IN_DEVELOPMENT", "PLANNED"]);

const nonEmpty = (label: string) => z.string().min(1, `${label} must not be empty`);

const httpsUrl = z
  .string()
  .url("must be a valid absolute URL")
  .refine((u) => u.startsWith("https://"), "must use https://");

const mediaCategory = z.enum([
  "storefront", "commerce", "admin", "discovery",
  "verification", "engineering", "mobile",
]);

const mediaSchema = z.object({
  src: z
    .string()
    .startsWith("/images/", "media src must live under /public/images")
    .endsWith(".webp", "media must be .webp"),
  // Alt text is required and non-trivial: an image with a two-word
  // alt is inaccessible, and these are the only images on the site.
  alt: z.string().min(20, "alt text must describe the image meaningfully"),
  caption: z.string().min(10, "caption must say what the image proves"),
  category: mediaCategory,
  order: z.number().int().min(1),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  mobile: z.boolean().optional(),
});

const pendingMediaSchema = z.object({
  label: z.string().min(3),
  category: mediaCategory,
  blockedBy: z.string().min(5, "state why the capture is blocked"),
});

export const projectSchema = z.object({
  // Identity
  slug: z
    .string()
    .min(1)
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "slug must be lowercase kebab-case"),
  name: nonEmpty("name"),
  category: nonEmpty("category"),
  status: z.enum(["COMPLETED", "IN_DEVELOPMENT", "PLANNED", "ARCHIVED"]),
  role: nonEmpty("role"),
  period: nonEmpty("period"),
  accentColor: z
    .string()
    .regex(/^#[0-9a-fA-F]{6}$/, "accentColor must be a 6-digit hex colour")
    .optional(),

  // Links
  liveUrl: httpsUrl.optional(),
  githubUrl: httpsUrl
    .refine((u) => u.startsWith("https://github.com/"), "must be a github.com URL")
    .optional(),
  liveNote: z.string().min(1).optional(),

  // Summary
  tagline: nonEmpty("tagline").max(200, "tagline must stay under 200 characters"),
  overview: nonEmpty("overview"),
  highlights: z.array(nonEmpty("highlight")).min(1, "at least one highlight required"),
  technologies: z.array(nonEmpty("technology")).min(1, "at least one technology required"),
  resumeTech: z.array(nonEmpty("resumeTech")).min(1).max(8, "resumeTech must stay under 8 items"),

  // Visual proof
  media: z.array(mediaSchema),
  mediaPending: z.array(pendingMediaSchema),

  // Case study
  problem: nonEmpty("problem"),
  myRole: z.array(nonEmpty("myRole entry")).min(1),
  architecture: z.object({
    description: nonEmpty("architecture.description"),
    diagram: z
      .array(
        z.object({
          layer: nonEmpty("layer"),
          description: nonEmpty("layer description"),
        })
      )
      .min(1),
    keyDecisions: z.array(nonEmpty("key decision")).optional(),
  }),
  technicalBreakdown: z
    .array(
      z.object({
        name: nonEmpty("section name"),
        description: nonEmpty("section description"),
        points: z.array(nonEmpty("point")).min(1),
        status: devStatus.optional(),
      })
    )
    .min(1),
  challengesDetailed: z.array(
    z.object({
      challenge: nonEmpty("challenge"),
      context: nonEmpty("context"),
      solution: nonEmpty("solution"),
    })
  ),
  technicalDecisions: z.array(
    z.object({
      decision: nonEmpty("decision"),
      chosen: nonEmpty("chosen"),
      alternative: nonEmpty("alternative"),
      reason: nonEmpty("reason"),
    })
  ),
  deployment: z.object({
    description: nonEmpty("deployment.description"),
    points: z.array(nonEmpty("deployment point")).min(1),
  }),
  learnings: z.array(nonEmpty("learning")),
  futureImprovements: z.array(nonEmpty("future improvement")),

  // In-progress only
  developmentStatus: z
    .array(
      z.object({
        section: nonEmpty("section"),
        status: devStatus,
        note: z.string().min(1).optional(),
      })
    )
    .optional(),
  statusNote: z.string().min(1).optional(),

  // Listing helpers
  features: z.array(nonEmpty("feature")),
  challenges: z.array(nonEmpty("challenge")),
});

export const experimentSchema = z.object({
  title: nonEmpty("title"),
  description: nonEmpty("description"),
  status: z.enum(["COMPLETED", "IN_DEVELOPMENT", "PLANNED", "ARCHIVED"]),
  technologies: z.array(nonEmpty("technology")).min(1),
  githubUrl: httpsUrl,
});

/**
 * Validates one project and rethrows with the slug attached, so a
 * build failure names the offending record instead of dumping a
 * bare Zod path.
 */
export function assertValidProject(value: unknown, label: string): void {
  const result = projectSchema.safeParse(value);
  if (result.success) return;

  const issues = result.error.issues
    .map((i) => `  - ${i.path.join(".") || "(root)"}: ${i.message}`)
    .join("\n");

  throw new Error(
    `Invalid project content in "${label}".\n` +
      `Fix src/data/projects/${label}.ts — see VEDAGLOW_TRUTH_REPORT.md / ` +
      `REAL_ESTATE_TRUTH_REPORT.md for the verified facts.\n${issues}`
  );
}

export function assertValidExperiment(value: unknown, index: number): void {
  const result = experimentSchema.safeParse(value);
  if (result.success) return;

  const issues = result.error.issues
    .map((i) => `  - ${i.path.join(".") || "(root)"}: ${i.message}`)
    .join("\n");

  throw new Error(`Invalid experiment content at index ${index}.\n${issues}`);
}
