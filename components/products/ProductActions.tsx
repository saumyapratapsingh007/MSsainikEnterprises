"use client";

import { Heart, Scale } from "lucide-react";
import { IconButton } from "@/components/ui";

export function FutureWishlistButton() {
  return <IconButton label="Add to wishlist" icon={<Heart className="size-4" aria-hidden />} />;
}

export function FutureCompareButton() {
  return <IconButton label="Compare product" icon={<Scale className="size-4" aria-hidden />} />;
}
