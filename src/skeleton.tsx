import { Card } from "./card.js"
import { cn } from "./cn.js"

function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      className={cn("animate-pulse rounded-md bg-muted", className)}
      {...props}
    />
  )
}

/** Stacked rows standing in for a list while it loads. */
function ListSkeleton({ rows = 5, className }: { rows?: number; className?: string }) {
  return (
    <Card aria-hidden className={cn("gap-0 divide-y p-0", className)}>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className="px-4 py-3">
          <Skeleton className="h-4 w-1/2" />
        </div>
      ))}
    </Card>
  )
}

export { Skeleton, ListSkeleton }
