"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, Torus, Icosahedron, Box, Edges } from "@react-three/drei";
import * as THREE from "three";
import { FloatingParticles } from "./FloatingParticles";
import { PostProcessingEffects } from "./PostProcessingEffects";
import { GridFloor, ReflectiveFloor } from "./GridFloor";
import { LightBeams } from "./LightBeams";
import { EngineerAvatar } from "./EngineerAvatar";
import { MiniDrone } from "./MiniDrone";
import { CinematicCamera } from "./CinematicCamera";

type HeroSceneProps = {
  mouse: { x: number; y: number };
  reduced?: boolean;
};

function HolographicPanel({
  position,
  rotation,
  scale = 1,
}: {
  position: [number, number, number];
  rotation: [number, number, number];
  scale?: number;
}) {
  return (
    <Float speed={2} rotationIntensity={0.3} floatIntensity={0.8}>
      <mesh position={position} rotation={rotation} scale={scale}>
        <boxGeometry args={[2.5, 1.4, 0.05]} />
        <meshPhysicalMaterial
          color="#1e3a5f"
          metalness={0.9}
          roughness={0.1}
          transparent
          opacity={0.35}
          emissive="#3b82f6"
          emissiveIntensity={0.4}
        />
        <Edges color="#22d3ee" threshold={15} />
      </mesh>
    </Float>
  );
}

export function HeroScene({ mouse, reduced = false }: HeroSceneProps) {
  const groupRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.PointLight>(null);
  const coreRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;

    if (groupRef.current) {
      groupRef.current.rotation.y = THREE.MathUtils.lerp(
        groupRef.current.rotation.y,
        mouse.x * 0.25 + t * 0.04,
        0.04
      );
    }

    if (lightRef.current) {
      lightRef.current.position.x = mouse.x * 5;
      lightRef.current.position.y = mouse.y * 5 + 2;
      lightRef.current.intensity = 2 + Math.sin(t * 2) * 0.3;
    }

    if (coreRef.current) {
      coreRef.current.rotation.x = t * 0.2;
      coreRef.current.rotation.z = t * 0.15;
    }
  });

  const particleCount = reduced ? 250 : 1000;

  return (
    <>
      <CinematicCamera mouse={mouse} enabled={!reduced} />

      <ambientLight intensity={0.15} />
      <pointLight ref={lightRef} position={[2, 3, 4]} intensity={2} color="#60a5fa" />
      <pointLight position={[-5, -2, 3]} intensity={1.5} color="#a78bfa" />
      <pointLight position={[0, -2, 5]} intensity={0.8} color="#22d3ee" />
      <spotLight
        position={[0, 10, 0]}
        angle={0.35}
        penumbra={1}
        intensity={2}
        color="#22d3ee"
      />

      <FloatingParticles count={particleCount} spread={30} />

      {!reduced && (
        <>
          <GridFloor />
          <ReflectiveFloor />
          <LightBeams count={6} />
          <EngineerAvatar mouse={mouse} position={[2.5, -0.8, 0.5]} />
          <MiniDrone position={[-3.5, 2.5, -0.5]} />
          <MiniDrone position={[3.8, 3, -1.5]} />
        </>
      )}

      <group ref={groupRef}>
        <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1.2}>
          <group ref={coreRef}>
          <Icosahedron args={[reduced ? 0.8 : 1.1, 1]} position={[0, 0.2, 0]}>
            <MeshDistortMaterial
              color="#3b82f6"
              emissive="#1d4ed8"
              emissiveIntensity={0.6}
              metalness={0.9}
              roughness={0.15}
              distort={0.4}
              speed={2.5}
              transparent
              opacity={0.95}
            />
          </Icosahedron>
          </group>
        </Float>

        {!reduced && (
          <>
            <Float speed={2} rotationIntensity={0.8}>
              <Torus args={[2, 0.025, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
                <meshStandardMaterial
                  color="#8b5cf6"
                  emissive="#7c3aed"
                  emissiveIntensity={0.8}
                  metalness={1}
                  roughness={0.05}
                />
              </Torus>
            </Float>
            <Float speed={1.8} rotationIntensity={0.6}>
              <Torus args={[2.4, 0.015, 16, 100]} rotation={[Math.PI / 2.2, 0.3, 0]}>
                <meshStandardMaterial
                  color="#22d3ee"
                  emissive="#0891b2"
                  emissiveIntensity={0.6}
                  metalness={1}
                  roughness={0.05}
                  transparent
                  opacity={0.7}
                />
              </Torus>
            </Float>

            <HolographicPanel position={[-4, 1.5, -1.5]} rotation={[0, 0.5, 0]} scale={0.75} />
            <HolographicPanel position={[4, -0.5, -1]} rotation={[0, -0.6, 0.1]} scale={0.65} />
            <HolographicPanel position={[0, 2.5, -2]} rotation={[0.2, 0, 0]} scale={0.5} />

            <Float speed={3}>
              <Box args={[0.35, 0.35, 0.35]} position={[2.8, 2.2, -2]}>
                <meshStandardMaterial
                  color="#22d3ee"
                  emissive="#0891b2"
                  emissiveIntensity={1}
                  metalness={0.95}
                  roughness={0.05}
                />
              </Box>
            </Float>
          </>
        )}
      </group>

      <fog attach="fog" args={["#030712", 6, 32]} />
      <PostProcessingEffects tier={reduced ? "lite" : "full"} />
    </>
  );
}
