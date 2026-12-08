# E-Commerce Implementation Plan

## 1. Project Summary

Build **A2G Jeweler**, a responsive, Amazon-style jewelry and luxury watch e-commerce application for Nigeria using Next.js. Use `public/logo.jpeg` as the brand logo and the existing WhatsApp imagery as the initial product and editorial catalog assets.

### Confirmed Platform Choices

| Concern | Choice | Responsibility |
|---|---|---|
| Framework | Next.js 16 App Router | Storefront, admin, server actions, API routes, SSR/SEO |
| Language | TypeScript | Shared application types and validation |
| Database | PostgreSQL on Neon | Relational application data, transactions and inventory |
| ORM | Prisma | Schema, migrations and typed database access |
| Authentication | Auth.js / NextAuth | Customer and admin sessions, credentials, password reset |
| Email | Brevo | Verification, password reset, order and shipment email |
| Media | Cloudinary | Product/category uploads, transformations, CDN delivery |
| Styling | Tailwind CSS | Existing project styling approach |
| Search | PostgreSQL full-text search initially | MVP search and typo fallback without another managed service |
| Hosting | Vercel or equivalent Node-compatible platform | Stateless Next.js deployment |

This plan assumes one currency, one language, physical products, and mock payments for MVP.

## 2. Design Direction

The design has been interpreted as the visual source of truth:

- Warm white and soft black/charcoal page backgrounds.
- Deep blue-black navigation and primary actions with gold accents.
- Dark forest/charcoal hero overlays.
- Muted sage, cream, terracotta and mustard accents.
- Clean, Amazon-style product discovery with a persistent search-first header.
- Deep navy/black navigation with gold luxury accents and warm white surfaces.
- Large editorial product photography, guide panels and clearly separated category cards.
- Five-column desktop product grids with four-column category cards, collapsing to two columns on mobile.
- Product badges for Featured, New, Popular, Low stock and Verified items.
- Dense commerce controls for fast comparison rather than marketing-only layouts.

### Implementation Tokens

Use a design-token-style theme rather than hard-coded values throughout components:

- `color.primary`: deep navy-black
- `color.primaryHover`: charcoal
- `color.background`: soft neutral grey
- `color.surface`: white
- `color.text`: near black
- `color.mutedText`: slate grey
- `color.accentGold`: warm gold
- `radius.control`: 999 px for familiar commerce pills/buttons
- `radius.image`: 8 px
- `shadow.subtle`: light card elevation only
- `breakpoints`: 320, 768, 1024, 1440, 1920 px

## 3. Image and Catalog Asset Strategy

Use the assets already in `public/` for the first implementation. `logo.jpeg` is the A2G Jeweler brand logo. Watch guide images, gold-bar guide images and the gold-chain photography provide the initial catalog and editorial content.

### Placeholder Data Model

```ts
export type PlaceholderImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
  focalPoint?: "top" | "center" | "bottom";
};
```

Use the existing assets in `public/` for implementation, then replace guide or stock-style artwork with authenticated A2G product photography as the real inventory is added.

| Asset | Intended use | Format / treatment |
|---|---|---|
| `logo.jpeg` | A2G Jeweler header and footer logo | Preserve the gold mark; display it at a contained size |
| `09.00.41 (2).jpeg` | Watch hero and luxury editorial feature | 1920 x 1080 crop; retain guide copy or replace it with verified watch photography |
| `09.00.40 (1).jpeg` through `09.00.41.jpeg` | Watch category cards and buyer guides | Square card crop; preserve dial, bezel and bracelet detail |
| `09.00.41 (3).jpeg` | Gold-buying editorial card | Square or 16:9 crop; guide artwork is promotional content |
| `09.00.45.jpeg` | Gold-bullion catalog feature | Square crop with bars clearly visible |
| `18.36.58.jpeg` | Gold chains, necklace and pendant product photography | Square catalog crop with front-facing detail |
| Additional inventory images | Replace guide-style media with multiple authenticated product angles | Minimum 1000 x 1000; include serial/reference and condition where relevant |

Cloudinary should provide responsive `srcSet`, WebP/AVIF auto-format, quality auto, crop and focal-point transformations. Use Next.js Image with Cloudinary delivery URLs or a Cloudinary loader.

## 4. Information Architecture

### Storefront

- `/`
- `/shop`
- `/category/[slug]`
- `/product/[slug]`
- `/search`
- `/cart`
- `/checkout`
- `/order-confirmation/[orderNumber]`
- `/account/profile`
- `/account/addresses`
- `/account/orders`
- `/account/orders/[orderNumber]`
- `/order/lookup`
- `/login`
- `/register`
- `/forgot-password`
- `/reset-password/[token]`
- `/about`, `/contact`, `/shipping`, `/returns`, `/privacy`, `/terms`
- `/[slug]` for optional CMS-like static pages if needed
- `/404` and `/500` experience

### Admin

- `/admin/login`
- `/admin`
- `/admin/products`
- `/admin/products/new`
- `/admin/products/[id]/edit`
- `/admin/categories`
- `/admin/customers`
- `/admin/customers/[id]`
- `/admin/orders`
- `/admin/orders/[id]`
- `/admin/settings`

## 5. Architecture

### Layering

```text
app/                     Routes and route layouts
components/storefront/   Storefront UI
components/admin/        Admin UI
components/ui/           Shared accessible primitives
lib/auth/                Authentication configuration and guards
lib/db/                  Prisma client and database helpers
lib/payments/            Payment interface and mock implementation
lib/email/               Brevo client and transactional templates
lib/media/               Cloudinary signatures and upload helpers
lib/cart/                Cart calculation and stock validation
lib/orders/              Order creation and status transitions
lib/search/              Search query and ranking helpers
lib/validation/          Zod schemas
prisma/                  Schema, migrations and seed data
public/placeholders/     Development image placeholders
```

### Core Rules

- Calculate totals in server-side code only.
- Use database transactions for cart checkout and order creation.
- Validate stock again during checkout.
- Atomically decrement stock only after simulated payment success.
- Store immutable product name, SKU and unit price snapshots on order items.
- Keep `PaymentProvider` behind a stable interface.
- Recheck admin role and account status in every protected route and mutation.
- Never accept or log real card data in the mock payment flow.
- Use signed or short-lived Cloudinary upload signatures for admin uploads.

## 6. Database Design

Use Prisma migrations over manual Neon SQL. Initial models should include:

- `User`
- `Address`
- `Category`
- `Product`
- `ProductImage`
- `ProductVariant`
- `ProductCategory`
- `Cart`
- `CartItem`
- `Order`
- `OrderItem`
- `Payment`
- `Review`
- `WishlistItem` if wishlist is delivered in v1.1
- `AuditLog`
- `EmailJob` or email delivery record

Important fields:

- User: role, status, email verification timestamp, reset tokens, timestamps.
- Product: slug, price, sale price, SKU, stock, status, featured/new/bestseller flags, SEO fields.
- Order: order number, email, status, payment status, address snapshots, subtotal, shipping, total, tracking, carrier.
- OrderItem: product/variant identifiers plus name, SKU and price snapshots.
- Payment: provider, reference, amount, status, error code, timestamps.

Add database constraints and indexes for:

- unique user email, category slug and product slug
- foreign keys for category, cart, order and account relationships
- price and stock indexes for storefront filters
- order status/date/customer indexes
- full-text search indexes for product name and description

## 7. Delivery Phases

## Phase 0: Foundations and Alignment

**Goal:** Establish the implementation environment and confirm technical choices.

Tasks:

1. Confirm final catalog copy and any required brand/trade-name text. A2G Jeweler and `logo.jpeg` are now confirmed for the implementation.
2. Confirm Nigeria-specific currency, shipping method and mock payment behavior.
3. Provision Neon databases for development, staging and production.
4. Configure Cloudinary upload presets, folders and allowed file types.
5. Create and verify the Brevo sender domain and API key.
6. Add environment variable validation.
7. Add dependencies: Prisma, Zod, authentication, Cloudinary SDK and Brevo SDK/client.
8. Establish folder structure, shared components and test setup.
9. Add CI checks for lint, type checking, unit tests and build.

Deliverables:

- Working local app
- Neon development database
- Cloudinary upload sandbox
- Brevo sandbox or test configuration
- Architecture and environment variable documentation

Exit criteria:

- A migration can run against Neon.
- An authenticated test action can read/write Neon.
- One placeholder image is served locally and one upload reaches Cloudinary.
- Brevo test email delivery is verifiable.

## Phase 1: Design System and Storefront Shell

**Goal:** Reproduce the design system and establish all public routes.

Tasks:

1. Replace default fonts and metadata with local or approved web fonts.
2. Create shared design tokens and primitive components.
3. Build header, search field, account/cart links, live cart count and footer.
4. Build responsive hero with local placeholder media.
5. Build featured category cards and product card components.
6. Build desktop/mobile navigation and accessible mobile menu.
7. Add loading, empty, error and 404 states.
8. Build static policy and informational page layouts.
9. Add skeleton loaders and responsive image sizing.

Exit criteria:

- The home page matches the design composition at desktop and mobile widths.
- Every header/footer link resolves.
- Components pass keyboard, contrast and basic accessibility checks.
- No layout overlap occurs from 320 px to 1920 px.

## Phase 2: Database, Catalogue and Media

**Goal:** Deliver catalogue browsing with real Neon-backed data.

Tasks:

1. Create and seed Prisma models for users, categories and products.
2. Implement category/subcategory relationships and reorder logic.
3. Implement category listing, pagination/load-more, sorting and filters.
4. Implement product detail page and Cloudinary gallery.
5. Implement stock and sale-price display.
6. Implement product status behavior: Draft, Active and Archived.
7. Add clean slugs and automatic slug validation.
8. Implement PostgreSQL search, with typo tolerance through prefix/fuzzy fallback.
9. Generate sitemap, robots, canonical URLs and Product/Breadcrumb structured data.

Admin dependencies:

- Category create/edit/reorder/archive management
- Product table and create/edit/archive form
- Multi-image upload, reorder and primary image selection
- Featured, new and best-seller flags

Exit criteria:

- Admin can publish a product and category and it appears in storefront routes.
- Category and product pages render server-side metadata correctly.
- Missing, archived and deleted products have predictable states.
- Cloudinary transformations and lazy loading work.

## Phase 3: Authentication and Accounts

**Goal:** Support secure customer and admin authentication.

Tasks:

1. Implement credentials authentication with Argon2id or bcrypt.
2. Enforce strong passwords and email format validation.
3. Implement registration and verification emails through Brevo.
4. Implement login, logout and inactivity/session expiry.
5. Implement forgot/reset password flow.
6. Implement protected customer account pages.
7. Add saved addresses and profile editing.
8. Implement rate limiting and account lockout checks.
9. Implement server-side admin authorization and seed one admin account.
10. Prevent public registration from creating admin users.
11. Implement account deactivation and GDPR export/anonymisation workflows.

Exit criteria:

- Unverified customers cannot access verification-required features.
- Customer cannot open or call admin routes/actions.
- Password reset and verification links expire and are single-use.
- Session cookies are secure, HTTP-only and same-site.

## Phase 4: Cart and Checkout

**Goal:** Create a resilient purchase flow with server-calculated totals.

Tasks:

1. Implement guest cart in browser/session storage.
2. Implement server/cart persistence for authenticated customers.
3. Implement cart merge on login.
4. Build mini-cart and full cart interface.
5. Implement quantity controls and stock validation.
6. Implement a shared server-side totals calculator.
7. Implement shipping method selection and configurable flat/free-over-threshold rules.
8. Keep checkout totals limited to item subtotal and configured shipping.
9. Build guest/account address and billing form with Nigeria as the launch address country.
10. Build order review and demo payment screen.
11. Implement idempotency keys and duplicate-order protection.
12. Implement mock payment interface:

```text
createPayment(input)
confirmPayment(input)
refundPayment(input)
```

13. Define a designated test card or explicit failure switch.
14. Decrement stock transactionally after payment success.
15. Show retry-safe payment failure behavior.

Exit criteria:

- Same totals are returned by cart, checkout and order records.
- Stock cannot become negative.
- Refresh/double-click cannot create duplicate orders.
- A failed mock payment leaves cart and order state recoverable.
- Payment screen clearly says no real money is taken.

## Phase 5: Orders and Brevo Notifications

**Goal:** Complete customer order lifecycle and transactional email.

Tasks:

1. Create order confirmation and status timeline pages.
2. Implement logged-in order history and detail pages.
3. Implement optional guest order lookup with order number and email.
4. Implement allowed customer cancellation before processing.
5. Implement Brevo templates for:
   - verification
   - password reset
   - order confirmation
   - shipment with tracking
   - cancellation/refund
   - low stock/admin notifications
6. Queue or persist email delivery attempts and retry safely.
7. Add unsubscribe handling for any marketing/newsletter communication.
8. Implement newsletter consent separately from transactional emails.

Exit criteria:

- Successful orders send confirmation email through Brevo.
- Status changes generate the correct event and email.
- Email deliveries have logs and no card or password secrets.
- Customer order history is immutable to later product edits.

## Phase 6: Admin Operations

**Goal:** Give a single admin all operational tools from the PRD.

Tasks:

1. Build protected dashboard, navigation and responsive admin shell.
2. Build paginated searchable/sortable product, category, customer and order tables.
3. Build complete product and category forms.
4. Build customer detail, blocking/reactivation and reset-password actions.
5. Build order detail, status updates, tracking and internal notes.
6. Implement partial/full refund status recording for mock payments.
7. Add low-stock warnings and configurable threshold.
8. Add audit entries for sensitive admin mutations.
9. Implement CSV export, and bulk actions only after core workflows are stable.
10. Build settings for store details, shipping and email template metadata.

Exit criteria:

- Admin can fulfil an order from Paid to Shipped.
- Archive behavior protects products used in historical orders.
- Category deletion is blocked if products remain assigned.
- Sensitive actions are role-protected and audit logged.

## Phase 7: Enhancements After MVP Stability

Implement only after MVP launch criteria are met:

- Product variants and variant-level inventory
- Reviews and ratings
- Wishlist
- Dashboard charts and reporting
- CSV product import/export
- PDF invoice/receipt
- Guest order lookup if excluded from MVP
- Social login
- Returns/refund request workflow
- Real payment gateway replacement
- Audit-log enhancements

Do not let these features block the first production deployment.

## 8. Security and Compliance

### Authentication and Access

- Argon2id or bcrypt password storage
- Verification, expiry and single-use reset tokens
- HTTP-only secure same-site session cookies
- Rate limiting for login, registration and reset endpoints
- Server-side authorization on every admin mutation
- CSRF protection for state-changing flows

### Application Security

- Zod validation for route inputs and server actions
- Prisma parameterization to prevent SQL injection
- Output encoding/React escaping
- Strict Cloudinary MIME/size validation
- Security headers, HTTPS/HSTS and upload limits
- Dependency and secret scanning in CI
- Cookie consent for non-essential cookies

### Privacy

- Account export and deletion/anonymisation workflow
- Preserve order snapshots required for legal/accounting purposes
- Consent for newsletter enrolment
- Privacy, terms, returns and shipping policies published
- Brevo suppression/unsubscribe handling

## 9. Testing Strategy

### Unit Tests

- Totals calculation
- Shipping rules
- Cart merge behavior
- Stock validation
- Slug and variant validation
- Order status transitions
- Mock payment interface

### Integration Tests

- Neon migrations and CRUD flows
- Authentication and password reset
- Cloudinary signed upload
- Brevo template rendering and delivery in test mode
- Guest and logged-in checkout
- Stock decrement and duplicate-order protection
- Admin authorization

### End-to-End Tests

1. Browse and search a product.
2. Add to cart and change quantity.
3. Complete mock payment as guest.
4. Complete mock payment as logged-in customer.
5. Trigger payment failure and retry.
6. Receive and follow verification/reset email.
7. Admin publishes a product.
8. Admin fulfils an order to Shipped.
9. Customer views shipped order and tracking.
10. GDPR/anonymisation workflow.

### Quality Gates

- WCAG 2.2 AA automated checks plus manual keyboard testing
- Desktop/mobile visual screenshots
- Mobile load test on throttled 4G
- SQL transaction tests for overselling
- Production build and lint pass
- Security headers and dependency scan pass

## 10. Performance and SEO

- Server-render public catalogue and product pages.
- Use Next.js caching carefully around inventory and cart-sensitive data.
- Keep hero media under roughly 300 KB and use responsive Cloudinary formats.
- Lazy-load below-the-fold images and set explicit width/height.
- Use `next/font` with local or self-hosted font files when approved.
- Generate product and breadcrumb structured data.
- Generate XML sitemap and robots rules.
- Use canonical URLs and unique metadata per product/category.
- Use pagination or server-side load-more to avoid overly large grids.
- Target LCP under 2.5 seconds on 4G mobile and API p95 under 500 ms.

## 11. Operations and Deployment

### Environments

- `development`: local app, Neon dev branch, Cloudinary dev folder/preset, Brevo test/template mode.
- `staging`: production-like build, Neon staging database and Cloudinary staging folder.
- `production`: Neon production, Cloudinary production folder, production Brevo sender.

### CI/CD

- Pull request lint, typecheck, test and build.
- Migration preview/check before deployment.
- Staging deployment and smoke tests.
- Production deployment with rollback plan.
- Automated dependency scanning.

### Monitoring

- Application error reporting and alerting
- Health endpoint
- Payment mock failure and order creation metrics
- Brevo delivery failure monitoring
- Neon query/connection monitoring
- Daily backups and a documented restore drill

## 12. Environment Variables

Define variables as examples rather than committing real values:

```text
DATABASE_URL=
AUTH_SECRET=
AUTH_URL=
NEXT_PUBLIC_APP_URL=
BREVO_API_KEY=
BREVO_SENDER_EMAIL=
BREVO_SENDER_NAME=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
CLOUDINARY_UPLOAD_PRESET=
NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=
MOCK_PAYMENT_MODE=enabled
LOW_STOCK_THRESHOLD=
DEFAULT_SHIPPING_AMOUNT=
FREE_SHIPPING_THRESHOLD=
```

Cloudinary API secrets must remain server-only. Never expose the Brevo key or database URL to the browser.

## 13. MVP Acceptance Checklist

The MVP is ready only when all must-have PRD flows work end to end:

- [ ] Responsive home, category, search and product pages
- [ ] Clean URLs and complete SEO metadata
- [ ] Guest and account cart persistence
- [ ] Guest and logged-in mock checkout
- [ ] Server-calculated totals and stock validation
- [ ] Account registration, verification, login and reset password
- [ ] Order confirmation, history and detail pages
- [ ] Brevo transactional email delivery
- [ ] Protected admin product/category/customer/order management
- [ ] Cloudinary admin image uploads and responsive delivery
- [ ] Demo payment clearly labeled and no real card data stored
- [ ] GDPR account deletion/anonymisation workflow
- [ ] Audit trail for key admin actions
- [ ] CI, staging, monitoring and database backup process
- [ ] Accessibility and cross-browser checks
- [ ] 320 px to 1920 px responsive verification

## 14. Recommended Delivery Sequence

1. Phase 0: Environment, Neon, Cloudinary and Brevo
2. Phase 1: Design system and shell
3. Phase 2: Database and catalogue
4. Phase 3: Authentication
5. Phase 4: Cart and checkout
6. Phase 5: Orders and Brevo emails
7. Phase 6: Admin operations
8. Stabilisation, test, security, performance and launch
9. Phase 7: Variants, reviews, reporting and future integrations

## 15. Open Decisions Before Implementation

These should be confirmed in Phase 0, but they should not delay building data and UI foundations:

- Final logo artwork and typography approval
- Product catalogue and initial product data
- Nigeria shipping zones and coverage
- Flat shipping rate and free-shipping threshold
- Whether variants are needed at launch
- Inventory management source
- Number and creation process for initial admin accounts
- Targeted launch date
- Whether real card payment will be introduced in v1.2
- Exact policy text and customer support contact details
