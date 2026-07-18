import Image from "next/image";
import { MapPin } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function Hero() {
  return (
    <section className="py-section-gap-md md:py-section-gap-lg">
      <Container className="grid items-center gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <div className="mb-6 flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded bg-secondary-container px-3 py-1 font-geist text-label-sm text-on-secondary-fixed">
              <MapPin size={16} aria-hidden="true" />
              {siteConfig.location}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded border border-border-subtle px-3 py-1 font-geist text-label-sm text-on-surface-variant">
              {siteConfig.role}
            </span>
          </div>

          <h1 className="mb-8 font-geist text-headline-lg-mobile leading-[1.05] text-on-surface md:text-display-lg md:text-[80px]">
            Building practical technology solutions for Africa.
          </h1>

          <p className="mb-10 max-w-xl font-inter text-body-lg text-on-surface-variant">
            Udom is a Co-Founder at Tidal Bore Digital, focused on engineering
            high-impact digital products that bridge the gap between complex
            technology and everyday user needs.
          </p>

          <div className="flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="#building" variant="primary">
              View My Work
            </ButtonLink>
            <ButtonLink href="#contact" variant="secondary">
              Contact Me
            </ButtonLink>
          </div>
        </div>

        <div className="relative md:col-span-5">
          <div className="ghost-border aspect-[4/5] overflow-hidden">
            <Image
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBMBmA6RLCc_bmWz5sssp7ORXZcE4Iz8vb6FC4zZxhX2hel4wWaSg15SXMrPPu7YVa4EmBDNpuEyz2YK8i6CHnvVPlIRIGKKJQ1zpwPDU53wS43HZyQuSbPJSAbWajK2XGfE523s0SPIB7Kb4keubDpVEqb799YY7_rRsy2pIHJk4tsFAUjfrtTmG793VsVIT5SW1SCNxQSn-NYZzCpcaWxP-sTzwYu5Me2--FIBSPT4a8acrT_jwxHXQ"
              alt={`Professional portrait of ${siteConfig.name}`}
              width={800}
              height={1000}
              priority
              className="h-full w-full object-cover grayscale-[20%] transition-all duration-700 hover:grayscale-0"
            />
          </div>
        </div>
      </Container>
    </section>
  );
}

