# Global Trade Concern — Website (Frontend)

Premium furniture e-commerce frontend for Global Trade Concern, Kathmandu.

**Stack:** Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS v4 · Motion · Zustand · lucide-react

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Structure
```
src/
  app/                 routes (layout, home, …)
  components/
    brand/Logo.tsx     3 logo concepts — switch via src/lib/site.ts → logoMark
    layout/            Header (mega menu), Footer, CartDrawer, FloatingContact
    home/              home page sections
    product/           ProductCard
    ui/                Button, SectionHeading, Reveal
  lib/
    types.ts           API contract types (shared with backend)
    api.ts             service layer — the ONLY place that touches data
    data/mock.ts       mock data (replaced by Node API)
    site.ts            business details (phone, address, socials)
  store/               cart + wishlist (persisted)
docs/
  API_CONTRACT.md      endpoints for the backend developer
  PHOTO_CREDITS.md
```

## Design tokens ("Kathmandu Editorial")
Defined in `src/app/globals.css` → `@theme`: canvas `#F6F2EA`, ink `#1E1A16`, rust `#7E3420`, sand `#E8DFD0`, brass `#B08D57`, espresso `#2A211B`. Fonts: Fraunces (display serif) + Geist (UI sans).
