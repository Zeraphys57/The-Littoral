"use client";

import { useEffect, useRef } from "react";
import { onScrollUpdate } from "@/lib/scroll";
import { sampleDay } from "@/lib/day-lut";
import { tideAt, MOON_GLYPH, COORDINATES } from "@/lib/tide";

/**
 * THE SIGNATURE (§2.6): the persistent hydrographic tide-line.
 * A single hairline that is the sea horizon in the hero and repositions per
 * section (M2/M4 drive --tideline-y). Riding on it: live logbook readings —
 * time-of-day, tide height, moon, coordinates — updated straight to the DOM
 * so nothing re-renders at scroll rate.
 */
export function TideLine() {
  const timeRef = useRef<HTMLSpanElement>(null);
  const tideRef = useRef<HTMLSpanElement>(null);
  const annotsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return onScrollUpdate((s) => {
      const day = sampleDay(s.progress);
      const tide = tideAt(s.progress);
      if (timeRef.current) {
        timeRef.current.textContent = `${day.stop.time} · ${day.stop.name.toUpperCase()}`;
      }
      if (tideRef.current) {
        tideRef.current.textContent = tide.label;
      }
      // in the hero the corner block holds the readings — the line rides bare
      if (annotsRef.current) {
        annotsRef.current.style.opacity = s.progress < 0.035 ? "0" : "1";
      }
    });
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 z-20"
      style={{
        top: "var(--tideline-y, 55svh)",
        transition: "top 0.9s cubic-bezier(0.65, 0, 0.35, 1)",
      }}
    >
      <div className="relative">
        {/* the hairline itself — rope, with a breath of brass at centre */}
        <div
          className="h-px w-full"
          style={{
            background:
              "linear-gradient(to right, color-mix(in srgb, var(--color-rope) 55%, transparent), var(--color-rope) 35%, var(--color-brass) 50%, var(--color-rope) 65%, color-mix(in srgb, var(--color-rope) 55%, transparent))",
          }}
        />
        {/* logbook readings riding the line */}
        <div
          ref={annotsRef}
          className="annot absolute inset-x-0 -top-6 flex items-baseline justify-between px-6 md:px-16"
          style={{
            color: "var(--annot-ink, var(--color-rope))",
            opacity: 0,
            transition: "opacity 0.6s ease",
          }}
        >
          <span className="line-label flex gap-5">
            <span ref={timeRef} className="tabular">05:48 · DAWN</span>
            <span ref={tideRef} className="tabular hidden sm:inline">TIDE 0.3 M ↑</span>
          </span>
          <span className="line-label tabular hidden md:inline">
            {COORDINATES} · {MOON_GLYPH}
          </span>
        </div>
      </div>
    </div>
  );
}
