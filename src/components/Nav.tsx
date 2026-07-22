"use client";

import { useEffect, useRef } from "react";
import { onScrollUpdate } from "@/lib/scroll";

const LINKS = [
  { href: "#bay", label: "The bay" },
  { href: "#rooms", label: "Rooms" },
  { href: "#ember", label: "Ember" },
  { href: "#staying", label: "Staying" },
];

/**
 * Primary nav — deliberately absent over the hero so the wordmark stands
 * alone on the horizon, then rising into view once the water is behind you.
 * A chart-label strip (a day-lit veil + hairline, like the tide-line labels)
 * rather than a solid bar, so it reads as the same weather as everything
 * else. The one brass action is Reserve. In-page links smooth-scroll through
 * the global handler in SmoothScroll; the show/hide is toggled straight on
 * the node from the scroll store, so nothing here re-renders at scroll rate.
 */
export function Nav() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let shown = false;
    return onScrollUpdate((s) => {
      const past = s.scrollY > window.innerHeight * 0.8;
      if (past !== shown) {
        shown = past;
        el.dataset.shown = past ? "true" : "false";
      }
    });
  }, []);

  return (
    <nav
      ref={ref}
      aria-label="Primary"
      data-shown="false"
      className="nav-bar fixed inset-x-0 top-0 z-40 flex items-center justify-between gap-6 px-6 py-3.5 md:px-16"
    >
      <a
        href="#hero"
        className="font-display ink-strong text-sm font-bold tracking-wordmark"
        aria-label="The Littoral — to the top"
      >
        THE&nbsp;LITTORAL
      </a>

      <div className="flex items-center gap-5 md:gap-7">
        <ul className="hidden items-center gap-7 md:flex">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="annot ink transition-colors hover:text-brass"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#reserve"
          className="bg-brass px-4 py-2 text-xs font-medium tracking-[0.14em] text-abyss uppercase transition-colors hover:bg-[color-mix(in_srgb,var(--color-brass)_85%,white)] active:translate-y-px"
          style={{ borderRadius: 2 }}
        >
          Reserve
        </a>
      </div>
    </nav>
  );
}
