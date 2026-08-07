import type { InputHTMLAttributes } from "react";
import { cn } from "@/utils/helpers";

export interface TextInputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function TextInput({ label, error, id, className, ...props }: TextInputProps) {
  return (
    <label className="grid gap-2 text-sm text-[var(--color-pepper)]" htmlFor={id}>
      {label ? <span className="font-medium">{label}</span> : null}
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "h-12 rounded-lg border border-[rgb(28_26_23_/_0.14)] bg-white/70 px-4 text-base outline-none transition focus:border-[var(--color-turmeric)] disabled:opacity-[var(--opacity-disabled)]",
          className,
        )}
        {...props}
      />
      {error ? <span id={`${id}-error`} className="text-xs text-[var(--color-danger)]">{error}</span> : null}
    </label>
  );
}
