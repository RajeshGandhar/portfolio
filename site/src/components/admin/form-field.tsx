import { cn } from "@/lib/utils";
import React from "react";

interface FormFieldProps {
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}

export function FormField({ label, error, required, hint, children, className }: FormFieldProps) {
  return (
    <div className={cn("space-y-1.5", className)}>
      <label className="block text-xs font-mono text-[#8b95a1] uppercase tracking-wide">
        {label}
        {required && <span className="text-[#a8ff3e] ml-1">*</span>}
      </label>
      {children}
      {hint && !error && <p className="text-xs text-[#4a5568]">{hint}</p>}
      {error && <p className="text-xs text-[#ef4444]">{error}</p>}
    </div>
  );
}

// Common input styles as a shared class string
export const inputClass =
  "w-full bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.08)] rounded-xl px-3 py-2.5 text-sm text-[#f0f4f8] placeholder:text-[#4a5568] focus:outline-none focus:border-[rgba(168,255,62,0.4)] transition-colors";

export const selectClass =
  "w-full bg-[#0f1318] border border-[rgba(255,255,255,0.08)] rounded-xl px-3 py-2.5 text-sm text-[#f0f4f8] focus:outline-none focus:border-[rgba(168,255,62,0.4)] transition-colors";
