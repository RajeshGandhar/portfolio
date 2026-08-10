import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import { navLinks, site } from "../data/site";
import Container from "./Container";
import OverlayMenu from "./OverlayMenu";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -16, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.45 }}
        className={`fixed left-0 right-0 top-0 z-50 transition-colors ${
          scrolled ? "glass border-b border-white/10 py-3" : "border-b border-transparent py-5"
        }`}
      >
        <Container className="flex items-center justify-between gap-4">
          <a
            href="#home"
            className="text-lg font-semibold tracking-tight text-white"
            style={{ fontFamily: "var(--font-display)" }}
          >
            {site.name.split(" ")[0]}
            <span className="text-cyan-300">.</span>
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {navLinks.slice(1).map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className="rounded-lg px-3 py-2 text-sm font-medium text-white/75 transition hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={site.primaryCta.href}
              className="hidden rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/20 sm:inline-flex"
            >
              {site.primaryCta.label}
            </a>
            <button
              type="button"
              className="inline-flex rounded-lg p-2 text-white md:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((v) => !v)}
            >
              <HiOutlineMenuAlt3 className="h-7 w-7" />
              <span className="sr-only">Open menu</span>
            </button>
          </div>
        </Container>
      </motion.header>

      <OverlayMenu
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={navLinks}
      />
    </>
  );
}
