import { SiteNav } from "@/components/sections/site-nav";
import { Hero } from "@/components/sections/hero";
import { Signature } from "@/components/sections/signature";
import { Treatments } from "@/components/sections/treatments";
import { Skincare } from "@/components/sections/skincare";
import { Approach } from "@/components/sections/approach";
import { Faq } from "@/components/sections/faq";
import { CtaBand } from "@/components/sections/cta-band";
import { Footer } from "@/components/sections/footer";

export default function Home() {
  return (
    <>
      <SiteNav />
      <main>
        <Hero />
        <Signature />
        <Treatments />
        <Skincare />
        <Approach />
        <Faq />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
