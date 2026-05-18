"use client";

import { motion } from "framer-motion";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { experience } from "@/data/experience";
import { fadeUp, staggerContainer } from "@/lib/motion";

export function Experience() {
  return (
    <section id="experience" className="section-pad relative overflow-hidden bg-[var(--bg-muted)] py-20 md:py-28">
      <div
        aria-hidden
        className="section-glow left-1/2 top-0 h-96 w-96 -translate-x-1/2 bg-teal-500/10"
      />

      <div className="container-main relative">
        <AnimatedHeading label="Experience" title="Where I've worked" />

        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="relative mt-12 space-y-8"
        >
          <motion.div
            aria-hidden
            className="absolute left-0 top-0 h-full w-0.5 bg-gradient-to-b from-[var(--accent)] via-[var(--purple)] to-transparent md:left-8"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformOrigin: "top" }}
          />

          {experience.map((item, i) => (
            <motion.div
              key={item.company}
              variants={fadeUp}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              whileHover={{ x: 10, boxShadow: "0 0 40px rgba(45, 212, 191, 0.1)" }}
              className="card card-interactive relative ml-0 border-l-4 border-l-[var(--accent)] p-6 md:ml-12 md:p-8"
            >
              <motion.div
                className="absolute -left-3 top-8 hidden h-7 w-7 items-center justify-center rounded-full bg-[var(--accent)] text-xs font-bold text-[var(--bg)] shadow-[0_0_16px_var(--accent-glow)] md:flex"
                initial={{ scale: 0, rotate: -180 }}
                whileInView={{ scale: 1, rotate: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25 + i * 0.12, type: "spring", stiffness: 260 }}
              >
                {i + 1}
              </motion.div>
              <p className="text-sm font-medium text-[var(--accent)]">{item.period}</p>
              <h3 className="mt-1 text-xl font-semibold text-[var(--text)]">{item.company}</h3>
              <p className="text-sm text-[var(--text-muted)]">{item.role}</p>
              <p className="mt-3 text-[var(--text-muted)]">{item.description}</p>
              <ul className="mt-4 grid gap-2 sm:grid-cols-2">
                {item.highlights.map((h, hi) => (
                  <motion.li
                    key={h}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.15 + hi * 0.06 }}
                    className="flex items-center gap-2 text-sm text-[var(--text-muted)]"
                  >
                    <motion.span
                      className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                      animate={{ scale: [1, 1.4, 1] }}
                      transition={{ duration: 2, repeat: Infinity, delay: hi * 0.3 }}
                    />
                    {h}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
