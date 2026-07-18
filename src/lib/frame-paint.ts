/**
 * Procedural gallery frames (§10): until photography lands, each slot is
 * painted at runtime in the site's own dusk palette — gradient, a low light
 * band, isobath arcs, grain, an index numeral. Palette-true and obviously
 * intentional; swapped for real images with no layout change.
 */

const PALETTES: [string, string, string][] = [
  ["#2E5A5F", "#10303A", "#C6603C"],
  ["#173F4C", "#0B2027", "#B98A4B"],
  ["#6E5F6B", "#24323B", "#E8A657"],
  ["#3E7C87", "#123039", "#C6603C"],
  ["#17454E", "#071820", "#B98A4B"],
  ["#0C1620", "#071820", "#B98A4B"],
];

/** Deterministic LCG so every visit paints the same frames. */
function lcg(seed: number) {
  let s = seed >>> 0;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0), s / 4294967296);
}

export const FRAME_W = 1200;
export const FRAME_H = 800;

export function paintFrame(index: number): HTMLCanvasElement {
  const [top, bottom, sun] = PALETTES[index % PALETTES.length];
  const rnd = lcg(index * 7919 + 17);
  const canvas = document.createElement("canvas");
  canvas.width = FRAME_W;
  canvas.height = FRAME_H;
  const ctx = canvas.getContext("2d")!;

  const g = ctx.createLinearGradient(0, 0, FRAME_W * 0.12, FRAME_H);
  g.addColorStop(0, top);
  g.addColorStop(1, bottom);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, FRAME_W, FRAME_H);

  // a low band of late light
  const bandY = FRAME_H * (0.42 + rnd() * 0.3);
  const bg = ctx.createLinearGradient(0, bandY - 90, 0, bandY + 90);
  bg.addColorStop(0, "rgba(0,0,0,0)");
  bg.addColorStop(0.5, hexWithAlpha(sun, 0.22 + rnd() * 0.1));
  bg.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = bg;
  ctx.fillRect(0, bandY - 90, FRAME_W, 180);

  // isobath arcs
  ctx.strokeStyle = "rgba(228, 222, 208, 0.08)";
  ctx.lineWidth = 1.2;
  const arcs = 5 + Math.floor(rnd() * 3);
  for (let i = 0; i < arcs; i++) {
    const y = FRAME_H * (0.1 + rnd() * 0.85);
    const bow = (rnd() - 0.5) * 220;
    ctx.beginPath();
    ctx.moveTo(-40, y);
    ctx.bezierCurveTo(
      FRAME_W * 0.33, y + bow,
      FRAME_W * 0.66, y - bow * (0.4 + rnd() * 0.8),
      FRAME_W + 40, y + (rnd() - 0.5) * 120,
    );
    ctx.stroke();
  }

  // grain
  const img = ctx.getImageData(0, 0, FRAME_W, FRAME_H);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rnd() - 0.5) * 14;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);

  // index numeral, faint, off-corner
  ctx.font = "700 200px monospace";
  ctx.fillStyle = "rgba(228, 222, 208, 0.05)";
  ctx.fillText(String(index + 1).padStart(2, "0"), FRAME_W * 0.72, FRAME_H * 0.88);

  return canvas;
}

/** Soft greyscale blob-noise displacement map. */
export function paintDisplacement(): HTMLCanvasElement {
  const size = 256;
  const rnd = lcg(4242);
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#808080";
  ctx.fillRect(0, 0, size, size);
  for (let i = 0; i < 70; i++) {
    const x = rnd() * size;
    const y = rnd() * size;
    const r = 20 + rnd() * 70;
    const v = Math.floor(rnd() * 255);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(${v},${v},${v},0.35)`);
    g.addColorStop(1, `rgba(${v},${v},${v},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, size, size);
  }
  return canvas;
}

function hexWithAlpha(hex: string, a: number): string {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${(n >> 16) & 255}, ${(n >> 8) & 255}, ${n & 255}, ${a})`;
}
