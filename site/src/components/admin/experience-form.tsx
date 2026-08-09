"use client";

import { useForm, Controller, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { experienceSchema, type ExperienceFormData } from "@/lib/validations";
import { Button } from "@/components/ui/button";
import { FormField, inputClass } from "./form-field";
import { TagInput } from "./tag-input";

interface ExperienceFormProps {
  defaultValues?: Partial<ExperienceFormData>;
  onSubmit: (data: ExperienceFormData) => Promise<void>;
  isSubmitting?: boolean;
  submitLabel?: string;
}

export function ExperienceForm({
  defaultValues,
  onSubmit,
  isSubmitting,
  submitLabel = "Save",
}: ExperienceFormProps) {
  const {
    register,
    handleSubmit,
    control,
    watch,
    formState: { errors },
  } = useForm<ExperienceFormData>({
    resolver: zodResolver(experienceSchema) as Resolver<ExperienceFormData>,
    defaultValues: {
      isCurrent: false,
      sortOrder: 0,
      responsibilities: [],
      technologies: [],
      achievements: [],
      ...defaultValues,
    },
  });

  const isCurrent = watch("isCurrent");

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6" noValidate>
      {/* Core info */}
      <section className="glass rounded-2xl p-6 space-y-5">
        <h2 className="text-sm font-semibold text-[#f0f4f8]">Role Details</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <FormField label="Company" required error={errors.company?.message}>
            <input {...register("company")} placeholder="Company name" className={inputClass} />
          </FormField>
          <FormField label="Role / Title" required error={errors.role?.message}>
            <input {...register("role")} placeholder="e.g. Full Stack Engineer" className={inputClass} />
          </FormField>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <FormField label="Start Date" required error={errors.startDate?.message}>
            <input {...register("startDate")} type="date" className={inputClass} />
          </FormField>
          <FormField label="End Date" error={errors.endDate?.message}>
            <input
              {...register("endDate")}
              type="date"
              disabled={isCurrent}
              className={inputClass + (isCurrent ? " opacity-40 cursor-not-allowed" : "")}
            />
          </FormField>
          <FormField label="Location">
            <input {...register("location")} placeholder="City, Country / Remote" className={inputClass} />
          </FormField>
        </div>

        <div className="flex items-center gap-3">
          <input
            type="checkbox"
            {...register("isCurrent")}
            id="isCurrent"
            className="w-4 h-4 accent-[#a8ff3e]"
          />
          <label htmlFor="isCurrent" className="text-sm text-[#8b95a1]">
            Currently working here
          </label>
        </div>

        <FormField label="Sort Order" hint="Lower number appears first">
          <input
            {...register("sortOrder", { valueAsNumber: true })}
            type="number"
            className={inputClass}
          />
        </FormField>
      </section>

      {/* Description & responsibilities */}
      <section className="glass rounded-2xl p-6 space-y-5">
        <h2 className="text-sm font-semibold text-[#f0f4f8]">Description</h2>

        <FormField label="Overview">
          <textarea
            {...register("description")}
            rows={3}
            placeholder="Brief summary of the role and what you worked on…"
            className={inputClass + " resize-none"}
          />
        </FormField>

        <FormField label="Responsibilities" hint="Press Enter after each item">
          <Controller
            name="responsibilities"
            control={control}
            render={({ field }) => (
              <TagInput
                value={field.value}
                onChange={field.onChange}
                placeholder="Add a responsibility…"
              />
            )}
          />
        </FormField>

        <FormField label="Key Achievements" hint="Press Enter after each achievement">
          <Controller
            name="achievements"
            control={control}
            render={({ field }) => (
              <TagInput
                value={field.value}
                onChange={field.onChange}
                placeholder="Add an achievement…"
              />
            )}
          />
        </FormField>

        <FormField label="Technologies Used" hint="Type a tech and press Enter or comma">
          <Controller
            name="technologies"
            control={control}
            render={({ field }) => (
              <TagInput
                value={field.value}
                onChange={field.onChange}
                placeholder="React, Node.js, PostgreSQL…"
              />
            )}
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
