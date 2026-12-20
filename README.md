# Global Trade Concern — Storefront Frontend

Modern furniture e-commerce storefront for **Global Trade Concern** (Imadol, Lalitpur, Kathmandu Valley, Nepal), built for clean integration with a Node.js backend API.

**Stack:** Next.js 16 (App Router, Cache Components, Turbopack) · React 19 · TypeScript · Tailwind CSS v4 · GSAP (`@gsap/react`) · Motion · Zustand · Zod · React Hook Form · lucide-react

## Quick Start

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Project Structure

```text
src/
  app/
    page.tsx             Homepage (Hero, Categories, Showcases, Rooms, Deals, B2B, Look, Testimonials, Imadol Map)
    [category]/          All 16 category pages + /metal-furniture, /bestsellers, /new, /ready-stock, /offers
    rooms/               Room directory + /rooms/[room] pages with category cutout filters
    product/[slug]/      Product detail with studio/in-room gallery, zoom lightbox, cm/ft fit checker & EMI breakdown
    search/              Live catalog search
    cart/, checkout/, order-success/[id]/, wishlist/, track/, account/
    custom/, business/, projects/, quote/, visit/, consultation/, contact/
    faq/, delivery/, warranty/, care/, emi/, privacy/, terms/
    api/                 Mock route handlers (ready to proxy or swap for Node.js backend)
  components/
    brand/Logo.tsx       Carved Tikijhyal emblem + stacked wordmark
    layout/              Sticky Header + mega menus, Footer, CartDrawer, FloatingContact
    home/                Homepage sections & GSAP scroll/entrance choreography
    catalog/             CatalogView (sidebar & mobile filters, URL query filtering, sort)
    product/             ProductCard, ProductDetail, ProductGrid
    ui/                  Button, SectionHeading, ToastHost, LocationMap, PageHeaderMotion
  lib/
    types.ts             Shared API contract types
    api.ts               Single data access layer (swap mock reads for Node.js API calls here)
    data/mock.ts         Catalog & showcase seed data
    site.ts              Business details (Imadol showroom address, phone, WhatsApp, socials)
    gsap.ts              GSAP + ScrollTrigger registration
  store/                 Persisted Zustand stores (cart, wishlist, orders, toast)
docs/
  API_CONTRACT.md        REST API contract for the Node.js backend developer
  PHOTO_CREDITS.md       Image asset credits
```

## Backend Integration Guide

1. Review [docs/API_CONTRACT.md](./docs/API_CONTRACT.md) and [src/lib/types.ts](./src/lib/types.ts) for expected request/response payloads.
2. Replace mock reads in [src/lib/api.ts](./src/lib/api.ts) and form submissions under `src/app/api/` with your Node.js API base URL (`NEXT_PUBLIC_API_URL` / server env var).
3. Update live business details (exact Imadol street pin, showroom phone/WhatsApp, email, social handles) in [src/lib/site.ts](./src/lib/site.ts).

## Design Tokens

Defined in `src/app/globals.css` (`@theme`):
- **Palette (Classic Navy + Pure White):** Canvas `#FFFFFF`, Chrome `#152E52`, CTA / Accent `#1D3E6D` (hover `#264F88`), Ink `#0D1F38`, Warm Brass `#C9A45C`, Surface `#F4F7FB`, Line `#DAE3F0`.
- **Typography:** DM Sans (display headings) + Geist (UI & body). Pure sans-serif.
