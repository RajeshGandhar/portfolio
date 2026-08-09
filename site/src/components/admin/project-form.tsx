"use client";

import { useForm, Controller, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { projectSchema, type ProjectFormData } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { FormField, inputClass, selectClass } from "./form-field";
import { TagInput } from "./tag-input";

interface ProjectFormProps {
  defaultValues?: Partial<ProjectFormData>;
  onSubmit: (data: ProjectFormData) => Promise<void>;
  isSubmitting?: boolean;
  submitLabel?: string;
}

export function ProjectForm({
  defaultValues,
  onSubmit,
  isSubmitting,
  submitLabel = "Save Project",
}: ProjectFormProps) {
  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema) as Resolver<ProjectFormData>,
    defaultValues: {
      status: "PLANNED",
      featured: false,
      sortOrder: 0,
      technologies: [],
      responsibilities: [],
      features: [],
      challenges: [],
      learnings: [],
      results: [],
      gallery: [],
      screenshots: [],
      ...defaultValues,
    },
  });

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      {/* Core info */}
      <section className="glass rounded-2xl p-6 space-y-5">
        <h2 className="text-sm font-semibold text-[#f0f4f8]">Core Information</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField label="Title" required error={errors.title?.message}>
            <input {...register("title")} placeholder="Project title" className={inputClass} />
          </FormField>
          <FormField label="Slug" required error={errors.slug?.message} hint="URL: /projects/[slug]">
            <input {...register("slug")} placeholder="project-slug" className={inputClass} />
          </FormField>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FormField label="Category" required error={errors.category?.message}>
            <input {...register("category")} placeholder="e.g. D2C eCommerce" className={inputClass} />
          </FormField>
          <FormField label="Status" required error={errors.status?.message}>
            <select {...register("status")} className={selectClass}>
              <option value="PLANNED">Planned</option>
              <option value="IN_DEVELOPMENT">In Development</option>
              <option value="COMPLETED">Completed</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </FormField>
          <FormField label="Sort Order" hint="Lower = first">
            <input {...register("sortOrder", { valueAsNumber: true })} type="number" className={inputClass} />
          </FormField>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField label="Start Date">
            <input {...register("startDate")} type="date" className={inputClass} />
          </FormField>
          <FormField label="End Date">
            <input {...register("endDate")} type="date" className={inputClass} />
          </FormField>
        </div>

        <FormField label="Short Description" required error={errors.shortDescription?.message} hint="Max 500 chars — used in cards and SEO">
          <textarea {...register("shortDescription")} rows={2} placeholder="One or two sentences about this project…" className={inputClass + " resize-none"} />
        </FormField>

        <div className="flex items-center gap-3">
          <input type="checkbox" {...register("featured")} id="featured" className="w-4 h-4 accent-[#a8ff3e]" />
          <label htmlFor="featured" className="text-sm text-[#8b95a1]">Featured on homepage</label>
        </div>
      </section>

      {/* Links */}
      <section className="glass rounded-2xl p-6 space-y-4">
        <h2 className="text-sm font-semibold text-[#f0f4f8]">Links</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField label="Live URL" error={errors.liveUrl?.message}>
            <input {...register("liveUrl")} placeholder="https://" className={inputClass} />
          </FormField>
          <FormField label="GitHub URL" error={errors.githubUrl?.message}>
            <input {...register("githubUrl")} placeholder="https://github.com/…" className={inputClass} />
          </FormField>
        </div>
        <FormField label="Cover Image URL" error={errors.coverImage?.message}>
          <input {...register("coverImage")} placeholder="https://…" className={inputClass} />
        </FormField>
      </section>

      {/* Technologies */}
      <section className="glass rounded-2xl p-6 space-y-4">
        <h2 className="text-sm font-semibold text-[#f0f4f8]">Technology Stack</h2>
        <FormField label="Technologies" hint="Type a tech and press Enter or comma">
          <Controller
            name="technologies"
            control={control}
            render={({ field }) => (
              <TagInput value={field.value} onChange={field.onChange} placeholder="React, Node.js, MongoDB…" />
            )}
          />
        </FormField>
      </section>

      {/* Case study content */}
      <section className="glass rounded-2xl p-6 space-y-5">
        <h2 className="text-sm font-semibold text-[#f0f4f8]">Case Study Content</h2>

        <FormField label="My Role">
          <input {...register("role")} placeholder="e.g. Founder & Full Stack Engineer" className={inputClass} />
        </FormField>

        <FormField label="Long Description">
          <textarea {...register("longDescription")} rows={4} placeholder="Detailed description…" className={inputClass + " resize-none"} />
        </FormField>

        <FormField label="Problem">
          <textarea {...register("problem")} rows={3} placeholder="What problem did this solve?" className={inputClass + " resize-none"} />
        </FormField>

        <FormField label="Solution">
          <textarea {...register("solution")} rows={3} placeholder="How was it solved?" className={inputClass + " resize-none"} />
        </FormField>

        <FormField label="Features" hint="Press Enter after each feature">
          <Controller
            name="features"
            control={control}
            render={({ field }) => (
              <TagInput value={field.value} onChange={field.onChange} placeholder="Add a feature…" />
            )}
          />
        </FormField>

        <FormField label="Challenges" hint="Press Enter after each challenge">
          <Controller
            name="challenges"
            control={control}
            render={({ field }) => (
              <TagInput value={field.value} onChange={field.onChange} placeholder="Add a challenge…" />
            )}
          />
        </FormField>

        <FormField label="Learnings" hint="Press Enter after each learning">
          <Controller
            name="learnings"
            control={control}
            render={({ field }) => (
              <TagInput value={field.value} onChange={field.onChange} placeholder="Add a learning…" />
            )}
          />
        </FormField>

        <FormField label="Future Roadmap">
          <textarea {...register("futureRoadmap")} rows={3} placeholder="Planned improvements…" className={inputClass + " resize-none"} />
        </FormField>
      </section>

      {/* Actions */}
      <div className="flex items-center justify-end gap-3 pb-4">
        <Button type="submit" variant="primary" size="md" disabled={isSubmitting}>
          {isSubmitting ? "Saving…" : submitLabel}
        </Button>
      </div>
    </form>
  );
}
