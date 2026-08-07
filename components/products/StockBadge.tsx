import { Badge } from "@/components/ui";

export function StockBadge({ isInStock }: { isInStock: boolean }) {
  return <Badge variant={isInStock ? "organic" : "outOfStock"}>{isInStock ? "In Stock" : "Out of Stock"}</Badge>;
}
