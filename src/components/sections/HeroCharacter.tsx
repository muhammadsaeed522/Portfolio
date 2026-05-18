"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useMousePosition } from "@/hooks/useMousePosition";
import { siteConfig } from "@/data/site";

export function HeroCharacter() {
  const mouse = useMousePosition();

  return (
    <motion.div
      className="relative z-20 mx-auto w-full max-w-[min(92vw,520px)] md:max-w-[580px] lg:max-w-[640px]"
      initial={{ opacity: 0, y: 80, scale: 0.92 }}
      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
        x: mouse.x * 22,
        rotateY: mouse.x * 6,
        rotateX: -mouse.y * 4,
      }}
      transition={{
        opacity: { duration: 1.2, delay: 0.35, ease: [0.22, 1, 0.36, 1] },
        y: { duration: 1.2, delay: 0.35, ease: [0.22, 1, 0.36, 1] },
        scale: { duration: 1.2, delay: 0.35, ease: [0.22, 1, 0.36, 1] },
        x: { type: "spring", stiffness: 90, damping: 22 },
        rotateY: { type: "spring", stiffness: 90, damping: 22 },
        rotateX: { type: "spring", stiffness: 90, damping: 22 },
      }}
    >
      <motion.div
        animate={{ y: [0, -14, 0] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}
        style={{ y: mouse.y * 14 }}
        className="relative"
      >
        <div
          aria-hidden
          className="absolute left-1/2 top-[12%] h-[58%] w-[72%] -translate-x-1/2 rounded-full bg-white/[0.08] blur-[90px]"
        />
        <motion.div
          aria-hidden
          className="absolute -left-6 top-1/3 h-36 w-36 rounded-full bg-purple-600/25 blur-[70px]"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 5, repeat: Infinity }}
        />

        <Image
          src={siteConfig.characterImage}
          alt={`${siteConfig.name} — 3D character avatar`}
          width={640}
          height={960}
          priority
          className="relative z-10 h-auto w-full object-contain drop-shadow-[0_35px_90px_rgba(0,0,0,0.85)]"
        />
      </motion.div>
    </motion.div>
  );
}
