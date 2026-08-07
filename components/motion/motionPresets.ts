import type { Variants } from "framer-motion";

export const motionDurations = {
  fast: 0.2,
  base: 0.35,
  slow: 0.7,
  cinematic: 1,
} as const;

export const easing = [0.19, 1, 0.22, 1] as const;

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: motionDurations.base, ease: easing } },
};

export const slideUp: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: motionDurations.slow, ease: easing } },
};

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.96 },
  visible: { opacity: 1, scale: 1, transition: { duration: motionDurations.base, ease: easing } },
};

export const blurReveal: Variants = {
  hidden: { opacity: 0, filter: "blur(16px)", y: 18 },
  visible: {
    opacity: 1,
    filter: "blur(0px)",
    y: 0,
    transition: { duration: motionDurations.slow, ease: easing },
  },
};

export const staggerContainer: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0, transition: { duration: motionDurations.slow, ease: easing } },
  exit: { opacity: 0, y: -12, transition: { duration: motionDurations.fast, ease: easing } },
};
