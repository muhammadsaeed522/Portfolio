"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { siteConfig } from "@/data/site";
import { seededRandom } from "@/utils/seededRandom";

const LOADER_PARTICLES = Array.from({ length: 40 }, (_, i) => ({
  left: `${seededRandom(i + 1) * 100}%`,
  top: `${seededRandom(i + 101) * 100}%`,
  duration: 2 + seededRandom(i + 201) * 2,
  delay: seededRandom(i + 301) * 2,
}));

type LoadingScreenProps = {
  onComplete: () => void;
};

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((p) => {
        const next = p + seededRandom(p + Date.now()) * 12 + 4;
        return next >= 100 ? 100 : next;
      });
    }, 120);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (progress < 100) return;
    const timer = setTimeout(() => {
      setDone(true);
      setTimeout(onComplete, 800);
    }, 400);
    return () => clearTimeout(timer);
  }, [progress, onComplete]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="loader"
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
        >
          <motion.div
            aria-hidden
            className="absolute inset-0 overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {LOADER_PARTICLES.map((particle, i) => (
              <motion.span
                key={i}
                className="absolute h-1 w-1 rounded-full bg-blue-400/60"
                style={{
                  left: particle.left,
                  top: particle.top,
                }}
                animate={{
                  y: [0, -30, 0],
                  opacity: [0.2, 0.8, 0.2],
                }}
                transition={{
                  duration: particle.duration,
                  repeat: Infinity,
                  delay: particle.delay,
                }}
              />
            ))}
          </motion.div>

          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 text-center"
          >
            <motion.div
              className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-2xl border border-blue-500/30 bg-blue-500/10 shadow-[0_0_60px_rgba(59,130,246,0.5)]"
              animate={{
                boxShadow: [
                  "0 0 40px rgba(59,130,246,0.3)",
                  "0 0 80px rgba(139,92,246,0.5)",
                  "0 0 40px rgba(59,130,246,0.3)",
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <span className="text-2xl font-bold text-white">MS</span>
            </motion.div>

            <h1 className="bg-gradient-to-r from-white via-blue-200 to-purple-300 bg-clip-text text-2xl font-bold tracking-wider text-transparent md:text-3xl">
              {siteConfig.name}
            </h1>
            <p className="mt-2 text-sm text-slate-500">Initializing cinematic experience</p>
          </motion.div>

          <motion.div className="relative z-10 mt-12 w-64 md:w-80">
            <div className="h-1 overflow-hidden rounded-full bg-slate-800">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-purple-700 via-purple-500 to-pink-500"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>
            <p className="mt-3 text-center font-mono text-xs text-slate-500">
              {Math.round(progress)}%
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
