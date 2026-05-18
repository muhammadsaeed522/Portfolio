"use client";

import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Sphere } from "@react-three/drei";
import * as THREE from "three";
import { skills } from "@/data/skills";
import { FloatingParticles } from "./FloatingParticles";

function SkillNode({
  name,
  color,
  orbitRadius,
  speed,
  index,
  total,
}: {
  name: string;
  color: string;
  orbitRadius: number;
  speed: number;
  index: number;
  total: number;
}) {
  const ref = useRef<THREE.Group>(null);
  const angleOffset = (index / total) * Math.PI * 2;

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed + angleOffset;
    ref.current.position.x = Math.cos(t) * orbitRadius;
    ref.current.position.z = Math.sin(t) * orbitRadius;
    ref.current.position.y = Math.sin(t * 2) * 0.4;
    ref.current.rotation.y = -t;
  });

  return (
    <group ref={ref}>
      <Sphere args={[0.35, 32, 32]}>
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.4}
          metalness={0.7}
          roughness={0.2}
        />
      </Sphere>
      <Text
        position={[0, -0.7, 0]}
        fontSize={0.18}
        color="#e2e8f0"
        anchorX="center"
        anchorY="middle"
      >
        {name}
      </Text>
    </group>
  );
}

export function SkillsOrbit({ reduced = false }: { reduced?: boolean }) {
  const coreRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!coreRef.current) return;
    coreRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    coreRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
  });

  const visibleSkills = useMemo(
    () => (reduced ? skills.slice(0, 6) : skills),
    [reduced]
  );

  return (
    <>
      <ambientLight intensity={0.3} />
      <pointLight position={[5, 5, 5]} intensity={1.5} color="#60a5fa" />
      <pointLight position={[-5, -3, 3]} intensity={1} color="#a78bfa" />

      <FloatingParticles count={reduced ? 200 : 400} spread={15} />

      <mesh ref={coreRef}>
        <icosahedronGeometry args={[0.8, 2]} />
        <meshStandardMaterial
          color="#1e40af"
          emissive="#3b82f6"
          emissiveIntensity={0.6}
          metalness={0.9}
          roughness={0.15}
          wireframe
        />
      </mesh>

      {visibleSkills.map((skill, i) => (
        <SkillNode
          key={skill.name}
          name={skill.name}
          color={skill.color}
          orbitRadius={skill.orbitRadius}
          speed={skill.speed}
          index={i}
          total={visibleSkills.length}
        />
      ))}

      <fog attach="fog" args={["#030712", 5, 20]} />
    </>
  );
}
