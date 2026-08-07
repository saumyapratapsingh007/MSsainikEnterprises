import { Rating } from "@/components/products";

export function StarRating({ value }: { value?: number }) {
  return <Rating value={value} />;
}
