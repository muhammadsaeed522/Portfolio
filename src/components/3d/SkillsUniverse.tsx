"use client";

import { useRef, useState, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { Text, Sphere, Torus } from "@react-three/drei";
import * as THREE from "three";
import { skills, type Skill } from "@/data/skills";
import { FloatingParticles } from "./FloatingParticles";

function SkillPlanet({
  skill,
  index,
  total,
  onHover,
}: {
  skill: Skill;
  index: number;
  total: number;
  onHover: (name: string | null) => void;
}) {
  const groupRef = useRef<THREE.Group>(null);
  const ringRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const angleOffset = (index / total) * Math.PI * 2;
  const scale = hovered ? 1.4 : 1;

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime * skill.speed + angleOffset;
    groupRef.current.position.x = Math.cos(t) * skill.orbitRadius;
    groupRef.current.position.z = Math.sin(t) * skill.orbitRadius;
    groupRef.current.position.y = Math.sin(t * 2) * 0.5;
    groupRef.current.rotation.y = -t;

    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * 2;
    }
  });

  const planetSize = 0.25 + (skill.level / 100) * 0.15;

  return (
    <group ref={groupRef}>
      <Torus
        ref={ringRef}
        args={[planetSize + 0.2, 0.02, 8, 32]}
        rotation={[Math.PI / 2, 0, 0]}
      >
        <meshBasicMaterial
          color={skill.color}
          transparent
          opacity={hovered ? 0.9 : 0.4}
          blending={THREE.AdditiveBlending}
        />
      </Torus>

      <Sphere
        args={[planetSize, 32, 32]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          onHover(skill.name);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          onHover(null);
          document.body.style.cursor = "auto";
        }}
        scale={scale}
      >
        <meshStandardMaterial
          color={skill.color}
          emissive={skill.color}
          emissiveIntensity={hovered ? 1.2 : 0.5}
          metalness={0.8}
          roughness={0.15}
        />
      </Sphere>

      {(hovered || index % 3 === 0) && (
        <Text
          position={[0, -planetSize - 0.35, 0]}
          fontSize={0.14}
          color={hovered ? "#ffffff" : "#94a3b8"}
          anchorX="center"
        >
          {`${skill.name} ${skill.level}%`}
        </Text>
      )}
    </group>
  );
}

function EnergyCore() {
  const ref = useRef<THREE.Mesh>(null);
  const ring1 = useRef<THREE.Mesh>(null);
  const ring2 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (ref.current) {
      ref.current.rotation.y = t * 0.3;
      ref.current.rotation.x = Math.sin(t * 0.5) * 0.15;
    }
    if (ring1.current) ring1.current.rotation.z = t * 1.5;
    if (ring2.current) ring2.current.rotation.x = t * -1.2;
  });

  return (
    <group>
      <mesh ref={ref}>
        <icosahedronGeometry args={[0.7, 1]} />
        <meshStandardMaterial
          color="#1e40af"
          emissive="#3b82f6"
          emissiveIntensity={0.8}
          metalness={0.95}
          roughness={0.1}
          wireframe
        />
      </mesh>
      <Torus ref={ring1} args={[1.2, 0.03, 16, 64]} rotation={[Math.PI / 2, 0, 0]}>
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.5} blending={THREE.AdditiveBlending} />
      </Torus>
      <Torus ref={ring2} args={[1.6, 0.02, 16, 64]} rotation={[Math.PI / 3, 0.5, 0]}>
        <meshBasicMaterial color="#a78bfa" transparent opacity={0.35} blending={THREE.AdditiveBlending} />
      </Torus>
    </group>
  );
}

export function SkillsUniverse({
  reduced = false,
  onSkillHover,
}: {
  reduced?: boolean;
  onSkillHover?: (name: string | null) => void;
}) {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const visibleSkills = useMemo(
    () => (reduced ? skills.slice(0, 8) : skills),
    [reduced]
  );

  const handleHover = (name: string | null) => {
    setHoveredSkill(name);
    onSkillHover?.(name);
  };

  return (
    <>
      <ambientLight intensity={0.25} />
      <pointLight position={[6, 6, 6]} intensity={2} color="#60a5fa" />
      <pointLight position={[-6, -4, 4]} intensity={1.2} color="#a78bfa" />
      <spotLight position={[0, 8, 0]} angle={0.5} penumbra={1} intensity={1} color="#22d3ee" />

      <FloatingParticles count={reduced ? 250 : 500} spread={12} />
      <EnergyCore />

      {visibleSkills.map((skill, i) => (
        <SkillPlanet
          key={skill.name}
          skill={skill}
          index={i}
          total={visibleSkills.length}
          onHover={handleHover}
        />
      ))}

      <fog attach="fog" args={["#030712", 4, 18]} />

      {hoveredSkill && (
        <pointLight position={[0, 2, 0]} intensity={3} color="#22d3ee" distance={8} />
      )}
    </>
  );
}
