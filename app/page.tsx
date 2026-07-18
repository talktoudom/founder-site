import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { About } from "@/components/about";
import { Philosophy } from "@/components/philosophy";
import { Ventures } from "@/components/ventures";
import { Timeline } from "@/components/timeline";
import { WhyIBuild } from "@/components/why-i-build";
import { PartnershipCta } from "@/components/partnership-cta";
import { Contact } from "@/components/contact";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Philosophy />
        <Ventures />
        <Timeline />
        <WhyIBuild />
        <PartnershipCta />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
