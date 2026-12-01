# White, green and gold redesign

Homepage uses white surfaces, green text and gold accents, approximately following the requested 60/30/10 visual hierarchy. WebGL is isolated in JourneyScene and dynamically loaded. A geometric animated farmer pours spice particles through labelled funnel stages to the actual product image. This is an illustrative scene, not documentary footage of manufacturing.

Catalog route displays all centralized products. Existing Zustand cart supports quantities and removals. Native dialog supports keyboard dismissal. CustomerDetails validates Indian phone and PIN, saves one customer profile locally, offers reuse and deletion, and appends address to the WhatsApp order. No message is sent automatically. Customer must send and business must confirm.

Local profile replacement prevents accumulating duplicate local entries; cross-device phone uniqueness is not enforced. OTP and a backend customer registry remain necessary for verified uniqueness. The story is explicitly a draft. WebGL has a fallback and reduced-motion support. No new payment processing or authentication was introduced.

Files: app/page.tsx, app/products/page.tsx, app/globals.css, components/storytelling/Journey.tsx and JourneyScene.tsx, components/ecommerce/CartPanel.tsx and CustomerDetails.tsx. Added @types/three as a development dependency.
