"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ProjectForm } from "@/components/admin/project-form";
import { ToastContainer, useToast } from "@/components/admin/toast";
import type { ProjectFormData } from "@/lib/validations";

export default function NewProjectPage() {
  const router = useRouter();
  const { toasts, addToast, dismiss } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: ProjectFormData) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/v1/admin/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to create");
      addToast("Project created successfully!");
      setTimeout(() => router.push("/admin/projects"), 1000);
    } catch (err: unknown) {
      addToast(err instanceof Error ? err.message : "Failed to create project.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <AdminPageHeader
        title="New Project"
        description="Add a new project to your portfolio."
        backHref="/admin/projects"
      />
      <ProjectForm onSubmit={handleSubmit} isSubmitting={isSubmitting} submitLabel="Create Project" />
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
