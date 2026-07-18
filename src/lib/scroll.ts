/**
 * Single source of truth for scroll state.
 *
 * Mutable object read directly inside rafs/shader ticks (no React re-renders
 * at scroll rate). Subscribers are called once per scroll update — the light
 * engine, tide-line and canvas all hang off this.
 */

export type ScrollState = {
  /** 0 → 1 across the whole document. */
  progress: number;
  /** Smoothed scroll velocity, roughly px/frame, signed. */
  velocity: number;
  /** Raw scrollY in px. */
  scrollY: number;
};

export const scrollState: ScrollState = {
  progress: 0,
  velocity: 0,
  scrollY: 0,
};

type Listener = (s: ScrollState) => void;

const listeners = new Set<Listener>();

export function onScrollUpdate(fn: Listener): () => void {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function setScrollState(scrollY: number, velocity: number): void {
  const doc = document.documentElement;
  const max = Math.max(1, doc.scrollHeight - window.innerHeight);
  scrollState.scrollY = scrollY;
  scrollState.progress = Math.min(1, Math.max(0, scrollY / max));
  scrollState.velocity = velocity;
  for (const fn of listeners) fn(scrollState);
}
