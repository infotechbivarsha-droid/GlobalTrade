import type { Metadata } from "next";
import { Suspense } from "react";
import { CheckoutClient } from "@/components/commerce/CheckoutClient";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Complete your Global Trade Concern furniture order with Cash on Delivery, eSewa, Khalti, ConnectIPS, or 0% Bank EMI.",
};

export default function CheckoutPage() {
  return (
    <>
      <PageHeader
        title="Checkout"
        description="Free Valley delivery & room assembly. No hidden charges."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Cart", href: "/cart" },
          { label: "Checkout" },
        ]}
      />
      <Suspense fallback={<div className="container-site py-20 text-sm text-muted">Loading checkout…</div>}>
        <CheckoutClient />
      </Suspense>
    </>
  );
}
