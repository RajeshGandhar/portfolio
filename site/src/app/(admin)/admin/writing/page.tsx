"use client";

import { useState, useEffect, useCallback } from "react";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { DataTable, Column } from "@/components/admin/data-table";
import { ConfirmModal } from "@/components/admin/confirm-modal";
import { Button } from "@/components/ui/button";
import { ToastContainer, useToast } from "@/components/admin/toast";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2 } from "lucide-react";

interface PostRow {
  id: string;
  slug: string;
  title: string;
  category: string | null;
  status: string;
  tags: string[];
  readingTime: number | null;
  publishedAt: string | null;
  updatedAt: string;
}

const STATUS_COLORS: Record<string, string> = {
  PUBLISHED: "text-[#a8ff3e]",
  DRAFT: "text-[#4a5568]",
  SCHEDULED: "text-[#f59e0b]",
  ARCHIVED: "text-[#ef4444]",
};

const COLUMNS: Column<PostRow>[] = [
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
    key: "status",
    label: "Status",
    className: "w-28 shrink-0",
    render: (_, row) => (
      <span className={`text-xs font-mono ${STATUS_COLORS[row.status] || "text-[#4a5568]"}`}>
        {row.status.charAt(0) + row.status.slice(1).toLowerCase()}
      </span>
    ),
  },
  {
    key: "category",
    label: "Category",
    className: "w-32 shrink-0 hidden lg:block",
    render: (val) => <span className="text-xs text-[#4a5568]">{String(val || "—")}</span>,
  },
  {
    key: "readingTime",
    label: "Read",
    className: "w-20 shrink-0 hidden md:block",
    render: (val) => (
      <span className="text-xs text-[#4a5568]">{val ? `${val} min` : "—"}</span>
    ),
  },
  {
    key: "publishedAt",
    label: "Published",
    className: "w-28 shrink-0 hidden xl:block",
    render: (val) => (
      <span className="text-xs font-mono">
        {val ? new Date(String(val)).toLocaleDateString("en-IN") : "—"}
      </span>
    ),
  },
];

const STATUS_FILTERS = ["ALL", "PUBLISHED", "DRAFT", "SCHEDULED", "ARCHIVED"];

export default function AdminWritingPage() {
  const router = useRouter();
  const { toasts, addToast, dismiss } = useToast();
  const [posts, setPosts] = useState<PostRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [deleteTarget, setDeleteTarget] = useState<PostRow | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchPosts = useCallback(async () => {
    setIsLoading(true);
    try {
      const params = statusFilter !== "ALL" ? `?status=${statusFilter}` : "";
      const res = await fetch(`/api/v1/admin/writing${params}`);
      if (!res.ok) throw new Error("Failed");
      const json = await res.json();
      setPosts(json.data || []);
    } catch {
      addToast("Failed to load posts. Is the database connected?", "error");
    } finally {
      setIsLoading(false);
    }
  }, [addToast, statusFilter]);

  useEffect(() => { fetchPosts(); }, [fetchPosts]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      const res = await fetch(`/api/v1/admin/writing/${deleteTarget.id}`, { method: "DELETE" });
      if (!res.ok) throw new Error("Failed");
      addToast(`"${deleteTarget.title}" deleted.`);
      setDeleteTarget(null);
      fetchPosts();
    } catch {
      addToast("Failed to delete post.", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <AdminPageHeader
        title="Writing"
        description="Manage your blog posts and articles."
        actions={
          <Button variant="primary" size="sm" onClick={() => router.push("/admin/writing/new")}>
            <Plus size={14} /> New Post
          </Button>
        }
      />

      {/* Status filter tabs */}
      <div className="flex gap-1 mb-4 p-1 bg-[rgba(255,255,255,0.03)] rounded-xl w-fit">
        {STATUS_FILTERS.map((s) => (
          <button
            key={s}
            onClick={() => setStatusFilter(s)}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              statusFilter === s
                ? "bg-[rgba(168,255,62,0.12)] text-[#a8ff3e]"
                : "text-[#4a5568] hover:text-[#8b95a1]"
            }`}
          >
            {s.charAt(0) + s.slice(1).toLowerCase()}
          </button>
        ))}
      </div>

      <DataTable
        columns={COLUMNS}
        data={posts}
        isLoading={isLoading}
        emptyMessage="No posts yet. Write your first article."
        onRowClick={(row) => router.push(`/admin/writing/${row.id}`)}
        actions={(row) => (
          <>
            <button
              onClick={() => router.push(`/admin/writing/${row.id}`)}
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
        title="Delete post?"
        description={`This will permanently delete "${deleteTarget?.title}". This cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        isLoading={isDeleting}
      />
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
