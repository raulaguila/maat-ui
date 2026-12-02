"use client";

import { Bell } from "lucide-react";
import { useFamilyLabels, useFamilyUI } from "./labels.js";

/** Header link to the notifications page with the unread count; the badge is decoration, the name says the number. */
export function NotificationBell({ count, href }: { count: number; href: string }) {
  const labels = useFamilyLabels();
  const { link: Link } = useFamilyUI();
  const label = count > 0 ? labels.notificationsUnread.replace("{count}", String(count)) : labels.notifications;
  return (
    <Link href={href} aria-label={label} title={label}
      className="relative flex size-11 items-center justify-center rounded-md text-muted-foreground outline-none hover:bg-accent hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring md:pointer-fine:size-8">
      <Bell className="size-4" aria-hidden />
      {count > 0 && <span aria-hidden className="absolute -right-0.5 -top-0.5 min-w-4 rounded-full bg-primary px-1 text-center text-xs font-semibold leading-4 text-primary-foreground">
        {count > 99 ? "99+" : count}
      </span>}
    </Link>
  );
}
