import { create } from "zustand";
import type { CartItem } from "@/types";

export interface CartStoreState {
  items: CartItem[];
}

export const useCartStore = create<CartStoreState>(() => ({
  items: [],
}));
