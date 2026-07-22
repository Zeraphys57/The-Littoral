"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { GALLERY_FRAMES } from "./frames";
import { paintDisplacement } from "@/lib/frame-paint";
import { prefersReducedMotion, isLowPowerDevice } from "@/lib/motion";

/**
 * The gallery's one moment (§5·07): a WebGL displacement transition between
 * frames — drag, arrow keys, or the two buttons. A tiny hand-rolled shader
 * on a scoped canvas (the persistent background canvas stays untouched).
 * Reduced motion / low power: the same frames as a plain cross-fade.
 */

const VERT = `
attribute vec2 aPos;
varying vec2 vUv;
void main() {
  vUv = vec2(aPos.x * 0.5 + 0.5, 0.5 - aPos.y * 0.5);
  gl_Position = vec4(aPos, 0.0, 1.0);
}`;

const FRAG = `
precision mediump float;
uniform sampler2D uA;
uniform sampler2D uB;
uniform sampler2D uDisp;
uniform float uP;
varying vec2 vUv;
void main() {
  float d = texture2D(uDisp, vUv).r - 0.5;
  float k = sin(uP * 3.14159) * 0.4;
  vec2 uvA = vUv + vec2(d * k * uP, d * k * uP * 0.3);
  vec2 uvB = vUv - vec2(d * k * (1.0 - uP), d * k * (1.0 - uP) * 0.3);
  float m = smoothstep(0.18, 0.82, uP);
  float shift = k * 0.014;
  vec3 a = vec3(
    texture2D(uA, uvA + vec2(shift, 0.0)).r,
    texture2D(uA, uvA).g,
    texture2D(uA, uvA - vec2(shift, 0.0)).b
  );
  vec3 b = vec3(
    texture2D(uB, uvB + vec2(shift, 0.0)).r,
    texture2D(uB, uvB).g,
    texture2D(uB, uvB - vec2(shift, 0.0)).b
  );
  gl_FragColor = vec4(mix(a, b, m), 1.0);
}`;

type GL = {
  gl: WebGLRenderingContext;
  uP: WebGLUniformLocation;
  textures: WebGLTexture[];
  bind: (a: number, b: number) => void;
  draw: () => void;
};

export function GalleryStage() {
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<"gl" | "fade" | null>(null);
  const [urls, setUrls] = useState<string[]>([]);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const glRef = useRef<GL | null>(null);
  const busyRef = useRef(false);
  const indexRef = useRef(0);
  indexRef.current = index;

  // decide path + build assets on the client only
  useEffect(() => {
    let active = true;
    let cleanupResize: (() => void) | null = null;

    const wantGL = !prefersReducedMotion() && !isLowPowerDevice();
    const fallbackUrls = GALLERY_FRAMES.map((f) => `/images/gallery/${f.file}.jpg`);
    
    if (!wantGL) {
      setUrls(fallbackUrls);
      setMode("fade");
      return;
    }
    const canvas = canvasRef.current;
    const gl = canvas?.getContext("webgl", { antialias: false });
    if (!canvas || !gl) {
      setUrls(fallbackUrls);
      setMode("fade");
      return;
    }

    Promise.all(GALLERY_FRAMES.map((f) => {
      return new Promise<HTMLImageElement>((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = "anonymous";
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = `/images/gallery/${f.file}.jpg`;
      });
    })).then((images) => {
      if (!active) return;

      const compile = (type: number, src: string) => {
        const s = gl.createShader(type)!;
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
      };
      const prog = gl.createProgram()!;
      gl.attachShader(prog, compile(gl.VERTEX_SHADER, VERT));
      gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FRAG));
      gl.linkProgram(prog);
      gl.useProgram(prog);

      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(
        gl.ARRAY_BUFFER,
        new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
        gl.STATIC_DRAW,
      );
      const loc = gl.getAttribLocation(prog, "aPos");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

      const makeTexture = (source: TexImageSource) => {
        const t = gl.createTexture()!;
        gl.bindTexture(gl.TEXTURE_2D, t);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
        return t;
      };

      const textures = images.map((img) => makeTexture(img));
      const disp = makeTexture(paintDisplacement());

      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, disp);
      gl.uniform1i(gl.getUniformLocation(prog, "uDisp"), 2);
      gl.uniform1i(gl.getUniformLocation(prog, "uA"), 0);
      gl.uniform1i(gl.getUniformLocation(prog, "uB"), 1);
      const uP = gl.getUniformLocation(prog, "uP")!;

      const bind = (a: number, b: number) => {
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, textures[a]);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, textures[b]);
      };
      const draw = () => {
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
      };

      const resize = () => {
        const w = canvas.clientWidth;
        const h = canvas.clientHeight;
        const dpr = Math.min(1.75, window.devicePixelRatio || 1);
        canvas.width = Math.round(w * dpr);
        canvas.height = Math.round(h * dpr);
        gl.viewport(0, 0, canvas.width, canvas.height);
        draw();
      };

      glRef.current = { gl, uP, textures, bind, draw };
      gl.uniform1f(uP, 0);
      bind(0, 1);
      resize();
      setMode("gl");

      window.addEventListener("resize", resize);
      cleanupResize = () => window.removeEventListener("resize", resize);
    }).catch(() => {
      if (!active) return;
      setUrls(fallbackUrls);
      setMode("fade");
    });

    return () => {
      active = false;
      if (cleanupResize) cleanupResize();
      glRef.current = null;
    };
  }, []);

  const goTo = useCallback((dir: 1 | -1) => {
    if (busyRef.current) return;
    const from = indexRef.current;
    const to = (from + dir + GALLERY_FRAMES.length) % GALLERY_FRAMES.length;
    const ref = glRef.current;
    if (!ref) {
      setIndex(to);
      return;
    }
    busyRef.current = true;
    ref.bind(from, to);
    const state = { p: 0 };
    gsap.to(state, {
      p: 1,
      duration: 0.9,
      ease: "power2.inOut",
      onUpdate: () => {
        ref.gl.uniform1f(ref.uP, state.p);
        ref.draw();
      },
      onComplete: () => {
        setIndex(to);
        ref.bind(to, to);
        ref.gl.uniform1f(ref.uP, 0);
        ref.draw();
        busyRef.current = false;
      },
    });
  }, []);

  // drag
  const dragRef = useRef<{ x: number; fired: boolean } | null>(null);
  const onPointerDown = (e: React.PointerEvent) => {
    dragRef.current = { x: e.clientX, fired: false };
  };
  const onPointerMove = (e: React.PointerEvent) => {
    const d = dragRef.current;
    if (!d || d.fired) return;
    const dx = e.clientX - d.x;
    if (Math.abs(dx) > 60) {
      d.fired = true;
      goTo(dx < 0 ? 1 : -1);
    }
  };
  const onPointerUp = () => (dragRef.current = null);

  const frame = GALLERY_FRAMES[index];

  return (
    <div className="col-span-12 md:col-span-9 md:col-start-3">
      <div
        role="region"
        aria-label="Gallery — use the arrow keys or the buttons to change frames"
        aria-roledescription="carousel"
        tabIndex={0}
        className="relative cursor-grab touch-pan-y select-none overflow-hidden focus-visible:outline focus-visible:outline-1 focus-visible:outline-brass"
        style={{ aspectRatio: "3/2", borderRadius: 2, maxHeight: "72svh" }}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") goTo(1);
          if (e.key === "ArrowLeft") goTo(-1);
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
      >
        {mode !== "fade" && (
          <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
        )}
        {mode === "fade" &&
          urls.map((url, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              key={url}
              src={url}
              alt=""
              aria-hidden={i !== index}
              className="absolute inset-0 h-full w-full object-cover transition-opacity duration-700"
              style={{ opacity: i === index ? 1 : 0 }}
            />
          ))}
        {mode === null && (
          <div className="absolute inset-0 bg-tide" aria-hidden="true" />
        )}
      </div>

      <div className="mt-5 flex items-baseline justify-between gap-6">
        <p className="annot text-rope" aria-live="polite">
          <span className="tabular text-oyster/80">
            {String(index + 1).padStart(2, "0")} / {String(GALLERY_FRAMES.length).padStart(2, "0")}
          </span>
          <span className="mx-3">·</span>
          {frame.slot}
        </p>
        <div className="flex gap-3">
          <button
            type="button"
            onClick={() => goTo(-1)}
            aria-label="Previous frame"
            className="border border-rope/35 px-4 py-2 text-oyster/80 transition-colors hover:border-brass hover:text-brass active:translate-y-px"
            style={{ borderRadius: 2 }}
          >
            ←
          </button>
          <button
            type="button"
            onClick={() => goTo(1)}
            aria-label="Next frame"
            className="border border-rope/35 px-4 py-2 text-oyster/80 transition-colors hover:border-brass hover:text-brass active:translate-y-px"
            style={{ borderRadius: 2 }}
          >
            →
          </button>
        </div>
      </div>
    </div>
  );
}
