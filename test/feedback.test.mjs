import assert from "node:assert/strict";
import { test } from "node:test";
import { createElement as h } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { EmptyState } from "@raulaguila/maat-ui/empty-state";
import { PasswordInput } from "@raulaguila/maat-ui/password-input";
import { QueryErrorState } from "@raulaguila/maat-ui/query-error-state";
import { FamilyUIProvider } from "@raulaguila/maat-ui/labels";

test("a compact empty state only announces the supplied title", () => {
  const html = renderToStaticMarkup(h(EmptyState, { compact: true, title: "Sem arquivos", action: "Enviar" }));
  assert.match(html, /role="status"/);
  assert.match(html, /Sem arquivos/);
  assert.doesNotMatch(html, /Enviar/);
});

test("failed queries and password controls use the application's language", () => {
  const labels = { close: "Close", rows: "Rows", of: "of", previous: "Previous", next: "Next",
    errorTitle: "Unavailable", errorDescription: "Details", retry: "Try again", showPassword: "Reveal" };
  const render = node => renderToStaticMarkup(h(FamilyUIProvider, { labels }, node));
  assert.match(render(h(PasswordInput)), /aria-label="Reveal"/);
  assert.match(render(h(PasswordInput)), /type="password"/);
  const normal = render(h(QueryErrorState, { onRetry() {} }));
  assert.match(normal, /Unavailable/);
  assert.match(normal, /Try again/);
  assert.match(normal, /Details/);
  const forbidden = render(h(QueryErrorState, { description: "" }));
  assert.doesNotMatch(forbidden, /Details|<button/);
});

test("the auth card takes the product's wordmark, controls and brand column", async () => {
  const { AuthCard } = await import("@raulaguila/maat-ui/auth-card");
  const html = renderToStaticMarkup(h(AuthCard, {
    title: "Entrar", wordmark: height => h("img", { alt: "", height }), controls: h("button", {}, "Tema"),
    panel: { tagline: "Dados prontos", body: "Para treinar" },
  }, h("input")));
  assert.match(html, /<h1[^>]*>Entrar<\/h1>/);
  assert.match(html, /height="36"/);
  assert.match(html, /height="44"/);
  assert.match(html, /Dados prontos/);
  assert.equal(html.match(/>Tema</g).length, 2);
});

test("devices get a short name", async () => {
  const { describeDevice } = await import("@raulaguila/maat-ui/device");
  const ua = "Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/152.0 Safari/537.36";
  assert.deepEqual(describeDevice(ua), { label: "Chrome 152 · Linux", mobile: false });
  assert.deepEqual(describeDevice(null), { label: null, mobile: false });
});
