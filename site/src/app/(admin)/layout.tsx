import React from "react";
import { AdminSessionKeeper } from "@/components/admin/session-keeper";

// Admin layout — no public Navbar/Footer
// Auth check is handled by proxy
export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#080b0f]">
      {/* Renders nothing; keeps the 15-minute access token alive. */}
      <AdminSessionKeeper />
      {/* Admin sidebar + content */}
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <aside className="w-56 border-r border-[rgba(255,255,255,0.06)] flex flex-col p-4 shrink-0 hidden md:flex">
          <div className="flex items-center gap-2 mb-8 px-2 pt-2">
            <span className="w-7 h-7 rounded-lg bg-[#a8ff3e] flex items-center justify-center text-[#080b0f] font-bold text-sm">
              R
            </span>
            <span className="text-sm font-semibold text-[#f0f4f8]">Admin</span>
          </div>

          <nav className="space-y-1 flex-1" aria-label="Admin navigation">
            {[
              { href: "/admin", label: "Dashboard" },
              { href: "/admin/projects", label: "Projects" },
              { href: "/admin/experience", label: "Experience" },
              { href: "/admin/skills", label: "Skills" },
              { href: "/admin/writing", label: "Writing" },
              { href: "/admin/contacts", label: "Messages" },
              { href: "/admin/media", label: "Media" },
              { href: "/admin/settings", label: "Settings" },
            ].map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="block px-3 py-2 rounded-lg text-sm text-[#8b95a1] hover:text-[#f0f4f8] hover:bg-[rgba(255,255,255,0.04)] transition-all duration-150"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="border-t border-[rgba(255,255,255,0.06)] pt-4">
            <a
              href="/"
              className="block px-3 py-2 rounded-lg text-xs text-[#4a5568] hover:text-[#8b95a1] transition-colors"
              target="_blank"
            >
              ↗ View Site
            </a>
            <form action="/api/auth/logout" method="POST">
              <button
                type="submit"
                className="w-full text-left px-3 py-2 rounded-lg text-xs text-[#4a5568] hover:text-[#ef4444] transition-colors"
              >
                Sign out
              </button>
            </form>
          </div>
        </aside>

        {/* Main content */}
        <main className="flex-1 overflow-auto">{children}</main>
      </div>
    </div>
  );
}
