import type { ReactNode } from "react";

export function MiniCartLayout({ children }: { children?: ReactNode }) {
  return <div className="grid gap-4 rounded-lg bg-[var(--color-off-white)] p-5 shadow-[var(--shadow-soft)]">{children}</div>;
}
