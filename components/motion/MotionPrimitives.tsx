"use client";

import { motion, type HTMLMotionProps } from "framer-motion";
import { blurReveal, fadeIn, scaleIn, slideUp, staggerContainer } from "./motionPresets";

export function Fade(props: HTMLMotionProps<"div">) {
  return <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeIn} {...props} />;
}

export function Slide(props: HTMLMotionProps<"div">) {
  return <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-10%" }} variants={slideUp} {...props} />;
}

export function Scale(props: HTMLMotionProps<"div">) {
  return <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={scaleIn} {...props} />;
}

export function BlurReveal(props: HTMLMotionProps<"div">) {
  return <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={blurReveal} {...props} />;
}

export function Stagger(props: HTMLMotionProps<"div">) {
  return <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} {...props} />;
}
