import Link from "next/link";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";

// The footer carries everything, including the pages that are not in
// the primary navbar.
const FOOTER_LINKS = [
  { href: "/projects", label: "Projects" },
  { href: "/engineering", label: "Engineering" },
  { href: "/engineering/commerce-stack", label: "Commerce Stack" },
  { href: "/experience", label: "Experience" },
  { href: "/resume", label: "Resume" },
  { href: "/about", label: "About" },
  { href: "/roadmap", label: "Roadmap" },
  { href: "/writing", label: "Writing" },
  { href: "/contact", label: "Contact" },
];

const SOCIAL_LINKS = [
  {
    href: "https://github.com/RajeshGandhar",
    label: "GitHub",
    icon: FaGithub,
  },
  {
    href: "https://www.linkedin.com/in/rajesh-gandhar-405463274/",
    label: "LinkedIn",
    icon: FaLinkedin,
  },
  {
    href: "https://x.com/rajeshgandhar38",
    label: "X (Twitter)",
    icon: FaTwitter,
  },
];

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-[rgba(255,255,255,0.06)] bg-[#080b0f]">
      <div className="container-site py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <span className="w-7 h-7 rounded-lg bg-[#a8ff3e] flex items-center justify-center text-[#080b0f] font-bold text-sm">
                R
              </span>
              <span className="font-semibold text-[#f0f4f8] text-sm">
                Rajesh Gandhar
              </span>
            </div>
            <p className="text-sm text-[#8b95a1] leading-relaxed max-w-xs">
              Full Stack Commerce Engineer building scalable eCommerce and
              marketplace platforms.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="label-mono mb-4">Navigation</p>
            <ul className="space-y-2">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#8b95a1] hover:text-[#a8ff3e] transition-colors duration-150"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="label-mono mb-4">Connect</p>
            <div className="space-y-2 mb-4">
              <a
                href="mailto:rajeshgandhar303@gmail.com"
                className="block text-sm text-[#8b95a1] hover:text-[#a8ff3e] transition-colors duration-150"
              >
                rajeshgandhar303@gmail.com
              </a>
              <p className="text-sm text-[#4a5568]">Greater Delhi Area, India</p>
            </div>
            <div className="flex items-center gap-3">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.href}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-8 h-8 rounded-lg border border-[rgba(255,255,255,0.08)] flex items-center justify-center text-[#8b95a1] hover:text-[#a8ff3e] hover:border-[rgba(168,255,62,0.3)] transition-all duration-150"
                >
                  <social.icon size={14} />
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[rgba(255,255,255,0.06)] pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[#4a5568]">
            © {currentYear} Rajesh Gandhar. All rights reserved.
          </p>
          <p className="text-xs text-[#4a5568] font-mono">
            Full Stack Commerce Engineer · rajeshgandhar.dev
          </p>
        </div>
      </div>
    </footer>
  );
}
