"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { cn } from "@/utils/cn";

type SceneCanvasProps = {
  children: React.ReactNode;
  className?: string;
  camera?: { position: [number, number, number]; fov?: number };
  dpr?: [number, number];
};

export function SceneCanvas({
  children,
  className,
  camera = { position: [0, 0, 8], fov: 45 },
  dpr = [1, 2],
}: SceneCanvasProps) {
  return (
    <div className={cn("absolute inset-0", className)}>
      <Canvas
        dpr={dpr}
        camera={{ position: camera.position, fov: camera.fov ?? 45 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        style={{ background: "transparent" }}
      >
        <Suspense fallback={null}>{children}</Suspense>
      </Canvas>
    </div>
  );
}
