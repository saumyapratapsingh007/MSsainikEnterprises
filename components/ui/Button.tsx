"use client";

import { Loader2 } from "lucide-react";
import { type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/utils/helpers";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "outline" | "danger";
export type ButtonSize = "sm" | "md" | "lg" | "icon";

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  icon?: ReactNode;
}

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-[var(--color-pepper)] text-[var(--color-off-white)] shadow-[var(--shadow-soft)] hover:bg-[var(--color-chilli)]",
  secondary:
    "bg-[var(--color-turmeric)] text-[var(--color-pepper)] hover:bg-[var(--color-muted-gold)]",
  ghost: "bg-transparent text-[var(--color-pepper)] hover:bg-[rgb(28_26_23_/_0.06)]",
  outline:
    "border border-[rgb(28_26_23_/_0.18)] bg-transparent text-[var(--color-pepper)] hover:border-[var(--color-pepper)]",
  danger: "bg-[var(--color-danger)] text-white hover:bg-[var(--color-chilli)]",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-xs",
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-sm",
  icon: "size-11 p-0",
};

export function Button({
  className,
  variant = "primary",
  size = "md",
  isLoading = false,
  icon,
  children,
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={cn(
        "group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium uppercase tracking-[0.04em] transition-[transform,background,color,border,box-shadow] duration-300 ease-out",
        "before:absolute before:inset-0 before:translate-y-full before:bg-white/10 before:transition-transform before:duration-300 hover:before:translate-y-0",
        "hover:-translate-y-0.5 active:translate-y-0 disabled:pointer-events-none disabled:opacity-[var(--opacity-disabled)]",
        variants[variant],
        sizes[size],
        className,
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      <span className="relative inline-flex items-center gap-2">
        {isLoading ? <Loader2 className="size-4 animate-spin" aria-hidden /> : icon}
        {size !== "icon" ? children : <span className="sr-only">{children}</span>}
      </span>
    </button>
  );
}
