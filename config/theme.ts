import { designTokens } from "./designTokens";

export const themeConfig = {
  defaultMode: "light",
  modes: ["light", "dark"],
  tokens: designTokens,
} as const;
