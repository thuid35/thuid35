import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import test from "node:test";

const PORT = 3041;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const BUILD_DIR = path.join(process.cwd(), ".next/server/app");

let serverProcess;

async function waitForServer(timeoutMs = 10000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${BASE_URL}/robots.txt`);
      if (res.ok) return;
    } catch {
      // retry until ready
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error("Timed out waiting for Next.js production server");
}

test.before(async () => {
  assert.ok(fs.existsSync(BUILD_DIR), "Run `npm run build` before `npm test`.");
  serverProcess = spawn("npx", ["next", "start", "-p", String(PORT), "-H", "127.0.0.1"], {
    stdio: "ignore",
  });
  await waitForServer();
});

test.after(() => {
  if (serverProcess && !serverProcess.killed) {
    serverProcess.kill("SIGTERM");
  }
});

test("Markdown content negotiation on homepage and subpages", async () => {
  for (const route of ["/", "/events/2023", "/events/2026", "/about", "/contact", "/privacy"]) {
    const mdRes = await fetch(`${BASE_URL}${route}`, {
      headers: { Accept: "text/markdown" },
    });
    assert.equal(mdRes.status, 200, `${route} should return 200 for text/markdown`);
    assert.match(mdRes.headers.get("content-type") || "", /^text\/markdown/i);
    assert.match(mdRes.headers.get("vary") || "", /\baccept\b/i);
    assert.match(mdRes.headers.get("content-signal") || "", /ai-input=yes/i);
    const mdBody = await mdRes.text();
    assert.ok(mdBody.startsWith("# "), `${route} Markdown should start with an H1 heading`);
    assert.ok(mdBody.length >= 200, `${route} Markdown body should be substantive`);
  }

  const htmlRes = await fetch(`${BASE_URL}/`, {
    headers: { Accept: "text/html,application/xhtml+xml,*/*;q=0.8" },
  });
  assert.equal(htmlRes.status, 200);
  assert.match(htmlRes.headers.get("content-type") || "", /^text\/html/i);
  const linkHeaders = htmlRes.headers.getSetCookie
    ? (htmlRes.headers.get("link") || "").split("rel=\"sitemap\"").length - 1
    : 1;
  assert.equal(linkHeaders, 1, "Link header should not be duplicated");
});

test("Agent-friendly 404 returns HTTP 404 with Markdown error and discovery links", async () => {
  const res = await fetch(`${BASE_URL}/__ora-404-probe-test`, {
    headers: { Accept: "text/markdown" },
  });
  assert.equal(res.status, 404);
  assert.match(res.headers.get("content-type") || "", /^text\/markdown/i);
  assert.match(res.headers.get("vary") || "", /\baccept\b/i);
  assert.equal(res.headers.get("x-robots-tag"), "noindex");
  const body = await res.text();
  assert.ok(body.length >= 100);
  assert.match(body, /llms\.txt/);
  assert.match(body, /sitemap\.xml/);

  const html404 = await fetch(`${BASE_URL}/__ora-404-probe-test`, {
    headers: { Accept: "text/html" },
  });
  assert.equal(html404.status, 404);
  assert.match(html404.headers.get("content-type") || "", /^text\/html/i);
});

test("Legacy /apple-icon redirects cleanly to static /apple-touch-icon.png", async () => {
  const redir = await fetch(`${BASE_URL}/apple-icon?7e2aa8318f7fb164`, {
    redirect: "manual",
  });
  assert.equal(redir.status, 308);
  const location = new URL(redir.headers.get("location") || "", BASE_URL);
  assert.equal(location.pathname, "/apple-touch-icon.png");
  assert.equal(location.search, "");

  const icon = await fetch(`${BASE_URL}/apple-touch-icon.png`);
  assert.equal(icon.status, 200);
  assert.equal(icon.headers.get("content-type"), "image/png");
});

test("llms.txt and llms-full.txt contain when-to-use agent guidance", async () => {
  for (const endpoint of ["/llms.txt", "/llms-full.txt"]) {
    const res = await fetch(`${BASE_URL}${endpoint}`);
    assert.equal(res.status, 200);
    assert.match(res.headers.get("content-type") || "", /^text\/plain/i);
    const body = await res.text();
    assert.match(body, /When to Use This Site/i);
    assert.match(body, /Accept: text\/markdown/i);
  }
});

test("Trust anchor pages (/about, /contact, /privacy) have >= 500 chars and complete Organization schema", () => {
  for (const file of ["index.html", "about.html", "contact.html", "privacy.html"]) {
    const html = fs.readFileSync(path.join(BUILD_DIR, file), "utf8");
    const main = (html.match(/<main[^>]*>(.*?)<\/main>/s)?.[1] || "")
      .replace(/<[^>]+>/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    assert.ok(main.length >= 500, `${file} main content must be >= 500 chars (got ${main.length})`);

    const ldMatch = html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);
    assert.ok(ldMatch, `${file} must include JSON-LD`);
    const graph = JSON.parse(ldMatch[1])["@graph"];
    const org = graph.find((n) => n["@type"] === "Organization");
    assert.ok(org, `${file} must include Organization schema`);
    assert.ok(org.address, `${file} Organization must include address`);
    assert.ok(org.email && org.telephone && org.contactPoint, `${file} Organization must include contact details`);

    const idSet = new Set(graph.map((n) => n["@id"]).filter(Boolean));
    const refs = [...JSON.stringify(graph).matchAll(/"@id":"([^"]+)"/g)].map((m) => m[1]);
    const dangling = [...new Set(refs)].filter((id) => !idSet.has(id));
    assert.deepEqual(dangling, [], `${file} must have zero dangling JSON-LD @id refs`);

    assert.ok(!html.includes("/apple-icon?"), `${file} should not emit hashed /apple-icon? URL`);
    assert.ok(html.includes("/apple-touch-icon.png"), `${file} should reference /apple-touch-icon.png`);

    if (file === "index.html") {
      const webpage = graph.find((n) => n["@type"] === "CollectionPage");
      assert.ok(webpage, "index.html must include CollectionPage schema");
      const firstKeywords = String(webpage.keywords).split(",").map((s) => s.trim()).slice(0, 2);
      assert.deepEqual(firstKeywords, ["展覽回顧", "活動回顧"]);
      for (const term of firstKeywords) {
        assert.ok(main.includes(term), `Homepage content should include product term: ${term}`);
      }
      assert.deepEqual(org.knowsAbout.slice(0, 2), ["展覽回顧", "活動回顧"]);
    }
  }
});
