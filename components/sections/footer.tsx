import Image from "next/image";
import { footer, links } from "@/content/copy";

const linkClasses =
  "font-sans text-sm text-foreground/70 underline-offset-4 transition-colors hover:text-foreground hover:underline focus-visible:rounded-[0.125rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/90";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-8 gap-y-4 px-6 py-10 md:py-12">
        <Image
          src="/brand/logo-clear.png"
          alt="Skinderella Aesthetics"
          width={976}
          height={688}
          sizes="72px"
          className="h-10 w-auto md:h-12"
        />
        <p className="font-sans text-sm text-foreground/70">{footer.location}</p>
        <a
          href={links.instagram}
          target="_blank"
          rel="noopener"
          className={linkClasses}
        >
          {footer.instagramLabel}
        </a>
        <a
          href={links.booking}
          target="_blank"
          rel="noopener"
          className={linkClasses}
        >
          {footer.bookingLabel}
        </a>
        <p className="font-sans text-xs text-muted-foreground md:ml-auto">
          {footer.smallPrint}
        </p>
      </div>
    </footer>
  );
}
