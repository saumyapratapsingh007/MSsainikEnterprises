import { create } from "zustand";
import type { Product } from "@/types";

export interface InventoryStoreState {
  productIds: Product["id"][];
}

export const useInventoryStore = create<InventoryStoreState>(() => ({
  productIds: [],
}));
