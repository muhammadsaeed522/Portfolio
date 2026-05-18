export type Skill = {
  name: string;
  color: string;
  orbitRadius: number;
  speed: number;
  level: number;
  category: "frontend" | "backend" | "iot" | "tools";
};

export const skills: Skill[] = [
  { name: "React", color: "#61dafb", orbitRadius: 2.2, speed: 0.35, level: 92, category: "frontend" },
  { name: "Next.js", color: "#ffffff", orbitRadius: 2.5, speed: 0.3, level: 88, category: "frontend" },
  { name: "Electron", color: "#47848f", orbitRadius: 2.8, speed: 0.28, level: 85, category: "frontend" },
  { name: "Tailwind", color: "#38bdf8", orbitRadius: 3.1, speed: 0.32, level: 94, category: "frontend" },
  { name: "Three.js", color: "#a78bfa", orbitRadius: 3.4, speed: 0.26, level: 82, category: "frontend" },
  { name: "GSAP", color: "#88ce02", orbitRadius: 3.5, speed: 0.25, level: 90, category: "tools" },
  { name: "Framer Motion", color: "#a855f7", orbitRadius: 2.1, speed: 0.37, level: 91, category: "tools" },
  { name: "Prisma", color: "#5a67d8", orbitRadius: 2.0, speed: 0.38, level: 86, category: "backend" },
  { name: "SQLite", color: "#0ea5e9", orbitRadius: 2.6, speed: 0.34, level: 88, category: "backend" },
  { name: "BLE", color: "#818cf8", orbitRadius: 3.3, speed: 0.27, level: 84, category: "iot" },
  { name: "LoRa", color: "#c084fc", orbitRadius: 2.4, speed: 0.36, level: 83, category: "iot" },
  { name: "PCB Design", color: "#f472b6", orbitRadius: 2.9, speed: 0.31, level: 80, category: "iot" },
  { name: "Embedded", color: "#fb923c", orbitRadius: 3.0, speed: 0.29, level: 87, category: "iot" },
  { name: "IoT", color: "#22d3ee", orbitRadius: 3.2, speed: 0.28, level: 90, category: "iot" },
];
