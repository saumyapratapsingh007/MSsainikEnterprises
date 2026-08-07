"use client";

import { AnimatePresence, motion } from "framer-motion";
import type { ReactNode } from "react";
import { pageTransition } from "./motionPresets";

export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <AnimatePresence mode="wait">
      <motion.main initial="initial" animate="animate" exit="exit" variants={pageTransition}>
        {children}
      </motion.main>
    </AnimatePresence>
  );
}
