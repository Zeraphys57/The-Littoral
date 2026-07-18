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

export const DAY_LUT: DayStop[] = [
  { name: "dawn",    time: "05:48", sky: "#C9B7B0", deep: "#24323B", shallow: "#6E7E7E", sun: "#E9C7A0" },
  { name: "morning", time: "09:30", sky: "#CBD3CE", deep: "#1E4652", shallow: "#4E8791", sun: "#F0DDBE" },
  { name: "midday",  time: "12:45", sky: "#DDE4DE", deep: "#1C5A66", shallow: "#4FA0A6", sun: "#F6EDD8" },
  { name: "golden",  time: "17:20", sky: "#E3C79B", deep: "#17454E", shallow: "#4A8A82", sun: "#E8A657" },
  { name: "dusk",    time: "19:05", sky: "#6E5F6B", deep: "#10303A", shallow: "#2E5A5F", sun: "#C6603C" },
  { name: "night",   time: "22:10", sky: "#0C1620", deep: "#071820", shallow: "#123039", sun: "#B98A4B" },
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
