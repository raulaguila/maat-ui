"use client";

import { cn } from "./cn.js";
import { useFamilyLabels } from "./labels.js";

/** 0 under 8 characters; then 1, plus one each for 12+ characters, mixed case, and a digit with a symbol. */
export function passwordScore(pw: string): number {
  if (pw.length < 8) return 0;
  let score = 1;
  if (pw.length >= 12) score++;
  if (/[a-z]/.test(pw) && /[A-Z]/.test(pw)) score++;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) score++;
  return score;
}

const BAR = ["bg-destructive", "bg-destructive", "bg-warn", "bg-success/70", "bg-success"];

/** Four bars and a word under a new-password field; nothing while empty. */
export function PasswordStrength({ password, className }: { password: string; className?: string }) {
  const labels = useFamilyLabels();
  if (!password) return null;
  const score = passwordScore(password);
  const word = [labels.passwordWeak, labels.passwordWeak, labels.passwordFair, labels.passwordGood, labels.passwordStrong][score];
  return (
    <div className={cn("flex items-center gap-2", className)} aria-live="polite">
      <div className="flex flex-1 gap-1" aria-hidden>
        {[1, 2, 3, 4].map((i) => <div key={i} className={cn("h-1 flex-1 rounded-full bg-muted", i <= Math.max(score, 1) && BAR[score])} />)}
      </div>
      <span className="w-16 text-right text-xs text-muted-foreground">
        <span className="sr-only">{labels.passwordStrength}: </span>{word}
      </span>
    </div>
  );
}
