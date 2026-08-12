"use client";

import { useRef } from "react";
import { motion, useScroll, useReducedMotion } from "framer-motion";
import { CUSTOMER_JOURNEY } from "@/data/commerce-stack";

export function CustomerJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 30%"],
  });

  return (
    <div ref={containerRef} className="relative">
      {/* Progress line (desktop only) */}
      <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-[rgba(255,255,255,0.04)]" aria-hidden="true">
        {!reducedMotion && (
          <motion.div
            className="w-full bg-gradient-to-b from-[#a8ff3e] to-[#39ff8e] origin-top"
            style={{ scaleY: scrollYProgress, height: "100%" }}
          />
        )}
      </div>

      {/* Mobile progress line */}
      <div className="md:hidden absolute left-5 top-0 bottom-0 w-px bg-[rgba(255,255,255,0.04)]" aria-hidden="true">
        {!reducedMotion && (
          <motion.div
            className="w-full bg-gradient-to-b from-[#a8ff3e] to-[#39ff8e] origin-top"
            style={{ scaleY: scrollYProgress, height: "100%" }}
          />
        )}
      </div>

      <div className="space-y-8 md:space-y-12">
        {CUSTOMER_JOURNEY.map((step, i) => (
          <JourneyStep key={step.label} step={step} index={i} total={CUSTOMER_JOURNEY.length} />
        ))}
      </div>
    </div>
  );
}

interface JourneyStepProps {
  step: (typeof CUSTOMER_JOURNEY)[number];
  index: number;
  total: number;
}

function JourneyStep({ step, index, total }: JourneyStepProps) {
  const isLeft = index % 2 === 0;
  const reducedMotion = useReducedMotion();

  return (
    <div className={`relative flex items-start gap-4 md:gap-0 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}>
      {/* Node dot */}
      <div
        className="absolute left-5 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border-2 border-[#a8ff3e] bg-[#080b0f] z-10"
        aria-hidden="true"
      />

      {/* Content card — mobile always right, desktop alternates */}
      <div className={`pl-12 md:pl-0 md:w-[calc(50%-2rem)] ${isLeft ? "md:pr-8 md:text-right" : "md:pl-8"}`}>
        <motion.div
          initial={reducedMotion ? {} : { opacity: 0, x: isLeft ? -20 : 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="glass rounded-xl p-4 sm:p-5"
        >
          <div className={`flex items-center gap-2 mb-2 ${isLeft ? "md:justify-end" : ""}`}>
            <span className="text-xs font-mono text-[#a8ff3e] tracking-wider">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-sm font-semibold text-[#f0f4f8] font-[family-name:var(--font-display)]">
              {step.label}
            </span>
          </div>
          <p className="text-xs text-[#8b95a1] leading-relaxed mb-3">
            {step.description}
          </p>
          <div className={`flex flex-wrap gap-1.5 ${isLeft ? "md:justify-end" : ""}`}>
            {step.relatedModules.map((modId) => (
              <span
                key={modId}
                className="px-2 py-0.5 rounded text-[10px] font-mono text-[#4a5568] bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.04)]"
              >
                {modId.replace(/-/g, " ")}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Arrow to next step (mobile) */}
        {index < total - 1 && (
          <div className="md:hidden flex justify-start pl-0 py-1">
            {/* handled by the vertical line */}
          </div>
        )}
      </div>
    </div>
  );
}
