"use client";

import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { waterVertex, waterFragment } from "./shaders";
import { scrollState } from "@/lib/scroll";
import { sampleDay, sunPosition } from "@/lib/day-lut";

/**
 * The persistent water surface (§6). One plane, tilted flat toward the
 * horizon. Uniforms are driven every frame from the scroll store and the
 * day LUT — the water *is* the light engine's output.
 */
export function Water() {
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const chopRef = useRef(0);
  const mouseRef = useRef<[number, number]>([0, 0]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uChop: { value: 0 },
      uDeep: { value: new THREE.Color("#1C4E5C") },
      uShallow: { value: new THREE.Color("#5EA6B4") },
      uSky: { value: new THREE.Color("#E8CDBE") },
      uSunColor: { value: new THREE.Color("#F2D1A2") },
      uSun: { value: new THREE.Vector3(-6, -0.4, -8) },
      uMouse: { value: new THREE.Vector2(0, 0) },
    }),
    [],
  );

  useFrame((state) => {
    const mat = matRef.current;
    if (!mat) return;
    const u = mat.uniforms;

    u.uTime.value = state.clock.elapsedTime;

    // day light: sample the LUT at global scroll progress
    const day = sampleDay(scrollState.progress);
    (u.uDeep.value as THREE.Color).setRGB(...day.deep);
    (u.uShallow.value as THREE.Color).setRGB(...day.shallow);
    (u.uSky.value as THREE.Color).setRGB(...day.sky);
    (u.uSunColor.value as THREE.Color).setRGB(...day.sun);
    (u.uSun.value as THREE.Vector3).set(...sunPosition(scrollState.progress));

    // scroll velocity → choppiness, damped so it settles like water
    const target = Math.min(0.5, Math.abs(scrollState.velocity) * 0.012);
    chopRef.current += (target - chopRef.current) * 0.045;
    u.uChop.value = chopRef.current;

    // very subtle pointer influence
    const px = (state.pointer.x || 0) * 0.5;
    const py = (state.pointer.y || 0) * 0.5;
    mouseRef.current[0] += (px - mouseRef.current[0]) * 0.03;
    mouseRef.current[1] += (py - mouseRef.current[1]) * 0.03;
    (u.uMouse.value as THREE.Vector2).set(
      mouseRef.current[0],
      mouseRef.current[1],
    );
  });

  return (
    <mesh rotation-x={-Math.PI / 2} position={[0, 0, -40]}>
      <planeGeometry args={[420, 170, 240, 120]} />
      <shaderMaterial
        ref={matRef}
        vertexShader={waterVertex}
        fragmentShader={waterFragment}
        uniforms={uniforms}
      />
    </mesh>
  );
}
