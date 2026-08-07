"use client";

import type { InputHTMLAttributes } from "react";
import { cn } from "@/utils/helpers";

export function Checkbox({ label, className, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className={cn("inline-flex items-center gap-3 text-sm", className)}>
      <input className="size-4 accent-[var(--color-turmeric)]" type="checkbox" {...props} />
      <span>{label}</span>
    </label>
  );
}

export function Radio({ label, className, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className={cn("inline-flex items-center gap-3 text-sm", className)}>
      <input className="size-4 accent-[var(--color-turmeric)]" type="radio" {...props} />
      <span>{label}</span>
    </label>
  );
}

export function Switch({ label, checked, className, ...props }: InputHTMLAttributes<HTMLInputElement> & { label: string }) {
  return (
    <label className={cn("inline-flex items-center gap-3 text-sm", className)}>
      <input className="peer sr-only" type="checkbox" checked={checked} {...props} />
      <span className="relative h-6 w-11 rounded-full bg-[rgb(28_26_23_/_0.18)] transition peer-checked:bg-[var(--color-forest)] after:absolute after:left-1 after:top-1 after:size-4 after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5" />
      <span>{label}</span>
    </label>
  );
}
