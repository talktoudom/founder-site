import { Container } from "@/components/ui/container";
import { Button, ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function PartnershipCta() {
  return (
    <section className="py-section-gap-md">
      <Container>
        <div className="ghost-border flex flex-col items-center justify-between gap-12 bg-background-page p-12 md:flex-row md:p-20">
          <div className="max-w-xl">
            <h2 className="mb-6 font-geist text-headline-lg-mobile text-on-surface md:text-headline-lg">
              Partnering for the Future
            </h2>
            <p className="font-inter text-body-lg text-on-surface-variant">
              I&apos;m always open to discussing new ventures, partnership
              opportunities, or investment in early-stage tech. Let&apos;s
              build something significant together.
            </p>
          </div>

          <div className="flex w-full flex-col gap-4 md:w-auto">
            <ButtonLink href={`mailto:${siteConfig.email}`} variant="primary" className="px-10">
              Contact Udom
            </ButtonLink>
            <Button variant="secondary" className="px-10">
              Download Founder Profile
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
