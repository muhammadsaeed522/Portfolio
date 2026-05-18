"use client";

import { motion, AnimatePresence } from "framer-motion";

type PageTransitionProps = {
  children: React.ReactNode;
  show: boolean;
};

export function PageTransition({ children, show }: PageTransitionProps) {
  return (
    <AnimatePresence mode="wait">
      {show && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(12px)" }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
