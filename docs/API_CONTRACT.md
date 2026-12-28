# API Contract — Global Trade Concern Pvt. Ltd. (Frontend ⇄ Node.js Backend)

**Source of truth for shapes:** [`src/lib/types.ts`](../src/lib/types.ts). The frontend reads catalog data **only** through [`src/lib/api.ts`](../src/lib/api.ts); at integration each function body becomes a `fetch` to the endpoints below.

- Base URL: `process.env.API_URL` (e.g. `https://api.globaltradeconcern.com.np/v1`)
- JSON only, `camelCase` keys, money = **integer NPR**, dates = ISO 8601 UTC
- Errors: `{ "error": { "code": "NOT_FOUND", "message": "…" } }` with matching HTTP status
- Auth: `Authorization: Bearer <jwt>` for `/me/*` and `/admin/*` routes (`role: "customer" | "corporate" | "staff" | "admin"`)

## Catalogue (Steel Furniture, Chairs, Safes, Locks & Stationery)
| Method | Path | Returns | Notes |
|---|---|---|---|
| GET | `/categories` | `Category[]` | 12 B2B categories (Steel Daraz, Office Chairs, Filing Cabinets, Godrej Safes, Office Tables, Office Sofas, Lockers, Angle Racks, Bookcases, Padlocks, Stationery, Visitor Seating) |
| GET | `/rooms` | `Room[]` | 6 institutional sectors (Corporate Office, Executive & Receptions, Banks & Cooperatives, Government & NGOs, Warehouses & Archives, Hospitals & Clinics) |
| GET | `/brands` | `Brand[]` | Godrej, Chandi, KKS, NCE, GTC Direct Import, GTC Custom Fabrication |
| GET | `/products` | `Paginated<ProductSummary>` | Query = `ProductQuery` (category, room, brand, origin=`Nepal\|India\|China`, minPrice, maxPrice, materials[], badges[], inStockOnly, sort, q, page, pageSize) |
| GET | `/products/:slug` | `Product` | Includes `origin`, `steelGauge`, `bulkMinQty`, `quoteOnly` |
| GET | `/products/:slug/related` | `ProductSummary[]` | |
| GET | `/looks` | `ShopTheLook[]` | Executive & institutional office setups with product hotspots |
| GET | `/testimonials` | `Testimonial[]` | Corporate, school & cooperative client reviews |
| GET | `/search/suggest?q=` | `{ products: ProductSummary[]; categories: Category[] }` | Typeahead, ≤ 8 results |

## Cart, Orders & B2B Invoicing
Cart lives client-side (localStorage) until checkout; VAT/PAN fields supported on `shippingAddress`.
| Method | Path | Body | Returns |
|---|---|---|---|
| POST | `/cart/validate` | `{ lines }` | `{ lines: CartLine[]; subtotal; deliveryFee }` — re-prices & checks stock |
| POST | `/orders` | `OrderRequest` | `Order` (+ `paymentUrl` for eSewa/Khalti/ConnectIPS; Bank Transfer / Cheque for corporate POs) |
| GET | `/orders/:number?phone=` | `Order` | Guest or logged-in order tracking |
| POST | `/payments/:provider/callback` | provider payload | Server-to-server verification |

## Bulk Quotes (RFQs), Custom Steel Fabrication & Repair/AMC
| Method | Path | Body | Returns |
|---|---|---|---|
| POST | `/leads/quote` | `QuoteRequest` | `QuoteRecord` — bulk orders, tenders & VAT quotations |
| POST | `/leads/custom-order` | `QuoteRequest` (`gauge`, `dimensions`, `quantity`) | `QuoteRecord` — custom-made steel daraz, lockers, racks & school benches |
| POST | `/repairs` | `RepairTicketRequest` | `RepairTicket` — office chair repair, Godrej safe/lock servicing, steel daraz repair & AMC |
| GET | `/repairs/:ticketNumber` | — | `RepairTicket` — track technician visit status |
| POST | `/leads/showroom-visit` | `ShowroomVisitRequest` | `{ ok }` — Imadol showroom appointment |

## Authentication (Customers + GTC Staff/Admin)
| Method | Path | Body | Returns |
|---|---|---|---|
| POST | `/auth/register` | `{ name, email, phone, password, accountType, companyName?, panVat?, organizationType? }` | `{ token, user: AuthUser }` |
| POST | `/auth/login` | `{ identifier, password, portal: "client" \| "staff" }` | `{ token, user: AuthUser }` |
| POST | `/auth/otp/request` | `{ phone }` | `{ ok }` — optional phone OTP flow for Nepal |
| POST | `/auth/otp/verify` | `{ phone, code }` | `{ token, user: AuthUser }` |
| GET | `/me` | — | `AuthUser` |
| GET | `/me/orders` | — | `Order[]` |
| GET | `/me/quotes` | — | `QuoteRecord[]` |
| GET | `/me/repairs` | — | `RepairTicket[]` |
| GET/PUT | `/me/wishlist` | `string[]` | `string[]` product IDs |

## GTC Staff / Admin Portal (`/admin`)
Requires JWT with `role: "admin" | "staff"`.
| Method | Path | Body | Returns |
|---|---|---|---|
| GET | `/admin/overview` | — | KPI counts (pending quotes, open repair tickets, active orders, total SKUs) |
| GET | `/admin/quotes` | — | `QuoteRecord[]` |
| PATCH | `/admin/quotes/:id` | `{ status }` | `QuoteRecord` |
| GET | `/admin/repairs` | — | `RepairTicket[]` |
| PATCH | `/admin/repairs/:id` | `{ status?, assignedTechnician? }` | `RepairTicket` |
| GET | `/admin/orders` | — | `Order[]` |
| PATCH | `/admin/orders/:id` | `{ status }` | `Order` |
| PATCH | `/admin/products/:id/stock` | `{ stock: StockStatus }` | `Product` |
| GET | `/admin/customers` | — | `AuthUser[]` |
