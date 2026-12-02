"use client";

import type { ReactNode } from "react";
import { Button } from "./button.js";
import { cn } from "./cn.js";
import { FormError } from "./form-error.js";
import { useFamilyLabels } from "./labels.js";

/**
 * Save control, sticky at the bottom while `dirty`. As the last child of FormSections, `footer` makes it
 * the card's footer; otherwise it sits inside its section. `submit` makes Save the form's submit button, so Enter saves.
 */
export function SaveBar({ dirty, saving = false, canSave = true, onSave, onDiscard, label, error, saveLabel, discardLabel, submit = false, footer = false }: {
  dirty: boolean;
  saving?: boolean;
  canSave?: boolean;
  onSave?: () => void;
  onDiscard: () => void;
  /** Names the bar; "Alterações não salvas" by default. */
  label?: string;
  /** Takes the label's place, so the buttons keep theirs. */
  error?: ReactNode;
  saveLabel?: string;
  discardLabel?: string;
  submit?: boolean;
  footer?: boolean;
}) {
  const labels = useFamilyLabels();
  if (!dirty) return null;
  const name = label ?? labels.unsaved;
  return (
    <div
      role="region"
      aria-label={name}
      className={cn(
        "sticky z-10 flex flex-wrap items-center gap-3",
        // The negative margins undo FormSections' padding so the bar spans the card.
        footer ? "bottom-0 -mx-6 -mb-6 rounded-b-xl border-t bg-card px-6 py-4 sm:-mx-8 sm:-mb-8 sm:px-8" : "bottom-4 rounded-lg border bg-muted px-4 py-3",
      )}
    >
      <div className="min-w-0 flex-1 text-sm font-medium">{error ? <FormError>{error}</FormError> : name}</div>
      <Button type="button" variant="ghost" disabled={saving} onClick={onDiscard}>{discardLabel ?? labels.discard}</Button>
      <Button type={submit ? "submit" : "button"} loading={saving} disabled={!canSave} onClick={submit ? undefined : onSave}>
        {saveLabel ?? labels.save}
      </Button>
    </div>
  );
}
