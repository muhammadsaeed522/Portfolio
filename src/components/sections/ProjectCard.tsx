"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import type { Project } from "@/data/projects";
import { fadeUp, popIn, slideUpStagger, staggerFast } from "@/lib/motion";

type ProjectCardProps = {
  project: Project;
  index: number;
};

export function ProjectCard({ project, index }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const spotlightX = useSpring(mouseX, { stiffness: 120, damping: 22 });
  const spotlightY = useSpring(mouseY, { stiffness: 120, damping: 22 });

  const spotlight = useMotionTemplate`radial-gradient(280px circle at ${spotlightX}px ${spotlightY}px, ${project.accent}35, transparent 65%)`;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const handleLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.article
      ref={cardRef}
      variants={fadeUp}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      whileHover={{ y: -14, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 260, damping: 18 }}
      className="card card-interactive card-shine group relative flex h-full flex-col overflow-hidden"
    >
      <motion.div
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{ background: spotlight }}
      />

      <motion.span
        className="absolute right-4 top-4 z-20 font-mono text-4xl font-bold text-white/10"
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 + index * 0.05 }}
      >
        {String(index + 1).padStart(2, "0")}
      </motion.span>

      <motion.div
        className="relative flex h-40 items-center justify-center overflow-hidden text-5xl"
        style={{
          background: `linear-gradient(135deg, ${project.accent}40, ${project.accent}10)`,
        }}
      >
        <div className="project-scan-beam" />
        <motion.div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `linear-gradient(${project.accent}22 1px, transparent 1px), linear-gradient(90deg, ${project.accent}22 1px, transparent 1px)`,
            backgroundSize: "24px 24px",
          }}
          animate={{ backgroundPosition: ["0px 0px", "24px 24px"] }}
          transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
        />

        <motion.span
          className="relative z-10"
          animate={{
            y: [0, -12, 0],
            rotate: [0, 6, -6, 0],
            scale: [1, 1.08, 1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            delay: index * 0.3,
            ease: "easeInOut",
          }}
        >
          {project.icon}
        </motion.span>

        <motion.div
          className="absolute inset-0 opacity-0 group-hover:opacity-100"
          style={{
            background: `radial-gradient(circle at 50% 50%, ${project.accent}50, transparent 65%)`,
          }}
          transition={{ duration: 0.35 }}
        />

        <motion.div
          className="absolute inset-x-0 bottom-0 h-0.5 origin-left bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.15 + index * 0.06, duration: 0.8 }}
        />

        <motion.div
          className="absolute left-3 top-3 h-5 w-5 border-l-2 border-t-2 opacity-0 group-hover:opacity-100"
          style={{ borderColor: project.accent }}
          initial={{ scale: 0 }}
          whileHover={{ scale: 1 }}
          transition={{ type: "spring" }}
        />
        <motion.div
          className="absolute bottom-3 right-3 h-5 w-5 border-b-2 border-r-2 opacity-0 group-hover:opacity-100"
          style={{ borderColor: project.accent }}
          initial={{ scale: 0 }}
          whileHover={{ scale: 1 }}
          transition={{ type: "spring" }}
        />
      </motion.div>

      <div className="relative flex flex-1 flex-col p-6">
        <motion.div
          variants={staggerFast}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mb-3 flex flex-wrap gap-2"
        >
          {project.tech.slice(0, 3).map((t, ti) => (
            <motion.span
              key={t}
              variants={popIn}
              custom={ti}
              whileHover={{
                scale: 1.12,
                y: -2,
                borderColor: project.accent,
                color: project.accent,
              }}
              className="rounded-md border border-[var(--border)] bg-[var(--bg-muted)] px-2.5 py-1 text-xs font-medium text-[var(--text-muted)]"
            >
              {t}
            </motion.span>
          ))}
        </motion.div>

        <motion.h3 className="text-xl font-semibold text-[var(--text)]" whileHover={{ x: 4 }}>
          <span className="relative inline-block transition-colors group-hover:text-[var(--accent)]">
            {project.title}
            <span className="absolute -bottom-1 left-0 h-0.5 w-0 bg-gradient-to-r from-[var(--accent)] to-[var(--purple)] transition-all duration-300 group-hover:w-full" />
          </span>
        </motion.h3>

        <motion.p
          className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-muted)]"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.25 + index * 0.05 }}
        >
          {project.description}
        </motion.p>

        <motion.ul
          variants={staggerFast}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="mt-4 space-y-2 border-t border-[var(--border)] pt-4"
        >
          {project.features.slice(0, 3).map((f, fi) => (
            <motion.li
              key={f}
              variants={slideUpStagger}
              custom={fi}
              className="flex items-center gap-2 text-xs text-[var(--text-subtle)]"
              whileHover={{ x: 6, color: "var(--text-muted)" }}
            >
              <motion.span
                className="h-1 w-1 shrink-0 rounded-full"
                style={{ backgroundColor: project.accent }}
                animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity, delay: fi * 0.25 }}
              />
              {f}
            </motion.li>
          ))}
        </motion.ul>

        {project.link && (
          <motion.a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 inline-flex items-center gap-2 overflow-hidden rounded-full border border-[var(--border)] px-4 py-2 text-sm font-semibold text-[var(--accent)]"
            whileHover={{
              gap: 14,
              borderColor: project.accent,
              boxShadow: `0 0 24px ${project.accent}44`,
            }}
            whileTap={{ scale: 0.97 }}
          >
            <motion.span
              className="h-2 w-2 rounded-full"
              style={{ backgroundColor: project.accent }}
              animate={{ scale: [1, 1.4, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            {project.link.includes("github.com") ? "View on GitHub" : "View project"}
            <motion.span
              animate={{ x: [0, 8, 0] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              →
            </motion.span>
          </motion.a>
        )}
      </div>

      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 ring-1 ring-inset group-hover:opacity-100"
        style={{ boxShadow: `inset 0 0 30px ${project.accent}15` }}
        animate={{ opacity: [0, 0.3, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
      />
    </motion.article>
  );
}
