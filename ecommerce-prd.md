# A2G Jeweler E-Commerce Product Requirements Document (PRD)

| | |
|---|---|
| **Version** | 0.2 (Draft) |
| **Status** | For review |
| **Owner** | _TBD_ |
| **Last updated** | 7 December 2026 |

---

## 1. Overview

### 1.1 Purpose
This document defines the requirements for A2G Jeweler, a general e-commerce website for browsing luxury watches and fine jewelry, adding products to a cart, placing orders and tracking them, and managing the catalogue through an administrator panel.

### 1.2 Goals
- Give shoppers a fast, search-led path from discovery to completed purchase across watches and jewelry.
- Give shoppers clear authenticity, materials, sizing, condition and delivery information before purchase.
- Give admins a single place to manage products, customers, inventory and orders without developer help.
- Build a secure, scalable foundation that can grow (more products, more traffic, more payment/shipping options).

### 1.3 Non-goals (for v1)
- Multi-vendor marketplace functionality
- Native mobile apps (the site must be mobile-responsive instead)
- Multi-currency and multi-language support
- Subscriptions and recurring billing
- Advanced marketing automation
- Real payment gateway integration (payment is **mocked** for now; see 4.5)
- Discount codes and promotions
- Multiple admin roles (there is a single **Admin** role only)
- Two-factor authentication for admin accounts
- Admin-editable hero banners (banners are hard-coded)

> **Assumption:** "Cart" and "basket" in the original brief are treated as the **same feature**: a single shopping cart/basket. Please flag if you meant two separate concepts (e.g. a wishlist or saved basket).

### 1.4 Success metrics
| Metric | Target (suggested) |
|---|---|
| Conversion rate (visit to order) | ≥ 2% |
| Cart abandonment rate | ≤ 70% |
| Page load (LCP) on 4G mobile | < 2.5 s |
| Checkout completion time | < 3 minutes |
| Admin time to add a product | < 2 minutes |
| Uptime | ≥ 99.9% |

---

## 2. Users and Roles

| Role | Description | Key needs |
|---|---|---|
| **Guest** | Visitor who is not logged in | Browse, search, add to cart, check out as guest |
| **Customer** | Registered, logged-in user | Saved details, order history, order tracking |
| **Admin** | Store owner/operator with full access (the only back-office role) | Manage products, categories, customers, orders |

---

## 3. Scope and Feature Summary

| # | Area | Priority |
|---|---|---|
| 1 | Landing page | Must |
| 2 | Product categories and product browsing | Must |
| 3 | Product detail page | Must |
| 4 | Search, filter and sort | Must |
| 5 | Cart / basket | Must |
| 6 | Checkout and mock payment | Must |
| 7 | User accounts and authentication | Must |
| 8 | Customer orders (history and tracking) | Must |
| 9 | Admin: product management | Must |
| 10 | Admin: customer management | Must |
| 11 | Admin: order management | Must |
| 12 | Admin: category management | Must |
| 13 | Notifications (email) | Must |
| 14 | Reviews and ratings | Should |
| 15 | Wishlist | Could |
| 16 | Admin dashboard and reporting | Should |

Priority key: **Must** = required for launch · **Should** = important, include if possible · **Could** = nice to have.

---

## 4. Functional Requirements

### 4.1 Landing Page

**Purpose:** Make a strong first impression and route visitors to products.

| ID | Requirement | Priority |
|---|---|---|
| LP-1 | Display a header with logo, main navigation (categories), search bar, account link and cart icon with live item count. | Must |
| LP-2 | Display a hero section with headline, supporting text and a primary call-to-action (e.g. "Shop now"). | Must |
| LP-3 | Display a featured categories section linking to category pages. | Must |
| LP-4 | Display featured / best-selling / new-arrival product sections (admin-selectable). | Must |
| LP-5 | Display a footer with contact info, policy links (shipping, returns, privacy, terms) and social links. | Must |
| LP-6 | Include a newsletter sign-up form with consent checkbox. | Should |
| LP-7 | Include trust signals (secure payment icons, returns policy, reviews). | Should |
| LP-8 | Hero banners are **hard-coded** in the front-end and are not editable by the admin. (Featured product sections remain admin-selectable via product flags, see AP-8.) | Must |

**Acceptance criteria**
- Landing page loads in under 2.5 s (LCP) on a mid-range mobile device over 4G.
- All CTAs and links navigate to the correct pages.
- Page is fully usable at widths from 320 px to 1920 px.

---

### 4.2 Product Categories and Browsing

| ID | Requirement | Priority |
|---|---|---|
| PC-1 | Products belong to one or more categories. | Must |
| PC-2 | Support at least two category levels (category and sub-category). | Must |
| PC-3 | Each category page lists its products in a paginated or "load more" grid. | Must |
| PC-4 | Category pages show a name, optional description and breadcrumb trail. | Must |
| PC-5 | Product cards show image, name, price, sale price (if any), rating (if reviews enabled) and "Add to cart". | Must |
| PC-6 | Sort by: price (low/high), newest, best-selling, name. | Must |
| PC-7 | Filter by: price range, availability, metal, karat, gemstone, brand, watch movement, condition and size. | Should |
| PC-8 | Site-wide search with relevant results, typo tolerance and "no results" suggestions. | Must |
| PC-9 | Category and product URLs are clean and SEO-friendly (e.g. `/category/luxury-watches`, `/product/cartier-santos`). | Must |

---

### 4.3 Product Detail Page

| ID | Requirement | Priority |
|---|---|---|
| PD-1 | Show product name, price, description, SKU and availability. | Must |
| PD-2 | Show an image gallery with zoom (multiple images). | Must |
| PD-3 | Support variants such as ring size, bracelet size, metal finish and gold weight with variant-specific price, SKU and stock. | Should |
| PD-9 | Jewelry products show metal, karat, weight, gemstone details, dimensions and finish. | Must |
| PD-10 | Watch products show brand, model, reference, movement, case size, case material, condition and authenticity/serial details. | Must |
| PD-4 | Quantity selector and "Add to cart" button; disabled with clear messaging when out of stock. | Must |
| PD-5 | Show stock indicator (e.g. "Only 3 left") when stock is below a configurable threshold. | Should |
| PD-6 | Show related products. | Should |
| PD-7 | Show customer reviews and average rating. | Should |
| PD-8 | Include SEO metadata (title, description, structured product data). | Must |

---

### 4.4 Cart / Basket

| ID | Requirement | Priority |
|---|---|---|
| CT-1 | Guests and logged-in customers can add products to the cart. | Must |
| CT-2 | Cart shows each line item: image, name, variant, unit price, quantity, line total. | Must |
| CT-3 | Customers can change quantity or remove items; totals update instantly. | Must |
| CT-4 | Cart displays subtotal, estimated shipping and order total. | Must |
| CT-5 | Cart persists: guest carts via browser/session storage; logged-in carts saved to the account and synced across devices. | Must |
| CT-6 | Guest cart merges into the customer's saved cart on login. | Should |
| CT-7 | Mini-cart (slide-out or dropdown) is accessible from the header. | Should |
| CT-8 | Stock is validated when adding to cart and again at checkout; users are told clearly if an item becomes unavailable. | Must |
| CT-9 | Prominent "Proceed to checkout" button. | Must |

**Acceptance criteria**
- Cart totals are always calculated server-side and match the checkout and order totals.
- Quantity cannot exceed available stock.

---

### 4.5 Checkout and Payment (Mocked)

| ID | Requirement | Priority |
|---|---|---|
| CK-1 | Support guest checkout and logged-in checkout. | Must |
| CK-2 | Collect email, shipping address and billing address (with "same as shipping" option). | Must |
| CK-3 | Offer at least one shipping method with configurable rates (e.g. flat rate, free over threshold). | Must |
| CK-4 | Payment is **mocked**: no real payment gateway is integrated and no real money is moved. A mock payment step simulates card entry and returns a success or failure result. | Must |
| CK-5 | Show a full order review (items, shipping and total) before payment. | Must |
| CK-6 | Show an order confirmation page and send a confirmation email on success. | Must |
| CK-7 | Handle (simulated) payment failure gracefully and let the customer retry without losing the cart. | Must |
| CK-8 | Prevent duplicate orders (e.g. double-click, page refresh). | Must |
| CK-9 | Reduce stock only when an order is successfully paid. | Must |
| CK-10 | Checkout totals include only item subtotal and configured shipping. | Must |
| CK-11 | The mock payment screen is clearly labelled as a test/demo (e.g. "Demo mode: no real payment will be taken"). | Must |
| CK-12 | The mock payment screen accepts any well-formed test card details, but real card numbers must not be requested, stored or logged. Provide a way to trigger a simulated failure (e.g. a designated test card number or a "Simulate failure" option in non-production builds). | Must |
| CK-13 | Payment logic sits behind a payment service interface (e.g. `createPayment`, `confirmPayment`, `refundPayment`) so a real gateway such as Stripe can replace the mock later without changing checkout or order code. | Should |

---

### 4.6 Customer Accounts and Authentication

| ID | Requirement | Priority |
|---|---|---|
| AU-1 | Register with email and password; email verification required. | Must |
| AU-2 | Log in, log out, and reset password via email link. | Must |
| AU-3 | Passwords stored using a strong adaptive hash (e.g. bcrypt/argon2); minimum strength enforced. | Must |
| AU-4 | Customers can edit their profile (name, email, phone, password). | Must |
| AU-5 | Customers can manage saved addresses (add, edit, delete, set default). | Should |
| AU-6 | Social login (Google, Apple). | Could |
| AU-7 | Customers can request deletion of their account and data (GDPR). | Must |
| AU-8 | Rate limiting and lockout on repeated failed logins. | Must |

---

### 4.7 Customer Orders

| ID | Requirement | Priority |
|---|---|---|
| OR-1 | Logged-in customers see an **Order History** page listing past orders (order number, date, total, status). | Must |
| OR-2 | **Order Detail** page shows items, quantities, prices, addresses, shipping method, payment status and order status timeline. | Must |
| OR-3 | Order statuses: `Pending payment`, `Paid`, `Processing`, `Shipped`, `Delivered`, `Cancelled`, `Refunded`. | Must |
| OR-4 | Show tracking number and carrier link once shipped. | Should |
| OR-5 | Guests can look up an order using order number and email. | Should |
| OR-6 | Customers can download an invoice or receipt (PDF). | Should |
| OR-7 | Customers can cancel an order before it enters "Processing". | Should |
| OR-8 | Customers can request a return or refund (workflow handled by admin; refunds are simulated while payment is mocked). | Could |
| OR-9 | Customers can re-order a previous order (adds items to cart). | Could |
| OR-10 | Email notifications on order confirmation, shipment and delivery. | Must |

---

### 4.8 Admin Panel

**General requirements**
| ID | Requirement | Priority |
|---|---|---|
| AD-1 | Admin area lives at a separate protected route (e.g. `/admin`) and is accessible only to admin accounts, which are created by seeding or by an existing admin (never via public registration). Standard email and password login applies. | Must |
| AD-2 | A single **Admin** role with full access. Customer accounts must never be able to reach admin pages or endpoints; this is enforced server-side. | Must |
| AD-3 | Audit log of key admin actions (who changed what and when). | Should |
| AD-4 | Admin interface is usable on tablet-sized screens and up. | Should |

#### 4.8.1 Dashboard (Should)
- Key figures: orders today/this week/this month, revenue, new customers, average order value.
- Lists: latest orders, low-stock products, orders needing action.
- Simple sales-over-time chart.

#### 4.8.2 Product Management

| ID | Requirement | Priority |
|---|---|---|
| AP-1 | List products in a searchable, sortable, filterable, paginated table (name, image, SKU, price, stock, status). | Must |
| AP-2 | Create, edit and delete (or archive) products. | Must |
| AP-3 | Product fields: name, slug, description, price, sale price, SKU, stock quantity, category(ies), images, status (`Draft` / `Active` / `Archived`), SEO title and description. | Must |
| AP-4 | Upload multiple images, reorder them and set a primary image. Validate file type and size. | Must |
| AP-5 | Manage variants such as ring size, bracelet size, metal finish and weight with individual price, SKU and stock. | Should |
| AP-11 | Jewelry and watch fields include authenticity status, serial/reference number, provenance, condition, weight, karat and material. | Must |
| AP-6 | Bulk actions: activate/deactivate, delete, change category, update price. | Should |
| AP-7 | Bulk import/export products via CSV. | Should |
| AP-8 | Flag products as Featured / New / Best seller for landing page sections. | Must |
| AP-9 | Low-stock alerts with a configurable threshold. | Should |
| AP-10 | Products that appear in past orders cannot be hard-deleted (archive instead) so order history stays intact. | Must |

#### 4.8.3 Category Management

| ID | Requirement | Priority |
|---|---|---|
| AC-1 | Create, edit, reorder and delete categories and sub-categories. | Must |
| AC-2 | Category fields: name, slug, description, image, parent, status. | Must |
| AC-3 | Prevent deleting a category that contains products without reassigning them. | Must |

#### 4.8.4 Customer Management

| ID | Requirement | Priority |
|---|---|---|
| AM-1 | List customers in a searchable, sortable, paginated table (name, email, registration date, total orders, total spend, status). | Must |
| AM-2 | View a customer profile: details, addresses and full order history. | Must |
| AM-3 | Edit customer details and add internal notes. | Should |
| AM-4 | Deactivate / reactivate / block a customer account. | Must |
| AM-5 | Trigger a password reset email for a customer. | Should |
| AM-6 | Export customer list to CSV (logged in audit log). | Should |
| AM-7 | Delete or anonymise a customer on request (GDPR), preserving order records for legal/accounting purposes. | Must |

#### 4.8.5 Order Management

| ID | Requirement | Priority |
|---|---|---|
| AO-1 | List all orders with search and filters (status, date range, customer, payment status). | Must |
| AO-2 | View full order details. | Must |
| AO-3 | Update order status; each change is logged and can trigger a customer email. | Must |
| AO-4 | Add tracking number and carrier when marking an order as shipped. | Must |
| AO-5 | Mark an order as refunded (full or partial). While payment is mocked this only records the refund and updates status; no real money moves. | Should |
| AO-6 | Print packing slip / invoice. | Should |
| AO-7 | Add internal notes to an order. | Should |
| AO-8 | Export orders to CSV. | Should |

#### 4.8.6 Settings (Should)
- Store details (name, contact email, address, logo)
- Shipping methods and rates
- Currency and Nigeria delivery settings
- Email templates

---

### 4.9 Notifications

| Trigger | Recipient | Priority |
|---|---|---|
| Account verification | Customer | Must |
| Password reset | Customer | Must |
| Order confirmation | Customer | Must |
| Order shipped (with tracking) | Customer | Must |
| Order cancelled / refunded | Customer | Should |
| New order received | Admin | Should |
| Low stock alert | Admin | Should |

---

## 5. Non-Functional Requirements

### 5.1 Performance
- Largest Contentful Paint under 2.5 s on 4G mobile for landing, category and product pages.
- API responses under 500 ms for the 95th percentile (excluding payment provider calls).
- Images are optimised, lazy loaded and served via a CDN.
- Support at least 500 concurrent users at launch, with the ability to scale.

### 5.2 Security
- HTTPS everywhere, with HSTS.
- Protection against OWASP Top 10 risks (SQL injection, XSS, CSRF, broken access control, etc.).
- No real card data is collected, stored or logged while payment is mocked. When a real gateway is added later, PCI DSS scope will be kept minimal by using a hosted payment solution.
- Secrets stored securely and never committed to source control.
- Input validation and output encoding on all user-provided data.
- Secure, HTTP-only, same-site session cookies; sessions expire after inactivity.
- Server-side authorisation checks on every admin and customer endpoint.
- Regular dependency vulnerability scanning.

### 5.3 Privacy and Compliance
- GDPR/UK GDPR compliance: lawful basis, consent where required, data export and deletion.
- Cookie consent banner for non-essential cookies.
- Published Privacy Policy, Terms & Conditions, Returns, and Shipping policies.
- Consumer rights compliance (e.g. UK Consumer Contracts Regulations: clear pricing, cancellation and returns information).

### 5.4 Accessibility
- Meet **WCAG 2.2 AA**: keyboard navigation, sufficient contrast, alt text, labelled form fields, focus indicators, screen-reader support.

### 5.5 Usability and Compatibility
- Mobile-first, responsive design.
- Support the latest two versions of Chrome, Safari, Firefox and Edge, plus iOS Safari and Android Chrome.
- Clear error messages and form validation.

### 5.6 SEO
- Server-side rendered (or pre-rendered) public pages.
- Unique titles and meta descriptions, canonical URLs, XML sitemap, `robots.txt`, structured data (Product, Breadcrumb).

### 5.7 Reliability and Operations
- 99.9% uptime target.
- Automated daily database backups with tested restore procedure.
- Error monitoring, logging and alerting.
- Staging environment mirroring production; CI/CD pipeline with automated tests.

### 5.8 Scalability and Maintainability
- Stateless application tier that can scale horizontally.
- Clean separation of storefront, admin and API layers.
- Documented API and codebase; automated unit, integration and end-to-end tests covering critical flows (checkout, payments, auth).

---

## 6. Data Model (High Level)

| Entity | Key fields |
|---|---|
| **User** | id, email, password hash, name, phone, role (customer/admin), status, email verified, created at |
| **Address** | id, user id, type, line 1, line 2, city, postcode, country, is default |
| **Category** | id, name, slug, description, image, parent id, sort order, status |
| **Product** | id, name, slug, description, price, sale price, SKU, stock, status, featured flags, SEO fields |
| **ProductImage** | id, product id, URL, alt text, sort order |
| **ProductVariant** | id, product id, attributes, SKU, price, stock |
| **ProductCategory** | product id, category id |
| **Cart** | id, user id (nullable), session id, updated at |
| **CartItem** | id, cart id, product/variant id, quantity |
| **Order** | id, order number, user id (nullable), email, status, payment status, subtotal, shipping, total, addresses, tracking info, created at |
| **OrderItem** | id, order id, product/variant id, name snapshot, unit price snapshot, quantity |
| **Payment** | id, order id, provider (`mock`), reference, amount, status |
| **Review** | id, product id, user id, rating, comment, status |
| **AuditLog** | id, actor id, action, entity, before/after, timestamp |

> Order items store **snapshots** of the product name and price at purchase time so historical orders never change when products are edited.

---

## 7. Key User Flows

### 7.1 Purchase flow (customer)
1. Land on the homepage, then choose a category or search.
2. Browse the product list and open a product page.
3. Choose variant/quantity and add to cart.
4. Review the cart.
5. Check out: enter or confirm address, choose shipping, complete the mock payment.
6. See the confirmation page and receive an email.
7. Track the order from the **My Orders** page.

### 7.2 Admin: add a product
1. Log in to the admin panel.
2. Go to **Products**, then **Add product**.
3. Enter details, set category, upload images, set price and stock.
4. Save as Draft or publish as Active.
5. Product appears on the storefront (if Active).

### 7.3 Admin: fulfil an order
1. Open **Orders**, filter by `Paid`.
2. Open an order, print the packing slip, set status to `Processing`.
3. Ship the item, add the tracking number and set status to `Shipped`.
4. Customer is emailed automatically.

---

## 8. Suggested Page Inventory

**Storefront:** Home · Category listing · Search results · Product detail · Cart · Checkout · Order confirmation · Login / Register · Forgot / reset password · Account profile · Saved addresses · Order history · Order detail · Guest order lookup · Static pages (About, Contact, Shipping, Returns, Privacy, Terms) · 404 / error pages

**Admin:** Login · Dashboard · Products (list, create, edit) · Categories · Customers (list, detail) · Orders (list, detail) · Settings

---

## 9. Release Plan (Suggested)

| Phase | Scope |
|---|---|
| **MVP (v1.0)** | Landing page, categories, product pages, search/sort, cart, guest and account checkout with mock payment, customer accounts, order history, admin product/category/customer/order management, transactional emails |
| **v1.1** | Variants, reviews, dashboard and reporting, CSV import/export, invoices (PDF) |
| **v1.2** | Wishlist, social login, returns workflow, real payment gateway integration (replacing the mock), audit log enhancements |

---

## 10. Assumptions, Risks and Dependencies

### Assumptions
- Single currency and single language at launch.
- Physical goods requiring shipping (not digital downloads).
- Payment is mocked at launch; third-party services will be used for transactional email and image/CDN hosting.
- Orders placed during the mock phase are test orders and involve no real money.

### Risks
| Risk | Mitigation |
|---|---|
| Security incident | Security testing before launch, monitoring, strict admin access control |
| Mock payment accidentally shipped to real customers | Clear "demo mode" labelling, environment flag, and a go-live checklist item to swap in a real gateway |
| Overselling due to stock race conditions | Validate stock at checkout; decrement atomically on payment |
| Scope creep | Hold to MVP scope; track extras in the backlog |
| Poor performance with large images | Automatic image optimisation and CDN |

### Dependencies
- Transactional email provider
- Hosting and domain/SSL
- Product content, images and legal policy text from the business

---

## 11. Open Questions

1. Is "cart" the same as "basket", or is a separate saved basket/wishlist intended?
2. Which Nigeria states and delivery zones will be supported at launch?
3. When do you plan to replace the mock payment with a real gateway, and which one?
4. Do jewelry products require variants such as ring size, bracelet size or gold weight?
5. Is inventory managed in this system, or synced from another system?
6. How many admin accounts are needed, and who creates them?
7. Are there branding guidelines or design assets available?
8. What is the expected catalogue size and traffic at launch and in 12 months?
9. What is the target launch date and budget?

---

## 12. Approval

| Name | Role | Date | Sign-off |
|---|---|---|---|
| | Product Owner | | |
| | Engineering Lead | | |
| | Design Lead | | |
