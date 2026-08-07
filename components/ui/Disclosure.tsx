"use client";

import type { ReactNode } from "react";
import { cn } from "@/utils/helpers";

export function Accordion({
  items,
}: {
  items: Array<{ id: string; title: string; content: ReactNode }>;
}) {
  return (
    <div className="divide-y divide-[rgb(28_26_23_/_0.1)]">
      {items.map((item) => (
        <details key={item.id} className="group py-4">
          <summary className="flex cursor-pointer list-none items-center justify-between font-medium">
            {item.title}
            <span className="transition group-open:rotate-45">+</span>
          </summary>
          <div className="pt-3 text-sm text-[var(--color-stone)]">{item.content}</div>
        </details>
      ))}
    </div>
  );
}

export function Tabs({
  tabs,
  activeId,
}: {
  tabs: Array<{ id: string; label: string }>;
  activeId?: string;
}) {
  const selectedId = activeId ?? tabs[0]?.id;
  return (
    <div className="inline-flex rounded-full border border-[rgb(28_26_23_/_0.12)] bg-white/60 p-1">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className={cn(
            "rounded-full px-4 py-2 text-sm transition",
            selectedId === tab.id
              ? "bg-[var(--color-pepper)] text-[var(--color-off-white)]"
              : "text-[var(--color-stone)] hover:text-[var(--color-pepper)]",
          )}
        >
          {tab.label}
        </button>
      ))}
    </div>
  );
}

export function Breadcrumb({ items }: { items: Array<{ label: string; href?: string }> }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-[var(--color-stone)]">
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`} className="flex items-center gap-2">
            {index > 0 ? <span aria-hidden>/</span> : null}
            {item.href ? <a href={item.href}>{item.label}</a> : <span>{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Pagination({ currentPage, totalPages }: { currentPage: number; totalPages: number }) {
  return (
    <nav aria-label="Pagination" className="flex items-center gap-2">
      {Array.from({ length: totalPages }, (_, index) => index + 1).map((page) => (
        <button
          key={page}
          className={cn(
            "size-10 rounded-full text-sm transition",
            page === currentPage
              ? "bg-[var(--color-pepper)] text-[var(--color-off-white)]"
              : "bg-white/60 text-[var(--color-stone)] hover:text-[var(--color-pepper)]",
          )}
        >
          {page}
        </button>
      ))}
    </nav>
  );
}
