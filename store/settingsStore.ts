import { create } from "zustand";

export interface SettingsStoreState {
  locale: string;
}

export const useSettingsStore = create<SettingsStoreState>(() => ({
  locale: "en",
}));
