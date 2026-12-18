import type { Metadata } from "next";
import { PolicyLayout } from "@/components/support/PolicyLayout";

export const metadata: Metadata = { title: "Delivery & Assembly" };

export default function DeliveryPage() {
  return (
    <PolicyLayout
      title="Delivery & Assembly"
      description="White-glove delivery, room placement, and full on-site assembly across Kathmandu Valley — plus crated nationwide dispatch."
      sections={[
        {
          heading: "Free Kathmandu Valley Delivery & Assembly",
          body: [
            "Every furniture order inside Kathmandu, Lalitpur, and Bhaktapur includes complimentary transport, carry-in, and complete installation by our own trained team.",
            "In-stock Ready Stock items deliver within 2–4 business days. Made-to-order and custom pieces deliver within 3–4 weeks once craftsmanship is completed and quality-checked.",
          ],
        },
        {
          heading: "Nationwide Nepal Dispatch",
          body: [
            "We deliver to Pokhara, Chitwan, Biratnagar, Butwal, Dharan, Birgunj, and major municipalities across Nepal via protective wooden/corrugated crating and trusted freight partners.",
            "Freight pricing depends on volume and destination and is confirmed transparently before your order ships.",
          ],
        },
        {
          heading: "Before Delivery Day",
          body: [
            "Please verify staircase turns, lift dimensions, and room doorway widths using our 'Will It Fit?' checker on each product page. Our crew calls 2 hours before arrival.",
          ],
        },
      ]}
    />
  );
}
