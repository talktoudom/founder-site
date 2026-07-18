import { GraduationCap, Terminal } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Card } from "@/components/ui/card";
import { aboutFocusAreas } from "@/lib/site-config";

const icons = { Terminal, GraduationCap };

export function About() {
  return (
    <section id="about" className="bg-surface-muted py-section-gap-md md:py-section-gap-lg">
      <Container>
        <div className="grid gap-16 md:grid-cols-2">
          <div>
            <h2 className="mb-8 font-geist text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Engineering Impact
            </h2>
            <p className="mb-6 font-inter text-body-lg text-on-surface-variant">
              I am a builder at heart. My journey in technology is driven by a
              singular mission: to create tools that significantly improve
              how people learn and work across the continent.
            </p>
            <p className="font-inter text-body-lg text-on-surface-variant">
              With a deep background in software development and product
              strategy, I navigate the intersection of engineering excellence
              and market viability to deliver products that don&apos;t just
              exist, but thrive.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-6">
            {aboutFocusAreas.map((area) => {
              const Icon = icons[area.icon as keyof typeof icons];
              return (
                <Card key={area.title} as="article" className="p-8">
                  <Icon className="mb-4 text-primary" aria-hidden="true" />
                  <h3 className="mb-2 font-geist text-headline-md text-on-surface">
                    {area.title}
                  </h3>
                  <p className="font-inter text-body-md text-on-surface-variant">
                    {area.description}
                  </p>
                </Card>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}
