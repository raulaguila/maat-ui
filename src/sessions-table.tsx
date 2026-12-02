"use client";

import { useState } from "react";
import { Monitor, Smartphone } from "lucide-react";
import { toast } from "sonner";
import { Badge } from "./badge.js";
import { Button } from "./button.js";
import { Card } from "./card.js";
import { ConfirmDialog } from "./confirm-dialog.js";
import { describeDevice } from "./device.js";
import { formatDateTime, relativeTime } from "./format.js";
import { useFamilyLabels, useFamilyUI } from "./labels.js";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./table.js";

export interface SessionItem {
  id: string;
  user_agent: string | null;
  ip_address: string | null;
  /** RFC 3339. */
  last_seen_at: string;
  current?: boolean;
}

const SHOWN = 5;

/**
 * The account's sessions: this device first, then the newest; a long list shows five until asked.
 * "Encerrar as outras" asks first. A failed revoke toasts `formatError(error)` (or a generic line).
 */
export function SessionsTable({ items, currentId, onRevoke, onRevokeOthers, formatError }: {
  items: SessionItem[];
  /** The current session, when items do not mark it with `current`. */
  currentId?: string;
  onRevoke: (id: string) => Promise<unknown>;
  onRevokeOthers: () => Promise<unknown>;
  formatError?: (error: unknown) => string;
}) {
  const labels = useFamilyLabels();
  const { locale } = useFamilyUI();
  const [all, setAll] = useState(false);
  const [confirmOthers, setConfirmOthers] = useState(false);
  const [pending, setPending] = useState<string | null>(null);
  const isCurrent = (s: SessionItem) => s.current ?? s.id === currentId;
  const sorted = items.slice().sort((a, b) => Number(isCurrent(b)) - Number(isCurrent(a)) || b.last_seen_at.localeCompare(a.last_seen_at));
  const shown = all ? sorted : sorted.slice(0, SHOWN);
  const others = sorted.filter((s) => !isCurrent(s)).length;
  const revoke = async (id: string) => {
    setPending(id);
    try { await onRevoke(id); }
    catch (e) { toast.error(formatError?.(e) ?? labels.revokeFailed); }
    finally { setPending(null); }
  };
  return (
    <div className="space-y-3">
      {others > 0 && (
        <div className="flex justify-end">
          <Button variant="outline" size="sm" onClick={() => setConfirmOthers(true)}>{labels.revokeOthers}</Button>
        </div>
      )}
      <Card className="gap-0 overflow-hidden p-0">
        <Table aria-label={labels.sessions}>
          <TableHeader>
            <TableRow>
              <TableHead>{labels.device}</TableHead>
              <TableHead className="max-sm:hidden">{labels.ip}</TableHead>
              <TableHead>{labels.lastSeen}</TableHead>
              <TableHead className="w-28"><span className="sr-only">{labels.revoke}</span></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {shown.map((s) => {
              const device = describeDevice(s.user_agent);
              const Icon = device.mobile ? Smartphone : Monitor;
              return (
                <TableRow key={s.id}>
                  <TableCell className="w-1/2 max-w-0">
                    <span className="flex min-w-0 items-center gap-2">
                      <Icon className="size-4 shrink-0 text-muted-foreground" aria-hidden />
                      <span className="truncate font-medium" title={s.user_agent ?? undefined}>{device.label ?? labels.unknownDevice}</span>
                    </span>
                  </TableCell>
                  <TableCell className="font-mono text-xs text-muted-foreground max-sm:hidden">{s.ip_address ?? "—"}</TableCell>
                  <TableCell className="whitespace-normal text-muted-foreground">
                    <time dateTime={s.last_seen_at} title={formatDateTime(s.last_seen_at, locale)}>{relativeTime(s.last_seen_at, locale)}</time>
                  </TableCell>
                  <TableCell className="text-right">
                    {isCurrent(s)
                      ? <Badge variant="secondary">{labels.thisDevice}</Badge>
                      : <Button variant="ghost" size="sm" loading={pending === s.id} disabled={pending !== null} onClick={() => void revoke(s.id)}>{labels.revoke}</Button>}
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
        {sorted.length > SHOWN && (
          <div className="border-t px-4 py-2">
            <Button variant="link" size="sm" className="h-auto p-0" aria-expanded={all} onClick={() => setAll(!all)}>
              {all ? labels.sessionsFewer : labels.sessionsAll.replace("{n}", String(sorted.length))}
            </Button>
          </div>
        )}
      </Card>
      <ConfirmDialog open={confirmOthers} onOpenChange={setConfirmOthers} title={labels.revokeOthers}
        description={labels.revokeOthersDescription} destructive formatError={formatError}
        onConfirm={async () => { await onRevokeOthers(); }} />
    </div>
  );
}
