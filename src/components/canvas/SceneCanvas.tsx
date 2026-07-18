"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { usePrefersReducedMotion, isLowPowerDevice } from "@/lib/motion";
import { Water } from "./water/Water";
import { scrollState } from "@/lib/scroll";

/**
 * The one persistent WebGL surface (§3). Fixed behind all content, mounted
 * once, never duplicated. frameloop="demand" with our own invalidation tick,
 * so we keep the throttle lever. Reduced motion and low-power devices skip
 * WebGL entirely — the DayField gradient carries the visual instead.
 */
export function SceneCanvas() {
  const reduced = usePrefersReducedMotion();
  const lowPower = useMemo(() => isLowPowerDevice(), []);
  if (reduced || lowPower) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[1]" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        frameloop="demand"
        gl={{
          antialias: true,
          alpha: true,
          powerPreference: "high-performance",
        }}
        camera={{ position: [0, 2, 8], fov: 48, near: 0.1, far: 220 }}
        onCreated={({ camera }) => {
          // slight upward pitch puts the horizon ~55% down the frame,
          // matching the DOM tide-line
          camera.lookAt(0, 4.7, -60);
        }}
      >
        <InvalidateLoop />
        <CameraRig />
        <Water />
      </Canvas>
    </div>
  );
}

/**
 * Subtle scroll-driven dolly/tilt (§6): the eye rises off the sand and eases
 * forward as the day passes — smoothed on top of Lenis so it settles softly.
 */
function CameraRig() {
  const smooth = useRef(0);
  useFrame(({ camera }) => {
    smooth.current += (scrollState.progress - smooth.current) * 0.05;
    const p = smooth.current;
    camera.position.y = 2 + p * 1.4;
    camera.position.z = 8 - p * 2.0;
    camera.lookAt(0, 4.7, -60);
  });
  return null;
}

/** Self-invalidation at display rate; rAF pauses when the tab is hidden. */
function InvalidateLoop() {
  const invalidate = useThree((s) => s.invalidate);
  useEffect(() => {
    let raf = 0;
    const loop = () => {
      invalidate();
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [invalidate]);
  return null;
}
