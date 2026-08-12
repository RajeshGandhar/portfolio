"use client";

import { useRef } from "react";
import { useScroll } from "framer-motion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { ArrowRight } from "lucide-react";
import { SlideIn, FadeIn, MagneticWrap } from "@/components/ui/animate";
import dynamic from "next/dynamic";

// Loaded client-side only — Three.js requires browser APIs
const CommerceGraph = dynamic(
  () =>
    import("@/components/3d/commerce-graph").then((m) => ({
      default: m.CommerceGraph,
    })),
  { ssr: false }
);

export function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center overflow-hidden"
      aria-label="Hero"
    >
      {/* 3D commerce graph background */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <CommerceGraph scrollProgress={scrollYProgress} />
      </div>

      {/* Grid background */}
      <div className="absolute inset-0 grid-bg opacity-40" aria-hidden="true" />

      {/* Radial glow */}
      <div
        className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(168,255,62,0.04) 0%, transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="container-site relative z-10 py-24 md:py-32">
        <div className="max-w-5xl">
          {/* Eyebrow */}
          <SlideIn as="div" direction="up" delay={0} className="flex items-center gap-3 mb-10">
            <span className="label-mono">Full Stack Commerce Engineer</span>
            <span className="w-12 h-px bg-[rgba(168,255,62,0.4)]" />
            <span className="text-xs text-[#4a5568] font-mono">
              Greater Delhi Area, India
            </span>
          </SlideIn>

          {/* Name — massive, line-by-line slide reveal */}
          <h1 className="mb-6">
            <span className="block overflow-hidden">
              <SlideIn as="span" direction="up" delay={0.1} distance={50} className="block heading-display text-[#f0f4f8]">
                Rajesh
              </SlideIn>
            </span>
            <span className="block overflow-hidden">
              <SlideIn as="span" direction="up" delay={0.22} distance={50} className="block heading-display text-gradient">
                Gandhar.
              </SlideIn>
            </span>
          </h1>

          {/* Accent divider */}
          <SlideIn direction="right" delay={0.34} distance={60}>
            <div className="w-16 h-0.5 bg-gradient-to-r from-[#a8ff3e] to-[#39ff8e] rounded-full mb-8" />
          </SlideIn>

          {/* Tagline */}
          <SlideIn as="p" direction="up" delay={0.4} className="text-xl md:text-2xl lg:text-[1.75rem] font-[family-name:var(--font-display)] font-medium text-[#8b95a1] leading-snug mb-6 max-w-2xl tracking-tight">
            I build commerce systems{" "}
            <br className="hidden sm:block" />
            <span className="text-[#f0f4f8]">that actually ship.</span>
          </SlideIn>

          {/* Description */}
          <SlideIn as="p" direction="up" delay={0.48} className="body-lg text-[#4a5568] max-w-xl mb-12 leading-relaxed">
            Specializing in eCommerce platforms, marketplace systems, and
            full-stack product engineering — from product catalog to checkout.
          </SlideIn>

          {/* CTAs — magnetic hover */}
          <SlideIn as="div" direction="up" delay={0.56} className="flex flex-wrap items-center gap-4 mb-10">
            <MagneticWrap>
              <Button variant="primary" size="lg" asChild>
                <Link href="/projects">View Projects</Link>
              </Button>
            </MagneticWrap>
            <MagneticWrap>
              <Button variant="secondary" size="lg" asChild>
                <Link href="/engineering">Commerce Engineering</Link>
              </Button>
            </MagneticWrap>
            <MagneticWrap>
              <Button variant="ghost" size="lg" asChild>
                <Link href="/contact">Let&apos;s Talk</Link>
              </Button>
            </MagneticWrap>
          </SlideIn>

          {/* Social links */}
          <SlideIn as="div" direction="up" delay={0.64} className="flex items-center gap-5">
            <a
              href="https://github.com/RajeshGandhar"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-[#4a5568] hover:text-[#a8ff3e] transition-colors duration-150"
              aria-label="GitHub Profile"
            >
              <FaGithub size={16} />
              <span>GitHub</span>
            </a>
            <span className="w-1 h-1 rounded-full bg-[#4a5568]" />
            <a
              href="https://www.linkedin.com/in/rajesh-gandhar-405463274/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-[#4a5568] hover:text-[#a8ff3e] transition-colors duration-150"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin size={16} />
              <span>LinkedIn</span>
            </a>
          </SlideIn>
        </div>

        {/* Commerce Stack CTA — right side on desktop */}
        <FadeIn
          delay={0.7}
          className="hidden lg:block absolute right-8 top-1/2 -translate-y-1/2 w-56"
        >
          <Link
            href="/engineering/commerce-stack"
            className="group block glass rounded-xl p-5 hover:border-[rgba(168,255,62,0.2)] transition-all duration-300"
          >
            <p className="label-mono text-[10px] mb-3">Commerce Engineering</p>
            <p className="text-sm text-[#8b95a1] leading-relaxed mb-4 group-hover:text-[#f0f4f8] transition-colors">
              Explore how I design and build commerce systems.
            </p>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#a8ff3e] group-hover:gap-2.5 transition-all">
              Explore Commerce Stack <ArrowRight size={12} />
            </span>
          </Link>
        </FadeIn>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#4a5568]">
        <span className="text-xs font-mono">scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-[#4a5568] to-transparent" />
      </div>
    </section>
  );
}
