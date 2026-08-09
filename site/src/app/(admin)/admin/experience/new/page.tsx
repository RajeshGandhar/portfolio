"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ExperienceForm } from "@/components/admin/experience-form";
import { ToastContainer, useToast } from "@/components/admin/toast";
import type { ExperienceFormData } from "@/lib/validations";

export default function NewExperiencePage() {
  const router = useRouter();
  const { toasts, addToast, dismiss } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: ExperienceFormData) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/v1/admin/experience", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to create");
      addToast("Experience entry created!");
      setTimeout(() => router.push("/admin/experience"), 1000);
    } catch (err: unknown) {
      addToast(err instanceof Error ? err.message : "Failed to create entry.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <AdminPageHeader
        title="Add Experience"
        description="Add a new role to your work history."
        backHref="/admin/experience"
      />
      <ExperienceForm
        onSubmit={handleSubmit}
        isSubmitting={isSubmitting}
        submitLabel="Create Entry"
      />
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
