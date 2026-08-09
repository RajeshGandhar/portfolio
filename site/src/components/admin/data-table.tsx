"use client";

import { cn } from "@/lib/utils";

export interface Column<T> {
  key: keyof T | string;
  label: string;
  render?: (value: unknown, row: T) => React.ReactNode;
  className?: string;
}

interface DataTableProps<T extends { id: string }> {
  columns: Column<T>[];
  data: T[];
  isLoading?: boolean;
  emptyMessage?: string;
  onRowClick?: (row: T) => void;
  actions?: (row: T) => React.ReactNode;
}

export function DataTable<T extends { id: string }>({
  columns,
  data,
  isLoading,
  emptyMessage = "No items found.",
  onRowClick,
  actions,
}: DataTableProps<T>) {
  if (isLoading) {
    return (
      <div className="glass rounded-xl overflow-hidden">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="flex items-center gap-4 px-4 py-3 border-b border-[rgba(255,255,255,0.04)] last:border-0">
            {columns.map((col, j) => (
              <div
                key={j}
                className={cn("h-4 bg-[rgba(255,255,255,0.04)] rounded animate-pulse", col.className || "flex-1")}
              />
            ))}
          </div>
        ))}
      </div>
    );
  }

  if (data.length === 0) {
    return (
      <div className="glass rounded-xl p-12 text-center">
        <p className="text-sm text-[#4a5568]">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="glass rounded-xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center gap-4 px-4 py-2.5 border-b border-[rgba(255,255,255,0.06)] bg-[rgba(255,255,255,0.02)]">
        {columns.map((col) => (
          <div
            key={String(col.key)}
            className={cn("text-xs font-mono text-[#4a5568] uppercase tracking-wider", col.className || "flex-1")}
          >
            {col.label}
          </div>
        ))}
        {actions && <div className="w-20 shrink-0" />}
      </div>

      {/* Rows */}
      {data.map((row) => (
        <div
          key={row.id}
          className={cn(
            "flex items-center gap-4 px-4 py-3 border-b border-[rgba(255,255,255,0.04)] last:border-0 transition-colors duration-100",
            onRowClick && "hover:bg-[rgba(255,255,255,0.02)] cursor-pointer"
          )}
          onClick={() => onRowClick?.(row)}
        >
          {columns.map((col) => {
            const value = (row as Record<string, unknown>)[String(col.key)];
            return (
              <div
                key={String(col.key)}
                className={cn("text-sm text-[#8b95a1] truncate", col.className || "flex-1")}
              >
                {col.render ? col.render(value, row) : String(value ?? "—")}
              </div>
            );
          })}
          {actions && (
            <div
              className="w-20 shrink-0 flex items-center justify-end gap-1"
              onClick={(e) => e.stopPropagation()}
            >
              {actions(row)}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
