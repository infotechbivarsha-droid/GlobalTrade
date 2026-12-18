import type { Metadata } from "next";
import { ShowroomVisitForm } from "@/components/forms/LeadForms";
import { PageHeader } from "@/components/ui/PageHeader";
import { IMAGES } from "@/lib/data/mock";

export const metadata: Metadata = {
  title: "Free Interior Advice & Layout Consultation",
  description: "Book a complimentary 30-minute furniture layout and finish consultation with our Kathmandu showroom advisors.",
};

export default function ConsultationPage() {
  return (
    <>
      <PageHeader
        tone="photo"
        title="Free Interior & Layout Advice"
        description="Unsure which sofa size, wood finish, or curtain shade works best in your room? Bring your photos or floor plan — our showroom advisors help free of charge."
        image={{ src: IMAGES.look.src, alt: IMAGES.look.alt }}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Free Interior Advice" }]}
      />
      <section className="container-site py-12 md:py-16">
        <div className="mx-auto max-w-2xl">
          <ShowroomVisitForm title="Schedule Your Free 30-Minute Consultation" />
        </div>
      </section>
    </>
  );
}
