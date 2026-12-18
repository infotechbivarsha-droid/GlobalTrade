import type { Brand, Category, ImageAsset, Product, Room, ShopTheLook, Testimonial } from "@/lib/types";

/**
 * MOCK DATA — replaced by the Node.js API at integration time.
 * Photos: Unsplash (free licence). See /docs/PHOTO_CREDITS.md
 */

const img = (src: string, alt: string, width: number, height: number): ImageAsset => ({ src, alt, width, height });
const P = "/images/products-studio";
const L = "/images/products";
const prodImgs = (file: string, alt: string, w: number, h: number): ImageAsset[] => [
  img(`${P}/${file}`, alt, 1200, 800),
  img(`${L}/${file}`, `${alt} — styled in room`, w, h),
];

export const IMAGES = {
  heroSlides: [
    {
      id: "slide-1",
      image: img("/images/hero-slide-3.jpg", "Sunlit modern living room with charcoal sectional sofa, solid oak coffee table and brass lamp", 2200, 1160),
      title: "Furniture crafted for modern Kathmandu homes",
      subtitle: "Imported sofas, beds, dining sets and custom-made solid wood pieces — delivered and assembled free across the Valley.",
      ctaLabel: "Shop Furniture",
      ctaHref: "/sofas",
      secondaryLabel: "Visit Showroom",
      secondaryHref: "/visit",
      tag: "New Winter Collection",
    },
    {
      id: "slide-2",
      image: img("/images/hero-living.jpg", "Warm sunlit living room with a caramel leather sectional sofa and woven rug", 2400, 2400),
      title: "Ready to deliver in 2 to 4 days",
      subtitle: "Over 300 in-stock sofas, beds, dining sets and office chairs waiting in our Kathmandu warehouse.",
      ctaLabel: "Shop Ready Stock",
      ctaHref: "/ready-stock",
      secondaryLabel: "View Offers",
      secondaryHref: "/offers",
      tag: "Up to 20% Off Ready Stock",
    },
    {
      id: "slide-3",
      image: img("/images/bedroom-calm.jpg", "Calm bedroom with an oak platform bed and linen bedding", 1600, 1067),
      title: "Tailored to your exact room and taste",
      subtitle: "Choose dimensions, solid sheesham or oak finish, and upholstery swatches with our showroom advisors.",
      ctaLabel: "Start a Custom Order",
      ctaHref: "/custom",
      secondaryLabel: "For Business & Projects",
      secondaryHref: "/business",
      tag: "Custom Made in 3–4 Weeks",
    },
  ],
  hero: img("/images/hero-living.jpg", "Sunlit living room with a caramel sectional sofa, walnut side tables and woven rug", 2400, 2400),
  look: img("/images/look-living.jpg", "Warm living room styled with a grey sofa, rattan pendant lights and an oak coffee table", 2000, 2000),
  custom: img("/images/lifestyle-custom.jpg", "Living corner with a rust armchair, brass mirror and plants", 1600, 2844),
  craft: img("/images/craft-detail.jpg", "Close-up of woven cushions and textured upholstery", 1400, 2100),
  moody: img("/images/moody-chair.jpg", "A single wooden chair lit by a warm spotlight in a dark room", 1600, 2014),
  bedroomCalm: img("/images/bedroom-calm.jpg", "Calm bedroom with an oak platform bed and linen bedding", 1600, 1067),
  diningGarden: img("/images/dining-garden.jpg", "Solid wood dining table opening onto a garden", 1600, 2134),
  showroom: img("/images/showroom-interior.jpg", "Global Trade Concern Kathmandu furniture showroom display", 1800, 1013),
  business: img("/images/business-cafe.jpg", "Café interior furnished with leather sofas and wooden tables", 1600, 1200),
};

export const rooms: Room[] = [
  { slug: "living-room", name: "Living Room", tagline: "Sofas, coffee tables & TV units", image: img("/images/room-living.jpg", "Bright living room with sofa and armchairs", 1400, 1050) },
  { slug: "bedroom", name: "Bedroom", tagline: "Beds, wardrobes & mattresses", image: img("/images/room-bedroom.jpg", "Warm bedroom with patterned cushions and plants", 1400, 933) },
  { slug: "dining-room", name: "Dining Room", tagline: "Tables, chairs & sideboards", image: img("/images/room-dining.jpg", "Dining room with velvet chairs around a wooden table", 1400, 788) },
  { slug: "office", name: "Study & Office", tagline: "Desks, ergonomic chairs & storage", image: img("/images/room-office.jpg", "Home office with wooden desk", 1400, 1050) },
  { slug: "outdoor", name: "Outdoor", tagline: "Patio seating & garden tables", image: img("/images/room-outdoor.jpg", "Modern indoor-outdoor patio seating", 1400, 933) },
  { slug: "hospitality", name: "Cafés & Hotels", tagline: "Contract furniture for business", image: img("/images/room-hospitality.jpg", "Restaurant dining area with long wooden table and chairs", 1400, 1613) },
];

const C = "/images/categories";

export const categories: Category[] = [
  { id: "c1", slug: "sofas", name: "Sofas", group: "home", productCount: 64, image: img(`${C}/sofas.jpg`, "Modern 3-seater oatmeal fabric sofa", 640, 500) },
  { id: "c2", slug: "beds", name: "Beds", group: "home", productCount: 41, image: img(`${C}/beds.jpg`, "Solid walnut queen platform bed", 640, 500) },
  { id: "c3", slug: "chairs", name: "Chairs", group: "home", productCount: 88, image: img(`${C}/chairs.jpg`, "Sculptural oak accent lounge chair", 640, 500) },
  { id: "c4", slug: "dining", name: "Dining Sets", group: "home", productCount: 27, image: img(`${C}/dining.jpg`, "Solid oak 4-seater dining table and chairs", 640, 500) },
  { id: "c5", slug: "tables", name: "Tables", group: "home", productCount: 52, image: img(`${C}/tables.jpg`, "Minimalist oval solid oak coffee table", 640, 500) },
  { id: "c6", slug: "wardrobes", name: "Wardrobes", group: "home", productCount: 23, image: img(`${C}/wardrobes.jpg`, "Tall 2-door solid walnut wardrobe", 640, 500) },
  { id: "c7", slug: "tv-units", name: "TV Units", group: "home", productCount: 19, image: img(`${C}/tv-units.jpg`, "Low-profile fluted oak and walnut TV console", 640, 500) },
  { id: "c8", slug: "storage", name: "Cabinets & Storage", group: "home", productCount: 34, image: img(`${C}/storage.jpg`, "Solid walnut 4-drawer chest cabinet", 640, 500) },
  { id: "c9", slug: "mattresses", name: "Mattresses", group: "home", productCount: 15, image: img(`${C}/mattresses.jpg`, "Plush quilted orthopaedic mattress", 640, 500) },
  { id: "c10", slug: "office-chairs", name: "Office Chairs", group: "office", productCount: 31, image: img(`${C}/office-chairs.jpg`, "Ergonomic high-back black mesh office chair", 640, 500) },
  { id: "c11", slug: "office-desks", name: "Desks & Workstations", group: "office", productCount: 22, image: img(`${C}/office-desks.jpg`, "Modern oak office writing desk", 640, 500) },
  { id: "c12", slug: "outdoor", name: "Outdoor", group: "outdoor", productCount: 18, image: img(`${C}/outdoor.jpg`, "Teak and woven rope outdoor lounge chair", 640, 500) },
  { id: "c13", slug: "decor", name: "Decor & Lighting", group: "decor", productCount: 70, image: img(`${C}/decor.jpg`, "Cobalt-blue ceramic table lamp with linen shade", 640, 500) },
  { id: "c14", slug: "curtains", name: "Curtains & Blinds", group: "flooring-furnishing", productCount: 40, image: img(`${C}/curtains.jpg`, "Soft sage-green pleated linen curtain panel", 640, 500) },
  { id: "c15", slug: "flooring", name: "Flooring", group: "flooring-furnishing", productCount: 26, image: img(`${C}/flooring.jpg`, "Oak and walnut herringbone engineered wood flooring planks", 640, 500) },
  { id: "c16", slug: "safes", name: "Safes & Security", group: "office", productCount: 9, image: img(`${C}/safes.jpg`, "Matte dark-navy digital steel home and office safe", 640, 500) },
];

export const brands: Brand[] = [
  { id: "b1", slug: "gtc-signature", name: "GTC Signature", origin: "NP" },
  { id: "b2", slug: "casa-milano", name: "Casa Milano", origin: "IT" },
  { id: "b3", slug: "nordform", name: "Nordform", origin: "DK" },
  { id: "b4", slug: "teakhaus", name: "Teakhaus", origin: "MY" },
  { id: "b5", slug: "ergoline", name: "Ergoline", origin: "CN" },
  { id: "b6", slug: "atelier-oak", name: "Atelier Oak", origin: "VN" },
];

const sw = {
  caramel: { id: "s-caramel", name: "Caramel leather", hex: "#a8683a", material: "Leather" },
  forest: { id: "s-forest", name: "Forest velvet", hex: "#2f4f3e", material: "Velvet" },
  rust: { id: "s-rust", name: "Rust bouclé", hex: "#b4532f", material: "Bouclé" },
  oat: { id: "s-oat", name: "Oat linen", hex: "#d9cdb8", material: "Linen" },
  charcoal: { id: "s-charcoal", name: "Charcoal weave", hex: "#3b3936", material: "Fabric" },
  mustard: { id: "s-mustard", name: "Mustard", hex: "#d19a2e", material: "Fabric" },
  sky: { id: "s-sky", name: "Sky", hex: "#9bb7d4", material: "Fabric" },
  walnut: { id: "s-walnut", name: "Walnut", hex: "#5b3a24", material: "Solid wood" },
  oak: { id: "s-oak", name: "Natural oak", hex: "#c9a373", material: "Solid wood" },
  sheesham: { id: "s-sheesham", name: "Sheesham", hex: "#7a4a2a", material: "Solid wood" },
  black: { id: "s-black", name: "Black", hex: "#1f1f1f", material: "Polypropylene" },
  white: { id: "s-white", name: "White", hex: "#f3f1ec", material: "Polypropylene" },
  stone: { id: "s-stone", name: "Stone grey", hex: "#9a958d", material: "Fabric" },
};

type Seed = Omit<Product, "variants" | "createdAt" | "description" | "deliveryDays" | "warrantyYears"> &
  Partial<Pick<Product, "description" | "deliveryDays" | "warrantyYears">>;

const seeds: Seed[] = [
  { id: "p1", slug: "lisbon-3-seater-leather-sofa", name: "Lisbon Leather Sofa", subtitle: "3-Seater · Top-grain leather", categoryId: "c1", categorySlug: "sofas", rooms: ["living-room"], brandId: "b4", origin: "Malaysia", materials: ["Top-grain leather", "Solid rubberwood"], dimensions: { width: 214, depth: 92, height: 84, seatHeight: 45 }, price: 189000, compareAtPrice: 215000, swatches: [sw.caramel, sw.charcoal], images: prodImgs("sofa-tan.jpg", "Lisbon 3-seater sofa in caramel leather", 1000, 667), badges: ["bestseller", "sale"], rating: { average: 4.8, count: 126 } },
  { id: "p2", slug: "verdant-velvet-sofa", name: "Verdant Velvet Sofa", subtitle: "3-Seater · Performance velvet", categoryId: "c1", categorySlug: "sofas", rooms: ["living-room"], brandId: "b2", origin: "Italy", materials: ["Performance velvet", "Kiln-dried pine"], dimensions: { width: 206, depth: 88, height: 80, seatHeight: 44 }, price: 145000, swatches: [sw.forest, sw.rust, sw.oat], images: prodImgs("sofa-green.jpg", "Verdant sofa in forest green velvet", 1000, 667), badges: ["new"], rating: { average: 4.7, count: 38 } },
  { id: "p3", slug: "ember-boucle-loveseat", name: "Ember Bouclé Loveseat", subtitle: "2-Seater · Bouclé", categoryId: "c1", categorySlug: "sofas", rooms: ["living-room", "bedroom"], brandId: "b3", origin: "Denmark", materials: ["Bouclé", "Oak legs"], dimensions: { width: 160, depth: 84, height: 78, seatHeight: 44 }, price: 98500, swatches: [sw.rust, sw.oat], images: prodImgs("sofa-orange.jpg", "Ember loveseat in rust bouclé", 1000, 1000), badges: ["ready_stock"], rating: { average: 4.9, count: 54 } },
  { id: "p4", slug: "sunday-slipcover-sofa", name: "Sunday Slipcover Sofa", subtitle: "3-Seater · Washable cotton", categoryId: "c1", categorySlug: "sofas", rooms: ["living-room"], brandId: "b1", origin: "Nepal", materials: ["Cotton slipcover", "Sal wood frame"], dimensions: { width: 198, depth: 90, height: 82, seatHeight: 45 }, price: 72000, swatches: [sw.mustard, sw.oat, sw.stone], images: prodImgs("sofa-yellow.jpg", "Sunday sofa in mustard", 1000, 720), badges: ["custom"], rating: { average: 4.6, count: 71 } },
  { id: "p5", slug: "halden-tufted-bed", name: "Halden Tufted Bed", subtitle: "Queen · Upholstered headboard", categoryId: "c2", categorySlug: "beds", rooms: ["bedroom"], brandId: "b2", origin: "Italy", materials: ["Linen blend", "Engineered wood"], dimensions: { width: 168, depth: 215, height: 130 }, price: 132000, swatches: [sw.oat, sw.stone], images: prodImgs("bed-tufted.jpg", "Halden bed with tufted headboard", 1000, 667), badges: ["bestseller"], rating: { average: 4.8, count: 92 } },
  { id: "p6", slug: "kora-platform-bed", name: "Kora Platform Bed", subtitle: "King · Solid sheesham", categoryId: "c2", categorySlug: "beds", rooms: ["bedroom"], brandId: "b1", origin: "Nepal", materials: ["Solid sheesham"], dimensions: { width: 190, depth: 210, height: 95 }, price: 118000, swatches: [sw.sheesham, sw.walnut], images: prodImgs("bed-platform.jpg", "Kora platform bed", 1000, 677), badges: ["custom", "ready_stock"], rating: { average: 4.9, count: 47 } },
  { id: "p7", slug: "arlo-lounge-chair", name: "Arlo Lounge Chair", subtitle: "Accent chair · Steel & suede", categoryId: "c3", categorySlug: "chairs", rooms: ["living-room", "office"], brandId: "b3", origin: "Denmark", materials: ["Powder-coated steel", "Suede"], dimensions: { width: 70, depth: 78, height: 76, seatHeight: 42 }, price: 42500, swatches: [sw.oat, sw.charcoal], images: prodImgs("chair-lounge.jpg", "Arlo lounge chair", 1000, 667), badges: ["new"], rating: { average: 4.7, count: 22 } },
  { id: "p8", slug: "marigold-wingback-armchair", name: "Marigold Armchair", subtitle: "Wingback · Textured weave", categoryId: "c3", categorySlug: "chairs", rooms: ["living-room", "bedroom"], brandId: "b6", origin: "Vietnam", materials: ["Textured weave", "Beech legs"], dimensions: { width: 76, depth: 80, height: 98, seatHeight: 45 }, price: 38900, compareAtPrice: 44000, swatches: [sw.mustard, sw.sky], images: prodImgs("armchair-mustard.jpg", "Marigold armchair in mustard", 1000, 667), badges: ["sale"], rating: { average: 4.6, count: 63 } },
  { id: "p9", slug: "nimbus-armchair", name: "Nimbus Armchair", subtitle: "Accent chair · Soft-touch fabric", categoryId: "c3", categorySlug: "chairs", rooms: ["living-room", "bedroom"], brandId: "b3", origin: "Denmark", materials: ["Soft-touch fabric", "Oak"], dimensions: { width: 72, depth: 74, height: 80, seatHeight: 44 }, price: 34500, swatches: [sw.sky, sw.oat], images: prodImgs("armchair-blue.jpg", "Nimbus armchair in sky blue", 1000, 641), badges: ["new"], rating: { average: 4.5, count: 18 } },
  { id: "p10", slug: "otto-dining-chair", name: "Otto Dining Chair", subtitle: "Upholstered · Oak legs", categoryId: "c3", categorySlug: "chairs", rooms: ["dining-room", "hospitality"], brandId: "b6", origin: "Vietnam", materials: ["Fabric", "Solid oak"], dimensions: { width: 50, depth: 56, height: 92, seatHeight: 47 }, price: 14500, swatches: [sw.stone, sw.oat], images: prodImgs("chair-grey.jpg", "Otto dining chair in stone grey", 1000, 1250), badges: ["bestseller"], rating: { average: 4.7, count: 140 } },
  { id: "p11", slug: "como-moulded-chair", name: "Como Moulded Chair", subtitle: "Café chair · Beech legs", categoryId: "c3", categorySlug: "chairs", rooms: ["dining-room", "hospitality", "office"], brandId: "b5", origin: "China", materials: ["Polypropylene", "Beech"], dimensions: { width: 48, depth: 54, height: 82, seatHeight: 46 }, price: 7900, swatches: [sw.black, sw.white], images: prodImgs("chair-black.jpg", "Como moulded chair in black", 1000, 1250), badges: ["ready_stock"], rating: { average: 4.4, count: 210 } },
  { id: "p12", slug: "pokhara-round-dining-table", name: "Phewa Round Dining Table", subtitle: "4-Seater · Lacquer & ash", categoryId: "c4", categorySlug: "dining", rooms: ["dining-room", "hospitality"], brandId: "b3", origin: "Denmark", materials: ["Lacquered MDF", "Solid ash"], dimensions: { width: 110, depth: 110, height: 75 }, price: 56000, swatches: [sw.white, sw.oak], images: prodImgs("table-round.jpg", "Phewa round dining table", 1000, 1498), badges: ["ready_stock"], rating: { average: 4.6, count: 33 } },
  { id: "p13", slug: "bagmati-writing-desk", name: "Bagmati Writing Desk", subtitle: "Study desk · Solid oak", categoryId: "c5", categorySlug: "tables", rooms: ["office", "bedroom"], brandId: "b1", origin: "Nepal", materials: ["Solid oak"], dimensions: { width: 120, depth: 60, height: 76 }, price: 48500, swatches: [sw.oak, sw.walnut], images: prodImgs("desk-oak.jpg", "Bagmati writing desk in oak", 1000, 1248), badges: ["custom"], rating: { average: 4.8, count: 29 } },
  { id: "p14", slug: "kathmandu-2-door-wardrobe", name: "Thamel 2-Door Wardrobe", subtitle: "Wardrobe · Walnut veneer", categoryId: "c6", categorySlug: "wardrobes", rooms: ["bedroom"], brandId: "b1", origin: "Nepal", materials: ["Walnut veneer", "Plywood"], dimensions: { width: 100, depth: 58, height: 200 }, price: 86000, swatches: [sw.walnut, sw.oak], images: prodImgs("wardrobe-walnut.jpg", "Thamel two-door wardrobe in walnut", 1000, 1500), badges: ["custom"], rating: { average: 4.7, count: 41 }, quoteOnly: false },
  { id: "p15", slug: "linea-floating-tv-unit", name: "Linea Floating TV Unit", subtitle: "Wall-mounted · Oak & white", categoryId: "c7", categorySlug: "tv-units", rooms: ["living-room"], brandId: "b6", origin: "Vietnam", materials: ["Oak veneer", "Lacquer"], dimensions: { width: 180, depth: 35, height: 40 }, price: 39500, swatches: [sw.oak, sw.white], images: prodImgs("tv-unit.jpg", "Linea floating TV unit", 1000, 667), badges: ["new"], rating: { average: 4.5, count: 16 } },
  { id: "p16", slug: "ergoline-executive-workstation", name: "Executive Workstation", subtitle: "Office desk · Bulk orders welcome", categoryId: "c11", categorySlug: "office-desks", rooms: ["office", "hospitality"], brandId: "b5", origin: "China", materials: ["Steel", "Melamine"], dimensions: { width: 160, depth: 75, height: 75 }, price: 0, quoteOnly: true, swatches: [sw.walnut, sw.white], images: prodImgs("desk-office.jpg", "Executive office workstation", 1000, 667), badges: [], rating: { average: 4.6, count: 12 } },
];

export const products: Product[] = seeds.map((s, i) => ({
  description:
    s.description ??
    `${s.name} is selected by our buyers for everyday comfort and long life. Delivered and assembled free inside Kathmandu Valley.`,
  deliveryDays: s.deliveryDays ?? (s.badges.includes("ready_stock") ? { min: 2, max: 4 } : { min: 10, max: 21 }),
  warrantyYears: s.warrantyYears ?? 2,
  createdAt: new Date(Date.UTC(2026, 10, 30 - i)).toISOString(),
  variants: s.swatches.map((w, j) => ({
    id: `${s.id}-v${j}`,
    sku: `GTC-${s.id.toUpperCase()}-${j}`,
    swatchId: w.id,
    price: s.price,
    compareAtPrice: s.compareAtPrice ?? null,
    stock: s.badges.includes("ready_stock") ? "in_stock" : "made_to_order",
    images: s.images,
  })),
  ...s,
}));

export const looks: ShopTheLook[] = [
  {
    id: "look-1",
    title: "The Sunday Living Room",
    image: IMAGES.look,
    hotspots: [
      { productId: "p2", x: 30, y: 63 },
      { productId: "p7", x: 78, y: 66 },
      { productId: "p15", x: 52, y: 80 },
    ],
  },
];

export const testimonials: Testimonial[] = [
  { id: "t1", name: "Prakriti S.", location: "Lalitpur", rating: 5, productName: "Lisbon Leather Sofa", quote: "We visited the showroom twice and nobody rushed us. The sofa arrived in three days and the team set it up perfectly." },
  { id: "t2", name: "Rajan K.", location: "Budhanilkantha", rating: 5, productName: "Kora Platform Bed", quote: "They made the bed 10 cm longer for my son at no fuss. Solid sheesham, beautiful finish. Worth every rupee." },
  { id: "t3", name: "Himalayan Brew Co.", location: "Jhamsikhel", rating: 5, productName: "Como Moulded Chair × 60", quote: "Furnished our entire café on a tight timeline. Fair bulk pricing and a single point of contact throughout." },
];
