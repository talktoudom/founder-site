import { Container } from "@/components/ui/container";
import { SectionHeader } from "@/components/ui/section-header";
import { philosophyPillars } from "@/lib/site-config";

export function Philosophy() {
  return (
    <section className="py-section-gap-md md:py-section-gap-lg">
      <Container>
        <SectionHeader title="How I Build" align="center" className="mb-16 max-w-2xl" />

        <div className="grid gap-8 md:grid-cols-3">
          {philosophyPillars.map((pillar) => (
            <article
              key={pillar.number}
              className="group border border-border-subtle p-10 transition-colors hover:border-primary"
            >
              <div
                aria-hidden="true"
                className="mb-4 font-geist text-display-lg text-primary opacity-20 transition-opacity group-hover:opacity-100"
              >
                {pillar.number}
              </div>
              <h3 className="mb-4 font-geist text-headline-md text-on-surface">
                {pillar.title}
              </h3>
              <p className="font-inter text-body-md text-on-surface-variant">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
