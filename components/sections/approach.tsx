import Image from "next/image";
import { Reveal } from "@/components/reveal";
import { approach } from "@/content/copy";

export function Approach() {
  return (
    <section id="approach" className="scroll-mt-16 bg-background md:scroll-mt-20">
      <div className="mx-auto max-w-6xl px-6 py-24 md:py-36">
        {/* Statement block with offset editorial image */}
        <div className="grid gap-12 md:grid-cols-12 md:gap-8">
          <div className="md:col-span-7">
            <Reveal>
              <p className="font-sans text-xs uppercase tracking-[0.25em] text-gold-deep">
                {approach.eyebrow}
              </p>
              <h2 className="mt-5 font-serif text-4xl font-light leading-[1.05] tracking-tight text-foreground md:text-6xl">
                {approach.heading}
              </h2>
            </Reveal>
            <Reveal delay={120} className="mt-10 max-w-xl space-y-6">
              {approach.body.map((paragraph) => (
                <p
                  key={paragraph}
                  className="font-serif text-xl font-light leading-snug text-foreground/80 md:text-2xl"
                >
                  {paragraph}
                </p>
              ))}
            </Reveal>
          </div>

          <Reveal
            delay={160}
            className="md:col-span-4 md:col-start-9 md:mt-20"
          >
            <div className="mx-auto max-w-sm overflow-hidden rounded-[0.125rem] border border-border md:max-w-none">
              <Image
                src="/images/hands.jpg"
                alt="Gloved practitioner hands working with precision"
                width={1536}
                height={2048}
                sizes="(min-width: 768px) 33vw, 100vw"
                className="h-auto w-full object-cover"
              />
            </div>
          </Reveal>
        </div>

        {/* Principles — refined horizontal row, hairline top borders */}
        <div className="mt-20 grid gap-10 md:mt-28 md:grid-cols-3 md:gap-8">
          {approach.principles.map((principle, i) => (
            <Reveal key={principle.title} delay={i * 80}>
              <div className="border-t border-foreground/15 pt-6">
                <h3 className="font-serif text-xl font-normal tracking-tight text-foreground md:text-2xl">
                  {principle.title}
                </h3>
                <p className="mt-3 font-sans text-sm leading-relaxed text-muted-foreground">
                  {principle.text}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
