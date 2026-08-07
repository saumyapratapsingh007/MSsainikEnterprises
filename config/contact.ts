export const contactConfig = {
  email: process.env.NEXT_PUBLIC_BUSINESS_EMAIL ?? "",
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "",
} as const;
