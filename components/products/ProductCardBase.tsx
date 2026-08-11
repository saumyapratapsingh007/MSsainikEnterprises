"use client";
import type { Product } from "@/types";
import { ShoppingBag } from "lucide-react";
import Image from "next/image";
import { Card } from "@/components/ui";
import { cn } from "@/utils/helpers";
import { FutureCompareButton, FutureWishlistButton } from "./ProductActions";
import { Price } from "./Price";
import { ProductBadge } from "./ProductBadge";
import { useCartStore } from "@/store/cartStore";

export function ProductCardBase({ product, className }: { product: Product; className?: string }) {
  const addItem = useCartStore((state) => state.addItem);
  return (
    <Card className={cn("group overflow-hidden p-4 transition duration-500 hover:-translate-y-1 hover:shadow-[var(--shadow-lifted)]", className)}>
      <div className="relative grid aspect-[4/5] place-items-center overflow-hidden rounded-md bg-[radial-gradient(circle_at_50%_35%,var(--color-turmeric),transparent_20%),linear-gradient(135deg,var(--color-cream),var(--color-beige))]">{product.images[0] ? <Image src={product.images[0]} alt={product.name} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" className="object-contain p-2 transition duration-500 group-hover:scale-105" /> : <><span className="font-serif text-4xl text-[var(--color-chilli)]">MS</span><span className="absolute bottom-4 text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--color-pepper)]">Product image coming soon</span></>}</div>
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
      <button onClick={() => addItem({ productId: product.id, quantity: 1, unitPrice: product.price })} className="mt-5 flex h-10 w-full items-center justify-center gap-2 rounded-full bg-[var(--color-pepper)] text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[var(--color-chilli)]"><ShoppingBag className="size-4" />Add to cart</button>
    </Card>
  );
}
