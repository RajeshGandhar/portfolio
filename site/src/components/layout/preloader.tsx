"use client";

/**
 * Preloader — branded loading screen shown once per session.
 *
 * Counter animates 0→100 using requestAnimationFrame with smoothstep easing,
 * then the overlay slides up and fades out. Uses sessionStorage so returning
 * visitors skip it. Respects prefers-reduced-motion.
 */

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const DURATION = 1800; // ms

export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<"loading" | "complete" | "hidden">("loading");
  const reduce = useReducedMotion();
  const raf = useRef(0);

  useEffect(() => {
    // Skip for returning visitors or reduced-motion
    if (typeof window !== "undefined" && sessionStorage.getItem("preloaded")) {
      setPhase("hidden");
      return;
    }
    if (reduce) {
      setPhase("hidden");
      return;
    }

    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min((now - start) / DURATION, 1);
      // smoothstep: slow start → fast middle → slow end
      const val = t * t * (3 - 2 * t) * 100;
      setProgress(Math.min(Math.floor(val), 100));

      if (t < 1) {
        raf.current = requestAnimationFrame(tick);
      } else {
        setProgress(100);
        sessionStorage.setItem("preloaded", "1");
        setTimeout(() => setPhase("complete"), 300);
        setTimeout(() => setPhase("hidden"), 900);
      }
    };

    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [reduce]);

  const show = phase !== "hidden";

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="preloader"
          className="fixed inset-0 z-[10000] bg-[#080b0f] flex items-center justify-center"
          exit={{ opacity: 0, y: "-5%" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex flex-col items-center gap-6">
            {/* Logo mark */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="w-10 h-10 rounded-xl bg-[#a8ff3e] flex items-center justify-center text-[#080b0f] font-bold text-lg"
            >
              R
            </motion.div>

            {/* Counter + progress bar */}
            <div className="flex flex-col items-center gap-3">
              <span className="font-mono text-3xl text-[#f0f4f8] tabular-nums tracking-tight">
                {progress}
              </span>
              <div className="w-32 h-px bg-[rgba(255,255,255,0.06)] relative overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 bg-[#a8ff3e] transition-none"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
