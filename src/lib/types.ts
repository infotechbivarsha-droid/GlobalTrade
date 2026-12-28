/**
 * ─────────────────────────────────────────────────────────────
 *  API CONTRACT — Global Trade Concern Pvt. Ltd. (B2B + Retail)
 *  Single source of truth shared with the Node.js backend.
 *  Every endpoint in /docs/API_CONTRACT.md returns these shapes.
 *  Money is always integer NPR (no paisa).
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

export type RoomSlug =
  | "corporate-office"
  | "executive-receptions"
  | "banks-cooperatives"
  | "government-ngo"
  | "warehouses-archives"
  | "hospitals-clinics";

export interface Category {
  id: ID;
  slug: Slug;
  name: string;
  /** Top-level grouping used in the mega menu */
  group: "steel-furniture" | "seating" | "security" | "office-school" | "stationery";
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
  /** Country of origin or sourcing region, e.g. "Nepal", "India", "China" */
  origin: string;
  role?: string;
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
  /** Short descriptor shown on cards, e.g. "Chandi · 20G Powder-Coated Steel" */
  subtitle: string;
  description: string;
  categoryId: ID;
  categorySlug: Slug;
  rooms: RoomSlug[];
  brandId?: ID | null;
  /** Explicit country of origin — used only for chairs (Nepal, India, China) */
  origin?: "Nepal" | "India" | "China" | string;
  materials: string[];
  steelGauge?: string;
  bulkMinQty?: number;
  dimensions: Dimensions;
  price: number;
  compareAtPrice?: number | null;
  /** Show "Request Bulk Quote" instead of direct add-to-cart */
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
  | "brandId"
  | "origin"
  | "materials"
  | "steelGauge"
  | "price"
  | "compareAtPrice"
  | "quoteOnly"
  | "bulkMinQty"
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
  origin?: string;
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
  companyName?: string;
  panVat?: string;
  phone: string;
  email?: string;
  province: string;
  district: string;
  city: string;
  area: string;
  landmark?: string;
}

export interface Order {
  id: ID;
  number: string;
  userEmail?: string;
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

/* ── Auth (Clients + GTC Staff / Admin) ──────────────────── */

export type UserRole = "customer" | "corporate" | "staff" | "admin";

export interface SavedBranchAddress {
  id: ID;
  label: string;
  province: string;
  district: string;
  city: string;
  area: string;
  landmark?: string;
}

export interface AuthUser {
  id: ID;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  companyName?: string;
  panVat?: string;
  organizationType?: "Corporate Office" | "Bank / Cooperative" | "School / College" | "Government / NGO" | "Hospital / Clinic" | "Individual";
  savedAddresses?: SavedBranchAddress[];
  createdAt: ISODate;
}

/* ── Leads, Bulk RFQs & Repair/Maintenance Tickets ───────── */

export type QuoteStatus = "new" | "quoted" | "approved" | "completed";

export interface QuoteRequest {
  productId?: ID;
  userEmail?: string;
  name: string;
  companyName?: string;
  panVat?: string;
  phone: string;
  email?: string;
  customerType: "home" | "business";
  category?: string;
  gauge?: string;
  dimensions?: string;
  message: string;
  quantity?: number;
  items?: CartLine[];
}

export interface QuoteRecord extends QuoteRequest {
  id: ID;
  reference: string;
  status: QuoteStatus;
  createdAt: ISODate;
}

export type RepairServiceType =
  | "office_chair"
  | "godrej_safe_lock"
  | "steel_daraz_cabinet"
  | "office_amc"
  | "other";

export type RepairTicketStatus = "new" | "scheduled" | "in_progress" | "completed";

export interface RepairTicketRequest {
  userEmail?: string;
  serviceType: RepairServiceType;
  urgency: "standard" | "urgent";
  customerName: string;
  companyName?: string;
  phone: string;
  email?: string;
  location: string;
  quantity?: number;
  itemDetails: string;
  issueDescription: string;
  preferredDate?: string;
}

export interface RepairTicket extends RepairTicketRequest {
  id: ID;
  ticketNumber: string;
  status: RepairTicketStatus;
  assignedTechnician?: string;
  createdAt: ISODate;
}

export type ShowroomVisitStatus = "requested" | "confirmed" | "completed" | "cancelled";

export interface ShowroomVisitRequest {
  userEmail?: string;
  name: string;
  companyName?: string;
  phone: string;
  email?: string;
  preferredDate: ISODate;
  preferredSlot: "morning" | "afternoon" | "evening";
  interest?: string;
}

export interface ShowroomVisitRecord extends ShowroomVisitRequest {
  id: ID;
  reference: string;
  status: ShowroomVisitStatus;
  createdAt: ISODate;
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
