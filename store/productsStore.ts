import { create } from "zustand";
import type { Product } from "@/types";

export interface ProductsStoreState {
  products: Product[];
}

export const useProductsStore = create<ProductsStoreState>(() => ({
  products: [],
}));
