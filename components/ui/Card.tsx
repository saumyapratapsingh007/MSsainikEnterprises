import type { HTMLAttributes } from "react";
import { cn } from "@/utils/helpers";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "solid" | "glass" | "image" | "feature" | "statistic";
}

const variants = {
  solid: "border border-[rgb(28_26_23_/_0.08)] bg-white shadow-[var(--shadow-soft)]",
  glass:
    "border border-white/50 bg-white/45 shadow-[var(--shadow-soft)] backdrop-blur-xl",
  image: "overflow-hidden bg-[var(--color-pepper)] text-[var(--color-off-white)]",
  feature: "border border-[rgb(28_26_23_/_0.08)] bg-[var(--color-cream)]",
  statistic: "border border-[rgb(217_162_27_/_0.28)] bg-[rgb(255_248_232_/_0.7)]",
};

export function Card({ variant = "solid", className, ...props }: CardProps) {
  return <div className={cn("rounded-lg", variants[variant], className)} {...props} />;
}
