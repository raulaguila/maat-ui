import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { formatBytes, formatDateTime, formatDuration, relativeTime } from "@raulaguila/maat-ui/format";
import { passwordScore, PasswordStrength } from "@raulaguila/maat-ui/password-strength";
import { takeToken } from "@raulaguila/maat-ui/hooks";
import { FamilyUIProvider, familyLabelsEn } from "@raulaguila/maat-ui/labels";
import { FormField } from "@raulaguila/maat-ui/form-field";
import { Button } from "@raulaguila/maat-ui/button";
import { SortHead } from "@raulaguila/maat-ui/sort-head";
import { Breadcrumb } from "@raulaguila/maat-ui/breadcrumb";
import { NotificationBell } from "@raulaguila/maat-ui/notification-bell";
import { prePaintScript } from "@raulaguila/maat-ui/pre-paint";
import { NotFoundScreen, ErrorScreen } from "@raulaguila/maat-ui/error-screens";

const now = Date.parse("2026-12-02T12:00:00Z");
const ago = s => new Date(now - s * 1000).toISOString();

test("relative time says agora under a minute and counts weeks", () => {
  assert.equal(relativeTime(ago(30), "pt-BR", now), "agora");
  assert.equal(relativeTime(ago(30), "en-US", now), "now");
  assert.equal(relativeTime(ago(3 * 3600), "pt-BR", now), "há 3 horas");
  assert.equal(relativeTime(ago(14 * 86400), "pt-BR", now), "há 2 semanas");
  assert.equal(relativeTime(ago(86400), "en-US", now), "yesterday");
  assert.equal(relativeTime(new Date(now + 5 * 60000), "en-US", now), "in 5 minutes");
  assert.equal(relativeTime("not a date", "pt-BR", now), "");
});

test("date and time use medium date, short time, and long time for audit", () => {
  const short = formatDateTime("2026-12-02T12:05:00Z", "en-US");
  assert.match(short, /Dec 2, 2026/);
  assert.doesNotMatch(short, /:\d\d:\d\d/);
  assert.match(formatDateTime("2026-12-02T12:05:00Z", "en-US", { long: true }), /:\d\d:\d\d/);
  assert.equal(formatDateTime("x", "pt-BR"), "");
});

test("bytes and durations go through Intl", () => {
  assert.equal(formatBytes(512, "en-US"), "512 byte");
  assert.equal(formatBytes(1536, "pt-BR"), "1,5 kB");
  assert.equal(formatBytes(5 * 1024 ** 3, "en-US"), "5 GB");
  assert.equal(formatDuration(3725, "en-US"), "1 hr 2 min");
  assert.equal(formatDuration(3605, "en-US"), "1 hr");
  assert.equal(formatDuration(42, "pt-BR"), "42 s");
  assert.equal(formatDuration(0, "pt-BR"), "0 s");
});

test("password score", () => {
  assert.equal(passwordScore("short"), 0);
  assert.equal(passwordScore("abcdefgh"), 1);
  assert.equal(passwordScore("abcdefghijkl"), 2);
  assert.equal(passwordScore("Abcdefgh"), 2);
  assert.equal(passwordScore("Abcdefghijk1!"), 4);
  assert.equal(renderToStaticMarkup(h(PasswordStrength, { password: "" })), "");
  assert.match(renderToStaticMarkup(h(PasswordStrength, { password: "Abcdefghijk1!" })), /Forte/);
});

test("the link token comes from the fragment or an old query and leaves the address", () => {
  assert.deepEqual(takeToken("https://x.test/reset#token=abc"), { token: "abc", clean: "/reset" });
  assert.deepEqual(takeToken("https://x.test/reset?token=old&next=%2F"), { token: "old", clean: "/reset?next=%2F" });
  assert.deepEqual(takeToken("https://x.test/reset#tab"), { token: null, clean: "/reset#tab" });
});

test("controls announce errors, loading and sort state", () => {
  const field = renderToStaticMarkup(h(FormField, { id: "e", label: "E-mail", description: "Hint", error: "Bad" }, h("input", { id: "e" })));
  assert.match(field, /aria-invalid="true"/);
  assert.match(field, /aria-describedby="e-note"/);
  assert.match(field, /role="alert"[^>]*>Bad</);
  assert.doesNotMatch(field, /Hint/);
  const button = renderToStaticMarkup(h(Button, { loading: true }, "Salvar"));
  assert.match(button, /disabled/);
  assert.match(button, /aria-busy="true"/);
  assert.match(button, /Salvar/);
  const head = renderToStaticMarkup(h("table", {}, h("thead", {}, h("tr", {}, h(SortHead, { field: "name", label: "Nome", sort: "name", order: "desc", onSort() {} })))));
  assert.match(head, /aria-sort="descending"/);
});

test("the host's labels and link reach the shared pieces", () => {
  const Link = ({ href, ...p }) => h("a", { href, "data-router": "", ...p });
  const render = node => renderToStaticMarkup(h(FamilyUIProvider, { labels: familyLabelsEn, locale: "en-US", link: Link }, node));
  const bell = render(h(NotificationBell, { count: 120, href: "/n" }));
  assert.match(bell, /aria-label="Notifications, 120 unread"/);
  assert.match(bell, /data-router/);
  assert.match(bell, />99\+</);
  const trail = render(h(Breadcrumb, { items: [{ label: "Home", href: "/" }, { label: "WS", href: "/w", scope: true }, { label: "Page" }] }));
  assert.match(trail, /aria-label="Page path"/);
  assert.match(trail, /aria-current="page"[^>]*>Page</);
  assert.match(prePaintScript({ uiKey: "ui", densityKey: "density" }), /localStorage.getItem\("ui"\)/);
});

test("error screens give the page its h1", () => {
  for (const screen of [h(NotFoundScreen), h(ErrorScreen, { reset: () => {} })]) {
    const html = renderToStaticMarkup(h(FamilyUIProvider, { labels: familyLabelsEn }, screen));
    assert.equal(html.match(/<h1/g)?.length, 1);
  }
});

test("floating field associates a visible label, autofill and error with its input", () => {
  const html = renderToStaticMarkup(h(FormField, { floating: true, id: "email", label: "E-mail", error: "Invalid" },
    h("input", { type: "email", autoComplete: "email" })));
  assert.match(html, /data-ui-floating-control/);
  assert.match(html, /<label[^>]*for="email"[^>]*>E-mail<\/label>/);
  assert.match(html, /<input[^>]*autoComplete="email"[^>]*id="email"[^>]*placeholder=" "[^>]*aria-invalid="true"[^>]*aria-describedby="email-note"/i);
});

test("floating native select keeps its id, label and validation notes", () => {
  const html = renderToStaticMarkup(h(FormField, { floating: "select", label: "Idioma", error: "Required" },
    h("select", { id: "language", "aria-describedby": "hint" }, h("option", { value: "" }, "Choose"))));
  assert.match(html, /data-ui-floating-control="select"/);
  assert.match(html, /<label[^>]*for="language"/);
  assert.match(html, /<select[^>]*aria-describedby="hint language-note"[^>]*aria-invalid="true"/);
  assert.doesNotMatch(html, /placeholder=/);
});

test("floating textarea retains its label, placeholder, value and error description", () => {
  const html = renderToStaticMarkup(h(FormField, { floating: "textarea", id: "notes", label: "Notes", error: "Required" },
    h("textarea", { placeholder: "Write here", defaultValue: "First\nSecond", "aria-describedby": "help" })));
  assert.match(html, /data-ui-floating-control="textarea"/);
  assert.match(html, /<label[^>]*for="notes"/);
  assert.match(html, /placeholder="Write here"/);
  assert.match(html, /aria-describedby="help notes-note"/);
  assert.match(html, /aria-invalid="true"/);
  assert.match(html, />First\nSecond<\/textarea>/);
});
