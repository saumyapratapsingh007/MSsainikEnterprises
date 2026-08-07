import { create } from "zustand";
import type { Feedback } from "@/types";

export interface FeedbackStoreState {
  feedback: Feedback[];
}

export const useFeedbackStore = create<FeedbackStoreState>(() => ({
  feedback: [],
}));
