import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export type Nullable<TValue> = TValue | null;

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
