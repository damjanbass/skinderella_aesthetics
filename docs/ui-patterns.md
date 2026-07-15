# UI Patterns — Skinderella Aesthetics

Reference document for section-builder agents. Sources: shadcn primitives (installed) + 21st.dev components (researched, **extracted as patterns — see note below**).

## Sourcing status

- **Installed via shadcn CLI** (radix-nova style): `components/ui/button.tsx`, `components/ui/accordion.tsx`. Both import from the consolidated `radix-ui` package (already in package.json). Icon set: `lucide-react`.
- **21st.dev registry installs: NOT possible.** `npx shadcn@latest add "https://21st.dev/r/<author>/<slug>"` returns `[Authentication required]` — the 21st.dev registry is now auth-gated (API key), and direct fetches of `/r/*` return 403 (Cloudflare). Verified 2026-07. **Do not retry registry installs.** All 21st.dev components below are documented as extracted layout patterns to re-implement by hand in `components/sections/*`.
- No framer-motion in the project and none should be added. Scroll animations = CSS classes + one small IntersectionObserver hook (see "Motion" at the end).

## Brand tokens (apply to every pattern)

| Token | Value | Usage |
|---|---|---|
| `--color-gold` | `#baa075` | accents, hover states, thin rules, uppercase labels |
| `--color-gold-deep` | (darker gold) | primary button bg, link hover |
| `--color-silver` | | subtle borders, dividers |
| background | `#faf9f7` | page background — warm off-white, never pure white cards on it |
| ink | `#141414` | headlines, body at ~70-80% opacity |
| radius | `0.125rem` | near-square. Installed button uses `rounded-lg`; either set `--radius` so `rounded-lg` resolves to ~0.125rem in globals.css, or pass `className="rounded-[0.125rem]"` from sections |
| `font-serif` | Cormorant Garamond | headlines, pull quotes, prices. Light weights (300-500), tight-normal tracking, generous size (clamp 2.5-5rem for h1/h2) |
| `font-sans` | Jost | body, nav, buttons, and the signature editorial device: `text-xs uppercase tracking-[0.2em]` kicker labels |

Hard rules: **no gradients, no glassmorphism (`backdrop-blur` + translucency), no bento grids, no dark-SaaS glow effects.** Flat color fields, hairline borders (`border-[--color-silver]` or `border-black/10`), whitespace as the main luxury signal.

---

## 1. Hero

**Chosen:** "Hero 195" — Shadcnblocks.com (Austin) — https://21st.dev/shadcnblockscom/hero-195-1 — **extracted** (registry auth-gated).
Why: the only verified light/flat/editorial hero in the catalog's top results; centered composition, whitespace-first, framed imagery. Most other 21st.dev heroes (e.g. `mikolajdobrucki/hero-section` with "glow" button variant, `uniquesonu/modern-hero-section-1` mouse-follow radial gradient) are dark-SaaS — rejected.

Skeleton (strip Hero 195's tab bar and animated border — decorative, off-brand):

```jsx
<section className="relative isolate">                    {/* bg: #faf9f7, no decoration */}
  <div className="mx-auto max-w-4xl px-6 pt-32 pb-20 text-center md:pt-44 md:pb-28">
    <p className="font-sans text-xs uppercase tracking-[0.25em] text-[--color-gold]">
      Aesthetics Clinic — London                          {/* kicker */}
    </p>
    <h1 className="mt-6 font-serif text-5xl font-light leading-[1.05] text-ink md:text-7xl">
      Skin, treated with intention.
    </h1>
    <p className="mx-auto mt-6 max-w-xl font-sans text-base leading-relaxed text-ink/70">
      supporting line …
    </p>
    <div className="mt-10 flex items-center justify-center gap-4">
      <Button size="lg">Book a consultation</Button>       {/* primary: gold-deep bg */}
      <Button size="lg" variant="ghost">View treatments</Button>
    </div>
  </div>
  {/* framed image band, full-width below the copy (Hero 195's framing device, minus animated lines) */}
  <div className="mx-auto max-w-6xl px-6 pb-24">
    <div className="overflow-hidden rounded-[0.125rem] border border-black/10">
      <img className="aspect-[16/9] w-full object-cover" … />
    </div>
  </div>
</section>
```

Radix primitives: none (Button only, via `asChild` → `<a href="#booking">`).
Responsive: single column throughout; type scales via `md:` steps or `clamp()`; image aspect 16/9 desktop, can go 4/5 on mobile if art direction needs it.
Restyle: kicker in gold, headline serif light, buttons squared. Fade/rise on load only for the copy block (one stagger group), 300-400ms ease-out.

## 2. Sticky nav

**Chosen:** "Navbar1" — Shadcnblocks.com (Austin) — https://21st.dev/community/components/shadcnblockscom/shadcnblocks-com-navbar1/default — **extracted**.
Why: classic flat shadcn navbar; Radix NavigationMenu with dropdowns + Sheet slide-in mobile menu. For a single-page site drop the dropdowns entirely — anchor links only.

```jsx
<header className="fixed inset-x-0 top-0 z-50 border-b border-black/[0.06]
                   bg-[#faf9f7]/95">                       {/* solid-ish, NOT glassmorphism — keep opacity >=0.95, no backdrop-blur */}
  <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 md:h-20">
    <a href="#top" className="font-serif text-xl tracking-wide">Skinderella</a>
    <nav className="hidden items-center gap-8 md:flex">
      {links.map(l => (
        <a href={l.href} className="font-sans text-xs uppercase tracking-[0.18em]
                                    text-ink/70 transition-colors hover:text-[--color-gold-deep]">
          {l.label}
        </a>
      ))}
      <Button size="sm" asChild><a href="#booking">Book now</a></Button>
    </nav>
    {/* mobile: hamburger -> full-screen or right Sheet */}
    <MobileMenu className="md:hidden" />
  </div>
</header>
```

Radix primitives: `Dialog` (Sheet) for mobile menu (Navbar1 pattern; if you don't want to add `components/ui/sheet.tsx` via `npx shadcn@latest add sheet`, a controlled full-screen `<div>` with the same fade works). NavigationMenu not needed (no dropdowns).
Behavior: border/background can start transparent at scrollY 0 and gain the hairline border after ~40px (single `data-scrolled` attribute toggle). Section top padding must offset the fixed header (`pt-16 md:pt-20` on hero handles it).

## 3. Features / editorial list (treatments)

**Chosen:** "Feature Sections" — PrebuiltUI — https://21st.dev/community/components/prebuiltui/feature-sections/features-section-with-team — **extracted with heavy adaptation**.
Why: light theme, asymmetric 2:1 image/text split is the right editorial bone structure. Discard its indigo blur orb (gradient — banned), Poppins, and hover-arrow gimmicks. Adapt into an Aesop-style numbered service list — this is the pattern section-builders should actually ship:

```jsx
<section className="mx-auto max-w-6xl px-6 py-24 md:py-32">
  <header className="max-w-2xl">
    <p className="kicker">Treatments</p>                    {/* gold uppercase tracked */}
    <h2 className="mt-4 font-serif text-4xl font-light md:text-5xl">…</h2>
  </header>

  <ol className="mt-16 divide-y divide-black/10 border-y border-black/10">
    {treatments.map((t, i) => (
      <li className="grid gap-6 py-10 md:grid-cols-12 md:items-baseline">
        <span className="font-serif text-sm text-[--color-gold] md:col-span-1">
          {String(i + 1).padStart(2, "0")}
        </span>
        <h3 className="font-serif text-2xl font-normal md:col-span-4">{t.name}</h3>
        <p className="font-sans text-sm leading-relaxed text-ink/70 md:col-span-5">
          {t.description}
        </p>
        <p className="font-sans text-xs uppercase tracking-[0.15em] text-ink/60
                      md:col-span-2 md:text-right">from £{t.price}</p>
      </li>
    ))}
  </ol>
</section>
```

Radix primitives: none. Optional: each `<li>` can be a link/trigger into the FAQ accordion or booking anchor.
Alternative variant (from the PrebuiltUI split): one 7/5 `md:grid-cols-12` row per signature treatment — image `md:col-span-7` (bordered, squared), text block `md:col-span-5` self-center; alternate image side per row (`md:order-2`).
Responsive: rows collapse to stacked column on mobile; hairline dividers carry the rhythm. Fade/rise each row with 60-80ms stagger.

## 4. CTA band

**Chosen:** "Cta 13" — Shadcnblocks.com (Austin) — https://21st.dev/community/components/shadcnblockscom/cta-13 — **extracted**.
Why: exactly "heading + description + 2 buttons", zero decoration. Restyled as a full-width tonal band:

```jsx
<section className="bg-[#141414] text-[#faf9f7]">          {/* ink band; or invert: gold band with ink text */}
  <div className="mx-auto max-w-3xl px-6 py-24 text-center md:py-32">
    <p className="kicker text-[--color-gold]">Begin</p>
    <h2 className="mt-4 font-serif text-4xl font-light md:text-5xl">
      Your skin, in expert hands.
    </h2>
    <p className="mt-5 font-sans text-sm leading-relaxed text-white/70">…</p>
    <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
      <Button size="lg">Book a consultation</Button>        {/* gold bg on ink band */}
      <Button size="lg" variant="outline"                   /* hairline outline, transparent bg */
              className="border-white/30 bg-transparent text-inherit hover:bg-white/10">
        WhatsApp us
      </Button>
    </div>
  </div>
</section>
```

Radix primitives: none (Button `asChild` for links).
Note: the dark band here is an editorial ink block, not dark-SaaS — keep it perfectly flat, no glow, no gradient, serif headline mandatory.

## 5. Testimonial structure

**Chosen:** "Animated Testimonials" — Aceternity — https://21st.dev/community/components/aceternity/animated-testimonials — **extracted, motion stripped**.
Why: its bone structure (portrait one side, large quote the other, prev/next) is genuinely editorial. Its framer-motion 3D card rotation violates the motion rules and would add a dependency — replace with a plain crossfade (or no image at all).

Recommended reduction — single centered pull-quote rotator:

```jsx
<section className="mx-auto max-w-3xl px-6 py-24 text-center md:py-32">
  <p className="kicker">Client words</p>
  <figure key={active} className="mt-10 animate-fade">      {/* re-mount per slide = CSS fade */}
    <blockquote className="font-serif text-2xl font-light leading-snug md:text-4xl">
      &ldquo;{t.quote}&rdquo;
    </blockquote>
    <figcaption className="mt-8 font-sans text-xs uppercase tracking-[0.18em] text-ink/60">
      {t.name} — {t.treatment}
    </figcaption>
  </figure>
  <div className="mt-10 flex justify-center gap-3">        {/* controls: hairline circles or thin dashes */}
    <button aria-label="Previous" className="…"><ArrowLeft /></button>
    <button aria-label="Next" className="…"><ArrowRight /></button>
  </div>
</section>
```

Radix primitives: none required (plain buttons + `aria-live="polite"` on the figure wrapper). If autoplay is added, pause on hover/focus.
Two-column variant (closer to the Aceternity original): `md:grid-cols-12`, portrait `md:col-span-5` (squared, bordered, simple opacity crossfade), quote block `md:col-span-7` left-aligned.

## 6. Footer

**Chosen:** "Footer 2" — Shadcnblocks.com (Austin) — https://21st.dev/community/components/shadcnblockscom/shadcnblocks-com-footer2/default — **extracted**.
Why: flat logo + tagline + link columns + legal row. (Rejected `prebuiltui/footer-1` "modern-minimal-footer": slate-800/Poppins, too thin — no room for clinic address/hours.) Reduce Footer 2's 4 menus to 3 clinic-relevant columns:

```jsx
<footer className="border-t border-black/10">              {/* stays on #faf9f7 */}
  <div className="mx-auto grid max-w-6xl gap-12 px-6 py-16 md:grid-cols-12 md:py-24">
    <div className="md:col-span-5">
      <p className="font-serif text-2xl">Skinderella</p>
      <p className="mt-3 max-w-xs font-sans text-sm leading-relaxed text-ink/60">tagline…</p>
    </div>
    {/* 3 columns: Visit (address+hours), Explore (anchors), Contact (phone/email/instagram) */}
    {columns.map(col => (
      <div className="md:col-span-2ish">                    {/* e.g. 3/2/2 split */}
        <h3 className="font-sans text-xs uppercase tracking-[0.2em] text-[--color-gold]">{col.title}</h3>
        <ul className="mt-4 space-y-2.5">
          <li><a className="font-sans text-sm text-ink/70 hover:text-ink">…</a></li>
        </ul>
      </div>
    ))}
  </div>
  <div className="border-t border-black/[0.06]">
    <div className="mx-auto flex max-w-6xl flex-col gap-2 px-6 py-6
                    font-sans text-xs text-ink/50 md:flex-row md:justify-between">
      <p>© 2026 Skinderella Aesthetics LTD</p>
      <p>Company no. … — links: Privacy / Terms</p>
    </div>
  </div>
</footer>
```

Radix primitives: none.
Responsive: columns stack on mobile in source order; legal row stacks then splits `md:flex-row`.

## 7. Accordion (FAQ)

**Chosen:** installed shadcn `components/ui/accordion.tsx` (radix-nova) — no 21st.dev source needed; Radix already provides the behavior.

What's in the file: `Accordion` → `AccordionPrimitive.Root`, `AccordionItem` (has `not-last:border-b`), `AccordionTrigger` (Header + Trigger, swaps `ChevronDownIcon`/`ChevronUpIcon` via `group-aria-expanded`), `AccordionContent` (height animation via `animate-accordion-down/up` from tw-animate-css). Radix primitives: `Accordion.Root / Item / Header / Trigger / Content` from the `radix-ui` package.

Usage + restyle from the section (do not fork the ui file unless necessary — pass classNames):

```jsx
<Accordion type="single" collapsible className="border-t border-black/10">
  <AccordionItem value="q1" className="border-black/10">
    <AccordionTrigger className="py-6 font-serif text-lg font-normal hover:no-underline
                                 [&_svg]:text-[--color-gold]">
      How many sessions will I need?
    </AccordionTrigger>
    <AccordionContent className="pb-6 font-sans text-sm leading-relaxed text-ink/70">
      …
    </AccordionContent>
  </AccordionItem>
</Accordion>
```

Notes: default trigger is `text-sm font-medium hover:underline` — override to serif as above. Keep Radix height animation as-is (it is the one permitted non-scroll animation). Optionally swap chevrons for a +/− by editing the two icon lines in `accordion.tsx` (allowed file).

## Button restyle reference

`components/ui/button.tsx` (radix-nova): CVA variants `default | outline | secondary | ghost | destructive | link`, sizes `xs…lg`, `icon*`; `asChild` via Radix `Slot`. Base has `rounded-lg` and `active:translate-y-px`.
Brand mapping (via CSS vars in globals.css, owned by the theming agent): `--primary` → gold-deep with `--primary-foreground` near-white; `--muted` → warm neutral. From sections prefer: primary CTA = `default` + `size="lg"` + `rounded-[0.125rem] px-8 font-sans text-xs uppercase tracking-[0.18em]`; secondary = `outline` (hairline) or `link` with `underline-offset-4`. Never two filled buttons side by side.

## Motion (all sections)

- Only fade/rise on scroll: initial `opacity-0 translate-y-4`, final `opacity-100 translate-y-0`, `transition: opacity, transform 300-400ms ease-out`, triggered once via a shared IntersectionObserver hook (threshold ~0.2). Stagger siblings 60-80ms.
- Respect `prefers-reduced-motion: reduce` — render final state, skip transitions.
- No parallax, no scale-in, no marquees, no continuous animation.
