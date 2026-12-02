"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { useFamilyLabels } from "./labels.js";

/** Light/dark switch (next-themes). The theme applies at once; `onToggle` then runs, to save the choice to the account. */
export function ThemeToggle({ onToggle }: { onToggle?: (theme: "light" | "dark") => void }) {
  const labels = useFamilyLabels();
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  // Mount flag: the server cannot know the theme, so the first render matches it.
  useEffect(() => setMounted(true), []);
  const isDark = mounted && resolvedTheme === "dark";
  const label = isDark ? labels.themeToLight : labels.themeToDark;
  return (
    <button type="button" aria-label={label} title={label}
      onClick={() => { const next = isDark ? "light" : "dark"; setTheme(next); onToggle?.(next); }}
      className="flex size-11 items-center justify-center rounded-md text-muted-foreground outline-none transition-colors hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring md:size-8">
      {isDark ? <Sun className="size-4" aria-hidden /> : <Moon className="size-4" aria-hidden />}
    </button>
  );
}
