import { Badge, type BadgeVariant } from "@/components/ui";

export function ProductBadge({ label, variant = "premium" }: { label: string; variant?: BadgeVariant }) {
  return <Badge variant={variant}>{label}</Badge>;
}
