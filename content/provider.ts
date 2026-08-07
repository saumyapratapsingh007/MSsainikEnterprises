import { englishContent } from "@/content/en";
import type { ContentLocale } from "@/content/types";

export type SiteContent = typeof englishContent;

const contentByLocale: Partial<Record<ContentLocale, SiteContent>> = { en: englishContent };

/** The single content boundary for pages and UI composition. */
export function getContent(locale: ContentLocale = "en"): SiteContent {
  return contentByLocale[locale] ?? englishContent;
}

export function getContentLocale(locale: ContentLocale = "en"): "en" | ContentLocale {
  return contentByLocale[locale] ? locale : "en";
}
