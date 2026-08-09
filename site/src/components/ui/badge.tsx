import { cn } from "@/lib/utils";
import type { ProjectStatus } from "@/types";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "accent" | "success" | "warning" | "error" | "muted";
}

export function Badge({ children, className, variant = "default" }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium font-mono tracking-wide",
        {
          "bg-[rgba(255,255,255,0.06)] text-[#8b95a1] border border-[rgba(255,255,255,0.08)]":
            variant === "default",
          "bg-[rgba(168,255,62,0.1)] text-[#a8ff3e] border border-[rgba(168,255,62,0.2)]":
            variant === "accent",
          "bg-[rgba(34,197,94,0.1)] text-[#22c55e] border border-[rgba(34,197,94,0.2)]":
            variant === "success",
          "bg-[rgba(245,158,11,0.1)] text-[#f59e0b] border border-[rgba(245,158,11,0.2)]":
            variant === "warning",
          "bg-[rgba(239,68,68,0.1)] text-[#ef4444] border border-[rgba(239,68,68,0.2)]":
            variant === "error",
          "bg-[rgba(74,85,104,0.1)] text-[#4a5568] border border-[rgba(74,85,104,0.2)]":
            variant === "muted",
        },
        className
      )}
    >
      {children}
    </span>
  );
}

interface StatusBadgeProps {
  status: ProjectStatus;
  className?: string;
}

const STATUS_CONFIG: Record<ProjectStatus, { label: string; variant: BadgeProps["variant"]; dot: string }> = {
  COMPLETED: { label: "Live", variant: "success", dot: "bg-[#22c55e]" },
  IN_DEVELOPMENT: { label: "In Development", variant: "warning", dot: "bg-[#f59e0b]" },
  PLANNED: { label: "Planned", variant: "muted", dot: "bg-[#4a5568]" },
  ARCHIVED: { label: "Archived", variant: "muted", dot: "bg-[#4a5568]" },
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const config = STATUS_CONFIG[status];
  return (
    <Badge variant={config.variant} className={className}>
      <span className={cn("w-1.5 h-1.5 rounded-full", config.dot)} />
      {config.label}
    </Badge>
  );
}
