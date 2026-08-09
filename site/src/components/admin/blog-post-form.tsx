"use client";

import { useForm, Controller, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { blogPostSchema, type BlogPostFormData } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { FormField, inputClass, selectClass } from "./form-field";
import { TagInput } from "./tag-input";

interface BlogPostFormProps {
  defaultValues?: Partial<BlogPostFormData>;
  onSubmit: (data: BlogPostFormData) => Promise<void>;
  isSubmitting?: boolean;
  submitLabel?: string;
}

export function BlogPostForm({
  defaultValues,
  onSubmit,
  isSubmitting,
  submitLabel = "Save Post",
}: BlogPostFormProps) {
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<BlogPostFormData>({
    resolver: zodResolver(blogPostSchema) as Resolver<BlogPostFormData>,
    defaultValues: {
      status: "DRAFT",
      tags: [],
      ...defaultValues,
    },
  });

  const status = watch("status");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      {/* Core */}
      <section className="glass rounded-2xl p-6 space-y-5">
        <h2 className="text-sm font-semibold text-[#f0f4f8]">Post Details</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField label="Title" required error={errors.title?.message}>
            <input {...register("title")} placeholder="Post title" className={inputClass} />
          </FormField>
          <FormField label="Slug" required error={errors.slug?.message} hint="URL: /writing/[slug]">
            <input {...register("slug")} placeholder="post-slug" className={inputClass} />
          </FormField>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField label="Category">
            <input {...register("category")} placeholder="e.g. Engineering" className={inputClass} />
          </FormField>
          <FormField label="Status" required error={errors.status?.message}>
            <select {...register("status")} className={selectClass}>
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
              <option value="SCHEDULED">Scheduled</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </FormField>
        </div>

        {status === "SCHEDULED" && (
          <FormField label="Scheduled At" hint="Post will publish at this time">
            <input {...register("scheduledAt")} type="datetime-local" className={inputClass} />
          </FormField>
        )}

        <FormField label="Excerpt" required error={errors.excerpt?.message} hint="Max 500 chars — shown in cards and RSS">
          <textarea
            {...register("excerpt")}
            rows={2}
            placeholder="A brief summary of the post…"
            className={inputClass + " resize-none"}
          />
        </FormField>

        <FormField label="Cover Image URL" error={errors.coverImage?.message}>
          <input {...register("coverImage")} placeholder="https://…" className={inputClass} />
        </FormField>

        <FormField label="Tags" hint="Press Enter or comma after each tag">
          <Controller
            name="tags"
            control={control}
            render={({ field }) => (
              <TagInput value={field.value} onChange={field.onChange} placeholder="eCommerce, Next.js…" />
            )}
          />
        </FormField>
      </section>

      {/* Content */}
      <section className="glass rounded-2xl p-6 space-y-4">
        <h2 className="text-sm font-semibold text-[#f0f4f8]">Content</h2>
        <FormField label="Body" required error={errors.content?.message} hint="Markdown supported">
          <textarea
            {...register("content")}
            rows={20}
            placeholder="# Post title&#10;&#10;Write your post in Markdown…"
            className={inputClass + " resize-y font-mono text-xs leading-relaxed"}
          />
        </FormField>
      </section>

      {/* SEO */}
      <section className="glass rounded-2xl p-6 space-y-4">
        <h2 className="text-sm font-semibold text-[#f0f4f8]">SEO</h2>
        <FormField label="SEO Title" error={errors.seoTitle?.message} hint="Max 70 chars">
          <input {...register("seoTitle")} placeholder="Override title for search engines…" className={inputClass} />
        </FormField>
        <FormField label="SEO Description" error={errors.seoDescription?.message} hint="Max 160 chars">
          <textarea
            {...register("seoDescription")}
            rows={2}
            placeholder="Override excerpt for search engines…"
            className={inputClass + " resize-none"}
          />
        </FormField>
      </section>

      <div className="flex items-center justify-end gap-3 pb-4">
        <Button type="submit" variant="primary" size="md" disabled={isSubmitting}>
          {isSubmitting ? "Saving…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}
