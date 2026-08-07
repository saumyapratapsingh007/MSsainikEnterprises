import { formatCurrency } from "@/utils";

export function PriceBreakdown({ rows }: { rows: Array<{ label: string; value: number }> }) {
  return (
    <dl className="grid gap-3 text-sm">
      {rows.map((row) => (
        <div key={row.label} className="flex items-center justify-between gap-4">
          <dt className="text-[var(--color-stone)]">{row.label}</dt>
          <dd className="font-medium">{formatCurrency(row.value)}</dd>
        </div>
      ))}
    </dl>
  );
}
