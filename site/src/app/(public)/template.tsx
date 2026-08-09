"use client";

/**
 * template.tsx — remounts on every navigation (unlike layout.tsx).
 * Used to trigger a page-entrance fade so route changes feel polished.
 * prefers-reduced-motion collapses this to an instant render.
 */

import { motion, useReducedMotion } from "framer-motion";

export default function PublicTemplate({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: reduce ? 0 : 16,
        filter: reduce ? "none" : "blur(6px)",
      }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      transition={{
        duration: reduce ? 0 : 0.45,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      {children}
    </motion.div>
  );
}
