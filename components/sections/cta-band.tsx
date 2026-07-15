import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { ctaBand, links } from "@/content/copy";

export function CtaBand() {
  return (
    <section id="book" className="scroll-mt-16 bg-ink md:scroll-mt-20">
      <div className="mx-auto max-w-3xl px-6 py-28 text-center md:py-36">
        <Reveal>
          <h2 className="font-serif text-4xl font-light leading-[1.1] tracking-tight text-cream md:text-6xl">
            {ctaBand.heading}
          </h2>
          <p className="mx-auto mt-6 max-w-md font-sans text-sm leading-relaxed text-cream/70 md:text-base">
            {ctaBand.subline}
          </p>
          <div className="mt-10">
            <Button
              asChild
              size="lg"
              className="rounded-[0.125rem] bg-cream px-8 font-sans text-xs uppercase tracking-[0.18em] text-ink transition-colors hover:bg-gold-light hover:text-ink focus-visible:border-cream focus-visible:ring-cream/80"
            >
              <a href={links.booking} target="_blank" rel="noopener">
                {ctaBand.cta}
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
