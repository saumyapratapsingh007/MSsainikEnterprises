export type ContentLocale = "en" | "hi";

export type ContentLink = {
  label: string;
  href: string;
};

export type SeoEntry = {
  title: string;
  description: string;
  canonicalPath: string;
  image?: string;
};
