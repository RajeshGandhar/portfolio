"use client";

/**
 * CountUp — GSAP ScrollTrigger number animation.
 *
 * Counts from 0 to `to` when the element scrolls into view.
 * Respects prefers-reduced-motion: shows the final value immediately.
 * Uses gsap.matchMedia for clean cleanup on unmount.
 */

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

interface CountUpProps {
  to: number;
  duration?: number;
  className?: string;
  style?: React.CSSProperties;
}

export function CountUp({ to, duration = 1.5, className, style }: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    // Reduced motion: show final value instantly
    mm.add("(prefers-reduced-motion: reduce)", () => {
      el.textContent = String(to);
    });

    // Normal motion: count up on scroll
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const obj = { val: 0 };

      gsap.to(obj, {
        val: to,
        duration,
        ease: "power2.out",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
        onUpdate() {
          el.textContent = Math.round(obj.val).toString();
        },
        onComplete() {
          el.textContent = String(to);
        },
      });
    });

    return () => mm.revert();
  }, [to, duration]);

  // Render 0 initially — GSAP will immediately set to `to` if reduced motion
  return (
    <span ref={ref} className={className} style={style}>
      0
    </span>
  );
}
