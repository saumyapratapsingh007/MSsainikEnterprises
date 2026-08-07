export type CurrencyCode = "INR" | "USD";

export function formatCurrency(value: number, currency: CurrencyCode | string = "INR") {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency,
    maximumFractionDigits: 0,
  }).format(value);
}
