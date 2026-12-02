"use client";

import { useEffect, useState } from "react";
import { ConfirmDialog } from "./confirm-dialog.js";
import { useFamilyLabels } from "./labels.js";

/** The value once it has stopped changing for `ms`; keeps typing from firing a request per key. */
export function useDebounced<T>(value: T, ms = 300): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), ms);
    return () => clearTimeout(id);
  }, [value, ms]);
  return debounced;
}

/**
 * Guards unsaved work while `dirty`: tab close and reload always ask. With `onOpenChange` (a dialog),
 * `requestClose` replaces it and asks before closing through `discardDialog`, which the caller renders.
 * Without it (a page), clicks on in-app links ask first.
 * shortcut: browser back/forward inside the app is not caught, the App Router has no blocking API.
 */
export function useDiscardChanges(dirty: boolean, onOpenChange?: (open: boolean) => void) {
  const labels = useFamilyLabels();
  const [confirmOpen, setConfirmOpen] = useState(false);
  const guardLinks = !onOpenChange;
  const message = labels.discardChanges;
  useEffect(() => {
    if (!dirty) return;
    const unload = (e: BeforeUnloadEvent) => { e.preventDefault(); e.returnValue = ""; };
    const click = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest("a[href]");
      if (!a || a.getAttribute("target") === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey) return;
      if (!window.confirm(message)) { e.preventDefault(); e.stopPropagation(); }
    };
    window.addEventListener("beforeunload", unload);
    if (guardLinks) document.addEventListener("click", click, true);
    return () => {
      window.removeEventListener("beforeunload", unload);
      document.removeEventListener("click", click, true);
    };
  }, [dirty, guardLinks, message]);
  const requestClose = (next: boolean) => {
    if (!next && dirty) setConfirmOpen(true);
    else onOpenChange?.(next);
  };
  const discardDialog = <ConfirmDialog open={confirmOpen} onOpenChange={setConfirmOpen}
    title={labels.discardTitle} description={labels.discardChanges}
    cancelLabel={labels.keepEditing} confirmLabel={labels.discard} destructive
    onConfirm={() => onOpenChange?.(false)} />;
  return { requestClose, discardDialog };
}

/** The token an e-mail link carries (`#token=`, or `?token=` from links sent before the fragment), and the address without it. */
export function takeToken(href: string): { token: string | null; clean: string } {
  const url = new URL(href);
  const token = new URLSearchParams(url.hash.slice(1)).get("token") ?? url.searchParams.get("token");
  url.searchParams.delete("token");
  if (new URLSearchParams(url.hash.slice(1)).has("token")) url.hash = "";
  return { token, clean: url.pathname + url.search + url.hash };
}

/**
 * Reads the link's token once mounted and clears it from the address bar, so it stays out of history and
 * of any server log. `read` turns true after the first look; `setToken` takes a pasted one.
 */
export function useHashToken() {
  const [token, setToken] = useState("");
  const [read, setRead] = useState(false);
  useEffect(() => {
    const take = () => {
      const { token: fromLink, clean } = takeToken(window.location.href);
      setRead(true);
      if (!fromLink) return;
      setToken(fromLink);
      window.history.replaceState(null, "", clean);
    };
    take();
    // A link pasted into the same tab changes only the fragment, so the page does not reload.
    window.addEventListener("hashchange", take);
    return () => window.removeEventListener("hashchange", take);
  }, []);
  return { token, setToken, read };
}
