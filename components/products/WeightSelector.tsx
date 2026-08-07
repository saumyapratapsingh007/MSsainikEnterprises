"use client";

import { cn } from "@/utils/helpers";

export function WeightSelector({ options, selected }: { options: string[]; selected?: string }) {
  return (
    <div className="flex flex-wrap gap-2" role="listbox" aria-label="Select weight">
      {options.map((option) => (
        <button
          key={option}
          className={cn(
            "rounded-full border px-4 py-2 text-sm transition",
            selected === option
              ? "border-[var(--color-pepper)] bg-[var(--color-pepper)] text-[var(--color-off-white)]"
              : "border-[rgb(28_26_23_/_0.12)] bg-white/70 text-[var(--color-stone)] hover:text-[var(--color-pepper)]",
          )}
        >
          {option}
        </button>
      ))}
    </div>
  );
}
