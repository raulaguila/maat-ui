"use client";

import { ArrowDown, ArrowUp, type LucideIcon } from "lucide-react";
import { TableHead } from "./table.js";

export type SortOrder = "asc" | "desc";

/** A column header that sorts the list; a new column starts ascending, dates (`*_at`) newest first. */
export function SortHead({ field, label, icon: Icon, sort, order, onSort, className }: {
  field: string;
  label: string;
  icon?: LucideIcon;
  sort: string;
  order: SortOrder;
  onSort: (sort: string, order: SortOrder) => void;
  className?: string;
}) {
  const active = sort === field;
  const next: SortOrder = active ? (order === "asc" ? "desc" : "asc") : field.endsWith("_at") ? "desc" : "asc";
  return (
    <TableHead className={className} aria-sort={active ? (order === "asc" ? "ascending" : "descending") : undefined}>
      <button type="button" className="inline-flex items-center gap-1 rounded-sm outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring" onClick={() => onSort(field, next)}>
        {Icon && <Icon className="size-3.5 opacity-60" aria-hidden />}
        {label}
        {active && (order === "asc" ? <ArrowUp aria-hidden className="size-3.5" /> : <ArrowDown aria-hidden className="size-3.5" />)}
      </button>
    </TableHead>
  );
}
