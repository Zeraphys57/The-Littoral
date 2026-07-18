// Probe: the smooth in-page anchor flow. Wheel into the pinned rooms,
// click the visible "Check dates" link, and confirm the page sails to
// #reserve (with the tideline claimed by it) instead of jumping.
import { chromium } from "playwright";

const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));

await page.goto("http://localhost:3100", { waitUntil: "networkidle" });
await page.waitForTimeout(3000);

// wheel to the pinned rooms (Dune Room visible)
for (let i = 0; i < 5; i++) {
  await page.mouse.wheel(0, 700);
  await page.waitForTimeout(90);
}
await page.waitForTimeout(1400);
const before = await page.evaluate(() => Math.round(window.scrollY));

await page.getByRole("link", { name: "Check dates" }).first().click();
// sample mid-flight to prove it travels, not jumps
await page.waitForTimeout(600);
const midway = await page.evaluate(() => Math.round(window.scrollY));
await page.waitForTimeout(3400);

const after = await page.evaluate(() => ({
  y: Math.round(window.scrollY),
  hash: location.hash,
  tidelineY: document.documentElement.style.getPropertyValue("--tideline-y"),
  reserveTop: Math.round(
    document.getElementById("reserve").getBoundingClientRect().top,
  ),
  focused: document.activeElement?.id ?? null,
}));

console.log(JSON.stringify({ before, midway, after }, null, 2));
console.log("console-errors:", JSON.stringify(errors));
await browser.close();
