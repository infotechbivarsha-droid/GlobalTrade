import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="container-site py-20 md:py-28">
      <div className="mx-auto max-w-xl rounded-card border border-line bg-band p-10 text-center">
        <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-muted">404 · Page Not Found</p>
        <h1 className="display-heading mt-3 text-h2 text-ink">We couldn&apos;t find that page</h1>
        <p className="mt-2.5 text-sm text-ink-2">
          The furniture piece or page you&apos;re looking for may have moved. Explore our collections or search our catalogue instead.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <ButtonLink href="/" size="md">
            Back to Home <ArrowRight className="h-4 w-4" />
          </ButtonLink>
          <ButtonLink href="/steel-daraz" variant="outline" size="md">
            Browse Steel Daraz
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}
