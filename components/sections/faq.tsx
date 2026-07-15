import { Reveal } from "@/components/reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { faqSection, faqs } from "@/content/copy";

export function Faq() {
  return (
    <section className="mx-auto max-w-3xl px-6 py-24 md:py-32">
      <Reveal>
        <p className="font-sans text-xs uppercase tracking-[0.25em] text-gold-deep">
          {faqSection.eyebrow}
        </p>
        <h2 className="mt-6 font-serif text-4xl font-light tracking-tight text-foreground md:text-5xl">
          {faqSection.heading}
        </h2>
      </Reveal>

      <Reveal delay={80}>
        <Accordion
          type="single"
          collapsible
          className="mt-12 border-t border-border"
        >
          {faqs.map((faq) => (
            <AccordionItem
              key={faq.question}
              value={faq.question}
              className="border-b border-border"
            >
              <AccordionTrigger className="py-6 font-sans text-base font-medium text-foreground hover:no-underline [&_svg]:text-gold-deep">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="pb-6 font-sans text-sm leading-relaxed text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </section>
  );
}
