"use client";

import { useEffect } from "react";
import { onScrollUpdate } from "@/lib/scroll";
import { prefersReducedMotion } from "@/lib/motion";

/**
 * Repositions the tide-line per section (§2.6). Any element carrying
 * data-tideline="<svh>" claims the line while it straddles the viewport
 * centre: the sea horizon in the hero, a headline's baseline in Arrival,
 * settling at the base of the footer. Claims are read from live rects on
 * the existing scroll store — not from ScrollTrigger positions — so the
 * pinned rooms section (M4) keeps the line for its whole pin distance and
 * no downstream section ever claims early.
 * Under reduced motion the line stays a simple static rule at 55svh.
 */
export function TideLineDriver() {
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const root = document.documentElement.style;
    const els = Array.from(
      document.querySelectorAll<HTMLElement>("[data-tideline]"),
    );
    let current = "";

    return onScrollUpdate(() => {
      const mid = window.innerHeight / 2;
      for (const el of els) {
        const r = el.getBoundingClientRect();
        if (r.top > mid || r.bottom <= mid) continue;
        const v = el.dataset.tideline;
        if (v && v !== current) {
          current = v;
          root.setProperty("--tideline-y", `${v}svh`);
        }
        break;
      }
    });
  }, []);

  return null;
}
