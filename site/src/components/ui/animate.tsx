"use client";

/**
 * Animation primitives — Framer Motion wrappers.
 *
 * All components read prefers-reduced-motion via useReducedMotion()
 * and collapse to instant/no-movement transitions when set.
 *
 * Usage:
 *   <FadeIn>…</FadeIn>                        — single element, fades + slides up on scroll
 *   <FadeInStagger>                            — parent that staggers children
 *     <FadeInItem>…</FadeInItem>
 *     <FadeInItem>…</FadeInItem>
 *   </FadeInStagger>
 */

import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useTransform,
} from "framer-motion";
import type { HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

// ── Shared easing ───────────────────────────────────────────
const EASE = [0.25, 0.46, 0.45, 0.94] as const;

// ── FadeIn ──────────────────────────────────────────────────
// Single element — fades and slides up when it enters the viewport.

interface FadeInProps extends HTMLMotionProps<"div"> {
  delay?: number;
  /** Distance to slide from, in px. Default 20. */
  distance?: number;
  /** Override the tag. Default "div". */
  as?: "div" | "section" | "article" | "li" | "span" | "p" | "a";
}

export function FadeIn({
  children,
  delay = 0,
  distance = 20,
  as = "div",
  ...props
}: FadeInProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as] as typeof motion.div;

  return (
    <Tag
      initial={{ opacity: 0, y: reduce ? 0 : distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: reduce ? 0 : 0.5, delay: reduce ? 0 : delay, ease: EASE }}
      {...props}
    >
      {children}
    </Tag>
  );
}

// ── FadeInStagger ───────────────────────────────────────────
// Wrapper that staggers its FadeInItem children.

interface FadeInStaggerProps extends HTMLMotionProps<"div"> {
  /** Delay between each child animation, seconds. Default 0.08. */
  stagger?: number;
  as?: "div" | "ul" | "ol" | "section";
}

export function FadeInStagger({
  children,
  stagger = 0.08,
  as = "div",
  ...props
}: FadeInStaggerProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as] as typeof motion.div;

  return (
    <Tag
      variants={{
        hidden: {},
        show: { transition: { staggerChildren: reduce ? 0 : stagger } },
      }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
      {...props}
    >
      {children}
    </Tag>
  );
}

// ── FadeInItem ──────────────────────────────────────────────
// Direct child of FadeInStagger — inherits stagger timing.

interface FadeInItemProps extends HTMLMotionProps<"div"> {
  distance?: number;
  as?: "div" | "article" | "li" | "span" | "p" | "a";
}

export function FadeInItem({
  children,
  distance = 20,
  as = "div",
  ...props
}: FadeInItemProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as] as typeof motion.div;

  return (
    <Tag
      variants={{
        hidden: { opacity: 0, y: reduce ? 0 : distance },
        show: {
          opacity: 1,
          y: 0,
          transition: { duration: reduce ? 0 : 0.5, ease: EASE },
        },
      }}
      {...props}
    >
      {children}
    </Tag>
  );
}

// ── SlideIn ─────────────────────────────────────────────────
// Slides in from a given direction. Used for the hero text sequence.

interface SlideInProps extends HTMLMotionProps<"div"> {
  direction?: "up" | "down" | "left" | "right";
  delay?: number;
  distance?: number;
  as?: "div" | "h1" | "h2" | "p" | "span" | "section";
}

export function SlideIn({
  children,
  direction = "up",
  delay = 0,
  distance = 24,
  as = "div",
  ...props
}: SlideInProps) {
  const reduce = useReducedMotion();
  const Tag = motion[as] as typeof motion.div;

  const axis = direction === "left" || direction === "right" ? "x" : "y";
  const sign = direction === "right" || direction === "down" ? 1 : -1;
  const offset = reduce ? 0 : sign * distance;

  return (
    <Tag
      initial={{ opacity: 0, [axis]: offset }}
      animate={{ opacity: 1, [axis]: 0 }}
      transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : delay, ease: EASE }}
      {...props}
    >
      {children}
    </Tag>
  );
}

// ── WordReveal ─────────────────────────────────────────────
// Text split — each word fades in with blur + slide for hero headings.

interface WordRevealProps {
  children: string;
  delay?: number;
  className?: string;
}

export function WordReveal({ children, delay = 0, className }: WordRevealProps) {
  const reduce = useReducedMotion();
  const words = children.split(" ");

  return (
    <>
      {words.map((word, i) => (
        <motion.span
          key={i}
          className={className ? `inline-block ${className}` : "inline-block"}
          style={{ marginRight: i < words.length - 1 ? "0.3em" : undefined }}
          initial={{
            opacity: 0,
            y: reduce ? 0 : 20,
            filter: reduce ? "none" : "blur(6px)",
          }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{
            duration: reduce ? 0 : 0.5,
            delay: reduce ? 0 : delay + i * 0.05,
            ease: EASE,
          }}
        >
          {word}
        </motion.span>
      ))}
    </>
  );
}

// ── MagneticWrap ───────────────────────────────────────────
// Wrapper that makes children attract toward the cursor on hover.

interface MagneticWrapProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function MagneticWrap({
  children,
  className,
  strength = 0.3,
}: MagneticWrapProps) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 150, damping: 15 });
  const springY = useSpring(y, { stiffness: 150, damping: 15 });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - (rect.left + rect.width / 2)) * strength);
    y.set((e.clientY - (rect.top + rect.height / 2)) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      className={className}
      style={{ x: springX, y: springY, display: "inline-block" }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  );
}

// ── TiltCard ───────────────────────────────────────────────
// 3D perspective tilt on hover — for project/feature cards.

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  maxTilt?: number;
}

export function TiltCard({
  children,
  className,
  maxTilt = 6,
}: TiltCardProps) {
  const reduce = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);

  const rotateX = useSpring(
    useTransform(my, [-0.5, 0.5], [maxTilt, -maxTilt]),
    { stiffness: 300, damping: 20 },
  );
  const rotateY = useSpring(
    useTransform(mx, [-0.5, 0.5], [-maxTilt, maxTilt]),
    { stiffness: 300, damping: 20 },
  );

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reduce) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - rect.left) / rect.width - 0.5);
    my.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mx.set(0);
    my.set(0);
  };

  return (
    <motion.div
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {children}
    </motion.div>
  );
}
