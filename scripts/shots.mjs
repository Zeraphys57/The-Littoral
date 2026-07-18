// Screenshot driver for The Littoral dev server.
// usage: node shots.mjs <url> <outDir> <wheelStops>  e.g. "0,1200,4000"
// Scrolls with real wheel events so Lenis is exercised, not bypassed.
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const url = process.argv[2] ?? "http://localhost:3100";
const outDir = process.argv[3] ?? "shots";
const stops = (process.argv[4] ?? "0").split(",").map(Number);
const reduced = process.env.REDUCED_MOTION === "1";

mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({
  args: ["--enable-unsafe-swiftshader"],
});
const ctx = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  reducedMotion: reduced ? "reduce" : "no-preference",
});
const page = await ctx.newPage();
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));

await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(3000); // let the preloader finish

let current = 0;
for (const target of stops) {
  // wheel toward the target in chunks so Lenis smooths naturally
  const delta = target - current;
  const chunks = Math.max(1, Math.ceil(Math.abs(delta) / 800));
  for (let i = 0; i < chunks; i++) {
    await page.mouse.wheel(0, delta / chunks);
    await page.waitForTimeout(90);
  }
  current = target;
  await page.waitForTimeout(1600); // settle
  const y = await page.evaluate(() => Math.round(window.scrollY));
  await page.screenshot({ path: `${outDir}/y${y}.png` });
  console.log(`shot at scrollY=${y}`);
}

console.log("console-errors:", JSON.stringify(errors, null, 2));
await browser.close();
