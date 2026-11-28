import type { Metadata } from "next";
import { ButtonLink } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Page not found",
};

export default function NotFound() {
  return (
    <section className="flex min-h-[80vh] items-center bg-ivory py-32">
      <div className="container-lux">
        <div className="max-w-2xl">
          <div className="flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-9 bg-champagne" />
            <p className="eyebrow text-forest/60">404 — Page not found</p>
          </div>
          <h1 className="serif-display mt-6 text-[clamp(2.4rem,6vw,4.5rem)] text-forest">
            A wrong turn,
            <br />
            <span className="italic">beautifully taken.</span>
          </h1>
          <p className="mt-6 max-w-md text-[0.92rem] leading-[1.9] text-charcoal/60">
            The page you were looking for has moved, or perhaps never existed.
            Let us guide you back to somewhere worth being.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <ButtonLink href="/" variant="forest" withArrow>
              Return Home
            </ButtonLink>
            <ButtonLink href="/rooms" variant="outline">
              Explore Suites
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
