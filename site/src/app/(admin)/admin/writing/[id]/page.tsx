"use client";

import { useState, useEffect, use } from "react";
import { useRouter } from "next/navigation";
import { AdminPageHeader } from "@/components/admin/admin-page-header";
import { BlogPostForm } from "@/components/admin/blog-post-form";
import { ToastContainer, useToast } from "@/components/admin/toast";
import type { BlogPostFormData } from "@/lib/validations";

interface Props {
  params: Promise<{ id: string }>;
}

export default function EditPostPage({ params }: Props) {
  const { id } = use(params);
  const router = useRouter();
  const { toasts, addToast, dismiss } = useToast();
  const [post, setPost] = useState<Partial<BlogPostFormData> | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const res = await fetch(`/api/v1/admin/writing/${id}`);
        if (!res.ok) throw new Error("Not found");
        const json = await res.json();
        const data = json.data;
        setPost({
          ...data,
          publishedAt: data.publishedAt ? data.publishedAt.slice(0, 16) : undefined,
          scheduledAt: data.scheduledAt ? data.scheduledAt.slice(0, 16) : undefined,
        });
      } catch {
        addToast("Failed to load post.", "error");
      } finally {
        setIsLoading(false);
      }
    };
    load();
  }, [id, addToast]);

  const handleSubmit = async (data: BlogPostFormData) => {
    setIsSubmitting(true);
    try {
      const res = await fetch(`/api/v1/admin/writing/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json.error || "Failed to update");
      addToast("Post saved!");
    } catch (err: unknown) {
      addToast(err instanceof Error ? err.message : "Failed to save post.", "error");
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
        title="Edit Post"
        description={post ? `Editing: ${(post as { title?: string }).title}` : ""}
        backHref="/admin/writing"
      />
      {post && (
        <BlogPostForm
          defaultValues={post}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          submitLabel="Save Changes"
        />
      )}
      <ToastContainer toasts={toasts} onDismiss={dismiss} />
    </div>
  );
}
