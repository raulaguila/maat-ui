"use client";

import type { ReactNode } from "react";
import { Button } from "./button.js";
import { useFamilyLabels } from "./labels.js";

/** Sticky bar with the count and the bulk actions while rows are ticked; nothing at zero. */
export function SelectionBar({ count, onClear, children, label }: { count: number; onClear: () => void; children?: ReactNode; label?: string }) {
  const labels = useFamilyLabels();
  if (count === 0) return null;
  return (
    <div role="region" aria-label={label ?? labels.selection} className="sticky bottom-4 z-10 flex flex-wrap items-center gap-2 rounded-xl border bg-card px-4 py-3 shadow-lg">
      <span aria-live="polite" className="flex-1 text-sm font-medium">{count} {count === 1 ? labels.selectedOne : labels.selectedMany}</span>
      <Button variant="ghost" onClick={onClear}>{labels.clearSelection}</Button>
      {children}
    </div>
  );
}
