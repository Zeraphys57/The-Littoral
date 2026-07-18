"use client";

import { useEffect } from "react";
import { onScrollUpdate } from "@/lib/scroll";
import { sampleDay, rgbToCss } from "@/lib/day-lut";

/**
 * The temporal system (§2.1/§4): global scroll progress → day light.
 * Writes the sampled LUT colours to CSS custom properties so the DOM
 * (DayField, scrims, grounds, annotation ink) moves through the same day
 * as the water shader — one source of truth, two renderers.
 */
export function LightEngine() {
  useEffect(() => {
    const root = document.documentElement.style;
    let raf = 0;

    const unsub = onScrollUpdate((s) => {
      // coalesce to one style write per frame
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        const day = sampleDay(s.progress);
        root.setProperty("--day-sky", rgbToCss(day.sky));
        root.setProperty("--day-deep", rgbToCss(day.deep));
        root.setProperty("--day-shallow", rgbToCss(day.shallow));
        root.setProperty("--day-sun", rgbToCss(day.sun));

        // annotation ink rides the sky's luminance: dark ink over pale dawn
        // and midday skies, oyster ink as dusk falls. Continuous, no flicker.
        const [r, g, b] = day.sky;
        const lum = 0.2126 * r + 0.7152 * g + 0.0722 * b;
        // steep flip: a short crossing keeps the mid-grey moment brief
        const dark = Math.max(0, Math.min(1, (lum - 0.34) / 0.05));
        const pct = Math.round(dark * 100);
        root.setProperty(
          "--annot-ink",
          `color-mix(in srgb, var(--color-abyss) ${pct}%, var(--color-oyster))`,
        );
        root.setProperty(
          "--ink-strong",
          `color-mix(in srgb, var(--color-abyss) ${pct}%, var(--color-foam))`,
        );
      });
    });

    return () => {
      unsub();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return null;
}
