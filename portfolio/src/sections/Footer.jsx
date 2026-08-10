import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import Container from "../components/Container";
import { navLinks, site } from "../data/site";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-white/10 py-12">
      <Container className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-lg font-semibold text-white" style={{ fontFamily: "var(--font-display)" }}>
            {site.name}
          </p>
          <p className="mt-1 text-sm text-white/55">{site.role}</p>
          {site.phone && (
            <p className="mt-3 text-sm text-white/55">
              <a href={`tel:${site.phone}`} className="hover:text-cyan-200">
                {site.phoneDisplay ?? site.phone}
              </a>
            </p>
          )}
          <p className="mt-4 text-xs text-white/40">
            © {year} {site.name}. All rights reserved.
          </p>
        </div>
        <nav aria-label="Footer">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/65">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={`#${l.id}`} className="transition hover:text-cyan-200">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-4 text-white/55">
            <a
              href={site.social.github}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
              aria-label="GitHub"
            >
              <FaGithub className="h-5 w-5" />
            </a>
            <a
              href={site.social.linkedin}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
              aria-label="LinkedIn"
            >
              <FaLinkedin className="h-5 w-5" />
            </a>
            <a
              href={site.social.twitter}
              target="_blank"
              rel="noreferrer"
              className="hover:text-white"
              aria-label="Twitter"
            >
              <FaTwitter className="h-5 w-5" />
            </a>
          </div>
        </nav>
      </Container>
    </footer>
  );
}
