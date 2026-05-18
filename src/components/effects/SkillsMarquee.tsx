"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";
import { motion, useReducedMotion } from "framer-motion";

function subscribeReducedMotion(cb: () => void) {
  const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}

function getReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

const SKILLS = [
  "React",
  "Next.js",
  "TypeScript",
  "Electron",
  "IoT",
  "Three.js",
  "Prisma",
  "Tailwind",
  "GSAP",
  "Embedded",
  "Node.js",
  "SQLite",
] as const;

function MarqueePill({ label, index }: { label: string; index: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    const root = el?.closest("[data-marquee-viewport]");
    if (!el || !root) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        el.classList.toggle("skills-marquee-pill--center", entry.isIntersecting);
      },
      { root, rootMargin: "-42% 0px -42% 0px", threshold: 0.35 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <span
      ref={ref}
      className="skills-marquee-pill"
      style={{ animationDelay: `${(index % 6) * 0.35}s` }}
    >
      <span className="skills-marquee-pill-dot" aria-hidden />
      {label}
    </span>
  );
}

export function SkillsMarquee() {
  const prefersReducedMotion = useReducedMotion();
  const systemReducedMotion = useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotion,
    () => false,
  );
  const reducedMotion = prefersReducedMotion ?? systemReducedMotion;
  const items = reducedMotion ? [...SKILLS] : [...SKILLS, ...SKILLS];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 1, duration: 0.6 }}
      className="skills-marquee-section mt-14 md:mt-16"
      aria-label="Technologies I use"
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.15, duration: 0.5 }}
        className="skills-marquee-header"
      >
        <span className="skills-marquee-kicker">Skills</span>
        <span className="skills-marquee-title">Technologies I use</span>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1.2, duration: 0.55 }}
        className="skills-marquee-shell"
      >
        <div className="skills-marquee-glow" aria-hidden />

        <div data-marquee-viewport className="skills-marquee-viewport">
          <motion.div
            className="skills-marquee-spotlight"
            aria-hidden
            animate={{ opacity: [0.45, 0.8, 0.45] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
          />
          <div className="skills-marquee-fade skills-marquee-fade--left" aria-hidden />
          <div
            className={`skills-marquee-track${reducedMotion ? " skills-marquee-track--static" : ""}`}
          >
            {items.map((skill, i) => (
              <MarqueePill key={`${skill}-${i}`} label={skill} index={i} />
            ))}
          </div>
          <div className="skills-marquee-fade skills-marquee-fade--right" aria-hidden />
        </div>
      </motion.div>
    </motion.div>
  );
}
