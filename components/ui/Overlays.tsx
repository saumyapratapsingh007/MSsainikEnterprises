"use client";

import type { ReactNode } from "react";
import { cn } from "@/utils/helpers";

export function Modal({
  isOpen,
  title,
  children,
}: {
  isOpen: boolean;
  title: string;
  children: ReactNode;
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[var(--z-modal,60)] grid place-items-center bg-black/45 p-5 backdrop-blur-sm">
      <div role="dialog" aria-modal="true" aria-label={title} className="w-full max-w-lg rounded-lg bg-[var(--color-off-white)] p-6 shadow-[var(--shadow-lifted)]">
        {children}
      </div>
    </div>
  );
}

export function Drawer({
  isOpen,
  side = "right",
  children,
}: {
  isOpen: boolean;
  side?: "left" | "right";
  children: ReactNode;
}) {
  return (
    <aside
      className={cn(
        "fixed inset-y-0 z-[var(--z-drawer,50)] w-full max-w-sm bg-[var(--color-off-white)] p-6 shadow-[var(--shadow-lifted)] transition-transform duration-500",
        side === "right" ? "right-0" : "left-0",
        isOpen ? "translate-x-0" : side === "right" ? "translate-x-full" : "-translate-x-full",
      )}
    >
      {children}
    </aside>
  );
}

export function Tooltip({ label, children }: { label: string; children: ReactNode }) {
  return (
    <span className="group relative inline-flex">
      {children}
      <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 rounded-full bg-[var(--color-pepper)] px-3 py-1 text-xs text-white opacity-0 transition group-hover:opacity-100">
        {label}
      </span>
    </span>
  );
}

export function Popover({ trigger, children }: { trigger: ReactNode; children: ReactNode }) {
  return (
    <span className="group relative inline-flex">
      {trigger}
      <span className="absolute right-0 top-full mt-3 hidden min-w-56 rounded-lg border border-[rgb(28_26_23_/_0.08)] bg-white p-4 shadow-[var(--shadow-soft)] group-focus-within:block group-hover:block">
        {children}
      </span>
    </span>
  );
}

export function Toast({ message, tone = "info" }: { message: string; tone?: "success" | "error" | "info" }) {
  const tones = {
    success: "border-[var(--color-success)]",
    error: "border-[var(--color-danger)]",
    info: "border-[var(--color-info)]",
  };

  return (
    <div className={cn("rounded-lg border-l-4 bg-white px-4 py-3 shadow-[var(--shadow-soft)]", tones[tone])}>
      {message}
    </div>
  );
}
