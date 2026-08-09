"use client";

import { useState, useEffect, useCallback } from "react";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { DataTable, Column } from "@/components/admin/data-table";
import { ConfirmModal } from "@/components/admin/confirm-modal";
import { Button } from "@/components/ui/button";
import { ToastContainer, useToast } from "@/components/admin/toast";
import { useRouter } from "next/navigation";
import { Plus, Pencil, Trash2 } from "lucide-react";

interface ExperienceRow {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string | null;
  isCurrent: boolean;
  location: string | null;
}

const COLUMNS: Column<ExperienceRow>[] = [
  {
    key: "role",
    label: "Role",
    render: (_, row) => (
      <div>
        <div className="font-medium text-[#f0f4f8]">{row.role}</div>
        <div className="text-xs text-[#a8ff3e]">{row.company}</div>
      </div>
    ),
  },
  {
    key: "startDate",
    label: "Period",
    className: "w-48 shrink-0 hidden md:block",
    render: (_, row) => (
      <span className="text-xs font-mono">
        {new Date(row.startDate).toLocaleDateString("en-IN", { month: "short", year: "numeric" })}
        {" — "}
        {row.isCurrent ? (
          <span className="text-[#a8ff3e]">Present</span>
        ) : row.endDate ? (
          new Date(row.endDate).toLocaleDateString("en-IN", { month: "short", year: "numeric" })
        ) : "—"}
      </span>
    ),
  },
  {
    key: "location",
    label: "Location",
    className: "w-40 shrink-0 hidden lg:block",
    render: (val) => <span className="text-xs text-[#4a5568]">{String(val || "—")}</span>,
  },
];

export default function AdminExperiencePage() {
  const router = useRouter();
  const { toasts, addToast, dismiss } = useToast();
  const [items, setItems] = useState<ExperienceRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<ExperienceRow | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchItems = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/v1/admin/experience");
      if (!res.ok) throw new Error("Failed");
      const json = await res.json();
      setItems(json.data || []);
    } catch {
      addToast("Failed to load experience. Is the database connected?", "error");
    } finally {
      setIsLoading(false);
    }
  }, [addToast]);

  useEffect(() => { fetchItems(); }, [fetchItems]);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await fetch(`/api/v1/admin/experience/${deleteTarget.id}`, { method: "DELETE" });
      addToast("Experience entry deleted.");
      setDeleteTarget(null);
      fetchItems();
    } catch {
      addToast("Failed to delete.", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <AdminPageHeader
        title="Experience"
        description="Manage your work history and roles."
        actions={
          <Button variant="primary" size="sm" onClick={() => router.push("/admin/experience/new")}>
            <Plus size={14} /> Add Experience
          </Button>
        }
      />

      <DataTable
        columns={COLUMNS}
        data={items}
        isLoading={isLoading}
        emptyMessage="No experience entries yet."
        onRowClick={(row) => router.push(`/admin/experience/${row.id}`)}
        actions={(row) => (
          <>
            <button onClick={() => router.push(`/admin/experience/${row.id}`)} className="p-1.5 rounded-lg text-[#4a5568] hover:text-[#a8ff3e] hover:bg-[rgba(168,255,62,0.08)] transition-all" aria-label="Edit">
              <Pencil size={13} />
            </button>
            <button onClick={() => setDeleteTarget(row)} className="p-1.5 rounded-lg text-[#4a5568] hover:text-[#ef4444] hover:bg-[rgba(239,68,68,0.08)] transition-all" aria-label="Delete">
              <Trash2 size={13} />
            </button>
          </>
        )}
      />

      <ConfirmModal
        isOpen={!!deleteTarget}
        title="Delete experience entry?"
        description={`Delete "${deleteTarget?.role} at ${deleteTarget?.company}"? This cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        isLoading={isDeleting}
      />
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
