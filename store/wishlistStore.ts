import { create } from "zustand";
import type { Product } from "@/types";

export interface WishlistStoreState {
  productIds: Product["id"][];
}

export const useWishlistStore = create<WishlistStoreState>(() => ({
  productIds: [],
}));
