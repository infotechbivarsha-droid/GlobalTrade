import type { MetadataRoute } from "next";
import { getAllProductSlugs, getCategories, getRooms } from "@/lib/api";
import { site } from "@/lib/site";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [categories, rooms, productSlugs] = await Promise.all([
    getCategories(),
    getRooms(),
    getAllProductSlugs(),
  ]);

  const staticPaths = [
    "",
    "/bestsellers",
    "/new",
    "/ready-stock",
    "/offers",
    "/rooms",
    "/custom",
    "/business",
    "/projects",
    "/quote",
    "/visit",
    "/consultation",
    "/track",
    "/faq",
    "/contact",
    "/delivery",
    "/warranty",
    "/care",
    "/emi",
  ];

  return [
    ...staticPaths.map((p) => ({ url: `${site.url}${p}`, priority: p === "" ? 1 : 0.7 })),
    ...categories.map((c) => ({ url: `${site.url}/${c.slug}`, priority: 0.85 })),
    ...rooms.map((r) => ({ url: `${site.url}/rooms/${r.slug}`, priority: 0.8 })),
    ...productSlugs.map((slug) => ({ url: `${site.url}/product/${slug}`, priority: 0.9 })),
  ];
}
