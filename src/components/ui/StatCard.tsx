"use client";

import { motion } from "framer-motion";
import { GlassPanel } from "./GlassPanel";

type StatCardProps = {
  label: string;
  value: string;
  delay?: number;
};

export function StatCard({ label, value, delay = 0 }: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
    >
      <GlassPanel className="p-6 text-center">
        <p className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-3xl font-bold text-transparent md:text-4xl">
          {value}
        </p>
        <p className="mt-2 text-sm uppercase tracking-widest text-slate-400">{label}</p>
      </GlassPanel>
    </motion.div>
  );
}
