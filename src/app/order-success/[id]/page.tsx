import type { Metadata } from "next";
import { Suspense } from "react";
import { OrderSuccessClient } from "@/components/commerce/OrderSuccessClient";

export const metadata: Metadata = {
  title: "Order Confirmed",
  description: "Thank you for ordering from Global Trade Concern Kathmandu.",
};

export default function OrderSuccessPage() {
  return (
    <Suspense fallback={<div className="container-site py-20 text-sm text-muted">Loading confirmation…</div>}>
      <OrderSuccessClient />
    </Suspense>
  );
}
