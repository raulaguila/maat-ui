"use client";

import { Avatar, AvatarFallback, AvatarImage } from "./avatar.js";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel,
  DropdownMenuSeparator, DropdownMenuTrigger,
} from "./dropdown-menu.js";
import { useFamilyLabels, useFamilyUI } from "./labels.js";

/** First and last word's first letters ("Ana Maria Souza" → "AS"). */
function initials(name: string): string {
  const parts = name.trim().split(/\s+/).filter((w) => /[\p{L}\p{N}]/u.test(w));
  const last = parts.length > 1 ? parts[parts.length - 1] : undefined;
  return ((parts[0]?.[0] ?? "") + (last?.[0] ?? parts[0]?.[1] ?? "")).toUpperCase();
}

/** The header's account menu: name and e-mail, Perfil, Atalhos (with `onShortcuts`), Sair. */
export function AccountMenu({ name, email, avatar, profileHref, onShortcuts, onLogout }: {
  name: string;
  email?: string;
  /** Image URL; initials otherwise. */
  avatar?: string | null;
  profileHref: string;
  onShortcuts?: () => void;
  onLogout: () => void;
}) {
  const labels = useFamilyLabels();
  const { link: Link } = useFamilyUI();
  return (
    <DropdownMenu>
      <DropdownMenuTrigger aria-label={labels.accountMenu} className="ml-1 flex size-11 items-center justify-center rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring md:size-8">
        <Avatar className="size-8">
          {avatar && <AvatarImage src={avatar} alt="" />}
          <AvatarFallback className="text-xs">{initials(name) || "?"}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-auto min-w-56 max-w-80">
        <DropdownMenuGroup>
          <DropdownMenuLabel>
            <div className="truncate text-sm text-foreground">{name}</div>
            {email && <div className="truncate text-xs font-normal text-muted-foreground">{email}</div>}
          </DropdownMenuLabel>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem render={<Link href={profileHref} />}>{labels.profile}</DropdownMenuItem>
        {onShortcuts && <DropdownMenuItem onClick={onShortcuts}>{labels.shortcuts}</DropdownMenuItem>}
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={onLogout}>{labels.logout}</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
