import type { Metadata } from "next";
import { WishlistClient } from "@/components/commerce/WishlistClient";
import { PageHeader } from "@/components/ui/PageHeader";
import { getProducts } from "@/lib/api";

export const metadata: Metadata = {
  title: "Saved Wishlist",
  description: "Your shortlisted furniture pieces from Global Trade Concern Kathmandu.",
};

export default async function WishlistPage() {
  const all = await getProducts({ pageSize: 50 });

  return (
    <>
      <PageHeader
        title="Saved Wishlist"
        description="Keep track of pieces you love, compare finishes, and bring your list to our Kathmandu showroom."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Wishlist" }]}
      />
      <WishlistClient allProducts={all.items} />
    </>
  );
}
