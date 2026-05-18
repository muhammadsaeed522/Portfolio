"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { GlassPanel } from "./GlassPanel";
import type { Skill } from "@/data/skills";

type SkillProgressCardProps = {
  skill: Skill;
  index: number;
  active?: boolean;
};

export function SkillProgressCard({ skill, index, active }: SkillProgressCardProps) {
  const [hovered, setHovered] = useState(false);
  const isActive = active || hovered;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.04 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
    >
      <GlassPanel
        className={`relative p-4 transition-all duration-300 ${
          isActive ? "ring-1 ring-cyan-400/50 shadow-[0_0_30px_rgba(34,211,238,0.2)]" : ""
        }`}
      >
        <div className="mb-3 flex items-center justify-between">
          <span className="text-sm font-semibold text-white">{skill.name}</span>
          <span
            className="font-mono text-xs font-bold"
            style={{ color: skill.color }}
          >
            {skill.level}%
          </span>
        </div>

        <motion.div className="relative h-1.5 overflow-hidden rounded-full bg-slate-800">
          <motion.div
            className="absolute inset-y-0 left-0 rounded-full"
            style={{
              background: `linear-gradient(90deg, ${skill.color}88, ${skill.color})`,
              boxShadow: isActive ? `0 0 12px ${skill.color}` : "none",
            }}
            initial={{ width: 0 }}
            whileInView={{ width: `${skill.level}%` }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, delay: index * 0.05, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>

        <svg className="absolute -right-1 -top-1 h-16 w-16 opacity-20" viewBox="0 0 36 36" aria-hidden>
          <path
            d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
            fill="none"
            stroke={skill.color}
            strokeWidth="2"
            strokeDasharray={`${skill.level}, 100`}
            opacity={isActive ? 0.6 : 0.2}
          />
        </svg>
      </GlassPanel>
    </motion.div>
  );
}
