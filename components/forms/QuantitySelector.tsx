"use client";

import { Minus, Plus } from "lucide-react";

export function QuantitySelector({
  value,
  min = 1,
  max = 99,
}: {
  value: number;
  min?: number;
  max?: number;
}) {
  return (
    <div className="inline-flex h-11 items-center overflow-hidden rounded-full border border-[rgb(28_26_23_/_0.12)] bg-white/70">
      <button aria-label="Decrease quantity" className="grid size-11 place-items-center disabled:opacity-40" disabled={value <= min}>
        <Minus className="size-4" />
      </button>
      <output className="min-w-10 text-center text-sm">{value}</output>
      <button aria-label="Increase quantity" className="grid size-11 place-items-center disabled:opacity-40" disabled={value >= max}>
        <Plus className="size-4" />
      </button>
    </div>
  );
}
