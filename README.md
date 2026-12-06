# Shri Ram Nutrition

A complete front-end e-commerce prototype for **Shri Ram Nutrition**, an independent supplement store in Narwana, Jind, Haryana. The storefront pairs a premium black-and-white editorial aesthetic with the practical flows a local nutrition business needs: product discovery, goal-based shopping, cart, checkout, account and content.

> **Prototype notice:** this project is a front-end demonstration. There is no backend, real authentication, payment gateway, courier integration or email service. Cart, wishlist, account and order data are stored in the browser with `localStorage`.

---

## Getting started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

### Other commands

```bash
npm run build     # Type-check and create a production build in dist/
npm run preview   # Preview the production build locally
npm run lint      # Run Oxlint
```

Requires Node.js 20+ (developed with Node 26).

---

## Tech stack

- **React 19** + **TypeScript**
- **Vite 8**
- **Tailwind CSS 3.4** with custom design tokens
- **React Router 7** with route-level code splitting
- **Zustand 5** for cart, wishlist, auth, orders, UI and toast state
- **lucide-react** icons
- **Fontsource** local fonts — Oswald (display) and Inter (body)
- Locally generated SVG packshots and editorial artwork — no remote image requests

---

## What is included

### Storefront

- Editorial home page with goal pathways, category browser, best sellers, new arrivals, offer strip, results wall, why-choose-us, store visit and Instagram-style proof wall.
- Sticky header with desktop navigation, mobile drawer, search modal, cart drawer, theme toggle and account/wishlist links.
- Product grids (2 / 3 / 4 columns), quick-view modal, wishlist toggles, add-to-cart and product enquiry links.
- Mobile bottom tab bar and floating WhatsApp / call actions.
- Free diet consultation CTA and newsletter capture.

### Shopping

- **Shop** page with goal, category, brand, flavour, price, rating and stock filters; sorting; URL-driven filter state; mobile bottom-sheet filters.
- **Product** page with gallery/zoom, flavour and size selection, quantity stepper, nutrition facts, usage, reviews-style content, related products, wishlist and WhatsApp order link.
- **Cart** with quantity controls, coupon support, free-shipping progress, award calculation, recommendations and empty state.
- **Checkout** with guest checkout, contact and address validation, saved addresses, delivery method, UPI/card/COD mock payment UI, terms acceptance and order placement.
- **Order success** lookup with status timeline, item/total breakdown, address and payment details.
- **Wishlist** with saved products, add-all-to-cart and clear action.
- **Account** with mock sign-in/register, demo account, profile editing, order history, saved addresses and sign-out confirmation.

### Content & help

- Diet plans & journal hub with category filters, featured article, consultation form that opens WhatsApp with a pre-filled message.
- Individual article pages with table of contents, share/copy link, quick links and related reading.
- About, Contact (validated form + store details), FAQ (search + category filters + accordion), Shipping & Returns and Privacy pages.
- 404 page.

### UX & accessibility

- Mobile-first layout from 320 px phones to 1440 px+ desktops; no horizontal page scroll.
- Touch targets of at least 44 px for primary controls.
- Skip-to-content link, visible focus rings, semantic landmarks, labelled controls and ARIA states.
- Reduced-motion support, lazy-loaded images and skeleton loaders (including route-level suspense fallback).
- Dark mode with persisted preference, `theme-color` syncing and print-friendly colour tokens.
- SEO basics: per-page titles/descriptions, Open Graph tags, favicon and descriptive alt text.

---

## Routes

| Route | Page |
| --- | --- |
| `/` | Home |
| `/shop` | Shop with filters and sorting |
| `/product/:slug` | Product detail |
| `/cart` | Cart |
| `/checkout` | Checkout |
| `/order-success/:orderId?` | Order confirmation / lookup |
| `/wishlist` | Wishlist |
| `/login` | Sign in / register |
| `/account` | Account (orders, addresses, profile) |
| `/diet-plans` | Diet plans & journal |
| `/diet-plans/:slug` | Article |
| `/about` | About the store |
| `/contact` | Contact |
| `/faq` | FAQs |
| `/shipping-returns` | Shipping & returns |
| `/privacy` | Privacy policy |
| `*` | 404 |

---

## Mock data & state

All content lives under `src/data/`:

- 35 products with pricing, MRP, flavours, sizes, stock, nutrition facts, usage and tags.
- 9 categories and 2 goal collections.
- 8 customer results/testimonials.
- 8 FAQs.
- 6 journal articles.
- 3 coupons (`SRN10`, `RAM100`, plus a larger-order code).
- Site/business details, navigation and announcement copy.

### Coupons

| Code | Offer | Minimum order |
| --- | --- | --- |
| `SRN10` | 10% off, capped at ₹500 | ₹1,499 |
| `RAM100` | ₹100 off | ₹999 |
| `FIRST200` | ₹200 off | ₹2,499 |

Pricing rules live in `src/lib/pricing.ts`:

- Free shipping above **₹999**
- Standard shipping **₹79**
- COD handling **₹49**

### Local storage keys

| Key | Contents |
| --- | --- |
| `srn-cart` | Cart items and applied coupon |
| `srn-wishlist` | Saved product IDs |
| `srn-auth` | Mock user profile and addresses |
| `srn-orders` | Mock orders placed on this device |
| `srn-ui` | Theme and UI preferences |

Clearing site data resets the prototype.

---

## Design system

| Token | Value | Use |
| --- | --- | --- |
| `ink` | `#0A0A0A` | Text, primary buttons, dark surfaces |
| `paper` | `#FFFFFF` | Page background |
| `soft` | `#F5F5F4` | Section backgrounds, skeletons |
| `line` | `#E5E5E5` | Borders and dividers |
| `muted` | `#6B6B6B` | Secondary text |
| `gold` | `#C9A24B` | Accent, focus rings, highlights |
| `success` | `#1F9D55` | Savings, success states |
| `danger` | `#D93025` | Errors and destructive actions |

- Display type: **Oswald**, sentence-case headings, tight leading.
- Body type: **Inter Variable**.
- Buttons: black/white primary, medium 8 px radius, subtle lift on hover only.
- No gradients (other than the shimmer skeleton), no neon, no heavy shadows.
- Touch targets ≥ 44 px; mobile filter sheet and cart drawer use the shared Drawer primitive.

---

## Project structure

```text
src/
  assets/          Logo and static assets
  components/
    commerce/      Address, coupon and order-summary components
    home/          Home page sections
    layout/        Header, footer, drawers, search, mobile navigation
    product/       Cards, carousel, quick view, filters, image handling
    ui/            Buttons, badges, modals, fields, accordions, etc.
  data/            Mock products, categories, blog, FAQs, coupons, site config
  hooks/           Document title, body-scroll lock, media query
  lib/             Pricing, validation, WhatsApp links, formatting helpers
  pages/           Route-level pages
  store/           Zustand stores
  types/           Shared domain types
public/
  images/          Generated SVG packshots and editorial artwork
  favicon.svg
scripts/
  generate-assets.mjs   Regenerates the local SVG artwork
```

---

## Regenerating artwork

The product packshots, category tiles, result thumbnails and blog artwork are generated locally:

```bash
node scripts/generate-assets.mjs
```

The script writes SVGs to `public/images/`, a favicon to `public/favicon.svg` and a monogram logo to `src/assets/logo.png`. Replace those assets with real photography when available.

---

## Known limitations / next steps

- **No backend.** Orders and accounts are device-local. A production build needs an API, database, authentication, server-side order state and real inventory.
- **No real payments.** The UPI/card/COD screens are illustrative. Integrate a payment provider and webhook handling before launch.
- **No courier integration.** Shipping timelines and tracking are mock copy. Connect a courier partner and pincode serviceability API.
- **Placeholder media.** Packshots and the map are stylised local SVGs. Replace with licensed product photography and a real map embed.
- **Business details need verification.** Phone number, address, email, GST details and social links are placeholders for the prototype. Confirm them before launch.
- **Legal review.** Privacy, shipping and returns copy is written in plain language for the demo and should be reviewed by a qualified professional.
- **Nutrition claims.** Copy is general education, not medical advice. Keep the disclaimer and avoid guaranteed-result claims.

---

## Credits

- Fonts: [Oswald](https://fonts.google.com/specimen/Oswald) and [Inter](https://fonts.google.com/specimen/Inter) via Fontsource.
- Icons: [lucide](https://lucide.dev).
- All other artwork and mock content created for this prototype.
