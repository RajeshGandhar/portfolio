"use client";

/**
 * TextReveal — GSAP ScrollTrigger-powered text animations.
 *
 * HorizontalSlide: text slides in from left/right on scroll
 * LineReveal: text reveals line-by-line with clip-path
 */

import { useRef, useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useReducedMotion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

// ── HorizontalSlide ────────────────────────────────────────
// Text slides in from left or right as the user scrolls into view.

interface HorizontalSlideProps {
  children: React.ReactNode;
  direction?: "left" | "right";
  className?: string;
  distance?: number;
}

export function HorizontalSlide({
  children,
  direction = "left",
  className,
  distance = 120,
}: HorizontalSlideProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !ref.current) return;

    const x = direction === "left" ? -distance : distance;

    gsap.fromTo(
      ref.current,
      { x, opacity: 0 },
      {
        x: 0,
        opacity: 1,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          end: "top 40%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === ref.current) st.kill();
      });
    };
  }, [direction, distance, reduce]);

  return (
    <div ref={ref} className={className} style={reduce ? undefined : { opacity: 0 }}>
      {children}
    </div>
  );
}

// ── LineReveal ─────────────────────────────────────────────
// Text reveals with a clip-path wipe from bottom to top.

interface LineRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function LineReveal({ children, className, delay = 0 }: LineRevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce || !ref.current) return;

    gsap.fromTo(
      ref.current,
      {
        clipPath: "inset(100% 0% 0% 0%)",
        y: 30,
      },
      {
        clipPath: "inset(0% 0% 0% 0%)",
        y: 0,
        duration: 1,
        delay,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ref.current,
          start: "top 85%",
          toggleActions: "play none none none",
        },
      }
    );

    return () => {
      ScrollTrigger.getAll().forEach((st) => {
        if (st.trigger === ref.current) st.kill();
      });
    };
  }, [delay, reduce]);

  return (
    <div
      ref={ref}
      className={className}
      style={reduce ? undefined : { clipPath: "inset(100% 0% 0% 0%)" }}
    >
      {children}
    </div>
  );
}
