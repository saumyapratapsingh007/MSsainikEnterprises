import type { InputHTMLAttributes } from "react";
import { cn } from "@/utils/helpers";

export function Slider({ label, className, ...props }: InputHTMLAttributes<HTMLInputElement> & { label?: string }) {
  return (
    <label className="grid gap-2 text-sm">
      {label ? <span className="font-medium">{label}</span> : null}
      <input
        type="range"
        className={cn("w-full accent-[var(--color-turmeric)]", className)}
        {...props}
      />
    </label>
  );
}
