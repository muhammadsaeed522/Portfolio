"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

export function MiniDrone({ position = [-3, 2, -1] as [number, number, number] }) {
  const ref = useRef<THREE.Group>(null);
  const propRefs = useRef<THREE.Mesh[]>([]);

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime;
    ref.current.position.y = position[1] + Math.sin(t * 2) * 0.3;
    ref.current.rotation.y = t * 0.5;

    propRefs.current.forEach((prop, i) => {
      if (prop) prop.rotation.z = t * 20 + i;
    });
  });

  const props: [number, number, number][] = [
    [-0.4, 0.1, -0.4],
    [0.4, 0.1, -0.4],
    [-0.4, 0.1, 0.4],
    [0.4, 0.1, 0.4],
  ];

  return (
    <Float speed={2} floatIntensity={1}>
      <group ref={ref} position={position} scale={0.5}>
        <mesh>
          <boxGeometry args={[0.5, 0.12, 0.5]} />
          <meshStandardMaterial color="#1e293b" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.05, 0]}>
          <sphereGeometry args={[0.08, 16, 16]} />
          <meshStandardMaterial
            color="#22d3ee"
            emissive="#06b6d4"
            emissiveIntensity={2}
          />
        </mesh>
        {props.map((pos, i) => (
          <group key={i} position={pos}>
            <mesh
              ref={(el) => {
                if (el) propRefs.current[i] = el;
              }}
            >
              <boxGeometry args={[0.35, 0.02, 0.06]} />
              <meshStandardMaterial color="#64748b" metalness={0.8} roughness={0.2} />
            </mesh>
          </group>
        ))}
      </group>
    </Float>
  );
}
