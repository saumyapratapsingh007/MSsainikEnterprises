import { create } from "zustand";
import type { User } from "@/types";

export interface UserStoreState {
  user: User | null;
}

export const useUserStore = create<UserStoreState>(() => ({
  user: null,
}));
