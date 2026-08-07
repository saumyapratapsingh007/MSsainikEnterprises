import type { Product } from "@/types";
import { Card } from "@/components/ui";
import { cn } from "@/utils/helpers";
import { FutureCompareButton, FutureWishlistButton } from "./ProductActions";
import { Price } from "./Price";
import { ProductBadge } from "./ProductBadge";

export function ProductCardBase({ product, className }: { product: Product; className?: string }) {
  return (
    <Card className={cn("group overflow-hidden p-4 transition duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-lifted)]", className)}>
      <div className="aspect-[4/5] rounded-md bg-[linear-gradient(135deg,var(--color-cream),var(--color-beige))]" />
      <div className="mt-4 flex items-start justify-between gap-3">
        <div>
          <ProductBadge label={product.packaging} variant="chip" />
          <h3 className="mt-3 font-serif text-2xl leading-tight">{product.name}</h3>
          <p className="mt-1 text-sm text-[var(--color-stone)]">{product.weight || "Weight to be confirmed"}</p>
          <Price className="mt-3" price={product.price} mrp={product.mrp} currency={product.currency} />
        </div>
        <div className="flex flex-col gap-2 opacity-0 transition group-hover:opacity-100">
          <FutureWishlistButton />
          <FutureCompareButton />
        </div>
      </div>
    </Card>
  );
}
