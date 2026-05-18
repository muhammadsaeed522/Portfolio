"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { SkillCard } from "./SkillCard";
import { skills, type Skill } from "@/data/skills";
import { flipUp } from "@/lib/motion";
import { cn } from "@/utils/cn";

const filters: { id: Skill["category"] | "all"; label: string }[] = [
  { id: "all", label: "All" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend" },
  { id: "iot", label: "IoT" },
  { id: "tools", label: "Tools" },
];

export function Skills() {
  const [active, setActive] = useState<Skill["category"] | "all">("all");
  const filtered =
    active === "all" ? skills : skills.filter((s) => s.category === active);

  return (
    <section
      id="skills"
      className="section-pad relative overflow-hidden bg-[var(--bg-muted)] py-20 md:py-28"
    >
      <motion.div
        aria-hidden
        className="section-glow -right-32 top-0 h-72 w-72 bg-purple-500/15"
        animate={{ x: [0, 20, 0], y: [0, -15, 0] }}
        transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden
        className="section-glow bottom-0 left-1/4 h-64 w-64 bg-teal-500/10"
        animate={{ scale: [1, 1.15, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <motion.div className="container-main relative">
        <AnimatedHeading
          label="Skills"
          title="Tools I work with daily"
          subtitle="From interfaces to databases, devices, and motion."
        />

        <motion.div
          className="section-line mt-6"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 }}
          className="mt-10 flex flex-wrap gap-2"
        >
          {filters.map((filter) => (
            <button
              key={filter.id}
              type="button"
              onClick={() => setActive(filter.id)}
              className={cn(
                "relative rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-colors",
                active === filter.id
                  ? "text-[var(--bg)]"
                  : "text-[var(--text-muted)] hover:text-[var(--accent)]"
              )}
            >
              {active === filter.id && (
                <motion.span
                  layoutId="skill-filter-pill"
                  className="absolute inset-0 rounded-full bg-[var(--accent)] shadow-[0_0_20px_var(--accent-glow)]"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
              <span className="relative z-10">{filter.label}</span>
            </button>
          ))}
        </motion.div>

        <motion.div
          layout
          className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          style={{ perspective: 1200 }}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {filtered.map((skill, i) => (
              <motion.div
                key={skill.name}
                layout
                variants={flipUp}
                custom={i}
                initial="hidden"
                animate="visible"
                exit="exit"
                transition={{ type: "spring", stiffness: 320, damping: 28 }}
              >
                <SkillCard skill={skill} index={i} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </section>
  );
}
