"use client";

/**
 * TechMarquee — Infinite horizontal scrolling band of tech stack items.
 * Pure CSS animation — no JS libraries needed.
 * Respects prefers-reduced-motion.
 */

import { useReducedMotion } from "framer-motion";

const TECH_ITEMS = [
  "React 19",
  "Next.js 16",
  "TanStack Start",
  "TypeScript",
  "PostgreSQL",
  "Supabase",
  "Row-Level Security",
  "PostGIS",
  "Razorpay",
  "Zod",
  "Tailwind CSS",
  "Vitest",
  "Playwright",
  "GitHub Actions",
  "Framer Motion",
  "Three.js",
  "GSAP",
  "Vercel",
];

function MarqueeTrack({ reverse }: { reverse?: boolean }) {
  return (
    <div
      className="flex shrink-0 gap-8 items-center"
      style={{
        animation: `marquee ${reverse ? "40s" : "35s"} linear infinite${reverse ? " reverse" : ""}`,
      }}
    >
      {TECH_ITEMS.map((item) => (
        <span
          key={item}
          className="whitespace-nowrap text-sm font-mono text-[#4a5568] flex items-center gap-3"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[rgba(168,255,62,0.3)] shrink-0" />
          {item}
        </span>
      ))}
    </div>
  );
}

export function TechMarquee() {
  const reduce = useReducedMotion();

  return (
    <div className="relative overflow-hidden py-6 border-y border-[rgba(255,255,255,0.04)]">
      {/* Fade edges */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-[#080b0f] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-[#080b0f] to-transparent z-10 pointer-events-none" />

      <div
        className="flex gap-8"
        style={reduce ? { justifyContent: "center", flexWrap: "wrap" } : undefined}
      >
        {reduce ? (
          <MarqueeTrack />
        ) : (
          <>
            <MarqueeTrack />
            <MarqueeTrack />
          </>
        )}
      </div>
    </div>
  );
}
