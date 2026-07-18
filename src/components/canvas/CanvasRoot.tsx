"use client";

import dynamic from "next/dynamic";

const SceneCanvas = dynamic(
  () => import("./SceneCanvas").then((m) => m.SceneCanvas),
  { ssr: false },
);

/** Client shim so the WebGL canvas is only ever loaded in the browser. */
export function CanvasRoot() {
  return <SceneCanvas />;
}
