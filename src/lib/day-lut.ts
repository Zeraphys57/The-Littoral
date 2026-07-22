/**
 * The day at the coast — six light stops sampled by global scroll progress.
 * Everything that changes with the light (water uniforms, DOM grounds,
 * annotation time-of-day) reads from here.
 */

export type DayStop = {
  name: "dawn" | "morning" | "midday" | "golden" | "dusk" | "night";
  /** Logbook time shown in annotations. */
  time: string;
  sky: string;
  deep: string;
  shallow: string;
  sun: string;
};

// Warm, bright coastal palette to match the photography: turquoise water
// across the day, warm skies. Dusk/night keep their low luminance so the
// LightEngine still flips annotation ink to light over the dark evening
// sections (Staying/Reserve/Footer) — only the daytime brightens.
export const DAY_LUT: DayStop[] = [
  { name: "dawn",    time: "05:48", sky: "#E8CDBE", deep: "#1C4E5C", shallow: "#5EA6B4", sun: "#F2D1A2" },
  { name: "morning", time: "09:30", sky: "#CBDEE2", deep: "#176580", shallow: "#4DB2C4", sun: "#F4E3C4" },
  { name: "midday",  time: "12:45", sky: "#D6E8E8", deep: "#17738F", shallow: "#3CBDD0", sun: "#FAF1DC" },
  { name: "golden",  time: "17:20", sky: "#EEC994", deep: "#1D6472", shallow: "#52A8A2", sun: "#EFAA5A" },
  { name: "dusk",    time: "19:05", sky: "#7A5F5A", deep: "#17434F", shallow: "#3A6E74", sun: "#D67440" },
  { name: "night",   time: "22:10", sky: "#0E1A24", deep: "#0A2632", shallow: "#17434C", sun: "#C28C4C" },
];

export type DaySample = {
  sky: [number, number, number];
  deep: [number, number, number];
  shallow: [number, number, number];
  sun: [number, number, number];
  /** Index of the stop we're closest to (for labels). */
  stop: DayStop;
  /** 0–1 position between the two stops being blended. */
  blend: number;
};

export function hexToRgb(hex: string): [number, number, number] {
  const n = parseInt(hex.slice(1), 16);
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255];
}

function lerp3(
  a: [number, number, number],
  b: [number, number, number],
  t: number,
): [number, number, number] {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
}

const RGB_LUT = DAY_LUT.map((s) => ({
  sky: hexToRgb(s.sky),
  deep: hexToRgb(s.deep),
  shallow: hexToRgb(s.shallow),
  sun: hexToRgb(s.sun),
}));

/** Sample the day by global progress 0–1. */
export function sampleDay(progress: number): DaySample {
  const p = Math.min(1, Math.max(0, progress)) * (DAY_LUT.length - 1);
  const i = Math.min(DAY_LUT.length - 2, Math.floor(p));
  const t = p - i;
  const a = RGB_LUT[i];
  const b = RGB_LUT[i + 1];
  return {
    sky: lerp3(a.sky, b.sky, t),
    deep: lerp3(a.deep, b.deep, t),
    shallow: lerp3(a.shallow, b.shallow, t),
    sun: lerp3(a.sun, b.sun, t),
    stop: DAY_LUT[t < 0.5 ? i : i + 1],
    blend: t,
  };
}

export function rgbToCss([r, g, b]: [number, number, number]): string {
  return `rgb(${Math.round(r * 255)} ${Math.round(g * 255)} ${Math.round(b * 255)})`;
}

/**
 * Sun position along its day arc: rises from below the horizon at dawn,
 * peaks near midday, sets through dusk, gone at night.
 * Returns [x, y, z] in water-scene terms; y < 0 means below the horizon.
 */
export function sunPosition(progress: number): [number, number, number] {
  const p = Math.min(1, Math.max(0, progress));
  // Arc across the sky: x sweeps -1 → 1, y follows a sine that starts
  // just below the horizon and dips well below it after dusk.
  const x = -1 + 2 * p;
  const y = Math.sin(p * Math.PI) * 0.85 - 0.08;
  return [x * 6, y * 5, -8];
}
