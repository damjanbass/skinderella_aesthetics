import Image from "next/image";

import { babyglow, links } from "@/content/copy";
import { Reveal } from "@/components/reveal";
import { Button } from "@/components/ui/button";

/**
 * Signature treatment — babyGLOW by Teoxane.
 * Asymmetric editorial split: portrait macro on the left, copy offset right,
 * with the events block as a hairline-bordered sub-panel under the copy.
 */
export function Signature() {
  return (
    <section id="signature" className="scroll-mt-16 py-24 md:scroll-mt-20 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 md:grid-cols-12 md:gap-0">
          {/* Portrait image */}
          <Reveal className="md:col-span-5">
            <div className="overflow-hidden rounded-[0.125rem] border border-border">
              <Image
                src="/images/babyglow.jpg"
                alt="Close-up of dewy, luminous skin"
                width={1536}
                height={2048}
                sizes="(min-width: 768px) 40vw, 100vw"
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          </Reveal>

          {/* Copy column, offset from the image */}
          <div className="md:col-span-6 md:col-start-7 md:self-center">
            <Reveal>
              <p className="font-sans text-xs uppercase tracking-[0.25em] text-gold-deep">
                {babyglow.eyebrow}
              </p>
              <h2 className="mt-5 font-serif text-4xl font-light leading-[1.05] tracking-tight text-foreground md:text-6xl">
                {babyglow.heading}
              </h2>
            </Reveal>

            <Reveal delay={100}>
              <div className="mt-8 space-y-5">
                {babyglow.body.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="font-sans text-base leading-relaxed text-foreground/70"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={180}>
              <p className="mt-10 border-l border-gold pl-6 font-serif text-xl font-light italic leading-snug text-foreground/80 md:text-2xl">
                {babyglow.whoFor}
              </p>
            </Reveal>

            {/* Events sub-panel */}
            <Reveal delay={260}>
              <div className="mt-12 rounded-[0.125rem] border border-border bg-secondary p-8 md:p-10">
                <h3 className="font-serif text-2xl font-normal tracking-tight text-foreground">
                  {babyglow.events.heading}
                </h3>
                <p className="mt-4 font-sans text-sm leading-relaxed text-foreground/70">
                  {babyglow.events.body}
                </p>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="mt-8 rounded-[0.125rem] px-8 font-sans text-xs uppercase tracking-[0.18em]"
                >
                  <a href={links.booking} target="_blank" rel="noopener">
                    {babyglow.events.cta}
                  </a>
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
