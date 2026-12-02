"use client";

import { Fragment } from "react";
import { ChevronRight } from "lucide-react";
import { cn } from "./cn.js";
import { useFamilyLabels, useFamilyUI } from "./labels.js";

export interface BreadcrumbItem {
  label: string;
  /** Left out on the last item, the current page. */
  href?: string;
  /** The scope the page lives in (a workspace, a collection), drawn in font-medium. */
  scope?: boolean;
}

/**
 * The header's trail. On a phone the h1 names the page, so only the nearest link stays: the way back.
 * The last item without `href` is the current page.
 */
export function Breadcrumb({ items, label }: { items: BreadcrumbItem[]; label?: string }) {
  const labels = useFamilyLabels();
  const { link: Link } = useFamilyUI();
  if (!items.length) return null;
  const lastLink = items.map((x) => !!x.href).lastIndexOf(true);
  const sep = <ChevronRight aria-hidden className="size-3.5 shrink-0 text-muted-foreground max-sm:hidden" />;
  return (
    <nav data-ui-breadcrumb aria-label={label ?? labels.breadcrumb} className="flex min-w-0 items-center gap-1.5 text-sm">
      {items.map((x, i) => {
        const cls = cn("min-w-0 truncate", x.scope ? "font-medium text-foreground" : "text-muted-foreground", i !== lastLink && "max-sm:hidden");
        return <Fragment key={i}>
          {i > 0 && sep}
          {x.href
            ? <Link href={x.href} className={cn(cls, "hover:text-foreground hover:underline")}>{x.label}</Link>
            : <span aria-current="page" className={cls}>{x.label}</span>}
        </Fragment>;
      })}
    </nav>
  );
}
