import type { ReactNode } from "react";
import { cn } from "./cn.js";

export type StatusTone = "success" | "warn" | "danger" | "muted" | "info";

const TONE: Record<StatusTone, string> = {
  success: "bg-success/15 text-success",
  warn: "bg-warn/15 text-warn",
  danger: "bg-destructive/15 text-destructive",
  muted: "bg-muted-foreground/15 text-muted-foreground",
  info: "bg-info/15 text-info",
};

/** A state as a tinted pill with a dot (active, failed, running…); the product maps its states to tones. */
export function StatusBadge({ tone, children, className }: { tone: StatusTone; children: ReactNode; className?: string }) {
  return (
    <span data-slot="status-badge" data-tone={tone} className={cn("inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium", TONE[tone], className)}>
      <span aria-hidden className="size-1.5 shrink-0 rounded-full bg-current" />
      {children}
    </span>
  );
}
