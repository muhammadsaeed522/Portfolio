"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { footerContent, siteConfig } from "@/data/site";
import { ResumeButton } from "@/components/ui/ResumeButton";
import { blurIn } from "@/lib/motion";
import { SocialLinks } from "@/components/ui/SocialLinks";

export function Footer() {
  const [quipIndex, setQuipIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setQuipIndex((i) => (i + 1) % footerContent.quips.length);
    }, 4500);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="section-pad relative overflow-hidden border-t border-[var(--border)] bg-[var(--bg-muted)] py-12">
      <motion.div
        aria-hidden
        className="section-glow left-1/2 top-0 h-40 w-96 -translate-x-1/2 bg-teal-500/10"
      />

      <motion.div
        variants={blurIn}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="container-main relative"
      >
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:items-end md:justify-between md:text-left">
          <div>
            <motion.a
              href="#hero"
              className="font-serif text-3xl text-gradient"
              whileHover={{ scale: 1.05 }}
            >
              {siteConfig.logo}
            </motion.a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[var(--text-muted)]">
              {footerContent.tagline}
            </p>
            <motion.div className="mt-4 flex flex-wrap items-center gap-4">
              <motion.a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)]"
                whileHover={{ x: 4 }}
              >
                Say hello →
              </motion.a>
              <ResumeButton
                variant="ghost"
                className="px-0 py-0 text-sm font-medium shadow-none hover:shadow-none"
                label="Resume ↓"
                showIcon={false}
              />
            </motion.div>
          </div>

          <div className="flex flex-col items-center gap-3 md:items-end">
            <motion.div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-card)] px-4 py-2 text-xs font-medium text-[var(--text-muted)]">
              <span className="pulse-dot h-2 w-2 rounded-full bg-emerald-400" />
              {footerContent.status}
            </motion.div>
            <div className="h-6 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={quipIndex}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.35 }}
                  className="max-w-xs text-sm italic text-[var(--text-subtle)]"
                >
                  {footerContent.quips[quipIndex]}
                </motion.p>
              </AnimatePresence>
            </div>
          </div>
        </div>

        <motion.div
          className="mt-10 border-t border-[var(--border)] pt-8"
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <p className="mb-4 text-center text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--text-subtle)]">
            Connect
          </p>
          <SocialLinks />
        </motion.div>

        <motion.div
          className="mt-8 flex flex-wrap items-center justify-center gap-6 text-xs text-[var(--text-subtle)] md:justify-between"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <motion.a
            href={siteConfig.resume.path}
            download={siteConfig.resume.downloadFileName}
            className="transition-colors hover:text-[var(--accent)]"
            whileHover={{ y: -2 }}
          >
            Download resume
          </motion.a>
          <motion.a
            href="#contact"
            className="transition-colors hover:text-[var(--accent)]"
            whileHover={{ y: -2 }}
          >
            Start a project
          </motion.a>
          <motion.a
            href="#projects"
            className="transition-colors hover:text-[var(--accent)]"
            whileHover={{ y: -2 }}
          >
            See the work
          </motion.a>
          <motion.button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="transition-colors hover:text-[var(--accent)]"
            whileHover={{ y: -2 }}
          >
            Back to top ↑
          </motion.button>
        </motion.div>
      </motion.div>
    </footer>
  );
}
