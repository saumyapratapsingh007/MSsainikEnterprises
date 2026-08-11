import { create } from "zustand";
import type { CartItem } from "@/types";

export interface CartStoreState {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeItem: (productId: string) => void;
  clear: () => void;
}

export const useCartStore = create<CartStoreState>((set) => ({
  items: [],
  addItem: (item) => set((state) => {
    const existing = state.items.find((current) => current.productId === item.productId);
    return { items: existing ? state.items.map((current) => current.productId === item.productId ? { ...current, quantity: current.quantity + item.quantity } : current) : [...state.items, item] };
  }),
  updateQuantity: (productId, quantity) => set((state) => ({ items: quantity > 0 ? state.items.map((item) => item.productId === productId ? { ...item, quantity } : item) : state.items.filter((item) => item.productId !== productId) })),
  removeItem: (productId) => set((state) => ({ items: state.items.filter((item) => item.productId !== productId) })),
  clear: () => set({ items: [] }),
}));
