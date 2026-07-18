"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { usePrefersReducedMotion } from "@/lib/motion";

/**
 * First light (§5). A horizon hairline draws across at the tide-line height,
 * a Space Mono counter climbs to 100 with a tide reading, the wordmark
 * resolves, then the whole veil lifts — leaving the real horizon exactly
 * where the drawn one was. ~1.8 s total; instant under reduced motion.
 */
export function Preloader() {
  const [done, setDone] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const markRef = useRef<HTMLParagraphElement>(null);
  const reduced = usePrefersReducedMotion();

  useEffect(() => {
    if (reduced) {
      setDone(true);
      return;
    }
    const html = document.documentElement;
    html.style.overflow = "hidden";
    window.scrollTo(0, 0);

    const count = { v: 0 };
    const tl = gsap.timeline({
      defaults: { ease: "power2.inOut" },
      onComplete: () => {
        html.style.overflow = "";
        setDone(true);
      },
    });

    tl.fromTo(
      lineRef.current,
      { scaleX: 0 },
      { scaleX: 1, duration: 1.0, transformOrigin: "left center" },
      0,
    )
      .to(
        count,
        {
          v: 100,
          duration: 1.1,
          ease: "power1.inOut",
          onUpdate: () => {
            if (counterRef.current) {
              counterRef.current.textContent = String(
                Math.round(count.v),
              ).padStart(2, "0");
            }
          },
        },
        0,
      )
      .fromTo(
        markRef.current,
        { opacity: 0, letterSpacing: "0.6em" },
        { opacity: 1, letterSpacing: "0.32em", duration: 0.8 },
        0.45,
      )
      .to(rootRef.current, { opacity: 0, duration: 0.6, ease: "power2.in" }, 1.35);

    return () => {
      tl.kill();
      html.style.overflow = "";
    };
  }, [reduced]);

  if (done) return null;

  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-50 bg-abyss"
    >
      {/* the horizon draws in at the same height the tide-line will hold */}
      <div className="absolute inset-x-0" style={{ top: "55svh" }}>
        <div ref={lineRef} className="h-px w-full bg-rope/70" />
        <p
          ref={markRef}
          className="font-display absolute bottom-4 left-6 text-2xl font-bold text-oyster opacity-0 md:left-16"
        >
          THE&nbsp;LITTORAL
        </p>
      </div>
      <p className="annot absolute bottom-8 left-6 md:left-16">
        <span ref={counterRef} className="tabular">00</span>
        <span className="mx-3 text-rope/50">—</span>
        <span>first light · tide 0.3 m ↑</span>
      </p>
    </div>
  );
}
