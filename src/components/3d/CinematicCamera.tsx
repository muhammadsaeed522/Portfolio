"use client";

import { useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";

type CinematicCameraProps = {
  mouse: { x: number; y: number };
  enabled?: boolean;
};

export function CinematicCamera({ mouse, enabled = true }: CinematicCameraProps) {
  const { camera } = useThree();
  const target = useRef(new THREE.Vector3(0, 0, 8));

  useFrame((state) => {
    if (!enabled) return;
    const t = state.clock.elapsedTime;
    target.current.x = mouse.x * 0.8 + Math.sin(t * 0.3) * 0.3;
    target.current.y = mouse.y * 0.4 + Math.sin(t * 0.2) * 0.15;
    target.current.z = 8 + Math.cos(t * 0.15) * 0.5;

    camera.position.lerp(target.current, 0.03);
    camera.lookAt(0, 0, 0);
  });

  return null;
}
