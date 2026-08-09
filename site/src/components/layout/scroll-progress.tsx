"use client";

/**
 * ScrollProgress — thin accent-colored progress bar fixed at the top of the viewport.
 * Uses Framer Motion's useScroll + useSpring for smooth, physics-based tracking.
 */

import { motion, useScroll, useSpring } from "framer-motion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#a8ff3e] origin-left z-[60]"
      style={{ scaleX }}
    />
  );
}
