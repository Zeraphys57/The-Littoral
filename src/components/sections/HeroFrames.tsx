"use client";

import { useEffect, useRef, useState } from "react";
import { onScrollUpdate } from "@/lib/scroll";
import { prefersReducedMotion } from "@/lib/motion";

const pad = (n: number) => String(n).padStart(4, "0");

/**
 * Optional hero frame-sequence path (§10). Scrubs /frames/hero/0001.webp …
 * NNNN.webp against scroll through the hero. If the first frame is missing
 * or fails, renders nothing and the shader/gradient shows through — the
 * fallback is automatic.
 */
export function HeroFrames({ count }: { count: number }) {
  const [available, setAvailable] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);

  useEffect(() => {
    let cancelled = false;
    const probe = new Image();
    probe.onload = () => {
      if (cancelled) return;
      setAvailable(true);
      framesRef.current = Array.from({ length: count }, (_, i) => {
        const img = new Image();
        img.src = `/frames/hero/${pad(i + 1)}.webp`;
        return img;
      });
    };
    probe.onerror = () => !cancelled && setAvailable(false);
    probe.src = "/frames/hero/0001.webp";
    return () => {
      cancelled = true;
    };
  }, [count]);

  useEffect(() => {
    if (!available) return;

    const draw = (index: number) => {
      const canvas = canvasRef.current;
      const img = framesRef.current[index];
      if (!canvas || !img?.complete || img.naturalWidth === 0) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      canvas.width = canvas.clientWidth;
      canvas.height = canvas.clientHeight;
      // cover-fit
      const scale = Math.max(
        canvas.width / img.naturalWidth,
        canvas.height / img.naturalHeight,
      );
      const w = img.naturalWidth * scale;
      const h = img.naturalHeight * scale;
      ctx.drawImage(img, (canvas.width - w) / 2, (canvas.height - h) / 2, w, h);
    };

    if (prefersReducedMotion()) {
      framesRef.current[0]?.addEventListener("load", () => draw(0), { once: true });
      draw(0);
      return;
    }

    return onScrollUpdate((s) => {
      const heroProgress = Math.min(1, s.scrollY / window.innerHeight);
      draw(Math.round(heroProgress * (count - 1)));
    });
  }, [available, count]);

  if (!available) return null;
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 h-full w-full"
    />
  );
}
