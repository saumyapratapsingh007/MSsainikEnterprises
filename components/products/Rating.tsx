import { Star } from "lucide-react";

export function Rating({ value = 0, count }: { value?: number; count?: number }) {
  return (
    <div className="inline-flex items-center gap-1 text-sm text-[var(--color-stone)]" aria-label={`Rating ${value} out of 5`}>
      {Array.from({ length: 5 }, (_, index) => (
        <Star
          key={index}
          className={index < Math.round(value) ? "size-4 fill-[var(--color-turmeric)] text-[var(--color-turmeric)]" : "size-4 text-[rgb(28_26_23_/_0.18)]"}
          aria-hidden
        />
      ))}
      {count ? <span className="ml-1">({count})</span> : null}
    </div>
  );
}
