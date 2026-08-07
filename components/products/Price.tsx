import { formatCurrency } from "@/utils";
import { cn } from "@/utils/helpers";

export function Price({
  price,
  mrp,
  currency = "INR",
  className,
}: {
  price: number;
  mrp?: number;
  currency?: string;
  className?: string;
}) {
  return (
    <div className={cn("flex items-baseline gap-2", className)}>
      <span className="font-medium text-[var(--color-pepper)]">{formatCurrency(price, currency)}</span>
      {mrp && mrp > price ? (
        <span className="text-sm text-[var(--color-stone)] line-through">{formatCurrency(mrp, currency)}</span>
      ) : null}
    </div>
  );
}
