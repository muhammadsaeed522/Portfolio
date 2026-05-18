"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

type EngineerAvatarProps = {
  mouse: { x: number; y: number };
  position?: [number, number, number];
};

export function EngineerAvatar({ mouse, position = [2.8, -0.5, 0] }: EngineerAvatarProps) {
  const groupRef = useRef<THREE.Group>(null);
  const headRef = useRef<THREE.Group>(null);
  const leftArmRef = useRef<THREE.Mesh>(null);
  const rightArmRef = useRef<THREE.Mesh>(null);
  const bodyRef = useRef<THREE.Mesh>(null);
  const visorRef = useRef<THREE.MeshStandardMaterial>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.position.x = THREE.MathUtils.lerp(
        groupRef.current.position.x,
        position[0] + mouse.x * 0.4,
        0.05
      );
      groupRef.current.position.y = position[1] + Math.sin(t * 1.2) * 0.08;
    }

    if (headRef.current) {
      headRef.current.rotation.y = THREE.MathUtils.lerp(
        headRef.current.rotation.y,
        mouse.x * 0.4,
        0.08
      );
      headRef.current.rotation.x = THREE.MathUtils.lerp(
        headRef.current.rotation.x,
        mouse.y * 0.2,
        0.08
      );
    }

    if (bodyRef.current) {
      bodyRef.current.scale.y = 1 + Math.sin(t * 2) * 0.02;
    }

    if (leftArmRef.current) {
      leftArmRef.current.rotation.z = Math.sin(t * 1.5) * 0.15 + 0.3;
    }
    if (rightArmRef.current) {
      rightArmRef.current.rotation.z = -Math.sin(t * 1.5 + 1) * 0.15 - 0.3;
    }
    if (visorRef.current) {
      visorRef.current.emissiveIntensity = 0.9 + Math.sin(t * 3) * 0.3;
    }
  });

  return (
    <Float speed={1.2} rotationIntensity={0.2} floatIntensity={0.6}>
      <group ref={groupRef} position={position} scale={0.9}>
        <mesh ref={bodyRef} position={[0, 0.3, 0]}>
          <capsuleGeometry args={[0.35, 0.7, 8, 16]} />
          <meshStandardMaterial
            color="#1e293b"
            metalness={0.8}
            roughness={0.3}
            emissive="#1e40af"
            emissiveIntensity={0.2}
          />
        </mesh>

        <mesh position={[0, 0.5, 0.32]}>
          <boxGeometry args={[0.4, 0.35, 0.05]} />
          <meshStandardMaterial
            color="#0ea5e9"
            emissive="#06b6d4"
            emissiveIntensity={0.8}
            metalness={0.9}
            roughness={0.1}
          />
        </mesh>

        <group ref={headRef} position={[0, 1.1, 0]}>
          <mesh>
            <sphereGeometry args={[0.32, 32, 32]} />
            <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.3} />
          </mesh>
          <mesh position={[0, 0.05, 0]}>
            <sphereGeometry args={[0.38, 32, 32, 0, Math.PI * 2, 0, Math.PI * 0.55]} />
            <meshStandardMaterial
              color="#1e3a5f"
              metalness={0.95}
              roughness={0.05}
              transparent
              opacity={0.7}
            />
          </mesh>
          <mesh position={[0, 0.05, 0.2]}>
            <boxGeometry args={[0.5, 0.18, 0.05]} />
            <meshStandardMaterial
              ref={visorRef}
              color="#22d3ee"
              emissive="#06b6d4"
              emissiveIntensity={1.2}
              transparent
              opacity={0.85}
              metalness={0.95}
              roughness={0.05}
            />
          </mesh>
        </group>

        <mesh ref={leftArmRef} position={[-0.55, 0.4, 0]}>
          <capsuleGeometry args={[0.1, 0.5, 4, 8]} />
          <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.3} />
        </mesh>
        <mesh ref={rightArmRef} position={[0.55, 0.4, 0]}>
          <capsuleGeometry args={[0.1, 0.5, 4, 8]} />
          <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.3} />
        </mesh>

        <mesh position={[-0.18, -0.55, 0]}>
          <capsuleGeometry args={[0.12, 0.5, 4, 8]} />
          <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0.18, -0.55, 0]}>
          <capsuleGeometry args={[0.12, 0.5, 4, 8]} />
          <meshStandardMaterial color="#1e293b" metalness={0.8} roughness={0.3} />
        </mesh>
      </group>
    </Float>
  );
}
