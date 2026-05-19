"use client";

import { motion } from "framer-motion";
import { AnimatedHeading } from "@/components/ui/AnimatedHeading";
import { CountUp } from "@/components/animations/CountUp";
import { aboutContent } from "@/data/site";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { blurIn, fadeUp, staggerContainer } from "@/lib/motion";

export function   About() {
  return (
    <section id="about" className="section-pad relative overflow-hidden py-20 md:py-28">
      <div
        aria-hidden
        className="section-glow -left-32 top-1/2 h-80 w-80 -translate-y-1/2 bg-teal-500/10"
      />

      <div className="container-main relative">
        <AnimatedHeading
          label="About"
          title="Engineering meets product craft"
          subtitle="Turning ideas into reliable software and connected systems."
        />
        <motion.div
          variants={blurIn}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <motion.div
            className="section-line mt-6"
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
        </motion.div>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.2fr_1fr]">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-60px" }}
            className="space-y-6"
          >
            <motion.p variants={fadeUp} className="text-lg leading-relaxed text-[var(--text-muted)]">
              {aboutContent.intro}
            </motion.p>
            <motion.div variants={fadeUp}>
              <ResumeButton variant="secondary" className="mt-2" />
            </motion.div>
            <motion.ul variants={staggerContainer} className="grid gap-3 sm:grid-cols-2">
              {aboutContent.highlights.map((item, i) => (
                <motion.li
                  key={item}
                  variants={fadeUp}
                  custom={i}
                  whileHover={{ x: 6, borderColor: "var(--border-hover)" }}
                  className="flex items-start gap-3 rounded-lg border border-transparent p-3 text-sm text-[var(--text-muted)] transition-all hover:bg-[var(--bg-card)]"
                >
                  <motion.span
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[var(--accent)] shadow-[0_0_8px_var(--accent-glow)]"
                    animate={{ scale: [1, 1.3, 1] }}
                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                  />
                  {item}
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-4"
          >
            {aboutContent.stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                variants={fadeUp}
                custom={i}
                whileHover={{ y: -8, scale: 1.03 }}
                className="card card-interactive card-shine p-6"
              >
                <CountUp
                  value={stat.value}
                  className="font-serif text-3xl text-gradient"
                />
                <p className="mt-1 text-sm text-[var(--text-muted)]">{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
