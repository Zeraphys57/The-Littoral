// Probe: the Reserve form — date mins are set, submit composes a mailto
// and flips the status line; nothing errors.
import { chromium } from "playwright";

const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
const page = await (
  await browser.newContext({ viewport: { width: 1440, height: 900 } })
).newPage();
const errors = [];
page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
page.on("pageerror", (e) => errors.push(String(e)));

await page.goto("http://localhost:3100", { waitUntil: "networkidle" });
await page.waitForTimeout(3000);

await page.fill("#arrive", "2026-08-14");
await page.fill("#leave", "2026-08-17");
await page.selectOption("#guests", "2 adults + dog");
await page.selectOption("#room", "The Boathouse");

const mins = await page.evaluate(() => ({
  arriveMin: document.getElementById("arrive").min,
  leaveMin: document.getElementById("leave").min,
}));

await page.click('form[aria-label="Check dates"] button[type="submit"]');
await page.waitForTimeout(600);

const status = await page.evaluate(
  () =>
    document.querySelector('form[aria-label="Check dates"] [role="status"]')
      ?.textContent,
);

console.log(JSON.stringify({ mins, status }, null, 2));
console.log("console-errors:", JSON.stringify(errors));
await browser.close();
