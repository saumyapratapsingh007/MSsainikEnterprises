import { create } from "zustand";

export type ThemeMode = "light" | "dark";

export interface ThemeStoreState {
  mode: ThemeMode;
}

export const useThemeStore = create<ThemeStoreState>(() => ({
  mode: "light",
}));
