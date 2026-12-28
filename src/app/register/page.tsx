import type { Metadata } from "next";
import { Suspense } from "react";
import { RegisterClient } from "@/components/auth/AuthForms";

export const metadata: Metadata = {
  title: "Sign Up — Create Corporate B2B or Individual Account",
  description: "Register a Business/Institutional (PAN/VAT) or individual buyer account with Global Trade Concern Pvt. Ltd.",
};

export default function RegisterPage() {
  return (
    <Suspense fallback={<div className="min-h-svh bg-canvas" />}>
      <RegisterClient />
    </Suspense>
  );
}
