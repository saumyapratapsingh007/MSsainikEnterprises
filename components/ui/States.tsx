import { AlertCircle, Inbox, Loader2 } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/utils/helpers";

export function SkeletonLoader({ className }: { className?: string }) {
  return <div className={cn("animate-pulse rounded-lg bg-[rgb(28_26_23_/_0.08)]", className)} />;
}

export function LoadingSpinner({ label = "Loading" }: { label?: string }) {
  return (
    <span className="inline-flex items-center gap-2 text-sm text-[var(--color-stone)]">
      <Loader2 className="size-4 animate-spin" aria-hidden />
      <span>{label}</span>
    </span>
  );
}

export function ProgressIndicator({ value }: { value: number }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[rgb(28_26_23_/_0.08)]">
      <div
        className="h-full rounded-full bg-[var(--color-turmeric)] transition-all duration-500"
        style={{ width: `${Math.min(Math.max(value, 0), 100)}%` }}
      />
    </div>
  );
}

export function EmptyState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-lg border border-dashed border-[rgb(28_26_23_/_0.18)] p-8 text-center">
      <Inbox className="size-8 text-[var(--color-stone)]" aria-hidden />
      <h3 className="font-serif text-2xl">{title}</h3>
      {children ? <div className="text-sm text-[var(--color-stone)]">{children}</div> : null}
    </div>
  );
}

export function ErrorState({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-lg border border-[rgb(161_40_36_/_0.2)] bg-[rgb(161_40_36_/_0.06)] p-5">
      <AlertCircle className="mt-0.5 size-5 text-[var(--color-danger)]" aria-hidden />
      <div>
        <h3 className="font-medium text-[var(--color-danger)]">{title}</h3>
        {children ? <div className="mt-1 text-sm text-[var(--color-stone)]">{children}</div> : null}
      </div>
    </div>
  );
}
