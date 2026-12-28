import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchPageClient } from "@/components/catalog/SearchPageClient";
import { PageHeader } from "@/components/ui/PageHeader";
import { getAllProductsFull, getCategories } from "@/lib/api";

export const metadata: Metadata = {
  title: "Search B2B Catalog",
  description: "Search steel daraz, office chairs (Nepal/India/China), office sofas, Godrej safes, Chandi cabinets, KKS racks, padlocks and stationery.",
};

export default async function SearchPage() {
  const [categories, allProducts] = await Promise.all([getCategories(), getAllProductsFull()]);

  return (
    <>
      <PageHeader
        title="Search Our B2B Catalog"
        description="Find Chandi & KKS steel daraz, Nepal/India/China office chairs, office reception sofas, Godrej safes, padlocks, and stationery."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Search" }]}
      />
      <Suspense fallback={<div className="container-site py-16 text-sm text-muted">Loading search…</div>}>
        <SearchPageClient products={allProducts} categories={categories} />
      </Suspense>
    </>
  );
}
