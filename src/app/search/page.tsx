import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchPageClient } from "@/components/catalog/SearchPageClient";
import { PageHeader } from "@/components/ui/PageHeader";
import { getAllProductsFull, getCategories } from "@/lib/api";

export const metadata: Metadata = {
  title: "Search Furniture",
  description: "Search sofas, beds, dining sets, chairs, wardrobes, office furniture and custom pieces across Global Trade Concern.",
};

export default async function SearchPage() {
  const [categories, allProducts] = await Promise.all([getCategories(), getAllProductsFull()]);

  return (
    <>
      <PageHeader
        title="Search Our Collection"
        description="Find sofas, beds, dining sets, office chairs, solid wood pieces, and ready-stock furniture."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Search" }]}
      />
      <Suspense fallback={<div className="container-site py-16 text-sm text-muted">Loading search…</div>}>
        <SearchPageClient products={allProducts} categories={categories} />
      </Suspense>
    </>
  );
}
