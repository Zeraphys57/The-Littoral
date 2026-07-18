// Probe: section document positions (pin spacer included) + the claimed
// --tideline-y value at each scroll stop.
import { chromium } from "playwright";

const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader"] });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
const page = await ctx.newPage();
await page.goto("http://localhost:3100", { waitUntil: "networkidle" });
await page.waitForTimeout(3000);

const info = await page.evaluate(() => {
  const out = { sections: {} };
  for (const el of document.querySelectorAll("[data-tideline]")) {
    const r = el.getBoundingClientRect();
    out.sections[el.id || el.tagName] = {
      docTop: Math.round(r.top + window.scrollY),
      h: Math.round(r.height),
      claims: el.dataset.tideline,
    };
  }
  out.docH = document.documentElement.scrollHeight;
  out.pinSpacer = !!document.querySelector(".pin-spacer");
  return out;
});
console.log(JSON.stringify(info, null, 2));

let current = 0;
for (const target of [1100, 2300, 3300, 4000, 4900, 5800, 6500, 7300, 8300]) {
  const delta = target - current;
  const chunks = Math.max(1, Math.ceil(Math.abs(delta) / 800));
  for (let i = 0; i < chunks; i++) {
    await page.mouse.wheel(0, delta / chunks);
    await page.waitForTimeout(90);
  }
  current = target;
  await page.waitForTimeout(1400);
  const s = await page.evaluate(() => ({
    y: Math.round(window.scrollY),
    tidelineY: document.documentElement.style.getPropertyValue("--tideline-y"),
  }));
  console.log(JSON.stringify(s));
}
await browser.close();
