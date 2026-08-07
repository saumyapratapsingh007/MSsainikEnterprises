import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import type { ReactNode } from "react";
import { PageTransition } from "@/components/motion";
import { getContent } from "@/content";
import "./globals.css";

const headingFont = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const bodyFont = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const seo = getContent().seo;

export const metadata: Metadata = {
  title: seo.metadata.title,
  description: seo.metadata.description,
  alternates: { canonical: seo.metadata.canonicalPath },
  openGraph: { title: seo.metadata.title, description: seo.metadata.description, type: seo.openGraph.type, locale: seo.openGraph.locale, siteName: seo.openGraph.siteName },
  twitter: { card: seo.twitter.card, title: seo.metadata.title, description: seo.metadata.description },
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en" className={`${headingFont.variable} ${bodyFont.variable}`}>
      <body>
        <PageTransition>{children}</PageTransition>
      </body>
    </html>
  );
}
