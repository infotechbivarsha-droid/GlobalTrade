import type { Metadata } from "next";
import { Suspense } from "react";
import { LoginClient } from "@/components/auth/AuthForms";

export const metadata: Metadata = {
  title: "Sign In — Global Trade Concern",
  description: "Sign in to Global Trade Concern Pvt. Ltd. to manage quotations, orders, and service tickets.",
};

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-svh bg-canvas" />}>
      <LoginClient defaultPortal="client" />
    </Suspense>
  );
}
