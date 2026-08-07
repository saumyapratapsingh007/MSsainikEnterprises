import type { SelectHTMLAttributes } from "react";
import { cn } from "@/utils/helpers";

export interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  options: Array<{ label: string; value: string }>;
}

export function Select({ label, options, id, className, ...props }: SelectProps) {
  return (
    <label className="grid gap-2 text-sm" htmlFor={id}>
      {label ? <span className="font-medium">{label}</span> : null}
      <select
        id={id}
        className={cn(
          "h-12 rounded-lg border border-[rgb(28_26_23_/_0.14)] bg-white/70 px-4 outline-none transition focus:border-[var(--color-turmeric)]",
          className,
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  );
}
