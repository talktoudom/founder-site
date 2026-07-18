import { Container } from "@/components/ui/container";

export function WhyIBuild() {
  return (
    <section className="relative overflow-hidden bg-primary py-section-gap-md text-on-primary">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-6 opacity-10"
      >
        <div className="border-r border-white/20" />
        <div className="border-r border-white/20" />
        <div className="border-r border-white/20" />
        <div className="border-r border-white/20" />
        <div className="border-r border-white/20" />
      </div>

      <Container className="relative z-10">
        <div className="max-w-3xl">
          <h2 className="mb-8 font-geist text-headline-lg-mobile md:text-headline-lg">
            Why I Build
          </h2>
          <p className="mb-12 font-geist text-[32px] leading-tight md:text-[48px]">
            &ldquo;Technology is most powerful when it&apos;s accessible. I
            build because African users deserve software that understands
            their local realities, connectivity, and specific
            challenges.&rdquo;
          </p>
          <p className="font-inter text-body-lg text-on-primary/80">
            My vision is to normalize high-quality technology across our
            markets, ensuring that every student and business has the same
            tools for success as their global peers.
          </p>
        </div>
      </Container>
    </section>
  );
}
