"use client"

import { useFamilyLabels } from "./labels.js"
import { useTheme } from "next-themes"
import { Toaster as Sonner, toast, type ToasterProps } from "sonner"
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from "lucide-react"

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = "system" } = useTheme()

  const { close } = useFamilyLabels()

  return (
    <Sonner
      theme={theme as ToasterProps["theme"]}
      className="toaster group"
      icons={{
        success: (
          <CircleCheckIcon className="size-4" />
        ),
        info: (
          <InfoIcon className="size-4" />
        ),
        warning: (
          <TriangleAlertIcon className="size-4" />
        ),
        error: (
          <OctagonXIcon className="size-4" />
        ),
        loading: (
          <Loader2Icon className="size-4 animate-spin" />
        ),
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      toastOptions={{
        closeButtonAriaLabel: close,
        classNames: {
          toast: "cn-toast",
        },
      }}
      {...props}
    />
  )
}

const UNDO_MS = 5_000

/**
 * Deletes after a short window the user can undo. The caller hides the rows at
 * once; onSettled runs after the delete, whether it worked or not, and after an
 * undo. Closing the tab inside the window keeps the rows.
 */
function deleteWithUndo(opts: {
  message: string
  undoLabel: string
  run: () => Promise<void>
  onError: (err: unknown) => void
  onSettled: () => void
}) {
  let settled = false
  const commit = () => {
    if (settled) return
    settled = true
    opts.run().catch(opts.onError).finally(opts.onSettled)
  }
  toast(opts.message, {
    duration: UNDO_MS,
    action: {
      label: opts.undoLabel,
      onClick: () => {
        settled = true
        opts.onSettled()
      },
    },
    onAutoClose: commit,
    onDismiss: commit,
  })
}

export { Toaster, deleteWithUndo }
