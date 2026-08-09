"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ProjectForm } from "@/components/admin/project-form";
import { ToastContainer, useToast } from "@/components/admin/toast";
import type { ProjectFormData } from "@/lib/validations";

interface Props {
  params: Promise<{ id: string }>;
}

export default function EditProjectPage({ params }: Props) {
  const { id } = use(params);
  const router = useRouter();
  const { toasts, addToast, dismiss } = useToast();
  const [project, setProject] = useState<Partial<ProjectFormData> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`/api/v1/admin/projects/${id}`);
        if (!res.ok) throw new Error("Not found");
        const json = await res.json();
        setProject(json.data);
      } catch {
        addToast("Failed to load project.", "error");
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, [id, addToast]);

  const handleSubmit = async (data: ProjectFormData) => {
    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/v1/admin/projects/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to update");
      addToast("Project saved!");
    } catch (err: unknown) {
      addToast(err instanceof Error ? err.message : "Failed to save project.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="p-6 max-w-4xl mx-auto">
        <div className="h-6 w-40 bg-[rgba(255,255,255,0.04)] rounded animate-pulse mb-8" />
        <div className="space-y-4">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-32 bg-[rgba(255,255,255,0.02)] rounded-2xl animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <AdminPageHeader
        title="Edit Project"
        description={project ? `Editing: ${(project as { title?: string }).title}` : ""}
        backHref="/admin/projects"
      />
      {project && (
        <ProjectForm
          defaultValues={project}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          submitLabel="Save Changes"
        />
      )}
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
