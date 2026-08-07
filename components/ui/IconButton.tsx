"use client";

import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/helpers";

export interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  icon: ReactNode;
}

export function IconButton({ label, icon, className, ...props }: IconButtonProps) {
  return (
    <button
      aria-label={label}
      title={label}
      className={cn(
        "inline-flex size-11 items-center justify-center rounded-full border border-[rgb(28_26_23_/_0.12)] bg-white/55 text-[var(--color-pepper)] shadow-[var(--shadow-soft)] backdrop-blur-md transition duration-300 hover:-translate-y-0.5 hover:border-[var(--color-turmeric)] disabled:pointer-events-none disabled:opacity-[var(--opacity-disabled)]",
        className,
      )}
      {...props}
    >
      {icon}
    </button>
  );
}
