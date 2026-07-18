// Builds /public/og.png — the designed OG card (§9): wordmark standing on a
// hairline horizon over deep water at first light. Brand fonts embedded as
// data URLs so the render is exact and self-contained.
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const font = (rel) =>
  `data:font/woff2;base64,${readFileSync(join(root, "src/fonts", rel)).toString("base64")}`;

const html = `<!doctype html><html><head><style>
@font-face { font-family: Cabinet; src: url(${font("CabinetGrotesk-Variable.woff2")}) format("woff2"); font-weight: 100 900; }
@font-face { font-family: Mono; src: url(${font("SpaceMono-Regular.woff2")}) format("woff2"); }
@font-face { font-family: Switzer; src: url(${font("Switzer-Variable.woff2")}) format("woff2"); font-weight: 100 900; }
* { margin: 0; }
</style></head><body>
<div style="width:1200px;height:630px;position:relative;overflow:hidden;background:#0B2027">
  <!-- dawn sky -->
  <div style="position:absolute;left:0;right:0;top:0;height:347px;
    background:linear-gradient(to bottom,#D3C6BF 0%,#C9B7B0 62%,#C2ADA4 100%)"></div>
  <!-- deep water -->
  <div style="position:absolute;left:0;right:0;top:347px;bottom:0;
    background:linear-gradient(to bottom,#3A5058 0%,#24323B 34%,#0B2027 100%)"></div>
  <!-- sun just under the horizon: a quiet glint on the water -->
  <div style="position:absolute;left:610px;top:347px;width:340px;height:150px;
    background:radial-gradient(ellipse 50% 40% at 50% 0%,rgba(233,199,160,0.55),rgba(233,199,160,0) 70%)"></div>
  <!-- the tide-line -->
  <div style="position:absolute;left:0;right:0;top:346px;height:2px;
    background:linear-gradient(to right,rgba(154,143,115,0.55),#9A8F73 35%,#B98A4B 50%,#9A8F73 65%,rgba(154,143,115,0.55))"></div>
  <!-- wordmark standing on the line -->
  <div style="position:absolute;left:96px;bottom:298px">
    <div style="font-family:Cabinet;font-weight:700;font-size:92px;letter-spacing:0.32em;color:#0B2027">THE&nbsp;LITTORAL</div>
  </div>
  <div style="position:absolute;left:100px;top:388px;font-family:Switzer;font-weight:300;font-size:30px;color:#E4DED0">
    A house on the edge of the tide.
  </div>
  <!-- logbook annotations -->
  <div style="position:absolute;right:96px;top:56px;text-align:right;font-family:Mono;font-size:17px;letter-spacing:0.14em;color:#4A4640">
    34°28′ S · 150°54′ E<br/><span style="display:inline-block;margin-top:8px">FIRST LIGHT 05:48 · ◐</span>
  </div>
  <div style="position:absolute;left:100px;bottom:52px;font-family:Mono;font-size:17px;letter-spacing:0.14em;color:#9A8F73">
    01 · DAWN · TIDE 0.3 M ↑ · TWELVE ROOMS
  </div>
</div>
</body></html>`;

const browser = await chromium.launch();
const page = await (
  await browser.newContext({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
).newPage();
await page.setContent(html, { waitUntil: "networkidle" });
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: join(root, "public/og.png") });
await browser.close();
console.log("wrote public/og.png");
