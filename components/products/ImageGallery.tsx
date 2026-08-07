import type { Product } from "@/types";
import { ResponsiveImage } from "@/components/images";

export function ImageGallery({ product }: { product: Product }) {
  const [image] = product.images;

  return (
    <div className="aspect-square overflow-hidden rounded-lg bg-[rgb(28_26_23_/_0.05)]">
      <ResponsiveImage
        src={image}
        alt={product.name}
        fallbackLabel={product.name}
        className="h-full"
      />
    </div>
  );
}
