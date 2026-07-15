import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";
import { hero, links } from "@/content/copy";

export function Hero() {
  return (
    <section id="top" className="relative isolate min-h-svh">
      <Image
        src="/images/hero.jpg"
        alt="Warm, calm aesthetics treatment room"
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />

      {/* Content sits over the image's open negative space (upper / center-right). */}
      <div className="relative mx-auto flex min-h-svh max-w-6xl items-start px-6 pt-36 pb-24 md:items-center md:justify-end md:pt-20 md:pb-20">
        <Reveal className="max-w-xl">
          {/* Plain semi-opaque cream layer for contrast — solid color, no blur, no gradient. */}
          <div className="bg-cream/70 p-8 md:p-12">
            <p className="font-sans text-xs uppercase tracking-[0.25em] text-gold-deep sm:text-sm">
              {hero.eyebrow}
            </p>
            <h1 className="mt-6 max-w-lg font-serif text-5xl font-light leading-[1.05] tracking-tight text-foreground md:text-7xl">
              {hero.headline}
            </h1>
            <p className="mt-6 max-w-md font-sans text-base leading-relaxed text-foreground/70">
              {hero.subline}
            </p>
            <div className="mt-10">
              <Button
                asChild
                size="lg"
                className="rounded-[0.125rem] px-8 font-sans text-xs uppercase tracking-[0.18em]"
              >
                <a href={links.booking} target="_blank" rel="noopener">
                  {hero.cta}
                </a>
              </Button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
