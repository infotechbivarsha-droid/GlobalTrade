/**
 * Service layer. The UI ONLY talks to these functions.
 * Today they read mock data; at integration, swap each body for a
 * fetch to `${process.env.API_URL}/...` (see docs/API_CONTRACT.md).
 */
import "server-only";
import { brands, categories, looks, products, rooms, testimonials } from "@/lib/data/mock";
import type { Brand, Category, Paginated, Product, ProductQuery, ProductSummary, Room, RoomSlug } from "@/lib/types";

const toSummary = (p: Product): ProductSummary => ({
  id: p.id,
  slug: p.slug,
  name: p.name,
  subtitle: p.subtitle,
  categorySlug: p.categorySlug,
  price: p.price,
  compareAtPrice: p.compareAtPrice,
  quoteOnly: p.quoteOnly,
  swatches: p.swatches,
  images: p.images,
  badges: p.badges,
  rating: p.rating,
});

export async function getCategories(): Promise<Category[]> {
  return categories;
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  return categories.find((c) => c.slug === slug) ?? null;
}

export async function getRooms(): Promise<Room[]> {
  return rooms;
}

export async function getRoomBySlug(slug: string): Promise<Room | null> {
  return rooms.find((r) => r.slug === (slug as RoomSlug)) ?? null;
}

export async function getBrands(): Promise<Brand[]> {
  return brands;
}

export async function getBrandById(id?: string | null): Promise<Brand | null> {
  if (!id) return null;
  return brands.find((b) => b.id === id) ?? null;
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  return products.find((p) => p.slug === slug) ?? null;
}

export async function getAllProductSlugs(): Promise<string[]> {
  return products.map((p) => p.slug);
}

export async function getAllProductsFull(): Promise<Product[]> {
  return products;
}

export async function getProducts(query: ProductQuery = {}): Promise<Paginated<ProductSummary>> {
  const { page = 1, pageSize = 24 } = query;
  let list = products.filter((p) => {
    if (query.category && p.categorySlug !== query.category) return false;
    if (query.room && !p.rooms.includes(query.room)) return false;
    if (query.brand) {
      const b = brands.find((x) => x.slug === query.brand);
      if (!b || p.brandId !== b.id) return false;
    }
    if (query.minPrice != null && (p.quoteOnly || p.price < query.minPrice)) return false;
    if (query.maxPrice != null && (p.quoteOnly || p.price > query.maxPrice)) return false;
    if (query.inStockOnly && !p.badges.includes("ready_stock")) return false;
    if (query.materials?.length) {
      const hay = p.materials.join(" ").toLowerCase();
      if (!query.materials.some((m) => hay.includes(m.toLowerCase()))) return false;
    }
    if (query.badges?.length && !query.badges.some((b) => p.badges.includes(b))) return false;
    if (query.q) {
      const needle = query.q.toLowerCase();
      const hay = `${p.name} ${p.subtitle} ${p.categorySlug} ${p.materials.join(" ")} ${p.description}`.toLowerCase();
      if (!hay.includes(needle)) return false;
    }
    return true;
  });

  if (query.sort === "price_asc") list = [...list].sort((a, b) => (a.price || Infinity) - (b.price || Infinity));
  if (query.sort === "price_desc") list = [...list].sort((a, b) => b.price - a.price);
  if (query.sort === "newest") list = [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  if (query.sort === "rating") list = [...list].sort((a, b) => (b.rating?.average ?? 0) - (a.rating?.average ?? 0));

  return {
    items: list.slice((page - 1) * pageSize, page * pageSize).map(toSummary),
    page,
    pageSize,
    total: list.length,
  };
}

export async function getRelatedProducts(product: Product, limit = 4): Promise<ProductSummary[]> {
  const sameCategory = products.filter((p) => p.id !== product.id && p.categorySlug === product.categorySlug);
  const sameRoom = products.filter(
    (p) => p.id !== product.id && p.categorySlug !== product.categorySlug && p.rooms.some((r) => product.rooms.includes(r)),
  );
  const fallback = products.filter(
    (p) => p.id !== product.id && !sameCategory.includes(p) && !sameRoom.includes(p),
  );
  return [...sameCategory, ...sameRoom, ...fallback].slice(0, limit).map(toSummary);
}

export async function getProductsByIds(ids: string[]) {
  return ids.map((id) => products.find((p) => p.id === id)).filter(Boolean).map((p) => toSummary(p!));
}

export async function getShopTheLook() {
  return looks[0];
}

export async function getTestimonials() {
  return testimonials;
}
