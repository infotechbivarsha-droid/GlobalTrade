/**
 * ─────────────────────────────────────────────────────────────
 *  API CONTRACT — Global Trade Concern
 *  These types are the single source of truth shared with the
 *  Node.js backend. Every endpoint in /docs/API_CONTRACT.md
 *  returns these shapes. Money is always integer NPR (no paisa).
 * ─────────────────────────────────────────────────────────────
 */

export type ID = string;
export type Slug = string;
export type ISODate = string;

export interface ImageAsset {
  src: string;
  alt: string;
  width: number;
  height: number;
}

export type RoomSlug = "living-room" | "bedroom" | "dining-room" | "office" | "outdoor" | "hospitality";

export interface Category {
  id: ID;
  slug: Slug;
  name: string;
  /** Top-level grouping used in the mega menu */
  group: "home" | "office" | "outdoor" | "decor" | "flooring-furnishing";
  description?: string;
  image: ImageAsset;
  productCount: number;
  parentId?: ID | null;
}

export interface Room {
  slug: RoomSlug;
  name: string;
  tagline: string;
  image: ImageAsset;
}

export interface Brand {
  id: ID;
  slug: Slug;
  name: string;
  /** ISO country of origin, e.g. "MY", "IT", "CN", "IN", "NP" */
  origin: string;
  logo?: ImageAsset;
}

export interface Swatch {
  id: ID;
  name: string;
  /** CSS colour for the dot */
  hex: string;
  material?: string;
}

export type StockStatus = "in_stock" | "made_to_order" | "low_stock" | "out_of_stock";
export type ProductBadge = "new" | "bestseller" | "sale" | "ready_stock" | "custom";

export interface Dimensions {
  /** centimetres */
  width: number;
  depth: number;
  height: number;
  seatHeight?: number;
}

export interface ProductVariant {
  id: ID;
  sku: string;
  swatchId: ID;
  price: number;
  compareAtPrice?: number | null;
  stock: StockStatus;
  images: ImageAsset[];
}

export interface Product {
  id: ID;
  slug: Slug;
  name: string;
  /** Short descriptor shown on cards, e.g. "3-Seater · Performance velvet" */
  subtitle: string;
  description: string;
  categoryId: ID;
  categorySlug: Slug;
  rooms: RoomSlug[];
  brandId?: ID | null;
  origin: string;
  materials: string[];
  dimensions: Dimensions;
  price: number;
  compareAtPrice?: number | null;
  /** Show "Request a quote" instead of add-to-cart */
  quoteOnly?: boolean;
  swatches: Swatch[];
  variants: ProductVariant[];
  images: ImageAsset[];
  badges: ProductBadge[];
  rating?: { average: number; count: number };
  deliveryDays: { min: number; max: number };
  warrantyYears: number;
  model3d?: string | null;
  createdAt: ISODate;
}

/** Light shape returned by list endpoints */
export type ProductSummary = Pick<
  Product,
  | "id"
  | "slug"
  | "name"
  | "subtitle"
  | "categorySlug"
  | "price"
  | "compareAtPrice"
  | "quoteOnly"
  | "swatches"
  | "images"
  | "badges"
  | "rating"
>;

export interface Paginated<T> {
  items: T[];
  page: number;
  pageSize: number;
  total: number;
}

export interface ProductQuery {
  category?: Slug;
  room?: RoomSlug;
  brand?: Slug;
  minPrice?: number;
  maxPrice?: number;
  materials?: string[];
  badges?: ProductBadge[];
  inStockOnly?: boolean;
  sort?: "featured" | "newest" | "price_asc" | "price_desc" | "rating";
  q?: string;
  page?: number;
  pageSize?: number;
}

/* ── Cart & checkout ─────────────────────────────────────── */

export interface CartLine {
  productId: ID;
  variantId?: ID;
  slug: Slug;
  name: string;
  image: ImageAsset;
  swatchName?: string;
  unitPrice: number;
  quantity: number;
}

export type PaymentMethod = "cod" | "esewa" | "khalti" | "connectips" | "bank_transfer";

export interface Address {
  fullName: string;
  phone: string;
  email?: string;
  province: string;
  district: string;
  city: string;
  area: string;
  landmark?: string;
}

export interface OrderRequest {
  lines: Pick<CartLine, "productId" | "variantId" | "quantity">[];
  shippingAddress: Address;
  paymentMethod: PaymentMethod;
  notes?: string;
  couponCode?: string;
}

export interface Order {
  id: ID;
  number: string;
  status: "pending" | "confirmed" | "processing" | "out_for_delivery" | "delivered" | "cancelled";
  lines: CartLine[];
  subtotal: number;
  deliveryFee: number;
  discount: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: "unpaid" | "paid" | "refunded";
  shippingAddress: Address;
  createdAt: ISODate;
}

/* ── Leads (quote, custom order, showroom visit) ─────────── */

export interface QuoteRequest {
  productId?: ID;
  name: string;
  phone: string;
  email?: string;
  customerType: "home" | "business";
  message: string;
  quantity?: number;
}

export interface ShowroomVisitRequest {
  name: string;
  phone: string;
  preferredDate: ISODate;
  preferredSlot: "morning" | "afternoon" | "evening";
  interest?: string;
}

/* ── Content ─────────────────────────────────────────────── */

export interface Testimonial {
  id: ID;
  name: string;
  location: string;
  quote: string;
  rating: number;
  productName?: string;
}

export interface LookHotspot {
  productId: ID;
  /** Percent position on the image */
  x: number;
  y: number;
}

export interface ShopTheLook {
  id: ID;
  title: string;
  image: ImageAsset;
  hotspots: LookHotspot[];
}
