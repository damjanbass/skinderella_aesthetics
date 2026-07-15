"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { links, nav } from "@/content/copy";
import { cn } from "@/lib/utils";

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const solid = scrolled || open;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        solid
          ? "border-b border-border bg-background/95"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:h-20">
        <a
          href="#top"
          aria-label="Skinderella Aesthetics — back to top"
          className="flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <Image
            src="/brand/mark.png"
            alt=""
            width={87}
            height={160}
            sizes="24px"
            className="h-9 w-auto md:h-10"
          />
          <span className="font-sans text-sm uppercase tracking-[0.25em] text-foreground">
            Skinderella
            <span className="sr-only"> Aesthetics</span>
          </span>
        </a>

        <div className="flex items-center gap-4 md:gap-8">
          <nav aria-label="Main" className="hidden items-center gap-8 md:flex">
            {nav.items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="font-sans text-xs uppercase tracking-[0.18em] text-foreground/70 transition-colors hover:text-gold-deep focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <Button
            asChild
            size="lg"
            className="rounded-[0.125rem] px-6 font-sans text-xs uppercase tracking-[0.18em]"
          >
            <a href={links.booking} target="_blank" rel="noopener">
              {nav.bookLabel}
            </a>
          </Button>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="-mr-2 flex size-10 items-center justify-center text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring md:hidden"
          >
            {open ? (
              <X className="size-5" aria-hidden />
            ) : (
              <Menu className="size-5" aria-hidden />
            )}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="border-t border-border bg-background md:hidden"
        >
          <ul className="px-6 py-4">
            {nav.items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-border py-4 font-sans text-sm uppercase tracking-[0.18em] text-foreground/80 transition-colors last:border-b-0 hover:text-gold-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
