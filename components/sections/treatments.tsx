import Image from "next/image";

import { treatments } from "@/content/copy";
import { Reveal } from "@/components/reveal";

/**
 * Treatments — editorial numbered list (Aesop-style), not a card grid.
 * Hairline-divided rows beside an offset portrait macro of the lips,
 * anchored visually to the Lip Blush row.
 */
export function Treatments() {
  return (
    <section id="treatments" className="scroll-mt-16 py-24 md:scroll-mt-20 md:py-36">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <header className="max-w-2xl">
            <p className="font-sans text-xs uppercase tracking-[0.25em] text-gold-deep">
              {treatments.eyebrow}
            </p>
            <h2 className="mt-5 font-serif text-4xl font-light leading-[1.05] tracking-tight text-foreground md:text-6xl">
              {treatments.heading}
            </h2>
            <p className="mt-6 font-sans text-base leading-relaxed text-foreground/70">
              {treatments.intro}
            </p>
          </header>
        </Reveal>

        <div className="mt-16 grid gap-12 md:mt-20 md:grid-cols-12 md:gap-0">
          {/* Numbered treatment rows */}
          <ol className="border-t border-border md:col-span-7">
            {treatments.items.map((item, index) => (
              <Reveal
                key={item.name}
                as="li"
                delay={index * 100}
                className="border-b border-border py-10 md:py-12"
              >
                <div className="grid gap-6 sm:grid-cols-[auto_1fr] sm:gap-10">
                  <span
                    aria-hidden="true"
                    className="font-serif text-5xl font-light leading-none text-gold/40 md:text-6xl"
                  >
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="font-sans text-xs uppercase tracking-[0.2em] text-foreground/60">
                      {item.tagline}
                    </p>
                    <h3 className="mt-3 font-serif text-2xl font-normal tracking-tight text-foreground md:text-3xl">
                      {item.name}
                    </h3>
                    <p className="mt-4 max-w-md font-sans text-sm leading-relaxed text-foreground/70">
                      {item.description}
                    </p>
                    {"note" in item ? (
                      <p className="mt-4 font-serif text-base italic text-gold-deep">
                        {item.note}
                      </p>
                    ) : null}
                  </div>
                </div>
              </Reveal>
            ))}
          </ol>

          {/* Offset editorial image beside the list */}
          <Reveal
            delay={150}
            className="md:col-span-4 md:col-start-9 md:mt-24 md:self-start"
          >
            <div className="overflow-hidden rounded-[0.125rem] border border-border">
              <Image
                src="/images/lips.jpg"
                alt="Close detail of softly tinted lips"
                width={1536}
                height={2048}
                sizes="(min-width: 768px) 30vw, 100vw"
                className="aspect-[4/5] w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
