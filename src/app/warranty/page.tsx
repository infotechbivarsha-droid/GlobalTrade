import type { Metadata } from "next";
import { PolicyLayout } from "@/components/support/PolicyLayout";

export const metadata: Metadata = { title: "Returns & 2-Year Warranty" };

export default function WarrantyPage() {
  return (
    <PolicyLayout
      title="Returns & 2-Year Warranty"
      description="Clear structural warranty coverage and straightforward inspection at delivery."
      sections={[
        {
          heading: "2-Year Structural Warranty",
          body: [
            "All sofas, beds, dining tables, wardrobes, and chairs supplied by Global Trade Concern carry a 2-year structural warranty covering solid wood framing, internal joinery, hydraulic bed mechanisms, and load-bearing metal hardware.",
            "If a covered structural defect arises under normal indoor residential or office use, our Kathmandu service team repairs or replaces the affected part at no cost.",
          ],
        },
        {
          heading: "Delivery Inspection & Returns",
          body: [
            "Every piece is unwrapped and inspected together with you at delivery. If any transit damage or manufacturing flaw is spotted on arrival, we arrange an immediate repair or replacement.",
            "Unused in-stock items in original condition may be exchanged within 7 days of delivery. Custom-made dimensions and bespoke upholstery orders are crafted specifically for you and are covered by full workmanship remediation rather than cancellation after production starts.",
          ],
        },
      ]}
    />
  );
}
