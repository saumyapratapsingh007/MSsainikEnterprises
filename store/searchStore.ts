import { create } from "zustand";

export interface SearchStoreState {
  query: string;
}

export const useSearchStore = create<SearchStoreState>(() => ({
  query: "",
}));
