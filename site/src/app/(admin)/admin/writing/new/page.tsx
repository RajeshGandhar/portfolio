"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { BlogPostForm } from "@/components/admin/blog-post-form";
import { ToastContainer, useToast } from "@/components/admin/toast";
import type { BlogPostFormData } from "@/lib/validations";

export default function NewPostPage() {
  const router = useRouter();
  const { toasts, addToast, dismiss } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: BlogPostFormData) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/v1/admin/writing", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to create");
      addToast("Post created!");
      setTimeout(() => router.push("/admin/writing"), 1000);
    } catch (err: unknown) {
      addToast(err instanceof Error ? err.message : "Failed to create post.", "error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <AdminPageHeader
        title="New Post"
        description="Write a new article or case study."
        backHref="/admin/writing"
      />
      <BlogPostForm onSubmit={handleSubmit} isSubmitting={isSubmitting} submitLabel="Create Post" />
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
