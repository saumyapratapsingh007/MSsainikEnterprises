# Restore Point v4.0 — Commerce Interaction Iteration

## Current status

The Next.js application has a visible premium landing page, a Zustand-backed cart, and WhatsApp-based order handoff. Vercel is configured as a Next.js deployment.

## Completed

- Hid Recipes and Dealers from public navigation while retaining their architecture.
- Added centralized support email (`msfood2026@gmail.com`) and two configured WhatsApp receivers.
- Added cart add, quantity update, removal, total, and a cart panel.
- Added validated dynamic WhatsApp cart message generation through `services/whatsapp/whatsappOrder.ts`.
- Added branded product-image fallback visuals; real product image assets are still absent.
- Added the scroll-reactive `SpiceJourney` visual, built with Framer Motion as a lightweight asset-free storytelling fallback.

## Files changed

`config/contact.ts`, `config/navigation.ts`, `store/cartStore.ts`, `services/whatsapp/whatsappOrder.ts`, cart/navigation/product/storytelling components, homepage, footer, and this documentation.

## Architecture

The cart remains the only Zustand cart state. WhatsApp numbers and support contact details remain centralized in `config/contact.ts`. Product records stay in `data/products.ts`; UI calls the existing product service.

## Product and assets

All 23 catalog records remain centralized. There are no real product, farm, grinder, packaging, or kitchen image/video assets in the repository. Branded fallback visuals prevent broken-image UI.

## Limitations / next phase

The story is a performant scroll-motion representation, not the requested final Three.js/R3F farm-to-grinder experience. Add approved real assets and implement the R3F scene with instancing, ScrollTrigger, reduced-motion fallbacks, and visual QA. Persist cart state and add customer checkout/contact capture before production sales use.

## Validation

`pnpm typecheck`, `pnpm lint`, and `pnpm build` pass.
