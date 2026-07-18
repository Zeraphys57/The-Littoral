// M6 verification: SEO surfaces respond, head metadata + JSON-LD are in the
// document, and load-time vitals (LCP / CLS / long tasks) are within budget.
import { chromium } from "playwright";

const base = "http://localhost:3100";

// 1 — endpoints
const endpoints = ["/og.png", "/icon", "/apple-icon", "/robots.txt", "/sitemap.xml"];
for (const p of endpoints) {
  const r = await fetch(base + p);
  console.log(`${p}: ${r.status} ${r.headers.get("content-type")}`);
}

// 2 — head + vitals
const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
const page = await (
  await browser.newContext({ viewport: { width: 1440, height: 900 } })
).newPage();
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));

await page.addInitScript(() => {
  window.__vitals = { lcp: 0, cls: 0, longTasks: 0, longest: 0 };
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) window.__vitals.lcp = e.startTime;
  }).observe({ type: "largest-contentful-paint", buffered: true });
  new PerformanceObserver((l) => {
    for (const e of l.getEntries())
      if (!e.hadRecentInput) window.__vitals.cls += e.value;
  }).observe({ type: "layout-shift", buffered: true });
  new PerformanceObserver((l) => {
    for (const e of l.getEntries()) {
      window.__vitals.longTasks += 1;
      window.__vitals.longest = Math.max(window.__vitals.longest, e.duration);
    }
  }).observe({ type: "longtask", buffered: true });
});

await page.goto(base, { waitUntil: "networkidle" });
await page.waitForTimeout(3500);

const head = await page.evaluate(() => {
  const meta = (sel) => document.querySelector(sel)?.getAttribute("content") ?? null;
  const ld = document.querySelector('script[type="application/ld+json"]');
  const schema = ld ? JSON.parse(ld.textContent) : null;
  return {
    title: document.title,
    canonical: document.querySelector('link[rel="canonical"]')?.href ?? null,
    ogImage: meta('meta[property="og:image"]'),
    ogType: meta('meta[property="og:type"]'),
    twitterCard: meta('meta[name="twitter:card"]'),
    themeColor: meta('meta[name="theme-color"]'),
    icons: Array.from(document.querySelectorAll('link[rel*="icon"]')).map((l) => l.href),
    schemaType: schema?.["@type"] ?? null,
    schemaGeo: schema?.geo ?? null,
    schemaPrice: schema?.priceRange ?? null,
    h1Count: document.querySelectorAll("h1").length,
    langAttr: document.documentElement.lang,
  };
});
const vitals = await page.evaluate(() => window.__vitals);

console.log(JSON.stringify({ head, vitals }, null, 2));
console.log("console-errors:", JSON.stringify(errors));
await browser.close();
