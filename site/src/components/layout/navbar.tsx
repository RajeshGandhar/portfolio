"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { MagneticWrap } from "@/components/ui/animate";

// Primary navigation is ordered by what a recruiter needs, not by
// what exists. Writing moved to the footer until there is an article
// to read — a navbar slot promising twelve unwritten posts cost more
// than it returned, and Resume was buried in the footer instead.
const NAV_LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/engineering", label: "Engineering" },
  { href: "/experience", label: "Experience" },
  { href: "/resume", label: "Resume" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
          scrolled
            ? "bg-[rgba(8,11,15,0.9)] backdrop-blur-xl border-b border-[rgba(255,255,255,0.06)]"
            : "bg-transparent"
        )}
      >
        <div className="container-site">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link
              href="/"
              className="flex items-center gap-2 group"
              aria-label="Rajesh Gandhar — Home"
            >
              <span className="w-7 h-7 rounded-lg bg-[#a8ff3e] flex items-center justify-center text-[#080b0f] font-bold text-sm transition-all duration-200 group-hover:shadow-[0_0_20px_rgba(168,255,62,0.5)]">
                R
              </span>
              <span className="font-semibold text-[#f0f4f8] text-sm hidden sm:block">
                Rajesh Gandhar
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "px-3 py-1.5 rounded-lg text-sm transition-all duration-150",
                    pathname === link.href || pathname.startsWith(link.href + "/")
                      ? "text-[#a8ff3e] bg-[rgba(168,255,62,0.08)]"
                      : "text-[#8b95a1] hover:text-[#f0f4f8] hover:bg-[rgba(255,255,255,0.04)]"
                  )}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Desktop CTA */}
            <div className="hidden md:flex items-center gap-3">
              <MagneticWrap>
                <Button variant="secondary" size="sm" asChild>
                  <Link href="/contact">Let&apos;s Talk</Link>
                </Button>
              </MagneticWrap>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden p-2 rounded-lg text-[#8b95a1] hover:text-[#f0f4f8] hover:bg-[rgba(255,255,255,0.04)] transition-all"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <div className="w-5 h-4 flex flex-col justify-between">
                <span
                  className={cn(
                    "block h-px bg-current transition-all duration-300 origin-center",
                    menuOpen ? "rotate-45 translate-y-[7.5px]" : ""
                  )}
                />
                <span
                  className={cn(
                    "block h-px bg-current transition-all duration-300",
                    menuOpen ? "opacity-0 scale-x-0" : ""
                  )}
                />
                <span
                  className={cn(
                    "block h-px bg-current transition-all duration-300 origin-center",
                    menuOpen ? "-rotate-45 -translate-y-[7.5px]" : ""
                  )}
                />
              </div>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <div
        className={cn(
          "fixed inset-0 z-40 md:hidden transition-all duration-300",
          menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        aria-hidden={!menuOpen}
      >
        <div
          className="absolute inset-0 bg-[rgba(8,11,15,0.95)] backdrop-blur-xl"
          onClick={() => setMenuOpen(false)}
        />
        <nav
          className="absolute top-16 left-0 right-0 p-6 flex flex-col gap-2"
          aria-label="Mobile navigation"
        >
          {NAV_LINKS.map((link, i) => (
            <Link
              key={link.href}
              href={link.href}
              style={{ transitionDelay: menuOpen ? `${i * 40}ms` : "0ms" }}
              className={cn(
                "px-4 py-3 rounded-xl text-lg font-medium transition-all duration-300",
                menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4",
                pathname === link.href
                  ? "text-[#a8ff3e] bg-[rgba(168,255,62,0.08)]"
                  : "text-[#f0f4f8] hover:bg-[rgba(255,255,255,0.04)]"
              )}
            >
              {link.label}
            </Link>
          ))}
          <div className="mt-4 pt-4 border-t border-[rgba(255,255,255,0.06)]">
            <Button variant="primary" size="lg" className="w-full" asChild>
              <Link href="/contact">Let&apos;s Talk</Link>
            </Button>
          </div>
        </nav>
      </div>
    </>
  );
}
