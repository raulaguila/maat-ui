import type { ReactNode } from "react";
import { cn } from "./cn.js";

/** The red box a form shows above its fields when the server refuses it; nothing when empty. */
export function FormError({ children, className }: { children?: ReactNode; className?: string }) {
  if (!children) return null;
  return (
    <div role="alert" className={cn("rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive", className)}>
      {children}
    </div>
  );
}
