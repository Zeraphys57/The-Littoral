"use client";

import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { KernelSize, type BloomEffect } from "postprocessing";
import { usePrefersReducedMotion, isLowPowerDevice } from "@/lib/motion";
import { Water } from "./water/Water";
import { scrollState } from "@/lib/scroll";
import { sunPosition } from "@/lib/day-lut";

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
        {typeof window !== "undefined" &&
        new URLSearchParams(window.location.search).has("nofx") ? null : (
          <WaterFx />
        )}
      </Canvas>
    </div>
  );
}

/**
 * Post-processing (§6). One EffectComposer, one Bloom — nothing showy. The
 * water shader now hands the composer linear colour, so the composited base
 * reproduces the day-LUT palette exactly; bloom only lifts the sun-glitter and
 * the hottest crests, which alone cross the luminance threshold. Intensity
 * rides the sun's arc: the glitter glows through the day and fades to nothing
 * once the sun is under and the water goes dark. Alpha is preserved, so the
 * sky above the horizon stays transparent over the DayField.
 */
function WaterFx() {
  const bloom = useRef<BloomEffect>(null);

  useFrame(() => {
    const b = bloom.current;
    if (!b) return;
    // sun height → how much the glitter is allowed to bloom
    const sunY = sunPosition(scrollState.progress)[1];
    const up = Math.min(1, Math.max(0, (sunY + 0.4) / 1.2));
    b.intensity = 0.5 + up * 0.7;
  });

  // A smooth Kawase blur, deliberately NOT mipmapBlur: the mipmap chain
  // stair-steps high-contrast content into blocky pixels along the water/sky
  // edge, whereas a Kawase convolution stays smooth. High threshold keeps it to
  // the hottest glint cores; the shader already fades the glitter off before the
  // horizon (see glintFade), so nothing bright rides the transparent edge.
  return (
    <EffectComposer multisampling={4}>
      <Bloom
        ref={bloom}
        kernelSize={KernelSize.LARGE}
        luminanceThreshold={0.9}
        luminanceSmoothing={0.08}
        intensity={1.0}
      />
    </EffectComposer>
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
