import type { HTMLAttributes } from "react";
import { cn } from "@/utils/helpers";

export type BadgeVariant =
  | "discount"
  | "bestSeller"
  | "new"
  | "organic"
  | "premium"
  | "outOfStock"
  | "tag"
  | "chip";

const variants: Record<BadgeVariant, string> = {
  discount: "bg-[var(--color-chilli)] text-white",
  bestSeller: "bg-[var(--color-turmeric)] text-[var(--color-pepper)]",
  new: "bg-[var(--color-info)] text-white",
  organic: "bg-[var(--color-forest)] text-white",
  premium: "bg-[var(--color-matte-black)] text-[var(--color-muted-gold)]",
  outOfStock: "bg-[var(--color-stone)] text-white",
  tag: "border border-[rgb(28_26_23_/_0.12)] text-[var(--color-pepper)]",
  chip: "bg-[rgb(28_26_23_/_0.06)] text-[var(--color-pepper)]",
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
}

export function Badge({ variant = "tag", className, ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-3 py-1 text-xs font-medium uppercase tracking-[0.08em]",
        variants[variant],
        className,
      )}
      {...props}
    />
  );
}
