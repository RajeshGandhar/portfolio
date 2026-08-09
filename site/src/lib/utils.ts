import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatDate(date: Date | string): string {
  return new Date(date).toLocaleDateString("en-IN", {
    month: "long",
    year: "numeric",
  });
}

export function formatDateRange(
  startDate: Date | string,
  endDate?: Date | string | null,
  isCurrent?: boolean
): string {
  const start = formatDate(startDate);
  if (isCurrent) return `${start} — Present`;
  if (endDate) return `${start} — ${formatDate(endDate)}`;
  return start;
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength).trim() + "…";
}

export function estimateReadingTime(content: string): number {
  const wordsPerMinute = 220;
  const words = content.trim().split(/\s+/).length;
  return Math.ceil(words / wordsPerMinute);
}

export function absoluteUrl(path: string): string {
  const base =
    process.env.NEXT_PUBLIC_SITE_URL || "https://rajeshgandhar.dev";
  return `${base}${path}`;
}

export function isExternalUrl(url: string): boolean {
  return /^https?:\/\//.test(url);
}
