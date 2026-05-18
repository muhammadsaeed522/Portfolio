"use client";

import { motion } from "framer-motion";
import { SectionLabel } from "./SectionLabel";
import { blurIn, viewportEnter } from "@/lib/motion";
import { cn } from "@/utils/cn";

type AnimatedHeadingProps = {
  label: string;
  title: string;
  subtitle?: string;
  className?: string;
  align?: "left" | "center";
};

export function AnimatedHeading({
  label,
  title,
  subtitle,
  className,
  align = "left",
}: AnimatedHeadingProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={viewportEnter}
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.12, delayChildren: 0.05 } },
      }}
      className={cn(align === "center" && "text-center", className)}
    >
      <motion.div variants={blurIn}>
        <SectionLabel>{label}</SectionLabel>
      </motion.div>
      <motion.h2
        variants={blurIn}
        custom={1}
        className="font-serif text-4xl text-[var(--text)] md:text-5xl lg:text-6xl"
      >
        <span className="text-gradient">{title}</span>
      </motion.h2>
      {subtitle && (
        <motion.p
          variants={blurIn}
          custom={2}
          className={cn(
            "mt-4 max-w-xl text-[var(--text-muted)]",
            align === "center" && "mx-auto"
          )}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
