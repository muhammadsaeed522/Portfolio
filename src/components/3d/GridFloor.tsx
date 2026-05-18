"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

type GridFloorProps = {
  size?: number;
  divisions?: number;
};

export function GridFloor({ size = 40, divisions = 40 }: GridFloorProps) {
  const ref = useRef<THREE.GridHelper>(null);

  useFrame((state) => {
    if (!ref.current) return;
    const materials = ref.current.material;
    const list = Array.isArray(materials) ? materials : [materials];
    list.forEach((m) => {
      if ("opacity" in m && typeof m.opacity === "number") {
        m.opacity = 0.15 + Math.sin(state.clock.elapsedTime * 0.5) * 0.05;
      }
    });
  });

  return (
    <gridHelper
      ref={ref}
      args={[size, divisions, "#1d4ed8", "#0f172a"]}
      position={[0, -3.5, 0]}
    />
  );
}

export function ReflectiveFloor() {
  const meshRef = useRef<THREE.Mesh>(null);
  const geometry = useMemo(() => new THREE.PlaneGeometry(50, 50), []);

  useFrame((state) => {
    if (!meshRef.current) return;
    const mat = meshRef.current.material as THREE.MeshStandardMaterial;
    mat.emissiveIntensity = 0.1 + Math.sin(state.clock.elapsedTime) * 0.05;
  });

  return (
    <mesh ref={meshRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -3.51, 0]} geometry={geometry}>
      <meshStandardMaterial
        color="#030712"
        metalness={0.9}
        roughness={0.2}
        emissive="#1e3a8a"
        emissiveIntensity={0.1}
        transparent
        opacity={0.6}
      />
    </mesh>
  );
}
