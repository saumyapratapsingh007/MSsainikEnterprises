# Architecture

This project uses a feature-first Next.js 15 App Router architecture.

## Principles

- Keep feature code inside `features/` until it becomes broadly reusable.
- Keep shared contracts in `types/`.
- Keep business integrations behind `services/`.
- Keep global client state in small Zustand stores under `store/`.
- Keep product and content seed data centralized in `data/`.
- Keep environment, routes, SEO, theme, and business metadata centralized in `config/`.

## Boundaries

- `app/` owns routing only.
- `components/` owns reusable UI primitives and shared presentation.
- `features/` owns domain workflows.
- `services/` owns external and business service adapters.
- `store/` owns client-side state containers.
- `utils/` owns small reusable helpers.

No production UI or feature behavior has been implemented in Phase 1.

## Commerce interaction boundary

`store/cartStore.ts` is the sole client cart state. `services/whatsapp/whatsappOrder.ts` transforms that cart into a Click-to-Chat URL, using recipient configuration from `config/contact.ts`. Product records remain in `data/products.ts`; components access the catalog through `services/productService.ts`.

## Phase 2 Design System

The global design system is centralized in `config/designTokens.ts` and surfaced through CSS variables in `app/globals.css`.

Reusable components are grouped by role:

- `components/ui/` for atomic UI primitives.
- `components/forms/` for form-compatible field components.
- `components/motion/` for animation presets and transition wrappers.
- `components/navigation/` for global navigation shells.
- `components/footer/` for footer composition.
- `components/images/` for image wrappers.
- `components/products/` for product display foundations.
- `components/ecommerce/` for cart and checkout layout foundations.
- `components/feedback/` for review and feedback foundations.
- `components/storytelling/` for future cinematic scene primitives.

Phase 2 components are reusable foundations only. Landing page sections, product workflows, checkout logic, and business behavior remain intentionally unimplemented.

## Catalog Source

The attached `ProductCatalogSainikEnterprises.pdf` was extracted into `docs/catalog/ProductCatalogSainikEnterprises-extracted.txt`. Product source data in `data/products.ts` is based on that catalog and remains image-free until proper product assets are provided.
