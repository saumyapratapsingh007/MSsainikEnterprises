import { Search } from "lucide-react";
import type { InputHTMLAttributes } from "react";
import { cn } from "@/utils/helpers";

export function SearchInput({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <label className="relative block">
      <span className="sr-only">Search</span>
      <Search className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-[var(--color-stone)]" />
      <input
        type="search"
        className={cn(
          "h-12 w-full rounded-full border border-[rgb(28_26_23_/_0.12)] bg-white/70 pl-11 pr-4 outline-none transition focus:border-[var(--color-turmeric)]",
          className,
        )}
        {...props}
      />
    </label>
  );
}
