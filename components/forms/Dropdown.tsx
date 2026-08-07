"use client";

import { ChevronDown } from "lucide-react";
import type { ReactNode } from "react";

export function Dropdown({ label, children }: { label: string; children: ReactNode }) {
  return (
    <details className="group relative inline-flex">
      <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-full border border-[rgb(28_26_23_/_0.12)] bg-white/70 px-4 py-2 text-sm">
        {label}
        <ChevronDown className="size-4 transition group-open:rotate-180" aria-hidden />
      </summary>
      <div className="absolute left-0 top-full z-20 mt-3 min-w-56 rounded-lg border border-[rgb(28_26_23_/_0.08)] bg-white p-3 shadow-[var(--shadow-soft)]">
        {children}
      </div>
    </details>
  );
}
