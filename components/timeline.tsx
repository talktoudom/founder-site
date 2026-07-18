import { Container } from "@/components/ui/container";
import { experienceTimeline } from "@/lib/site-config";

export function Timeline() {
  return (
    <section id="experience" className="py-section-gap-md md:py-section-gap-lg">
      <Container>
        <h2 className="mb-16 font-geist text-headline-lg-mobile text-on-surface md:text-headline-lg">
          Professional Journey
        </h2>

        <ol className="border-b border-border-subtle">
          {experienceTimeline.map((entry) => (
            <li
              key={entry.title}
              className="group grid gap-4 border-t border-border-subtle px-4 py-12 transition-colors hover:bg-surface-muted md:grid-cols-4"
            >
              <div className="font-geist text-label-sm uppercase tracking-widest text-on-surface-variant">
                {entry.period}
              </div>
              <div className="md:col-span-2">
                <h3 className="mb-2 font-geist text-headline-md text-on-surface">
                  {entry.title}
                </h3>
                <p className="font-inter text-body-md text-on-surface-variant">
                  {entry.description}
                </p>
              </div>
              {entry.current ? (
                <div className="flex items-center md:justify-end">
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 animate-pulse rounded-full bg-primary"
                  />
                  <span className="sr-only">Current role</span>
                </div>
              ) : null}
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
