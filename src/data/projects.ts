export type Project = {
  id: string;
  title: string;
  tech: string[];
  description: string;
  features: string[];
  link?: string;
  accent: string;
  icon: string;
};

export const projects: Project[] = [
  {
    id: "pos-billing",
    title: "POS Billing System",
    icon: "🧾",
    tech: ["Electron", "React", "SQLite", "Prisma"],
    description:
      "Offline-first desktop billing platform with inventory, reporting, and role-based access.",
    features: [
      "Offline desktop billing",
      "Barcode system",
      "Inventory management",
      "Reports & PDF export",
      "Role management",
    ],
    link: "https://github.com/muhammadsaeed522/POS-Billing-",
    accent: "#3b82f6",
  },
  {
    id: "edutrack",
    title: "EduTrack ERP",
    icon: "🎓",
    tech: ["React", "Vite", "Tailwind"],
    description:
      "School management ERP with attendance, discipline tracking, and student analytics.",
    features: [
      "Discipline management",
      "Attendance tracking",
      "Student analytics",
      "localStorage database",
      "Performance reports",
    ],
    link: "https://github.com/muhammadsaeed522/EduTrackERP",
    accent: "#8b5cf6",
  },
  {
    id: "mango-farm",
    title: "Mango Farm Website",
    icon: "🥭",
    tech: ["React", "Vite", "Tailwind"],
    description:
      "Premium agricultural brand website with cinematic UI and product showcase.",
    features: [
      "Product showcase",
      "Responsive design",
      "Brand storytelling",
      "Modern UI/UX",
    ],
    link: "https://abdullah-mango-farm-official.vercel.app/",
    accent: "#f59e0b",
  },
  {
    id: "lora-energy",
    title: "LoRa Monitoring System",
    icon: "📡",
    tech: ["LoRa", "IoT", "Embedded"],
    description:
      "Long-range wireless energy monitoring system for industrial and field deployments.",
    features: [
      "LoRa communication",
      "Real-time monitoring",
      "Energy analytics",
      "Remote sensing",
    ],
    accent: "#06b6d4",
  },
  {
    id: "ble-worker",
    title: "BLE Worker Monitoring",
    icon: "👷",
    tech: ["BLE", "IoT", "Embedded"],
    description:
      "Bluetooth Low Energy system for workforce tracking and safety monitoring.",
    features: [
      "BLE proximity tracking",
      "Worker safety alerts",
      "Real-time dashboards",
      "Low-power design",
    ],
    accent: "#6366f1",
  },
  {
    id: "camera-buggy",
    title: "Camera Buggy",
    icon: "🤖",
    tech: ["Computer Vision", "Embedded", "IoT"],
    description:
      "Autonomous camera-guided robotic buggy with vision-based navigation.",
    features: [
      "Camera vision navigation",
      "Autonomous control",
      "Sensor fusion",
      "Embedded robotics",
    ],
    accent: "#ec4899",
  },
  {
    id: "music-player",
    title: "Music Player App",
    icon: "🎵",
    tech: ["React", "Electron", "Web Audio"],
    description:
      "Cinematic music player with visualizer, playlists, and glassmorphic premium UI.",
    features: [
      "Audio visualizer",
      "Playlist management",
      "Glass UI design",
      "Keyboard shortcuts",
      "Equalizer presets",
    ],
    link: "https://github.com/muhammadsaeed522/Music-Player",
    accent: "#10b981",
  },
  {
    id: "ems",
    title: "Employee Management System",
    icon: "👔",
    tech: ["C++", "File I/O", "OOP"],
    description:
      "Desktop employee management system for adding, updating, and organizing staff records with role-based workflows.",
    features: [
      "Employee CRUD operations",
      "Search & filtering",
      "Data persistence",
      "Console / desktop UI",
      "Modular C++ architecture",
    ],
    link: "https://github.com/muhammadsaeed522/EMS",
    accent: "#64748b",
  },
  {
    id: "ludo-game",
    title: "Ludo Game",
    icon: "🎲",
    tech: ["C++", "Game Logic", "Console UI"],
    description:
      "Classic Ludo board game implemented in C++ with smooth turn-based gameplay and multi-player support.",
    features: [
      "2–4 player modes",
      "Dice roll mechanics",
      "Token movement rules",
      "Win detection",
      "Lightweight console build",
    ],
    link: "https://github.com/muhammadsaeed522/Ludo-game",
    accent: "#ef4444",
  },
];
