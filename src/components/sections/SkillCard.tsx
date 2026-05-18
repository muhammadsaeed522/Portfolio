"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import type { Skill } from "@/data/skills";

const categoryLabels: Record<Skill["category"], string> = {
  frontend: "Frontend",
  backend: "Backend",
  iot: "IoT",
  tools: "Tools",
};

type SkillCardProps = {
  skill: Skill;
  index: number;
};

export function SkillCard({ skill, index }: SkillCardProps) {
  const cardRef = useRef<HTMLElement>(null);
  const inView = useInView(cardRef, {
    once: true,
    amount: 0.2,
    margin: "0px 0px -60px 0px",
  });
  const [displayLevel, setDisplayLevel] = useState(0);
  const [revealed, setRevealed] = useState(false);

  const showBar = inView || revealed;

  useEffect(() => {
    const fallback = window.setTimeout(() => setRevealed(true), 600 + index * 40);
    return () => window.clearTimeout(fallback);
  }, [index]);

  useEffect(() => {
    if (!showBar) return;
    const duration = 900;
    const start = performance.now();
    let frame: number;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) ** 3;
      setDisplayLevel(Math.round(skill.level * eased));
      if (t < 1) frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [showBar, skill.level]);

  const initials = skill.name
    .split(/[\s.]+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <motion.article
      ref={cardRef}
      whileHover={{
        y: -10,
        scale: 1.02,
        boxShadow: `0 20px 50px rgba(0,0,0,0.4), 0 0 40px ${skill.color}33`,
      }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className="card card-interactive card-shine group relative h-full overflow-hidden p-5"
    >
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-100"
        style={{ backgroundColor: skill.color }}
        animate={showBar ? { scale: [1, 1.2, 1] } : undefined}
        transition={{ duration: 3, repeat: Infinity, delay: index * 0.15 }}
      />

      <motion.div
        aria-hidden
        className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at 20% 20%, ${skill.color}18, transparent 55%)`,
        }}
      />

      <motion.div className="relative mb-4 flex items-start gap-3">
        <motion.div className="relative shrink-0">
          <motion.div
            className="absolute inset-0 rounded-xl border border-dashed opacity-40"
            style={{ borderColor: skill.color }}
            animate={showBar ? { rotate: 360 } : { rotate: 0 }}
            transition={{ duration: 12 + index, repeat: Infinity, ease: "linear" }}
          />
          <motion.div
            className="relative flex h-11 w-11 items-center justify-center rounded-xl text-xs font-bold"
            style={{
              backgroundColor: `${skill.color}22`,
              color: skill.color,
              boxShadow: `0 0 20px ${skill.color}44`,
            }}
            whileHover={{ rotate: [0, -8, 8, 0], scale: 1.1 }}
            transition={{ duration: 0.5 }}
          >
            {initials}
          </motion.div>
        </motion.div>

        <div className="min-w-0 flex-1">
          <p className="font-semibold text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
            {skill.name}
          </p>
          <span
            className="mt-1 inline-block rounded-full px-2 py-0.5 text-[10px] font-medium uppercase tracking-wider"
            style={{ backgroundColor: `${skill.color}18`, color: skill.color }}
          >
            {categoryLabels[skill.category]}
          </span>
        </div>

        <span
          className="font-mono text-lg font-bold tabular-nums"
          style={{ color: skill.color }}
        >
          {showBar ? displayLevel : 0}%
        </span>
      </motion.div>

      <div
        className="skill-track relative h-3 w-full overflow-hidden rounded-full"
        role="progressbar"
        aria-valuenow={showBar ? skill.level : 0}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${skill.name} proficiency`}
      >
        <motion.div
          className="skill-bar-glow skill-bar-shimmer block h-full max-w-full rounded-full"
          style={{
            backgroundColor: skill.color,
            color: skill.color,
            width: `${skill.level}%`,
            transformOrigin: "left center",
          }}
          initial={{ scaleX: 0 }}
          animate={showBar ? { scaleX: 1 } : { scaleX: 0 }}
          transition={{
            duration: 1,
            delay: index * 0.04,
            ease: [0.22, 1, 0.36, 1],
          }}
        />
      </div>

      <motion.div
        className="mt-3 flex justify-between text-[10px] uppercase tracking-widest text-[var(--text-subtle)]"
        initial={{ opacity: 0 }}
        animate={showBar ? { opacity: 1 } : { opacity: 0 }}
        transition={{ delay: 0.2 + index * 0.03 }}
      >
        <span>Proficiency</span>
        <span style={{ color: skill.color }}>
          {skill.level >= 90 ? "Expert" : skill.level >= 80 ? "Advanced" : "Skilled"}
        </span>
      </motion.div>
    </motion.article>
  );
}
