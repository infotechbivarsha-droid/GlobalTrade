import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ProductDetail } from "@/components/product/ProductDetail";
import {
  getAllProductSlugs,
  getBrandById,
  getCategoryBySlug,
  getProductBySlug,
  getRelatedProducts,
} from "@/lib/api";
import { site } from "@/lib/site";

export async function generateStaticParams() {
  const slugs = await getAllProductSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: "Product Not Found" };
  return {
    title: product.name,
    description: `${product.name} (${product.subtitle}) — ${product.description}`,
    openGraph: {
      images: [{ url: product.images[0].src, width: product.images[0].width, height: product.images[0].height, alt: product.images[0].alt }],
    },
  };
}

async function ProductContent({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const [category, brand, related] = await Promise.all([
    getCategoryBySlug(product.categorySlug),
    getBrandById(product.brandId),
    getRelatedProducts(product, 4),
  ]);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description,
    image: product.images.map((i) => `${site.url}${i.src}`),
    brand: brand ? { "@type": "Brand", name: brand.name } : undefined,
    offers: product.quoteOnly
      ? undefined
      : {
          "@type": "Offer",
          priceCurrency: "NPR",
          price: product.price,
          availability: "https://schema.org/InStock",
          url: `${site.url}/product/${product.slug}`,
        },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ProductDetail product={product} category={category} brand={brand} related={related} />
    </>
  );
}

export default function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  return (
    <Suspense fallback={<div className="container-site py-20 text-sm text-muted">Loading product…</div>}>
      <ProductContent params={params} />
    </Suspense>
  );
}
