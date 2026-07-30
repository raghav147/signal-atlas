import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the completed Signal Atlas site", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<title>Signal Atlas/);
  assert.match(html, /Today&apos;s winners|Today's winners/);
  assert.match(html, /Big gains\. Unequal quality/);
  assert.match(html, /Three ways to frame the research/);
  assert.match(html, /INO-3107 FDA decision/);
  assert.match(html, /Research and paper-trading only/);
  assert.match(html, /property="og:image" content="https:\/\/signal-atlas-research\.raghavpsharma\.chatgpt\.site\/og-v2\.png"/);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/);
});

test("ships product metadata, interactions, and social preview", async () => {
  const [page, dashboard, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/portfolio-dashboard.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
    access(new URL("../public/og.png", import.meta.url)),
  ]);
  assert.match(page, /dynamic = "force-static"/);
  assert.match(dashboard, /useState\("signal"\)/);
  assert.match(dashboard, /setPortfolioKey/);
  assert.match(dashboard, /setStockFilter/);
  assert.match(layout, /Signal Atlas — Daily Market Leaders & Stock Research/);
  assert.match(layout, /summary_large_image/);
  assert.match(layout, /NEXT_PUBLIC_SITE_URL/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
});
