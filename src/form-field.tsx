import { cloneElement, isValidElement, useId, type ComponentProps, type ReactElement, type ReactNode } from "react";
import { Label } from "./label.js";
import { cn } from "./cn.js";

/** Share label, control and help rows so wrapped labels never offset controls. */
export function FormFieldGrid({ className, columns = 2, ...props }: ComponentProps<"div"> & { columns?: 2 | 3 }) {
  return <div data-slot="form-field-grid" className={cn(
    "grid min-w-0 grid-cols-1 gap-x-4 gap-y-4 sm:gap-y-0 sm:*:data-[slot=form-field]:row-span-3 sm:*:data-[slot=form-field]:grid-rows-subgrid",
    columns === 3 ? "sm:grid-cols-3" : "sm:grid-cols-2", className,
  )} {...props} />;
}

export function FormField({ id: providedId, label, description, error, children, className, labelClassName, floating = false }: {
  label: ReactNode;
  description?: ReactNode;
  /** Shown in place of the description, in red and announced; marks the control aria-invalid. */
  error?: ReactNode;
  children: ReactNode;
  className?: string;
  labelClassName?: string;
} & ({ id: string; floating?: boolean } | { id?: string; floating: "select" | "textarea" })) {
  const generatedId = useId();
  const id = providedId ?? (isValidElement<{ id?: string }>(children) ? children.props.id : undefined) ?? generatedId;
  const note = error || description;
  const noteId = `${id}-note`;
  // The single control gets the state and the note's id; a group of controls sets its own.
  const control = isValidElement<Record<string, unknown>>(children) ? cloneElement(children as ReactElement<Record<string, unknown>>, {
    ...(floating ? { id } : {}),
    ...(floating && floating !== "select" ? { placeholder: children.props.placeholder || " " } : {}),
    "aria-invalid": error ? true : children.props["aria-invalid"],
    "aria-describedby": note ? [children.props["aria-describedby"], noteId].filter(Boolean).join(" ") : children.props["aria-describedby"],
  }) : children;
  const fieldLabel = <Label htmlFor={id} className={cn(!floating && "self-end pb-2", labelClassName)}>{label}</Label>;
  return <div data-slot="form-field" className={cn("grid min-w-0 grid-rows-[auto_auto_1fr] content-start gap-0", className)}>
    {floating ? <div data-ui-floating-control={typeof floating === "string" ? floating : ""}>
      {fieldLabel}
      <div data-ui-floating-input>{control}</div>
      <span data-ui-floating-edge aria-hidden="true" />
    </div> : <>
    {fieldLabel}
    <div data-slot="form-control" className="min-w-0 self-start *:data-[slot=select-trigger]:w-full *:data-[slot=dropdown-select-trigger]:w-full">{control}</div>
    </>}
    <div id={noteId} data-slot="form-description" role={error ? "alert" : undefined} className={cn("min-w-0 space-y-2 text-xs", error ? "text-destructive" : "text-muted-foreground", note && "pt-2")} aria-hidden={note ? undefined : true}>{note}</div>
  </div>;
}
