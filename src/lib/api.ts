/**
 * Service layer. The UI ONLY talks to these functions.
 * Today they read mock data; at integration, swap each body for a
 * fetch to `${process.env.API_URL}/...` (see docs/API_CONTRACT.md).
 */
import "server-only";
import { brands, categories, looks, products, rooms, testimonials } from "@/lib/data/mock";
import type { Paginated, Product, ProductQuery, ProductSummary } from "@/lib/types";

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

export async function getCategories() {
  return categories;
}

export async function getRooms() {
  return rooms;
}

export async function getBrands() {
  return brands;
}

export async function getProducts(query: ProductQuery = {}): Promise<Paginated<ProductSummary>> {
  const { page = 1, pageSize = 24 } = query;
  let list = products.filter((p) => {
    if (query.category && p.categorySlug !== query.category) return false;
    if (query.room && !p.rooms.includes(query.room)) return false;
    if (query.badges?.length && !query.badges.some((b) => p.badges.includes(b))) return false;
    if (query.q && !`${p.name} ${p.subtitle}`.toLowerCase().includes(query.q.toLowerCase())) return false;
    return true;
  });
  if (query.sort === "price_asc") list = [...list].sort((a, b) => a.price - b.price);
  if (query.sort === "price_desc") list = [...list].sort((a, b) => b.price - a.price);
  if (query.sort === "newest") list = [...list].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  return {
    items: list.slice((page - 1) * pageSize, page * pageSize).map(toSummary),
    page,
    pageSize,
    total: list.length,
  };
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
