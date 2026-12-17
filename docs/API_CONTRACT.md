# API Contract — Global Trade Concern (frontend ⇄ Node.js backend)

**Source of truth for shapes:** [`src/lib/types.ts`](../src/lib/types.ts). The frontend reads data **only** through [`src/lib/api.ts`](../src/lib/api.ts); at integration each function body becomes a `fetch` to the endpoints below.

- Base URL: `process.env.API_URL` (e.g. `https://api.globaltradeconcern.com.np/v1`)
- JSON only, `camelCase` keys, money = **integer NPR**, dates = ISO 8601 UTC
- Errors: `{ "error": { "code": "NOT_FOUND", "message": "…" } }` with matching HTTP status
- Auth: `Authorization: Bearer <jwt>` for `/me/*` routes

## Catalogue
| Method | Path | Returns | Notes |
|---|---|---|---|
| GET | `/categories` | `Category[]` | |
| GET | `/rooms` | `Room[]` | |
| GET | `/brands` | `Brand[]` | |
| GET | `/products` | `Paginated<ProductSummary>` | Query = `ProductQuery` (category, room, brand, minPrice, maxPrice, materials[], badges[], inStockOnly, sort, q, page, pageSize) |
| GET | `/products/:slug` | `Product` | |
| GET | `/products/:slug/related` | `ProductSummary[]` | |
| GET | `/looks` | `ShopTheLook[]` | Hotspots reference product IDs |
| GET | `/testimonials` | `Testimonial[]` | |
| GET | `/search/suggest?q=` | `{ products: ProductSummary[]; categories: Category[] }` | Typeahead, ≤ 8 results |

## Cart & checkout
Cart lives client-side (localStorage) until checkout.
| Method | Path | Body | Returns |
|---|---|---|---|
| POST | `/cart/validate` | `{ lines }` | `{ lines: CartLine[]; subtotal; deliveryFee }` — re-prices & checks stock |
| POST | `/orders` | `OrderRequest` | `Order` (+ `paymentUrl` for eSewa/Khalti/ConnectIPS) |
| GET | `/orders/:number?phone=` | `Order` | Guest order tracking |
| POST | `/payments/:provider/callback` | provider payload | Server-to-server verification |

## Leads
| Method | Path | Body |
|---|---|---|
| POST | `/leads/quote` | `QuoteRequest` |
| POST | `/leads/showroom-visit` | `ShowroomVisitRequest` |
| POST | `/leads/custom-order` | `QuoteRequest & { dimensions?, material?, images?: string[] }` |
| POST | `/newsletter` | `{ email }` |

## Account
| Method | Path | Returns |
|---|---|---|
| POST | `/auth/otp/request` | `{ ok }` — phone OTP (preferred in Nepal) |
| POST | `/auth/otp/verify` | `{ token, user }` |
| GET | `/me` | user profile |
| GET | `/me/orders` | `Order[]` |
| GET/PUT | `/me/wishlist` | `string[]` product IDs |
| GET/POST/PUT/DELETE | `/me/addresses` | `Address[]` |
