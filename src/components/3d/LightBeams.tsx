"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function LightBeams({ count = 5 }: { count?: number }) {
  const groupRef = useRef<THREE.Group>(null);

  const beams = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        x: (i - count / 2) * 3,
        rotY: (i / count) * Math.PI,
        color: i % 2 === 0 ? "#3b82f6" : "#8b5cf6",
      })),
    [count]
  );

  useFrame((state) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.08;
  });

  return (
    <group ref={groupRef} position={[0, 2, -6]}>
      {beams.map((beam, i) => (
        <mesh key={i} position={[beam.x, 0, 0]} rotation={[0, beam.rotY, 0]}>
          <coneGeometry args={[0.02, 12, 8, 1, true]} />
          <meshBasicMaterial
            color={beam.color}
            transparent
            opacity={0.08}
            side={THREE.DoubleSide}
            blending={THREE.AdditiveBlending}
            depthWrite={false}
          />
        </mesh>
      ))}
    </group>
  );
}
