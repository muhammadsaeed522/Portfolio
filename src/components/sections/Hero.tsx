"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/Button";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { AnimatedBackground } from "@/components/effects/AnimatedBackground";
import { SkillsMarquee } from "@/components/effects/SkillsMarquee";
import { siteConfig } from "@/data/site";
import { blurIn, fadeUp, staggerContainer, slideInRight } from "@/lib/motion";

const roles = ["Electrical Engineer", "Full Stack Developer", "IoT Engineer"];

export function Hero() {
  return (
    <section id="hero" className="mesh-bg scan-overlay section-pad relative min-h-[90vh] pb-8 pt-6 md:pb-16 md:pt-10">
      <AnimatedBackground />

      <div className="container-main relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16"
        >
          <div>
            <motion.p
              variants={blurIn}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-card)]/80 px-4 py-1.5 text-xs font-medium text-[var(--text-muted)] shadow-[var(--shadow-glow)] backdrop-blur-md"
            >
              <span className="pulse-dot h-2 w-2 rounded-full bg-[var(--accent)]" />
              Available for opportunities
            </motion.p>

            <motion.h1
              variants={blurIn}
              custom={1}
              className="font-serif text-5xl leading-[1.05] tracking-tight md:text-6xl lg:text-7xl"
            >
              <motion.span
                className="text-[var(--text)]"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2, duration: 0.7 }}
              >
                {siteConfig.firstName}
              </motion.span>
              <br />
              <span className="text-gradient">Saeed</span>
            </motion.h1>

            <motion.p
              variants={blurIn}
              custom={2}
              className="mt-6 max-w-lg text-lg leading-relaxed text-[var(--text-muted)]"
            >
              {siteConfig.heroIntro}
            </motion.p>

            <motion.div variants={fadeUp} className="mt-6 flex flex-wrap gap-2">
              {roles.map((role, i) => (
                <motion.span
                  key={role}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.55 + i * 0.12, type: "spring" }}
                  whileHover={{
                    scale: 1.06,
                    y: -3,
                    boxShadow: "0 0 20px rgba(45, 212, 191, 0.25)",
                  }}
                  className="cursor-default rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-3 py-1.5 text-xs font-medium text-[var(--accent)]"
                >
                  {role}
                </motion.span>
              ))}
            </motion.div>

            <motion.div variants={fadeUp} className="mt-10 flex flex-wrap gap-4">
              <Button href="#projects">View my work</Button>
              <ResumeButton />
              <Button href="#contact" variant="secondary">
                Get in touch
              </Button>
            </motion.div>
          </div>

          <motion.div variants={slideInRight} className="relative mx-auto w-full max-w-md lg:max-w-none">
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="relative"
            >
              <motion.div
                className="absolute -inset-1 rounded-[calc(var(--radius-lg)+4px)] bg-gradient-to-br from-[var(--accent)] via-teal-500/50 to-[var(--purple)] opacity-70 blur-sm"
                animate={{ rotate: [0, 360] }}
                transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
              />
              <motion.div
                whileHover={{ y: -8, scale: 1.01 }}
                transition={{ type: "spring", stiffness: 280, damping: 20 }}
                className="card card-shine relative overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-hover)] p-3 shadow-2xl"
              >
                <motion.div
                  className="absolute -right-8 -top-8 h-44 w-44 rounded-full bg-teal-400/30 blur-3xl"
                  animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 4, repeat: Infinity }}
                />
                <motion.div
                  className="absolute -bottom-8 -left-8 h-36 w-36 rounded-full bg-purple-500/25 blur-3xl"
                  animate={{ scale: [1, 1.25, 1] }}
                  transition={{ duration: 5, repeat: Infinity, delay: 0.5 }}
                />

                <motion.div
                  className="relative overflow-hidden rounded-2xl bg-[var(--bg-muted)]"
                  whileHover={{ scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 200, damping: 18 }}
                >
                  <Image
                    src={siteConfig.characterImage}
                    alt={siteConfig.name}
                    width={560}
                    height={720}
                    priority
                    className="h-auto w-full object-cover object-top"
                  />
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-[var(--bg)]/80 via-transparent to-transparent"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                  />
                </motion.div>

                <motion.div
                  className="absolute bottom-6 left-6 right-6 rounded-xl border border-[var(--border)] bg-[var(--bg-card)]/90 p-4 shadow-lg backdrop-blur-md"
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, type: "spring" }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs font-medium text-[var(--text-subtle)]">Currently</p>
                      <p className="font-semibold text-[var(--text)]">Building apps & IoT</p>
                    </div>
                    <motion.span
                      animate={{ rotate: 360 }}
                      transition={{ duration: 6, repeat: Infinity, ease: "linear" }}
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-soft)] text-lg ring-1 ring-[var(--accent)]/30"
                    >
                      ⚡
                    </motion.span>
                  </div>
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>
        </motion.div>

        <SkillsMarquee />
      </div>
    </section>
  );
}
