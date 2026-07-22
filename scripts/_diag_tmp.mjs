// TEMP diagnostic: composer ON vs OFF, extreme zoom on the horizon pixels.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";
const outDir = process.argv[2] ?? "diag";
mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });

async function run(query, tag) {
  const ctx = await browser.newContext({
    viewport: { width: 1440, height: 900 },
    deviceScaleFactor: 2,
  });
  const page = await ctx.newPage();
  await page.goto("http://localhost:3100" + query, { waitUntil: "networkidle" });
  await page.waitForTimeout(3000);
  // scroll so the WebGL horizon clears the DOM tide-line paper edge
  for (let i = 0; i < 1; i++) {
    await page.mouse.wheel(0, 600);
    await page.waitForTimeout(120);
  }
  await page.waitForTimeout(1600);
  // a 260x40 CSS-px strip across the horizon, blown up 2x by DPR
  await page.screenshot({
    path: `${outDir}/${tag}.png`,
    clip: { x: 500, y: 486, width: 300, height: 44 },
  });
  await ctx.close();
  console.log(tag, "done");
}

await run("", "with-fx");
await run("?nofx", "no-fx");
await browser.close();
