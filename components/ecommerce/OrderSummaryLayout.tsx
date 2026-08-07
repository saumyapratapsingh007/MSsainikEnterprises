import type { ReactNode } from "react";

export function OrderSummaryLayout({ children }: { children?: ReactNode }) {
  return <aside className="rounded-lg border border-[rgb(28_26_23_/_0.08)] bg-white/70 p-5">{children}</aside>;
}
