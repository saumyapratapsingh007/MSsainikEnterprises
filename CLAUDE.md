# MS SAINIK MASALE

## Claude Code Project Constitution

**Project:** MS Sainik Masale
**Website Type:** Premium Brand Storytelling + Ecommerce
**Development Environment:** Claude Code
**Status:** Initial Development

---

# 1. READ THIS FIRST

You are Claude Code working on the official website for **MS Sainik Masale**.

This document is the permanent source of truth for the project's:

* Product requirements
* Architecture principles
* Design direction
* Development workflow
* Ecommerce requirements
* Brand requirements
* Context preservation
* Restore-point system

Before making ANY change to the project:

1. Read this file.
2. Read `PROJECT_STATE.md` if it exists.
3. Read the latest restore point in `docs/restore-points/`.
4. Inspect the relevant existing implementation.
5. Understand what is already complete.
6. Only then make changes.

Never assume that previous context exists only in the conversation.

The repository itself must contain enough documentation for a new Claude Code session to understand the current state of the project.

---

# 2. BRAND

## Brand Name

MS Sainik Masale

## Brand Category

Premium Indian spices and food products.

## Brand Personality

The website should communicate:

* Purity
* Authenticity
* Freshness
* Trust
* Traditional Indian roots
* Premium quality
* Honest sourcing
* Modern presentation

The visual identity should feel:

* Premium
* Warm
* Organic
* Elegant
* Minimal
* Cinematic
* Authentic

The website must NOT feel like a generic ecommerce template.

---

# 3. CORE WEBSITE VISION

This website is not simply an online store.

It is a combination of:

1. Brand storytelling
2. Cinematic visual experience
3. Interactive 3D experience
4. Product discovery
5. Ecommerce
6. WhatsApp ordering
7. Customer communication

The central storytelling concept is:

# FARM → HARVEST → RAW SPICE → WATERFALL → GRINDER → POWDER → PACKAGING → KITCHEN

The user should feel like they are following the journey of a spice from its origin to their kitchen.

This storytelling experience is one of the most important features of the website.

Do not reduce it to a normal vertical timeline.

---

# 4. THE SIGNATURE WATERFALL EXPERIENCE

The website must contain a distinctive waterfall-like visual experience.

Raw spices should visually travel downward through the experience.

Potential ingredients include:

* Turmeric
* Red chilli
* Coriander
* Cumin
* Black pepper

The experience should communicate:

RAW INGREDIENTS
↓
GRINDING
↓
FRESH POWDER
↓
PACKAGING
↓
CUSTOMER

The movement should feel physical and cinematic.

Scrolling should influence:

* Camera position
* Object movement
* Particles
* Lighting
* Scene transitions
* Environmental depth

Avoid generic:

* Fade transitions
* Slide transitions
* Static cards
* Basic parallax sections

Whenever possible, transitions should be physically motivated.

Example:

A basket tips over → spices fall → spices become a waterfall → waterfall enters grinder → powder emerges → powder forms packaging.

---

# 5. INTERACTIVITY

The website must feel reactive.

Interactive elements should respond naturally to the user's cursor.

Examples:

Product cards:

* Subtle 3D tilt
* Depth movement
* Image parallax
* Shadow response

Buttons:

* Magnetic movement
* Cursor attraction
* Hover transformation

Hero:

* Layered parallax
* Particle response
* Background movement

Storytelling:

* Camera response
* Particle movement
* Environmental reaction

Interactions must remain subtle.

Do not make the website chaotic or gimmicky.

Respect:

`prefers-reduced-motion`

Touch devices must have appropriate fallbacks.

---

# 6. PRODUCT REQUIREMENT

There are EXACTLY:

# 25 PRODUCTS

that must ultimately be available on the website.

This number is authoritative.

Do NOT:

* Invent additional products
* Remove products
* Merge products without permission
* Rename products without permission
* Treat packaging variants as separate products unless the product catalog explicitly defines them that way

The authoritative product catalog must be provided/confirmed before product implementation.

Until the complete authoritative 25-product catalog is available:

* Do not invent the missing products.
* Do not guess prices.
* Do not guess weights.
* Do not guess packaging.
* Do not create fake product information.

Use a centralized product data source.

Never hardcode product information inside UI components.

---

# 7. PRODUCT VARIANTS

A product may have multiple:

* Weights
* Packaging types
* Prices
* MRP values

Variants must be represented structurally.

Example:

Product
→ Variant
→ Weight
→ Packaging
→ Price

Do not duplicate entire product objects unnecessarily.

---

# 8. PRODUCT IMAGES

Every product should eventually support:

* Primary image
* Thumbnail
* Gallery
* Lifestyle image
* Future 360° image
* Future AR asset

Never use random stock images as permanent product imagery.

If an actual product image is unavailable:

Use a professional branded placeholder.

Never show broken image icons.

All assets must be centralized.

---

# 9. CUSTOMER CART

The website must have a fully functional shopping cart.

Customers must be able to:

* Add products
* Select variants
* Select quantity
* Increase quantity
* Decrease quantity
* Remove products
* View subtotal
* Review order contents
* Continue shopping

The cart must persist across page refreshes where technically appropriate.

There must be only ONE cart state.

Do not create separate cart systems for different pages or integrations.

---

# 10. CHECKOUT

Customers must eventually be able to checkout using the cart.

The checkout must collect:

## Customer Information

* Full Name
* Mobile Number
* Email Address

## Delivery Information

* Address Line 1
* Address Line 2
* Landmark
* City
* State
* Pincode

The customer's address is REQUIRED for the final order flow.

The address must be included in both:

* Email order notification
* WhatsApp order message

---

# 11. ORDER OBJECT

Create one canonical order representation.

Conceptually:

Order
├── orderId
├── createdAt
├── customer
│   ├── name
│   ├── phone
│   └── email
├── deliveryAddress
│   ├── addressLine1
│   ├── addressLine2
│   ├── landmark
│   ├── city
│   ├── state
│   └── pincode
├── items[]
│   ├── product
│   ├── variant
│   ├── quantity
│   ├── unitPrice
│   └── lineTotal
└── totals
├── subtotal
├── shipping
└── grandTotal

This is an architectural concept.

Adapt it to the actual TypeScript implementation.

The same canonical order object should feed:

* Email
* WhatsApp
* Future database
* Future admin dashboard
* Future order tracking

Do not construct different order representations for each destination.

---

# 12. WHATSAPP ORDERING

The website must support WhatsApp ordering.

Business WhatsApp numbers:

## Primary

+91 9409272101

## Secondary

+91 7076166218

Normalize them correctly when generating WhatsApp Click-to-Chat URLs.

Do not scatter these numbers throughout the application.

Store them in centralized business/contact configuration.

---

# 13. WHATSAPP ORDER MESSAGE

The WhatsApp message must be dynamically generated from the actual order.

It should contain:

* Brand name
* Order ID
* Customer name
* Customer phone
* Customer email
* Complete delivery address
* Products
* Variants
* Weights
* Quantities
* Unit prices
* Line totals
* Subtotal
* Shipping if applicable
* Grand total

The message must never contain hardcoded example products.

The WhatsApp integration must consume the canonical Order object.

---

# 14. BUSINESS EMAIL

Official business/support email:

**[msfood2026@gmail.com](mailto:msfood2026@gmail.com)**

This is the official email.

Use:

`mailto:msfood2026@gmail.com`

where an email link is appropriate.

Do not invent another support email.

Order notifications should ultimately be sent to this email.

---

# 15. ORDER NOTIFICATION

When an order is placed:

1. Validate customer information.
2. Validate delivery address.
3. Validate cart.
4. Generate order ID.
5. Construct canonical Order object.
6. Send order information to the official business email.
7. Provide WhatsApp ordering flow.
8. Show order success state.

Do not silently lose orders if one external service fails.

Handle failures gracefully.

---

# 16. PAYMENT

Do not assume online payment integration unless explicitly instructed.

The architecture should remain ready for future:

* Razorpay
* UPI
* Stripe
* Other payment providers

Do not implement these until explicitly requested.

---

# 17. SUPPORT

Support should use:

**[msfood2026@gmail.com](mailto:msfood2026@gmail.com)**

WhatsApp should use the configured business numbers.

Do not create fake contact information.

---

# 18. NAVIGATION

For the current version:

DO NOT expose:

* Dealers
* Recipes

in the public navigation.

This does NOT mean deleting future architecture for those features.

Keep future modules available internally if they already exist.

Simply do not expose them to customers yet.

---

# 19. DESIGN LANGUAGE

The website should feel inspired by:

* Apple
* Awwwards
* Nothing
* Tesla
* Premium luxury brands
* High-end food packaging
* Indian visual heritage

But do not copy any specific website.

Use the inspiration only for:

* Quality
* Motion
* Spacing
* Typography
* Interaction
* Cinematic presentation

---

# 20. VISUAL DIRECTION

Preferred visual language:

* Deep chilli red
* Turmeric yellow
* Cinnamon brown
* Black pepper
* Forest green
* Warm beige
* Cream
* Matte black
* Muted metallic/copper accents

Avoid excessive:

* Neon
* Generic gradients
* Glassmorphism everywhere
* Excessive shadows
* Template-like cards

---

# 21. TYPOGRAPHY

Use a sophisticated serif/sans combination.

Headings:

Elegant serif or premium display typeface.

Body:

Clean modern sans-serif.

Typography must remain readable and accessible.

---

# 22. TECHNOLOGY

Preferred stack:

* Next.js
* React
* TypeScript
* Tailwind CSS
* GSAP
* Framer Motion
* Three.js
* React Three Fiber
* Drei
* Zustand
* React Hook Form
* Zod
* Lucide
* Vercel

Use the latest stable versions that are compatible with each other when initializing the project.

Do not add libraries unnecessarily.

Every dependency must have a reason.

---

# 23. ARCHITECTURE PRINCIPLES

Use clear separation between:

UI

Features

Content

Business Data

Services

Infrastructure

Future API integrations

The architecture must remain modular.

Avoid giant components.

Avoid giant files.

Avoid duplicated business logic.

Avoid hardcoded configuration.

---

# 24. CONTENT VS DATA

These are separate concepts.

## DATA

Contains business/application information:

* Products
* Categories
* Prices
* Variants
* Orders
* Inventory
* Customers
* Coupons

## CONTENT

Contains editorial/marketing information:

* Hero copy
* Brand story
* About text
* Marketing copy
* FAQ content
* SEO content
* Policies
* Email templates
* WhatsApp templates

Never mix these unnecessarily.

---

# 25. ASSET ARCHITECTURE

All assets must be organized.

Potential categories:

* Brand
* Products
* Storytelling
* 3D
* Textures
* Icons
* SEO
* Marketing
* Videos
* Placeholders

Use consistent naming.

Never create files such as:

`IMG_9384.png`

or

`final-final-new2.png`

Use meaningful names.

---

# 26. FUTURE FEATURES

The architecture should be prepared for:

* Authentication
* Customer accounts
* Admin dashboard
* Inventory management
* Order tracking
* Coupons
* Loyalty
* Referrals
* Payments
* Shipping integrations
* GST invoices
* Notifications
* Analytics
* Product recommendations
* AI assistant
* Blog
* Recipes
* Dealers
* Distributors
* Wholesale ordering
* Wishlist
* Product comparison
* Reviews
* Returns/refunds
* Multilingual support

DO NOT implement these unless a future prompt explicitly requests them.

Architecture preparation is acceptable.

Unrequested feature implementation is NOT.

---

# 27. MOBILE

Mobile is NOT a secondary version.

The website must work beautifully on:

* Small mobile
* Large mobile
* Tablet
* Laptop
* Desktop
* Ultra-wide

3D and animation must gracefully degrade when necessary.

---

# 28. ACCESSIBILITY

Support:

* Keyboard navigation
* Screen readers
* ARIA
* Focus states
* Sufficient contrast
* Reduced motion
* Touch interaction

Do not sacrifice accessibility for animation.

---

# 29. PERFORMANCE

Target excellent real-world performance.

Prioritize:

* Lazy loading
* Code splitting
* Optimized images
* Optimized 3D assets
* Instancing where appropriate
* Avoiding unnecessary client components
* Avoiding unnecessary re-renders
* Proper caching
* GPU-conscious animations

The cinematic experience must not destroy page performance.

---

# 30. SEO

Prepare for:

* Metadata
* OpenGraph
* Twitter cards
* Sitemap
* Robots
* Canonical URLs
* Structured data
* Product schema
* Organization schema
* Local/business information where appropriate

SEO content should be centralized.

---

# 31. CLAUDE CODE WORKFLOW

Claude Code must work incrementally.

Do NOT attempt to build the entire website in one response/session.

Each phase will be provided separately.

For every phase:

1. Inspect the existing implementation.
2. Read the current project state.
3. Read the latest restore point.
4. Identify dependencies on existing work.
5. Implement only the requested phase.
6. Verify the implementation.
7. Fix errors.
8. Update documentation.
9. Create a restore point.
10. STOP.

Do not automatically start the next phase.

---

# 32. NEVER REWRITE COMPLETED WORK

If something already works:

Do not rebuild it simply because you prefer another implementation.

If architectural changes are genuinely necessary:

1. Explain why.
2. Preserve existing behavior.
3. Make the smallest safe change.
4. Verify everything afterward.

---

# 33. CONTEXT PRESERVATION

Claude Code may eventually lose conversational context.

The repository must therefore preserve project knowledge.

Maintain:

`PROJECT_STATE.md`

This file must contain:

* Current phase
* Completed phases
* Current features
* In-progress work
* Pending work
* Architecture decisions
* Important configuration
* Known bugs
* Known limitations
* Next recommended phase

Update it after every major phase.

---

# 34. RESTORE POINT SYSTEM

Create:

`docs/restore-points/`

After every major phase create:

`RESTORE_POINT_vX.X.md`

The restore point must include:

## Project State

What is complete.

## Current Phase

What was just implemented.

## Files Created

List them.

## Files Modified

List them.

## Architecture Changes

Explain them.

## Dependencies

List added/removed dependencies.

## Environment Variables

List required variables.

## Testing

Include:

* Typecheck
* Lint
* Build
* Tests

## Known Issues

List them honestly.

## Pending Work

List unfinished tasks.

## Next Phase

State what should happen next.

## Resume Instructions

Generate a ready-to-use instruction for a fresh Claude Code session explaining exactly where development should continue.

---

# 35. RESTORE BEFORE CONTEXT EXHAUSTION

If you detect that the current conversation/context is becoming large enough that continuing safely may risk losing important information:

STOP implementation.

Create a restore point first.

Do not wait until context is completely exhausted.

Never sacrifice project documentation for additional implementation.

---

# 36. VERIFICATION

After every meaningful implementation:

Run the appropriate checks.

At minimum where applicable:

`npm run typecheck`

`npm run lint`

`npm run build`

If the project uses another package manager/scripts, use the project's actual commands.

Never claim that something works without verifying it.

---

# 37. ERROR HANDLING

Do not hide errors.

Do not suppress TypeScript errors simply to make the build pass.

Do not use `any` as a shortcut unless genuinely necessary and documented.

Do not disable linting rules globally to bypass problems.

Fix the underlying issue.

---

# 38. NO FAKE IMPLEMENTATION

Never create fake functionality merely to satisfy a requirement.

Examples:

Do not create fake checkout success.

Do not create fake order submission.

Do not create fake WhatsApp messages.

Do not create fake product prices.

Do not create fake product images and present them as real products.

Do not create fake API responses and claim they are production-ready.

If something is not yet connected, clearly isolate it as a placeholder.

---

# 39. SOURCE OF TRUTH

When information is provided by the project owner:

Use that information as authoritative.

Do not silently invent missing business information.

If a requirement is ambiguous and the decision could materially affect architecture or customer behavior:

STOP and ask.

For minor implementation details:

Use reasonable engineering judgment.

---

# 40. CURRENT DEVELOPMENT PHASE

This project is beginning a fresh Claude Code development workflow.

The first implementation phase should be:

## PHASE 01 — PROJECT FOUNDATION & ARCHITECTURE

Do not build the actual website UI yet.

The goal is to establish the foundation first.

---

# 41. FINAL RULE

Build this website like a real production product.

Not like a demo.

Not like a template.

Not like a one-off generated website.

Every phase should leave the codebase cleaner, more maintainable, and more scalable than before.

When in doubt:

Preserve existing work.

Inspect first.

Implement incrementally.

Verify.

Document.

Create a restore point.

Then stop.
