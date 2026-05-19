"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { cn } from "@/utils/cn";
import { siteConfig } from "@/data/site";
import { ResumeButton } from "@/components/ui/ResumeButton";

const links = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#projects", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "border-b border-[var(--border)] bg-[var(--bg)]/90 shadow-[var(--shadow-glow)] backdrop-blur-xl"
          : "bg-transparent backdrop-blur-sm"
      )}
    >
      <div className="container-main section-pad flex h-16 items-center justify-between md:h-[4.5rem]">
        <motion.a
          href="#hero"
          className="font-serif text-xl text-[var(--text)] md:text-2xl"
          whileHover={{ scale: 1.04 }}
        >
          <span className="text-gradient">{siteConfig.logo}</span>
        </motion.a>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link, i) => (
            <motion.a
              key={link.href}
              href={link.href}
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.12 + i * 0.06 }}
              className="nav-link-glow relative text-sm font-medium text-[var(--text-muted)] transition-colors hover:text-[var(--accent)]"
              whileHover={{ y: -2 }}
            >
              {link.label}
            </motion.a>
          ))}
        </nav>

        <motion.div
          className="hidden items-center gap-3 md:flex"
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.45 }}
        >
          <ResumeButton
            variant="ghost"
            className="px-4 py-2.5 text-sm"
            label="Resume"
          />
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.06, y: -2 }}
            whileTap={{ scale: 0.96 }}
            className="btn-shimmer inline-flex rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] shadow-lg shadow-teal-500/30"
          >
            Let&apos;s talk
          </motion.a>
        </motion.div>

        <button
          type="button"
          className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          onClick={() => setOpen(!open)}
          aria-label="Menu"
        >
          <span className={cn("h-0.5 w-5 bg-[var(--text)] transition", open && "translate-y-2 rotate-45")} />
          <span className={cn("h-0.5 w-5 bg-[var(--text)] transition", open && "opacity-0")} />
          <span className={cn("h-0.5 w-5 bg-[var(--text)] transition", open && "-translate-y-2 -rotate-45")} />
        </button>
      </div>

      {open && (
        <motion.nav
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="glass-dark border-t border-[var(--border)] px-6 py-4 md:hidden"
        >
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-sm font-medium text-[var(--text-muted)] hover:text-[var(--accent)]"
            >
              {link.label}
            </a>
          ))}
          <a
            href={siteConfig.resume.path}
            download={siteConfig.resume.downloadFileName}
            onClick={() => setOpen(false)}
            className="mt-2 block rounded-full border border-[var(--border)] bg-[var(--bg-card)] py-3 text-center text-sm font-semibold text-[var(--text)]"
          >
            Download resume
          </a>
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="btn-shimmer mt-2 block rounded-full bg-[var(--accent)] py-3 text-center text-sm font-semibold text-[var(--bg)]"
          >
            Let&apos;s talk
          </a>
        </motion.nav>
      )}
    </motion.header>
  );
}
