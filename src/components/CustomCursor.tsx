"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { prefersReducedMotion, isLowPowerDevice } from "@/lib/motion";

export function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || isLowPowerDevice() || typeof window === "undefined") return;
    
    // Ignore on touch devices
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    // Center origin
    gsap.set(dot, { xPercent: -50, yPercent: -50 });
    gsap.set(ring, { xPercent: -50, yPercent: -50 });

    const xSetDot = gsap.quickSetter(dot, "x", "px");
    const ySetDot = gsap.quickSetter(dot, "y", "px");
    const xSetRing = gsap.quickSetter(ring, "x", "px");
    const ySetRing = gsap.quickSetter(ring, "y", "px");

    let mouse = { x: -100, y: -100 };
    let ringPos = { x: -100, y: -100 };
    let isHovering = false;
    let isActive = false;

    const ticker = () => {
      // Lerp the ring for a smooth trailing effect
      ringPos.x += (mouse.x - ringPos.x) * 0.15;
      ringPos.y += (mouse.y - ringPos.y) * 0.15;
      xSetRing(ringPos.x);
      ySetRing(ringPos.y);
    };
    gsap.ticker.add(ticker);

    const onMouseMove = (e: MouseEvent) => {
      if (!isActive) {
        gsap.to([dot, ring], { opacity: 1, duration: 0.3 });
        isActive = true;
      }
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      xSetDot(mouse.x);
      ySetDot(mouse.y);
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
        gsap.to(dot, { scale: 0, opacity: 0, duration: 0.3, ease: "power2.out" });
        gsap.to(ring, {
          scale: 3.5,
          backgroundColor: "rgba(235, 230, 222, 1)",
          borderColor: "transparent",
          mixBlendMode: "difference",
          duration: 0.3,
          ease: "power2.out",
        });
      } else if (!shouldHover && isHovering) {
        isHovering = false;
        gsap.to(dot, { scale: 1, opacity: 1, duration: 0.3, ease: "power2.out" });
        gsap.to(ring, {
          scale: 1,
          backgroundColor: "transparent",
          borderColor: "rgba(235, 230, 222, 0.5)",
          mixBlendMode: "normal",
          duration: 0.3,
          ease: "power2.out",
        });
      }
    };

    const onMouseDown = () => {
      gsap.to(ring, { scale: isHovering ? 3 : 0.8, duration: 0.1 });
    };
    
    const onMouseUp = () => {
      gsap.to(ring, { scale: isHovering ? 3.5 : 1, duration: 0.3, ease: "power2.out" });
    };
    
    const onMouseLeave = () => {
      gsap.to([dot, ring], { opacity: 0, duration: 0.3 });
      isActive = false;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    document.addEventListener("mouseover", onMouseOver, { passive: true });
    window.addEventListener("mousedown", onMouseDown, { passive: true });
    window.addEventListener("mouseup", onMouseUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeave);

    return () => {
      gsap.ticker.remove(ticker);
      window.removeEventListener("mousemove", onMouseMove);
      document.removeEventListener("mouseover", onMouseOver);
      window.removeEventListener("mousedown", onMouseDown);
      window.removeEventListener("mouseup", onMouseUp);
      document.documentElement.removeEventListener("mouseleave", onMouseLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={ringRef}
        className="pointer-events-none fixed left-0 top-0 z-[9998] hidden h-10 w-10 rounded-full border border-oyster/50 opacity-0 md:block"
        style={{ willChange: "transform, opacity, background-color, border-color" }}
      />
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 z-[9999] hidden h-2 w-2 rounded-full bg-oyster opacity-0 md:block"
        style={{ willChange: "transform, opacity" }}
      />
    </>
  );
}
