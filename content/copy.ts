/**
 * Skinderella Aesthetics — single source of truth for all website copy.
 * Every section component imports from this module. Do not hardcode copy elsewhere.
 */

export const links = {
  booking: "https://www.phorest.com/salon/skinderellaaestheticsltd",
  instagram: "https://www.instagram.com/skinderella_aesthetics/",
} as const;

export const nav = {
  items: [
    { label: "babyGLOW", href: "#signature" },
    { label: "Treatments", href: "#treatments" },
    { label: "Skincare", href: "#skincare" },
    { label: "Our approach", href: "#approach" },
  ],
  bookLabel: "Book now",
} as const;

export const hero = {
  eyebrow: "Skinderella Aesthetics",
  headline: "Skin confidence, built on results.",
  subline:
    "A practitioner-led aesthetics and skin clinic in Bellshill, Scotland. Medical-grade treatments, personalised to you — and always consultation first.",
  cta: "Book a consultation",
} as const;

export const babyglow = {
  eyebrow: "Signature treatment",
  heading: "babyGLOW by Teoxane",
  body: [
    "babyGLOW by Teoxane is our signature skin-quality treatment — the one our clients ask for by name. Rather than treating a single line or area, babyGLOW is about the condition of the skin itself.",
    "As with everything at Skinderella, it begins with a consultation. Your practitioner assesses your skin first, so the treatment is shaped around you rather than a standard menu.",
  ],
  whoFor:
    "For anyone who wants their skin to look like their skin, well cared for. Your consultation will confirm whether babyGLOW is the right fit.",
  events: {
    heading: "babyGLOW events",
    body: "We host dedicated babyGLOW events at the clinic — sessions given over entirely to our signature treatment. Follow us on Instagram for the next date, or book directly.",
    cta: "Book babyGLOW",
  },
} as const;

export const treatments = {
  eyebrow: "Treatments",
  heading: "Results-led, never off the shelf",
  intro:
    "Every treatment at Skinderella starts with a conversation about your skin. Here is what we offer.",
  items: [
    {
      name: "Lip Blush",
      tagline: "Semi-permanent makeup",
      description:
        "Our semi-permanent makeup treatment for the lips. As with everything we do, it begins with a consultation, so the result is shaped around you.",
    },
    {
      name: "SkinPen® microneedling",
      tagline: "A plan, not a one-off",
      description:
        "SkinPen® at Skinderella is delivered as a personalised treatment plan, not a single appointment. We assess your skin first, then build a course around what it actually needs.",
    },
    {
      name: "Anti-wrinkle treatments",
      tagline: "Precise and practitioner-led",
      description:
        "Anti-wrinkle treatments, delivered by your practitioner and always discussed properly at consultation before anything is agreed.",
      note: "Seasonal: ask about our Summer tox top-up.",
    },
  ],
} as const;

export const skincare = {
  eyebrow: "Medical-grade skincare",
  heading: "ZO® Skin Health, prescribed",
  body: [
    "Skinderella is a ZO® Skin Health stockist. We offer medical-grade skincare consultations and build ZO protocols around your skin — what it needs now, and where you want it to go.",
    "No guesswork at the counter. Your routine is put together by your practitioner, product by product, with a reason behind every step.",
  ],
  pull: "Prescribed for your skin, not picked off a shelf.",
  cta: "Book a skincare consultation",
} as const;

export const approach = {
  eyebrow: "Our approach",
  heading: "Consultation first. Always.",
  body: [
    "Skinderella is a practitioner-led clinic in Bellshill with a loyal local following, built one honest consultation at a time.",
    "We would rather tell you what your skin does not need than sell you something it does not. That is the whole philosophy.",
  ],
  principles: [
    {
      title: "Consultation first",
      text: "Every treatment begins with a proper conversation about your skin and what you actually want. Nothing is recommended on assumption.",
    },
    {
      title: "Personalised plans",
      text: "From SkinPen® courses to ZO® protocols, we build plans around your skin — not a standard menu applied to everyone.",
    },
    {
      title: "Medical-grade",
      text: "We work with medical-grade treatments and skincare, including SkinPen® and ZO® Skin Health, chosen for results rather than trends.",
    },
  ],
} as const;

export const ctaBand = {
  heading: "Ready when your skin is.",
  subline: "Consultations and treatments in Bellshill. Book online at a time that suits you.",
  cta: "Book now",
} as const;

export const footer = {
  location: "Bellshill, Scotland",
  instagramLabel: "Instagram",
  bookingLabel: "Book online",
  smallPrint: "© 2026 Skinderella Aesthetics LTD. All rights reserved.",
} as const;

export const faqSection = {
  eyebrow: "FAQ",
  heading: "Questions, answered.",
} as const;

export const faqs = [
  {
    question: "Do I need a consultation before treatment?",
    answer:
      "Yes. Skinderella is consultation-first. Every treatment starts with a conversation about your skin, so anything we recommend is personalised to you.",
  },
  {
    question: "What is babyGLOW?",
    answer:
      "babyGLOW by Teoxane is our signature skin-quality treatment, focused on the condition of your skin rather than a single line or area. We also host dedicated babyGLOW events at the clinic — follow us on Instagram for dates.",
  },
  {
    question: "How do SkinPen® treatment plans work?",
    answer:
      "We do not offer SkinPen® microneedling as a one-off. After your consultation, your practitioner builds a personalised course around your skin and what you want from it.",
  },
  {
    question: "Can you help me choose skincare?",
    answer:
      "Yes. We are a ZO® Skin Health stockist and offer medical-grade skincare consultations. Your ZO protocol is prescribed for your skin, not picked off a shelf.",
  },
] as const;

export const meta = {
  title: "Skinderella Aesthetics — Aesthetics & Skin Clinic in Bellshill, Scotland",
  description:
    "Practitioner-led aesthetics and skin clinic in Bellshill. babyGLOW by Teoxane, SkinPen® microneedling, Lip Blush, anti-wrinkle treatments and ZO® Skin Health consultations. Consultation first, always.",
} as const;
