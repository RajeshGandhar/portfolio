"use client";

import { useState, useEffect, useCallback } from "react";
import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ConfirmModal } from "@/components/admin/confirm-modal";
import { Button } from "@/components/ui/button";
import { ToastContainer, useToast } from "@/components/admin/toast";
import { FormField, inputClass, selectClass } from "@/components/admin/form-field";
import { skillSchema, type SkillFormData } from "@/lib/validations";
import { Plus, Pencil, Trash2, X, Check } from "lucide-react";

interface SkillRow {
  id: string;
  name: string;
  category: string;
  level: string;
  featured: boolean;
  sortOrder: number;
  logoUrl?: string | null;
}

const CATEGORY_LABELS: Record<string, string> = {
  FRONTEND: "Frontend",
  BACKEND: "Backend",
  DATABASE: "Database",
  CLOUD: "Cloud",
  DEVOPS: "DevOps",
  AI: "AI / ML",
  COMMERCE: "Commerce",
  TOOLS: "Tools",
  OTHER: "Other",
};

const LEVEL_LABELS: Record<string, string> = {
  PRIMARY: "Primary",
  ADVANCED: "Advanced",
  WORKING_KNOWLEDGE: "Working Knowledge",
  EXPLORING: "Exploring",
};

const LEVEL_COLORS: Record<string, string> = {
  PRIMARY: "text-[#a8ff3e]",
  ADVANCED: "text-[#60a5fa]",
  WORKING_KNOWLEDGE: "text-[#f59e0b]",
  EXPLORING: "text-[#4a5568]",
};

const CATEGORIES = Object.keys(CATEGORY_LABELS);
const grouped = (skills: SkillRow[]) => {
  const map: Record<string, SkillRow[]> = {};
  for (const s of skills) {
    if (!map[s.category]) map[s.category] = [];
    map[s.category].push(s);
  }
  return map;
};

function SkillForm({
  defaultValues,
  onSubmit,
  onCancel,
  isSubmitting,
  submitLabel,
}: {
  defaultValues?: Partial<SkillFormData>;
  onSubmit: (data: SkillFormData) => Promise<void>;
  onCancel: () => void;
  isSubmitting?: boolean;
  submitLabel?: string;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SkillFormData>({
    resolver: zodResolver(skillSchema) as Resolver<SkillFormData>,
    defaultValues: {
      featured: false,
      sortOrder: 0,
      level: "WORKING_KNOWLEDGE",
      category: "TOOLS",
      ...defaultValues,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="glass rounded-2xl p-5 space-y-4">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <FormField label="Name" required error={errors.name?.message}>
          <input {...register("name")} placeholder="e.g. React" className={inputClass} />
        </FormField>
        <FormField label="Category" required error={errors.category?.message}>
          <select {...register("category")} className={selectClass}>
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>{CATEGORY_LABELS[c]}</option>
            ))}
          </select>
        </FormField>
        <FormField label="Level" required error={errors.level?.message}>
          <select {...register("level")} className={selectClass}>
            <option value="PRIMARY">Primary</option>
            <option value="ADVANCED">Advanced</option>
            <option value="WORKING_KNOWLEDGE">Working Knowledge</option>
            <option value="EXPLORING">Exploring</option>
          </select>
        </FormField>
        <FormField label="Sort Order">
          <input
            {...register("sortOrder", { valueAsNumber: true })}
            type="number"
            className={inputClass}
          />
        </FormField>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <FormField label="Logo URL" hint="Optional icon/SVG URL">
          <input {...register("logoUrl")} placeholder="https://…" className={inputClass} />
        </FormField>
        <div className="flex items-end pb-0.5">
          <div className="flex items-center gap-2 mt-5">
            <input
              type="checkbox"
              {...register("featured")}
              id="skillFeatured"
              className="w-4 h-4 accent-[#a8ff3e]"
            />
            <label htmlFor="skillFeatured" className="text-sm text-[#8b95a1]">Featured</label>
          </div>
        </div>
      </div>
      <div className="flex items-center gap-2 justify-end pt-1">
        <Button type="button" variant="ghost" size="sm" onClick={onCancel}>
          <X size={13} /> Cancel
        </Button>
        <Button type="submit" variant="primary" size="sm" disabled={isSubmitting}>
          <Check size={13} /> {isSubmitting ? "Saving…" : (submitLabel || "Save")}
        </Button>
      </div>
    </form>
  );
}

export default function AdminSkillsPage() {
  const { toasts, addToast, dismiss } = useToast();
  const [skills, setSkills] = useState<SkillRow[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showAddForm, setShowAddForm] = useState(false);
  const [editTarget, setEditTarget] = useState<SkillRow | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<SkillRow | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const fetchSkills = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/v1/admin/skills");
      if (!res.ok) throw new Error("Failed");
      const json = await res.json();
      setSkills(json.data || []);
    } catch {
      addToast("Failed to load skills. Is the database connected?", "error");
    } finally {
      setIsLoading(false);
    }
  }, [addToast]);

  useEffect(() => { fetchSkills(); }, [fetchSkills]);

  const handleAdd = async (data: SkillFormData) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/v1/admin/skills", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed");
      addToast("Skill added!");
      setShowAddForm(false);
      fetchSkills();
    } catch (err: unknown) {
      addToast(err instanceof Error ? err.message : "Failed to add skill.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEdit = async (data: SkillFormData) => {
    if (!editTarget) return;
    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/v1/admin/skills/${editTarget.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed");
      addToast("Skill updated!");
      setEditTarget(null);
      fetchSkills();
    } catch (err: unknown) {
      addToast(err instanceof Error ? err.message : "Failed to update skill.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    try {
      await fetch(`/api/v1/admin/skills/${deleteTarget.id}`, { method: "DELETE" });
      addToast("Skill deleted.");
      setDeleteTarget(null);
      fetchSkills();
    } catch {
      addToast("Failed to delete skill.", "error");
    } finally {
      setIsDeleting(false);
    }
  };

  const groupedSkills = grouped(skills);

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <AdminPageHeader
        title="Skills"
        description="Manage your technical skill stack."
        actions={
          !showAddForm && (
            <Button variant="primary" size="sm" onClick={() => { setShowAddForm(true); setEditTarget(null); }}>
              <Plus size={14} /> Add Skill
            </Button>
          )
        }
      />

      {showAddForm && (
        <div className="mb-6">
          <SkillForm
            onSubmit={handleAdd}
            onCancel={() => setShowAddForm(false)}
            isSubmitting={isSubmitting}
            submitLabel="Add Skill"
          />
        </div>
      )}

      {isLoading ? (
        <div className="space-y-3">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-14 bg-[rgba(255,255,255,0.02)] rounded-2xl animate-pulse" />
          ))}
        </div>
      ) : skills.length === 0 ? (
        <div className="text-center py-16 text-[#4a5568]">
          <p className="text-sm">No skills yet. Add your first skill above.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {CATEGORIES.filter((cat) => groupedSkills[cat]?.length).map((cat) => (
            <div key={cat}>
              <h3 className="text-xs font-mono text-[#4a5568] uppercase tracking-widest mb-2 px-1">
                {CATEGORY_LABELS[cat]}
              </h3>
              <div className="glass rounded-2xl overflow-hidden divide-y divide-[rgba(255,255,255,0.04)]">
                {groupedSkills[cat].map((skill) => (
                  <div key={skill.id}>
                    {editTarget?.id === skill.id ? (
                      <div className="p-3">
                        <SkillForm
                          defaultValues={{
                            name: skill.name,
                            category: skill.category as SkillFormData["category"],
                            level: skill.level as SkillFormData["level"],
                            featured: skill.featured,
                            sortOrder: skill.sortOrder,
                            logoUrl: skill.logoUrl ?? undefined,
                          }}
                          onSubmit={handleEdit}
                          onCancel={() => setEditTarget(null)}
                          isSubmitting={isSubmitting}
                          submitLabel="Save Changes"
                        />
                      </div>
                    ) : (
                      <div className="flex items-center gap-3 px-4 py-3 hover:bg-[rgba(255,255,255,0.02)] transition-colors group">
                        <div className="flex-1 min-w-0">
                          <span className="text-sm text-[#f0f4f8] font-medium">{skill.name}</span>
                          {skill.featured && (
                            <span className="ml-2 text-[10px] font-mono text-[#a8ff3e] border border-[rgba(168,255,62,0.3)] rounded px-1 py-0.5">
                              featured
                            </span>
                          )}
                        </div>
                        <span className={`text-xs font-mono ${LEVEL_COLORS[skill.level] || "text-[#4a5568]"}`}>
                          {LEVEL_LABELS[skill.level] || skill.level}
                        </span>
                        <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                          <button
                            onClick={() => { setEditTarget(skill); setShowAddForm(false); }}
                            className="p-1.5 rounded-lg text-[#4a5568] hover:text-[#a8ff3e] hover:bg-[rgba(168,255,62,0.08)] transition-all"
                            aria-label={`Edit ${skill.name}`}
                          >
                            <Pencil size={13} />
                          </button>
                          <button
                            onClick={() => setDeleteTarget(skill)}
                            className="p-1.5 rounded-lg text-[#4a5568] hover:text-[#ef4444] hover:bg-[rgba(239,68,68,0.08)] transition-all"
                            aria-label={`Delete ${skill.name}`}
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}

      <ConfirmModal
        isOpen={!!deleteTarget}
        title="Delete skill?"
        description={`Remove "${deleteTarget?.name}" from your skill stack? This cannot be undone.`}
        onConfirm={handleDelete}
        onCancel={() => setDeleteTarget(null)}
        isLoading={isDeleting}
      />
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
