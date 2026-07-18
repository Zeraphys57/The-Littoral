// Layout check at any viewport: samples the whole scroll evenly, screenshots
// each stop, and flags horizontal overflow (docWidth > innerWidth).
// usage: node shots-viewport.mjs <WxH> <outDir> [stops=8] [url]
import { chromium } from "playwright";
import { mkdirSync } from "node:fs";

const [w, h] = (process.argv[2] ?? "390x844").split("x").map(Number);
const outDir = process.argv[3] ?? "shots";
const stopCount = Number(process.argv[4] ?? 8);
const url = process.argv[5] ?? "http://localhost:3100";
const reduced = process.env.REDUCED_MOTION === "1";

mkdirSync(outDir, { recursive: true });

const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
const ctx = await browser.newContext({
  viewport: { width: w, height: h },
  reducedMotion: reduced ? "reduce" : "no-preference",
});
const page = await ctx.newPage();
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));

await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(3000);

const docH = await page.evaluate(
  () => document.documentElement.scrollHeight - window.innerHeight,
);
const stops = Array.from({ length: stopCount + 1 }, (_, i) =>
  Math.round((docH * i) / stopCount),
);

let current = 0;
const overflows = [];
for (const target of stops) {
  const delta = target - current;
  const chunks = Math.max(1, Math.ceil(Math.abs(delta) / 700));
  for (let i = 0; i < chunks; i++) {
    await page.mouse.wheel(0, delta / chunks);
    await page.waitForTimeout(70);
  }
  current = target;
  await page.waitForTimeout(1400);
  const s = await page.evaluate(() => ({
    y: Math.round(window.scrollY),
    over: Math.max(
      0,
      document.documentElement.scrollWidth - window.innerWidth,
    ),
  }));
  if (s.over > 0) overflows.push(s);
  await page.screenshot({ path: `${outDir}/y${String(s.y).padStart(5, "0")}.png` });
  console.log(`shot ${w}x${h} y=${s.y} overflowX=${s.over}px`);
}

console.log("h-overflow stops:", JSON.stringify(overflows));
console.log("console-errors:", JSON.stringify(errors));
await browser.close();
