"use client";

import { useState, useEffect, useCallback } from "react";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { DataTable, Column } from "@/components/admin/data-table";
import { ConfirmModal } from "@/components/admin/confirm-modal";
import { StatusBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ToastContainer, useToast } from "@/components/admin/toast";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2, Star } from "lucide-react";
import type { ProjectStatus } from "@/types";

interface ProjectRow {
  id: string;
  slug: string;
  title: string;
  category: string;
  status: ProjectStatus;
  featured: boolean;
  technologies: string[];
  updatedAt: string;
}

const COLUMNS: Column<ProjectRow>[] = [
  {
    key: "title",
    label: "Title",
    render: (_, row) => (
      <div>
        <div className="font-medium text-[#f0f4f8] truncate">{row.title}</div>
        <div className="text-xs text-[#4a5568] font-mono">/{row.slug}</div>
      </div>
    ),
  },
  {
    key: "category",
    label: "Category",
    className: "w-40 shrink-0 hidden lg:block",
  },
  {
    key: "status",
    label: "Status",
    className: "w-36 shrink-0",
    render: (_, row) => <StatusBadge status={row.status} />,
  },
  {
    key: "featured",
    label: "Featured",
    className: "w-20 shrink-0 hidden md:block",
    render: (_, row) =>
      row.featured ? (
        <Star size={14} className="text-[#a8ff3e]" fill="#a8ff3e" />
      ) : (
        <span className="text-[#4a5568]">—</span>
      ),
  },
  {
    key: "updatedAt",
    label: "Updated",
    className: "w-28 shrink-0 hidden xl:block",
    render: (val) => (
      <span className="text-xs font-mono">
        {new Date(String(val)).toLocaleDateString("en-IN")}
      </span>
    ),
  },
];

export default function AdminProjectsPage() {
  const router = useRouter();
  const { toasts, addToast, dismiss } = useToast();
  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<ProjectRow | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchProjects = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/v1/admin/projects");
      if (!res.ok) throw new Error("Failed to fetch");
      const json = await res.json();
      setProjects(json.data || []);
    } catch {
      addToast("Failed to load projects. Is the database connected?", "error");
    } finally {
      setIsLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/v1/admin/projects/${deleteTarget.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed");
      addToast(`"${deleteTarget.title}" deleted.`);
      setDeleteTarget(null);
      fetchProjects();
    } catch {
      addToast("Failed to delete project.", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <AdminPageHeader
        title="Projects"
        description="Manage your portfolio projects and case studies."
        actions={
          <Button variant="primary" size="sm" onClick={() => router.push("/admin/projects/new")}>
            <Plus size={14} /> New Project
          </Button>
        }
      />

      <DataTable
        columns={COLUMNS}
        data={projects}
        isLoading={isLoading}
        emptyMessage="No projects yet. Create your first project."
        onRowClick={(row) => router.push(`/admin/projects/${row.id}`)}
        actions={(row) => (
          <>
            <button
              onClick={() => router.push(`/admin/projects/${row.id}`)}
              className="p-1.5 rounded-lg text-[#4a5568] hover:text-[#a8ff3e] hover:bg-[rgba(168,255,62,0.08)] transition-all"
              aria-label={`Edit ${row.title}`}
            >
              <Pencil size={13} />
            </button>
            <button
              onClick={() => setDeleteTarget(row)}
              className="p-1.5 rounded-lg text-[#4a5568] hover:text-[#ef4444] hover:bg-[rgba(239,68,68,0.08)] transition-all"
              aria-label={`Delete ${row.title}`}
            >
              <Trash2 size={13} />
            </button>
          </>
        )}
      />

      <ConfirmModal
        isOpen={!!deleteTarget}
        title="Delete project?"
        description={`This will permanently delete "${deleteTarget?.title}". This cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        isLoading={isDeleting}
      />

      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
