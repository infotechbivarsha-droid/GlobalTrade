import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/Button";
import { PageHeader } from "@/components/ui/PageHeader";

export interface PolicySection {
  heading: string;
  body: string[];
}

export function PolicyLayout({
  title,
  description,
  sections,
}: {
  title: string;
  description: string;
  sections: PolicySection[];
}) {
  return (
    <>
      <PageHeader
        title={title}
        description={description}
        breadcrumbs={[{ label: "Home", href: "/" }, { label: title }]}
      />
      <section className="container-site py-12 md:py-16">
        <div className="mx-auto max-w-3xl space-y-8">
          {sections.map((s) => (
            <div key={s.heading} className="rounded-card border border-line bg-canvas p-6 md:p-7">
              <h2 className="display-heading text-xl text-ink">{s.heading}</h2>
              <div className="mt-3 space-y-2.5 text-sm leading-relaxed text-ink-2">
                {s.body.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          ))}

          <div className="flex flex-wrap items-center justify-between gap-4 rounded-card border border-line bg-band p-6">
            <div>
              <p className="display-heading text-lg text-ink">Need clarification from our Kathmandu team?</p>
              <p className="mt-0.5 text-xs text-ink-2">We are happy to walk you through every detail before you order.</p>
            </div>
            <div className="flex gap-2.5">
              <ButtonLink href="/contact" size="sm">
                Contact Us <ArrowRight className="h-3.5 w-3.5" />
              </ButtonLink>
              <Link href="/faq" className="inline-flex h-9 items-center rounded-ctrl border border-line bg-canvas px-3.5 text-sm font-medium text-ink hover:border-ink">
                Read FAQ
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
