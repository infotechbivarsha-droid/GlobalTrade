import type { Metadata } from "next";
import { Suspense } from "react";
import { TrackClient } from "@/components/support/TrackClient";
import { PageHeader } from "@/components/ui/PageHeader";

export const metadata: Metadata = {
  title: "Track Your Order",
  description: "Check live dispatch and Kathmandu Valley delivery progress for your Global Trade Concern furniture order.",
};

export default function TrackPage() {
  return (
    <>
      <PageHeader
        title="Track Your Order"
        description="Enter your order ID to view real-time preparation, dispatch, and Kathmandu assembly updates."
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Track Order" }]}
      />
      <Suspense fallback={<div className="container-site py-16 text-sm text-muted">Loading tracker…</div>}>
        <TrackClient />
      </Suspense>
    </>
  );
}
