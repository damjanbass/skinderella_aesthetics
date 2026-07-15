import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/reveal";
import { links, skincare } from "@/content/copy";

export function Skincare() {
  return (
    <section id="skincare" className="scroll-mt-16 bg-secondary md:scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-36">
        {/* Editorial split: image left, copy right */}
        <div className="grid items-center gap-12 md:grid-cols-12 md:gap-8">
          <Reveal className="md:col-span-6">
            <div className="overflow-hidden rounded-[0.125rem] border border-border">
              <Image
                src="/images/skincare.jpg"
                alt="Minimal skincare bottles arranged on travertine stone"
                width={2016}
                height={1344}
                sizes="(min-width: 768px) 50vw, 100vw"
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>

          <div className="md:col-span-5 md:col-start-8">
            <Reveal>
              <p className="font-sans text-xs uppercase tracking-[0.25em] text-gold-deep">
                {skincare.eyebrow}
              </p>
              <h2 className="mt-5 font-serif text-4xl font-light leading-[1.05] tracking-tight text-foreground md:text-6xl">
                {skincare.heading}
              </h2>
            </Reveal>
            <Reveal delay={120} className="mt-8 space-y-5">
              {skincare.body.map((paragraph) => (
                <p
                  key={paragraph}
                  className="font-sans text-base leading-relaxed text-foreground/70"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>
        </div>

        {/* Pull line — the centrepiece, set like a magazine pull-quote */}
        <Reveal className="mx-auto mt-24 max-w-4xl text-center md:mt-36">
          <span
            aria-hidden="true"
            className="mx-auto block w-12 border-t border-gold"
          />
          <p className="mt-10 font-serif text-3xl font-light italic leading-[1.15] tracking-tight text-gold-deep md:text-5xl">
            {skincare.pull}
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-12 text-center md:mt-16">
          <Button
            asChild
            variant="outline"
            size="lg"
            className="rounded-[0.125rem] border-foreground/25 bg-transparent px-8 font-sans text-xs uppercase tracking-[0.18em] hover:bg-background"
          >
            <a href={links.booking} target="_blank" rel="noopener">
              {skincare.cta}
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  );
}
