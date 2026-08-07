import { companyContent } from "@/content/about/company";
import { missionContent } from "@/content/about/mission";
import { qualityContent } from "@/content/about/quality";
import { visionContent } from "@/content/about/vision";
import { brandStoryContent } from "@/content/homepage/brandStory";
import { homepageCtaContent } from "@/content/homepage/cta";
import { homepageFaqContent } from "@/content/homepage/faq";
import { heroContent } from "@/content/homepage/hero";
import { manufacturingContent } from "@/content/homepage/manufacturing";
import { homepageTestimonialsContent } from "@/content/homepage/testimonials";
import { trustContent } from "@/content/homepage/trust";
import { whyChooseUsContent } from "@/content/homepage/whyChooseUs";
import { foodSafetyContent } from "@/content/policies/foodSafety";
import { privacyPolicyContent } from "@/content/policies/privacy";
import { returnsPolicyContent } from "@/content/policies/returns";
import { shippingPolicyContent } from "@/content/policies/shipping";
import { storageContent } from "@/content/policies/storage";
import { termsPolicyContent } from "@/content/policies/terms";
import { openGraphContent } from "@/content/seo/openGraph";
import { robotsContent } from "@/content/seo/robots";
import { sitemapContent } from "@/content/seo/sitemap";
import { siteMetadata } from "@/content/seo/metadata";
import { structuredDataContent } from "@/content/seo/structuredData";
import { twitterContent } from "@/content/seo/twitter";

export const englishContent = {
  homepage: { hero: heroContent, trust: trustContent, brandStory: brandStoryContent, whyChooseUs: whyChooseUsContent, manufacturing: manufacturingContent, testimonials: homepageTestimonialsContent, faq: homepageFaqContent, cta: homepageCtaContent },
  about: { company: companyContent, mission: missionContent, vision: visionContent, quality: qualityContent },
  policies: { privacy: privacyPolicyContent, shipping: shippingPolicyContent, returns: returnsPolicyContent, terms: termsPolicyContent, foodSafety: foodSafetyContent, storage: storageContent },
  seo: { metadata: siteMetadata, robots: robotsContent, sitemap: sitemapContent, structuredData: structuredDataContent, openGraph: openGraphContent, twitter: twitterContent },
} as const;
