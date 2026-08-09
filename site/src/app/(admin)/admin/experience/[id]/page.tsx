"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { ExperienceForm } from "@/components/admin/experience-form";
import { ToastContainer, useToast } from "@/components/admin/toast";
import type { ExperienceFormData } from "@/lib/validations";

interface Props {
  params: Promise<{ id: string }>;
}

export default function EditExperiencePage({ params }: Props) {
  const { id } = use(params);
  const router = useRouter();
  const { toasts, addToast, dismiss } = useToast();
  const [entry, setEntry] = useState<Partial<ExperienceFormData> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`/api/v1/admin/experience/${id}`);
        if (!res.ok) throw new Error("Not found");
        const json = await res.json();
        // Convert Date objects from API to YYYY-MM-DD strings for date inputs
        const data = json.data;
        setEntry({
          ...data,
          startDate: data.startDate ? data.startDate.slice(0, 10) : "",
          endDate: data.endDate ? data.endDate.slice(0, 10) : undefined,
        });
      } catch {
        addToast("Failed to load experience entry.", "error");
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, [id, addToast]);

  const handleSubmit = async (data: ExperienceFormData) => {
    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/v1/admin/experience/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to update");
      addToast("Experience entry saved!");
    } catch (err: unknown) {
      addToast(err instanceof Error ? err.message : "Failed to save.", "error");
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
        title="Edit Experience"
        description={entry ? `Editing: ${(entry as { role?: string; company?: string }).role} at ${(entry as { role?: string; company?: string }).company}` : ""}
        backHref="/admin/experience"
      />
      {entry && (
        <ExperienceForm
          defaultValues={entry}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          submitLabel="Save Changes"
        />
      )}
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
