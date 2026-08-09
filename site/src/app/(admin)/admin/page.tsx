"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface DashboardStats {
  projects: { total: number; completed: number; inDev: number; planned: number };
  experience: { total: number };
  skills: { total: number };
  blog: { total: number; drafts: number };
  contacts: { total: number; unread: number };
}

const QUICK_ACTIONS = [
  { href: "/admin/projects/new", label: "Add Project", icon: "+" },
  { href: "/admin/experience/new", label: "Add Experience", icon: "+" },
  { href: "/admin/writing/new", label: "Write Article", icon: "✎" },
  { href: "/admin/contacts", label: "View Messages", icon: "✉" },
];

const ADMIN_SECTIONS = [
  { href: "/admin/projects", label: "Projects", description: "Manage portfolio projects" },
  { href: "/admin/experience", label: "Experience", description: "Work history and roles" },
  { href: "/admin/skills", label: "Skills", description: "Tech stack and capabilities" },
  { href: "/admin/writing", label: "Writing", description: "Blog posts and articles" },
  { href: "/admin/contacts", label: "Messages", description: "Contact form submissions" },
  { href: "/admin/media", label: "Media", description: "Images and file library" },
  { href: "/admin/settings", label: "Settings", description: "Site configuration" },
];

export default function AdminDashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [dbConnected, setDbConnected] = useState<boolean | null>(null);

  useEffect(() => {
    fetch("/api/v1/admin/dashboard")
      .then((r) => r.json())
      .then((json) => {
        if (json.data) {
          setStats(json.data);
          setDbConnected(true);
        } else {
          setDbConnected(false);
        }
      })
      .catch(() => setDbConnected(false));
  }, []);

  const stat = (val: number | undefined) =>
    dbConnected && val !== undefined ? String(val) : "—";

  const STAT_CARDS = [
    {
      label: "Projects",
      value: stat(stats?.projects.total),
      sub: stats
        ? `${stats.projects.completed} completed · ${stats.projects.inDev} in dev`
        : "Connect DB to load",
    },
    {
      label: "Blog Posts",
      value: stat(stats?.blog.total),
      sub: stats ? `${stats.blog.drafts} drafts` : "Connect DB to load",
    },
    {
      label: "Messages",
      value: stat(stats?.contacts.total),
      sub: stats
        ? stats.contacts.unread > 0
          ? `${stats.contacts.unread} unread`
          : "All read"
        : "Connect DB to load",
      highlight: (stats?.contacts.unread ?? 0) > 0,
    },
    {
      label: "Skills",
      value: stat(stats?.skills.total),
      sub: stats ? `${stats.experience.total} roles` : "Connect DB to load",
    },
  ];

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="mb-8">
        <p className="label-mono mb-1">Admin</p>
        <h1 className="heading-md text-[#f0f4f8]">Dashboard</h1>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
        {STAT_CARDS.map((s) => (
          <div key={s.label} className="glass rounded-xl p-4">
            <p className="text-xs font-mono text-[#4a5568] mb-1">{s.label}</p>
            <p className={`text-2xl font-semibold ${s.highlight ? "text-[#a8ff3e]" : "text-[#f0f4f8]"}`}>
              {dbConnected === null ? (
                <span className="inline-block w-8 h-6 bg-[rgba(255,255,255,0.04)] rounded animate-pulse align-middle" />
              ) : (
                s.value
              )}
            </p>
            <p className="text-xs text-[#4a5568] mt-1">{s.sub}</p>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="mb-8">
        <p className="label-mono mb-4">Quick Actions</p>
        <div className="flex flex-wrap gap-3">
          {QUICK_ACTIONS.map((action) => (
            <Button key={action.href} variant="secondary" size="sm" asChild>
              <Link href={action.href}>
                <span className="text-[#a8ff3e]">{action.icon}</span>
                {action.label}
              </Link>
            </Button>
          ))}
        </div>
      </div>

      {/* Section links */}
      <div>
        <p className="label-mono mb-4">Manage</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {ADMIN_SECTIONS.map((section) => (
            <Link
              key={section.href}
              href={section.href}
              className="glass rounded-xl p-4 hover:border-[rgba(168,255,62,0.2)] transition-all duration-150 group"
            >
              <p className="text-sm font-semibold text-[#f0f4f8] group-hover:text-[#a8ff3e] transition-colors mb-1">
                {section.label}
              </p>
              <p className="text-xs text-[#4a5568]">{section.description}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* DB status notice */}
      {dbConnected === false && (
        <div className="mt-8 p-4 rounded-xl border border-[rgba(245,158,11,0.2)] bg-[rgba(245,158,11,0.04)]">
          <p className="text-sm text-[#f59e0b] font-medium mb-1">Database not connected</p>
          <p className="text-xs text-[#8b95a1]">
            Add <code className="font-mono text-[#a8ff3e]">DATABASE_URL</code> to your environment
            variables and run{" "}
            <code className="font-mono text-[#a8ff3e]">npx prisma db push</code> to create the
            schema. Live stats will appear automatically.
          </p>
        </div>
      )}

      {dbConnected === true && (
        <div className="mt-8 p-4 rounded-xl border border-[rgba(168,255,62,0.1)] bg-[rgba(168,255,62,0.03)]">
          <p className="text-xs text-[#a8ff3e] font-mono">● Database connected</p>
        </div>
      )}
    </div>
  );
}
