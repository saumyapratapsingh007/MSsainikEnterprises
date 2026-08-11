"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const stages = ["Farms", "Harvest", "Raw spices", "Spice waterfall", "Grinder", "Fresh powder", "Packaging", "Kitchen", "Finished product"];

export function SpiceJourney() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const powderY = useTransform(scrollYProgress, [0, 1], ["-18%", "108%"]);
  const rotate = useTransform(scrollYProgress, [0, 1], [-10, 20]);
  return <section ref={ref} className="relative h-[180vh] bg-[var(--color-matte-black)] text-white"><div className="sticky top-0 flex h-screen items-center overflow-hidden"><motion.div style={{ rotate }} className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgb(217_162_27_/_0.45),transparent_24%),radial-gradient(circle_at_75%_75%,rgb(143_29_24_/_0.52),transparent_34%),linear-gradient(145deg,#203d2b,#0f0e0b_58%,#7a4a2a)]" /><motion.div style={{ y: powderY }} className="absolute left-1/2 top-0 h-[78vh] w-36 -translate-x-1/2 rounded-b-[50%] bg-[radial-gradient(circle,#d9a21b_0_2px,transparent_3px)] [background-size:14px_14px] opacity-80 blur-[1px]" /><div className="relative mx-auto grid w-full max-w-6xl gap-8 px-5 md:grid-cols-2 md:px-8"><div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--color-turmeric)]">The spice journey</p><h2 className="mt-5 font-serif text-[clamp(3.5rem,8vw,7.5rem)] leading-[0.82] tracking-[-0.06em]">From farm<br />to flavour.</h2><p className="mt-7 max-w-md leading-8 text-white/70">Scroll to follow the ingredients as they fall, transform, and arrive ready for your kitchen.</p></div><ol className="grid grid-cols-2 gap-3 self-end">{stages.map((stage, index) => <li key={stage} className="border border-white/15 bg-black/20 p-4 backdrop-blur-sm"><span className="text-xs text-[var(--color-turmeric)]">0{index + 1}</span><p className="mt-3 font-serif text-2xl">{stage}</p></li>)}</ol></div></div></section>;
}
