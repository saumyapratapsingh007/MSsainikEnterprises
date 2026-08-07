import { create } from "zustand";
import type { Order } from "@/types";

export interface OrdersStoreState {
  orders: Order[];
}

export const useOrdersStore = create<OrdersStoreState>(() => ({
  orders: [],
}));
