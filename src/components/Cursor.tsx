"use client";

import { useEffect, useRef } from "react";

/**
 * The cursor is a small warm light — a soft lantern glow that glides over the
 * page (screen-blended, so it *adds* light: bright in the dusk/night sections,
 * a faint warmth over the pale grounds), with the exact pointer at its bright
 * core. It swells over anything interactive. Pairs with the water shader, whose
 * sun-glitter already gathers toward the pointer. Fine-pointer + motion-allowed
 * only; form controls keep the native caret so the booking form stays usable.
 */
export function Cursor() {
  const coreRef = useRef<HTMLDivElement>(null);
  const haloRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const core = coreRef.current;
    const halo = haloRef.current;
    if (!core || !halo) return;

    const body = document.body;
    body.classList.add("has-light", "light-hidden");

    let px = window.innerWidth / 2;
    let py = window.innerHeight / 2;
    let cx = px;
    let cy = py;
    let hx = px;
    let hy = py;
    let inWindow = false;
    let overForm = false;

    const sync = () =>
      body.classList.toggle("light-hidden", !inWindow || overForm);

    const onMove = (e: PointerEvent) => {
      px = e.clientX;
      py = e.clientY;
      if (!inWindow) {
        inWindow = true;
        sync();
      }
    };
    const onOver = (e: PointerEvent) => {
      const t = e.target as Element | null;
      overForm = !!t?.closest?.(
        ".field-input, input, textarea, select, [contenteditable='true']",
      );
      const overLink =
        !overForm &&
        !!t?.closest?.("a, button, [role='button'], summary, label, [data-cursor]");
      body.classList.toggle("light-flare", overLink);
      sync();
    };
    const onDown = () => body.classList.add("light-press");
    const onUp = () => body.classList.remove("light-press");
    const onLeave = () => {
      inWindow = false;
      sync();
    };

    let raf = 0;
    const loop = () => {
      // the core sits (almost) on the pointer; the halo drifts behind — a
      // little lantern-lag so the light feels carried, not stuck on
      cx += (px - cx) * 0.3;
      cy += (py - cy) * 0.3;
      hx += (px - hx) * 0.12;
      hy += (py - hy) * 0.12;
      core.style.transform = `translate3d(${cx}px, ${cy}px, 0) translate(-50%, -50%)`;
      halo.style.transform = `translate3d(${hx}px, ${hy}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    window.addEventListener("blur", onLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
      window.removeEventListener("blur", onLeave);
      body.classList.remove(
        "has-light",
        "light-hidden",
        "light-flare",
        "light-press",
      );
    };
  }, []);

  return (
    <>
      <div ref={haloRef} className="cursor-halo" aria-hidden="true" />
      <div ref={coreRef} className="cursor-core" aria-hidden="true" />
    </>
  );
}
