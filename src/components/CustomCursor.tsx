"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion, isLowPowerDevice } from "@/lib/motion";

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || isLowPowerDevice() || typeof window === "undefined") return;
    
    // Ignore on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const cursor = cursorRef.current;
    if (!cursor) return;

    // Center origin
    gsap.set(cursor, { xPercent: -50, yPercent: -50 });

    const xSet = gsap.quickSetter(cursor, "x", "px");
    const ySet = gsap.quickSetter(cursor, "y", "px");

    let isHovering = false;
    let isActive = false;

    const onMouseMove = (e: MouseEvent) => {
      if (!isActive) {
        gsap.to(cursor, { opacity: 1, duration: 0.3 });
        isActive = true;
      }
      xSet(e.clientX);
      ySet(e.clientY);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target || !target.tagName) return;

      const shouldHover =
        target.tagName.toLowerCase() === "a" ||
        target.tagName.toLowerCase() === "button" ||
        target.closest("a") ||
        target.closest("button") ||
        target.closest(".cursor-pointer") ||
        target.closest(".group") ||
        target.getAttribute("role") === "button";

      if (shouldHover && !isHovering) {
        isHovering = true;
        gsap.to(cursor, {
          scale: 3,
          duration: 0.3,
          ease: "power2.out",
        });
      } else if (!shouldHover && isHovering) {
        isHovering = false;
        gsap.to(cursor, {
          scale: 1,
          duration: 0.3,
          ease: "power2.out",
        });
      }
    };

    const onMouseDown = () => {
      gsap.to(cursor, { scale: 0.8, duration: 0.1 });
    };
    
    const onMouseUp = () => {
      gsap.to(cursor, { scale: isHovering ? 3 : 1, duration: 0.3, ease: "power2.out" });
    };
    
    const onMouseLeave = () => {
      gsap.to(cursor, { opacity: 0, duration: 0.3 });
      isActive = false;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeave);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-4 w-4 rounded-full bg-brass mix-blend-difference opacity-0 md:block"
      style={{ willChange: "transform, opacity" }}
    />
  );
}
