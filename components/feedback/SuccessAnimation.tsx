"use client";

import { Check } from "lucide-react";
import { motion } from "framer-motion";

export function SuccessAnimation() {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="grid size-14 place-items-center rounded-full bg-[var(--color-success)] text-white"
    >
      <Check className="size-6" aria-hidden />
    </motion.div>
  );
}
