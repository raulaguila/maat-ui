"use client";

import { AlertTriangle, Compass } from "lucide-react";
import { Button } from "./button.js";
import { EmptyState } from "./empty-state.js";
import { useFamilyLabels, useFamilyUI } from "./labels.js";

/** Any address no route matches (Next's not-found). */
export function NotFoundScreen({ homeHref = "/", title, description }: { homeHref?: string; title?: string; description?: string }) {
  const labels = useFamilyLabels();
  const { link: Link } = useFamilyUI();
  return (
    <div className="flex flex-1 items-center justify-center p-6">
      <EmptyState icon={Compass} title={title ?? labels.pageNotFound} description={description ?? labels.pageNotFoundDescription}
        heading className="w-full max-w-md"
        action={<Button nativeButton={false} render={<Link href={homeHref} />}>{labels.goHome}</Button>} />
    </div>
  );
}

/** A screen that crashed while rendering (Next's error boundary): say so and offer a way out. `error` is accepted, never shown. */
export function ErrorScreen({ reset, homeHref = "/", title, description }: {
  error?: unknown;
  reset: () => void;
  homeHref?: string;
  title?: string;
  description?: string;
}) {
  const labels = useFamilyLabels();
  const { link: Link } = useFamilyUI();
  return (
    <div className="flex flex-1 items-center justify-center p-6">
      <EmptyState icon={AlertTriangle} title={title ?? labels.errorTitle} description={description ?? labels.errorDescription}
        heading className="w-full max-w-md"
        action={
          <div className="flex flex-wrap justify-center gap-2">
            <Button variant="outline" onClick={reset}>{labels.retry}</Button>
            <Button nativeButton={false} render={<Link href={homeHref} />}>{labels.goHome}</Button>
          </div>
        } />
    </div>
  );
}
