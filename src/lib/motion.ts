"use client";

import { useSyncExternalStore } from "react";

/**
 * Reduced-motion plumbing, in from day one (§8).
 * One media-query subscription shared by every consumer.
 */

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(cb: () => void): () => void {
  const mql = window.matchMedia(QUERY);
  mql.addEventListener("change", cb);
  return () => mql.removeEventListener("change", cb);
}

function getSnapshot(): boolean {
  return window.matchMedia(QUERY).matches;
}

/** SSR renders the full-motion markup; the client corrects before paint. */
export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, getSnapshot, () => false);
}

/** Non-hook read for imperative code (gsap setup, canvas ticks). */
export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia(QUERY).matches;
}

/**
 * Low-power heuristic (§7): small screens, low memory or few cores get the
 * cheap path — CSS gradient instead of the shader, cross-fade gallery.
 */
export function isLowPowerDevice(): boolean {
  if (typeof window === "undefined") return false;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    hardwareConcurrency?: number;
  };
  if (nav.deviceMemory !== undefined && nav.deviceMemory <= 4) return true;
  if (nav.hardwareConcurrency !== undefined && nav.hardwareConcurrency <= 4) return true;
  return window.matchMedia("(max-width: 767px)").matches;
}
