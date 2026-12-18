import type { Metadata } from "next";
import { PolicyLayout } from "@/components/support/PolicyLayout";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <PolicyLayout
      title="Terms & Conditions"
      description="Clear, fair terms for online orders, custom furniture commissions, and commercial trade supply."
      sections={[
        {
          heading: "Pricing & VAT",
          body: [
            "All product prices shown on Global Trade Concern are in Nepalese Rupees (NPR) and include applicable VAT unless explicitly marked for wholesale quotation.",
          ],
        },
        {
          heading: "Custom Orders & Lead Times",
          body: [
            "Custom-made furniture begins production after finish swatches, exact dimensions, and advance deposit are confirmed. Natural solid wood grain and leather texture vary subtly from piece to piece — part of the authenticity of real materials.",
          ],
        },
      ]}
    />
  );
}
