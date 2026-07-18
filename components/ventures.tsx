import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ventures } from "@/lib/site-config";

export function Ventures() {
  return (
    <section id="building" className="border-y border-border-subtle bg-white py-section-gap-md">
      <Container>
        <div className="mb-16 flex flex-col items-end justify-between gap-6 md:flex-row">
          <div>
            <h2 className="mb-4 font-geist text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Building Technology Products
            </h2>
            <p className="max-w-xl font-inter text-body-lg text-on-surface-variant">
              A selection of platforms and companies I lead and scale.
            </p>
          </div>
        </div>

        <div className="grid gap-12 md:grid-cols-2">
          {ventures.map((venture) => (
            <article key={venture.name} className="group">
              <div className="ghost-border mb-6 aspect-video overflow-hidden bg-surface-muted">
                <Image
                  src={venture.image}
                  alt={venture.imageAlt}
                  width={1200}
                  height={675}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="mb-1 font-geist text-headline-md text-on-surface">
                    {venture.name}
                  </h3>
                  <p className="mb-4 font-geist text-label-sm uppercase tracking-widest text-primary">
                    {venture.role}
                  </p>
                  <p className="font-inter text-body-md text-on-surface-variant">
                    {venture.description}
                  </p>
                </div>
                <ArrowRight
                  aria-hidden="true"
                  className="mt-1 shrink-0 text-on-surface transition-transform group-hover:translate-x-1"
                />
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
